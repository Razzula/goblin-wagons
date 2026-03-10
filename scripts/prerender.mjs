import fs from 'node:fs'
import path from 'node:path'
import { pathToFileURL } from 'node:url'
import { minify } from 'html-minifier-terser'

function escapeHtml(value) {
    return value
        .replace(/&/g, '&amp;')
        .replace(/"/g, '&quot;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;');
}

const distDir = path.resolve('dist');
const publicDir = path.resolve('public');

const metaPath = path.resolve('./src/config/meta.json');
const meta = JSON.parse(fs.readFileSync(metaPath, 'utf8'));

const buildDate = new Date().toISOString().slice(0, 10);

// --- INDEX ---
const templatePath = path.join(distDir, 'index.html');
const serverEntry = path.join(distDir, 'ssr', 'entry-server.js');

const indexTemplate = fs.readFileSync(templatePath, 'utf8');
const mod = await import(pathToFileURL(serverEntry));
const appHTML = mod.render();

const metaTags = `
<link rel="canonical" href="${escapeHtml(meta.url)}">
<meta name="robots" content="${escapeHtml(meta.robots)}">
<meta name="theme-color" content="${escapeHtml(meta.colour)}">
<meta name="description" content="${escapeHtml(meta.description)}" />

<meta property="og:title" content="${escapeHtml(meta.title)}" />
<meta property="og:description" content="${escapeHtml(meta.description)}" />
<meta property="og:image" content="${escapeHtml(meta.image)}" />
<meta property="og:url" content="${escapeHtml(meta.url)}" />
<meta property="og:type" content="website" />
<meta property="og:site_name" content="${escapeHtml(meta.site)}">
<meta property="og:locale" content="${escapeHtml(meta.locale)}">
<meta property="og:image:width" content="1200" />
<meta property="og:image:height" content="630" />

<meta name="twitter:card" content="summary_large_image" />
<meta name="twitter:title" content="${escapeHtml(meta.title)}" />
<meta name="twitter:description" content="${escapeHtml(meta.description)}" />
<meta name="twitter:image" content="${escapeHtml(meta.image)}" />
`;

let html = indexTemplate;
html = html.replace('<!--app-html-->', appHTML);
console.log('Injected App');
html = html.replace('<!--title-->', meta.title);
console.log('Injected title');
html = html.replace('<!--meta-tags-->', metaTags);
console.log('Injected meta');

const minified = await minify(html, {
    collapseWhitespace: true,
    removeComments: true,
    removeRedundantAttributes: true,
    removeEmptyAttributes: true,
    minifyCSS: true,
    minifyJS: true,
});
console.log('Minified index');

fs.writeFileSync(templatePath, minified);
console.log('Saved index');

// --- SITEMAP ---
const sitemapTemplate = fs.readFileSync(
    path.join(publicDir, 'sitemap.xml'),
    'utf8',
);

const sitemap = sitemapTemplate
    .replace('<!--domain-->', meta.url)
    .replace('<!--build-time-->', buildDate);
fs.writeFileSync(path.join(distDir, 'sitemap.xml'), sitemap, 'utf8');
console.log('Generated sitemap');

// --- ROBOTS ---
const robotsTemplate = fs.readFileSync(
    path.join(publicDir, 'robots.txt'),
    'utf8',
);

const robots = robotsTemplate
    .replace('<!--domain-->', meta.url);
fs.writeFileSync(path.join(distDir, 'robots.txt'), robots, 'utf8');
console.log('Generated robots');

// --- SECURITY ---
const securityTemplate = fs.readFileSync(
    path.join(publicDir, 'security.txt'),
    'utf8',
);

const security = securityTemplate
    .replace('<!--domain-->', meta.url)
    .replace('<!--email-->', meta.email);
fs.writeFileSync(path.join(distDir, 'security.txt'), security, 'utf8');
console.log('Generated security');
