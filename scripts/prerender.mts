import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { minify } from 'html-minifier-terser';

import { PageConfig, PageMeta, SiteConfig } from '../src/config';
import { defaultSiteConfig } from '../src/config/site';

const distDir = path.resolve('dist');
const publicDir = path.resolve('public');
const serverEntry = path.join(distDir, 'ssr', 'entry-server.js');

const buildDate = new Date().toISOString().slice(0, 10);

// ---------- UTILS ----------
function readFile(filePath: string) {
    return fs.readFileSync(filePath, 'utf8');
}

function writeFile(filePath: string, content: string) {
    fs.writeFileSync(filePath, content, 'utf8');
}

function escapeHTML(value: string) {
    return value
        .replace(/&/g, '&amp;')
        .replace(/"/g, '&quot;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;');
}

function routeToPath(route: string) {
    if (route === '/') {
        return path.join(distDir, 'index.html');
    }

    return path.join(distDir, route, 'index.html');
}

function ensureDir(filePath: string) {
    fs.mkdirSync(path.dirname(filePath), { recursive: true });
}

function getPageConfig(site: SiteConfig, route: string): PageConfig {
    const pages = site.pages;
    return pages[route] ?? pages['*'];
}

// ---------- SSR ----------
async function loadRenderer() {
    return await import(pathToFileURL(serverEntry).href);
}

function render(mod: any, route = '') {
    return mod.render(route);
}

// ---------- TEMPLATE HELPERS ----------
function injectTemplate(template: string, appHTML: string, title: string, metaTags: string) {
    return template
        .replace('<!--app-html-->', appHTML)
        .replace('<!--title-->', title)
        .replace('<!--meta-tags-->', metaTags);
}

function buildMetaTags(pageMeta: Required<PageMeta>) {
    return `
<link rel="canonical" href="${escapeHTML(pageMeta.url)}">
<meta name="robots" content="${escapeHTML(pageMeta.robots)}">
<meta name="theme-color" content="${escapeHTML(pageMeta.colour)}">
<meta name="description" content="${escapeHTML(pageMeta.description)}" />

<meta property="og:title" content="${escapeHTML(pageMeta.title)}" />
<meta property="og:description" content="${escapeHTML(pageMeta.description)}" />
<meta property="og:image" content="${escapeHTML(pageMeta.image)}" />
<meta property="og:url" content="${escapeHTML(pageMeta.url)}" />
<meta property="og:type" content="website" />
<meta property="og:site_name" content="${escapeHTML(pageMeta.site)}">
<meta property="og:locale" content="${escapeHTML(pageMeta.locale)}">
<meta property="og:image:width" content="1200" />
<meta property="og:image:height" content="630" />

<meta name="twitter:card" content="summary_large_image" />
<meta name="twitter:title" content="${escapeHTML(pageMeta.title)}" />
<meta name="twitter:description" content="${escapeHTML(pageMeta.description)}" />
<meta name="twitter:image" content="${escapeHTML(pageMeta.image)}" />
`;
}

async function minifyHTML(html: string) {
    return await minify(html, {
        collapseWhitespace: true,
        removeComments: true,
        removeRedundantAttributes: true,
        removeEmptyAttributes: true,
        minifyCSS: true,
        minifyJS: true,
    });
}

// ---------- BUILD TASKS ----------
function collectRoutes(site: SiteConfig): string[] {
    const routes: Set<string> = new Set();

    function normalise(route: string) {
        const normalised = (route === '/'
            ? '/'
            : `/${route}`
                .replaceAll(/\*/g, '/')
                .replaceAll(/\/+/g, '/')
        );
        routes.add(normalised);
        return normalised;
    }

    function walk(page: PageConfig, basePath = '') {
        for (const section of page.sections) {
            if (section.type === 'page') {
                for (const [slug, subPage] of Object.entries(section.pages)) {
                    const path = normalise(`${basePath}${slug}`);
                    walk(subPage, path);
                }
            }
        }
    }

    for (const [route, page] of Object.entries(site.pages)) {
        const normalised = normalise(route);
        walk(page, normalised);
    }

    return [...routes];
}

async function buildPages(mod: any, routes: string[], siteConfig: SiteConfig) {
    const templatePath = path.join(distDir, 'index.html');
    const template = readFile(templatePath);

    for (const route of routes) {
        const pageConfig = getPageConfig(siteConfig, route);

        const base = siteConfig.meta.url.replace(/\/+$/, '');
        const path = route === '/' ? '' : route;
        const url = `${base}${path}`;
        const pageMeta = {
            ...siteConfig.meta,
            ...pageConfig.meta,
            url,
        };

        const appHTML = render(mod, route);
        const metaTags = buildMetaTags(pageMeta);

        const html = injectTemplate(
            template,
            appHTML,
            pageMeta.title,
            metaTags
        );
        const minified = await minifyHTML(html);

        const outPath = routeToPath(route);
        ensureDir(outPath);

        writeFile(outPath, minified);
        console.log(`Built ${route}`);
    }
}

function buildSitemapURLs(routes: string[], siteMeta: PageMeta) {
    return routes.map(route => {
        const loc = route === '/'
            ? siteMeta.url
            : `${siteMeta.url}${route.replace(/^\//, '')}/`;

        return `
  <url>
    <loc>${loc}</loc>
    <lastmod>${buildDate}</lastmod>
  </url>`;
    }).join('');
}

function buildSitemap(routes: string[], siteMeta: PageMeta) {
    const file = 'sitemap.xml';
    const templatePath = path.join(publicDir, file);
    const template = readFile(templatePath);

    const urls = buildSitemapURLs(routes, siteMeta);

    const result = (template
        .replaceAll('<!--urls-->', urls)
    );

    writeFile(path.join(distDir, file), result);
    console.log('Built sitemap');
}

function buildRobots(siteMeta: Required<PageMeta>) {
    const file = 'robots.txt';
    const templatePath = path.join(publicDir, file);
    const template = readFile(templatePath);

    const result = template.replaceAll('<!--domain-->', siteMeta.url);

    writeFile(path.join(distDir, file), result);
    console.log('Built robots');
}

function buildSecurity(siteMeta: Required<PageMeta>) {
    const file = 'security.txt';
    const templatePath = path.join(publicDir, file);
    const template = readFile(templatePath);

    const result = template
        .replaceAll('<!--domain-->', siteMeta.url)
        .replaceAll('<!--email-->', siteMeta.email);

    writeFile(path.join(distDir, file), result);
    console.log('Built security');
}

// ---------- MAIN ----------
async function build() {
    const mod = await loadRenderer();
    const siteConfig = defaultSiteConfig;

    const routes = collectRoutes(siteConfig);

    await buildPages(mod, routes, siteConfig);
    buildSitemap(routes, siteConfig.meta);
    buildRobots(siteConfig.meta);
    buildSecurity(siteConfig.meta);

    postClean();
}

function postClean() {
    const tempDir = path.join(distDir, 'ssr');
    if (fs.existsSync(tempDir)) {
        fs.rmSync(tempDir, { recursive: true, force: true });
    }
}

await build();
