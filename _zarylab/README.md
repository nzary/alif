# The ALiF Standard at Zary Lab

ALiF Standard v2.0 is the stable edition. Production site at [alifstandard.zarylab.net](https://alifstandard.zarylab.net/). The source of the Standard is still the Markdown and YAML in the parent repository. The build reuses those documents, keeps the five component definitions and reads all 48 descriptors from their original tables. Update the source documents when revising content.

## Build and review

Use Node 22.19 or newer. From this directory run

```sh
npm ci
npm run build
npm test
python3 -m http.server 4294 --bind 127.0.0.1 --directory dist
```

Check the home page, the role pathways, the map and [a shared skill](http://127.0.0.1:4294/?skill=dat-4&level=3#competencies) at both desktop and phone widths. The map uses the original section fragments. Pages remain readable without JavaScript. Self-assessment is a separate site. Do not enable downloads or release instrument items without a confirmed licence. The consultation page gives the published dates and has no submission form.

## Release

The Cloudflare Pages direct upload project is `alifstandard-zarylab`. Deploy only the contents of `dist/` at the root of the ZIP, including `_headers`. Verify title, styles, deep links, the sitemap and HTTPS on the custom domain after deployment. The repository uses an underscore directory to exclude build inputs from the legacy Jekyll site. The locally hosted Newsreader and Inter fonts are distributed under the accompanying OFL files.

## Temporary redirects

Both former hostnames use HTTP 302 redirects to the same path on `https://alifstandard.zarylab.net`. Check the homepage and a nested link such as `/standard/components/dat/?level=3#main-content` after a change. Check both the HTTP Location header and the final address in a browser.

- `alif.university` uses a Cloudflare Single Redirect for the exact hostname. Disable that rule to restore the previous site.
- `ecosystem.alif.nexus` uses the separate Cloudflare Pages project `alif-ecosystem-redirect`. Deploy **only** the contents of `redirect/` to this project. The wildcard in its `_redirects` file would cause a loop on the Standard site. DNS for this host is a CNAME at Porkbun. Keep the GitHub Pages custom domain in place for rollback.

To move the ecosystem host back to GitHub Pages, first confirm that Pages still serves HTTPS for it. Restore the `ecosystem` CNAME to `nzary.github.io` (TTL 600) and wait for DNS caches to expire before detaching the Cloudflare hostname. The GitHub Pages include still forwards visitors in their browser. To display the legacy site instead, remove the redirect condition in `_includes/zarylab-redirect.html` while retaining item metadata. Remove both redirects before retiring the destination.
