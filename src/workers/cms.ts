import type { SiteConfig } from '../config';
import { defaultSiteConfig } from '../config/site';

const CONTENT_KEY = 'content';

// ---- API Endpoints ----------------

export async function handlePublicLoad(_request: Request, env: Env): Promise<Response> {
    const config = await getCmsContent(env);
    return new Response(JSON.stringify(config), {
        status: 200,
        headers: {
            'content-type': 'application/json',
        },
    });
}

export async function handleAdminSave(request: Request, env: Env): Promise<Response> {
    let config: SiteConfig;

    try {
        config = await request.json();
    }
    catch {
        return new Response('Invalid JSON body', {
            status: 400,
        });
    }

    // TODO validate config properly before saving
    await env.PAGES_CMS_KV.put(CONTENT_KEY, JSON.stringify(config));

    return new Response(JSON.stringify({ ok: true }), {
        status: 200,
        headers: {
            'content-type': 'application/json',
        },
    });
}

// -----------------------------------

async function getCmsContent(env: Env): Promise<SiteConfig> {
    let config = await env.PAGES_CMS_KV.get(CONTENT_KEY, 'json') as SiteConfig | null;
    if (!config) {
        // instantiate default config
        config = defaultSiteConfig;
        await env.PAGES_CMS_KV.put(CONTENT_KEY, JSON.stringify(config));
        console.log('Seeded config from static defaults.');
    }
    console.log(config ? 'Config loaded.' : 'No config found.');

    return config;
}
