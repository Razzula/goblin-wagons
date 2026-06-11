import { protectedRoutes, publicRoutes } from './worker/routes';

/**
 * Welcome to Cloudflare Workers! This is your first worker.
 * Learn more at https://developers.cloudflare.com/workers/
 */
export default {
    async fetch(request, env, _ctx): Promise<Response> {
        const url = new URL(request.url);
        const pathname = decodeURIComponent(url.pathname);

        // HANDLE ASSET
        if (!pathname.startsWith('/api/')) {
            // SPECIAL /@... case
            if (pathname.startsWith('/@')) {
                const asset = await env.ASSETS.fetch(request);
                if (asset.status === 307) {
                    // PROXY 307 REDIRECTS to bypass URL Normalisation
                    // of @ --> %40 for cleaner looking URLs
                    const targetPath = asset.headers.get('Location');
                    if (targetPath) {
                        const targetURL = new URL(targetPath, url.origin).toString();
                        const proxiedRequest = new Request(targetURL, {
                            method: request.method,
                            headers: request.headers,
                            body: request.body,
                            redirect: 'manual',
                        });
                        try {
                            const res = await env.ASSETS.fetch(proxiedRequest);
                            return res;
                        }
                        catch {
                            return Response.redirect(`${url.origin}`, 302);
                        }
                    }
                }
                return asset;
            }
            // static asset handling
            return env.ASSETS.fetch(request);
        }

        // HANDLE API
        const endpoints = {
            ...(publicRoutes.endpoints ?? {}),
            ...(protectedRoutes.endpoints ?? {}),
        };
        const endpoint = endpoints?.[pathname];
        if (endpoint) {
            return endpoint(request, env, url);
        }

        const entrypoints = [
            ...(Object.entries(publicRoutes.entrypoints ?? {})),
            ...(Object.entries(protectedRoutes.entrypoints ?? {})),
        ];
        const entrypoint = entrypoints.find(([prefix]) =>
            pathname.startsWith(prefix)
        )?.[1];
        if (entrypoint) {
            return entrypoint(request, env, url);
        }

        return new Response('Not found', { status: 404 });
    },
} satisfies ExportedHandler<Env>;
