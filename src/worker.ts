import { protectedRoutes, publicRoutes } from './workers/api';

/**
 * Welcome to Cloudflare Workers! This is your first worker.
 * Learn more at https://developers.cloudflare.com/workers/
 */
export default {
	async fetch(request, env, _ctx): Promise<Response> {
		const url = new URL(request.url);
		const pathname = decodeURIComponent(url.pathname);

		// CMS (KV)
		if (pathname.startsWith('/api/')) {
			// if (request.method !== 'POST') {
			// 	return new Response('Method not allowed', {
			// 		status: 405,
			// 		headers: {
			// 			Allow: 'POST',
			// 		},
			// 	});
			// }

			const handler = {...publicRoutes, ...protectedRoutes}[pathname];
			if (handler) {
				return handler(request, env, url);
			}

			return new Response('Not found', { status: 404 });
		}

		// otherwise serve the static site
		return env.ASSETS.fetch(request);
	},
} satisfies ExportedHandler<Env>;
