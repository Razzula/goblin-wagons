import { Link, NavItem, PageConfig, SiteConfig } from "../config";

export function resolvePageConfig(site: SiteConfig, path: string) {
    const cleanPath = path.replace(/\/+$/, '') || '/';
    const pages = site.pages;
    const page = pages[cleanPath] ?? pages['*'];
    const { meta } = traverse(page, cleanPath);

    return {
        page,
        ...meta,
    };
}

function traverse(
    page: PageConfig,
    path: string,
): {
    page: PageConfig;
    meta: {
        nav?: NavItem[];
        links?: Link[];
        siteName?: string;
    };
} {
    let currentMeta: {
        nav?: NavItem[];
        links?: Link[];
        siteName?: string;
    } = {};
    
    if (page.nav) currentMeta.nav = page.nav;
    if (page.links) currentMeta.links = page.links;
    if (page.siteName) currentMeta.siteName = page.siteName;
    
    const subPath = path.split('/').filter(Boolean)[0] ?? '*';
    const segments = subPath.split('/');
    if (segments.length === 0) {
        return { page, meta: currentMeta };
    }

    const [head, ...rest] = segments;

    const nextPage =
        page.sections
            .find(section => section.type === 'page')
            ?.pages[head] ??
        page.sections
            .find(section => section.type === 'page')
            ?.pages['*'];

    if (!nextPage) {
        return { page, meta: currentMeta };
    }

    const result = traverse(nextPage, '/' + rest.join('/'));

    return {
        page: result.page,
        meta: {
            nav: result.meta.nav ?? currentMeta.nav,
            links: result.meta.links ?? currentMeta.links,
            siteName: result.meta.siteName ?? currentMeta.siteName,
        },
    };
}
