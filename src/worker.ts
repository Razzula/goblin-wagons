import { SiteConfig } from './config';
import { defaultSiteConfig } from './config/site';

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

			if (pathname === '/api/load') {
				const key = 'content';

				let config = await env.PAGES_CMS_KV.get(key, 'json') as SiteConfig | null;
				if (!config) {
					// instantiate default config
					config = defaultSiteConfig;
					await env.PAGES_CMS_KV.put(key, JSON.stringify(config));
					console.log('Seeded config from static defaults.');
				}
				console.log(config ? 'Config loaded.' : 'No config found.');

				return new Response(JSON.stringify(config), {
					headers: { 'content-type': 'application/json' }
				});
			}

			return new Response('Not found', { status: 404 });
		}

		// otherwise serve the static site
		return env.ASSETS.fetch(request);
	},
} satisfies ExportedHandler<Env>;
