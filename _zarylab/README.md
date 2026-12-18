# The ALiF Standard at Zary Lab

Production site at [alifstandard.zarylab.net](https://alifstandard.zarylab.net/). The source of the Standard is still the Markdown and YAML in the parent repository. The build reuses those documents, keeps the five component definitions and reads all 48 descriptors from their original tables. Update the source documents when revising content.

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

## Reversibility

The GitHub Pages site at `ecosystem.alif.nexus` still uses its original CNAME and content. Its shared include redirects the browser in production to the equivalent path, including query and fragment. A fallback for visitors who disable scripts uses the page path only. The include also emits canonical links. Removing its redirect condition while retaining item metadata restores the previous pages. This is a browser redirect, so an HTTP-only client still sees the GitHub Pages response.

Keep the temporary `alif.university` redirect separate in Cloudflare. Remove the old-domain redirects before retiring the new hostname. Test both old home pages and a nested competency link after every routing change.
