# goblins-wagons

### Scripts
```sh
$ bunx wrangler d1 migrations apply goblin-wagons
```

# razzula.github.io/site-template

## Template & Upstream Model (For Client Repositories)

This codebase is designed to act as a maintained upstream template for freelance client websites.

If you are viewing this README inside a client repository, this project was originally derived from [`Razzula/site-template`](https://github.com/Razzula/site-template) and should retain it as an `upstream` remote. Structural, architectural, performance, and SEO improvements are made in the upstream template and can be merged forward.

Recommended update workflow:

```bash
$ git remote add upstream git@github.com:Razzula/site-template.git
$ git fetch upstream
$ git merge upstream/main
```

Client repositories should:

- Modify configuration and content only  
- Avoid altering shared layout or core structural logic where possible  
- Keep custom functionality isolated and minimal  

The goal is to allow long-term maintainability while keeping client-specific divergence controlled and predictable.

### Scripts

```sh
$ bun run install
```
```sh
$ bun run dev
```
```sh
$ bun run build
```
```sh
$ bun run preview
```

### Technical Notes

This project builds to a fully static site using Vite with an SSR entry and a prerender step. During `build`, the application is rendered server-side, injected into the HTML template, and emitted as static files in `dist`.

The prerender process injects metadata at build time (title, description, canonical URL, theme colour, Open Graph and Twitter tags), and generates SEO artefacts including `sitemap.xml` and `robots.txt`.

The final output consists entirely of static HTML, CSS, JavaScript, and search metadata, suitable for deployment to static hosting (e.g. GitHub Pages) with no runtime server required.

---

© 2026 Jack Gillespie
