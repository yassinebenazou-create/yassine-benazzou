# EN / FR / AR Route Map

Implementation branch: `seo/complete-seo-fixes`

English remains on its existing public URLs. French routes retain the `/fr/` prefix, and Modern Standard Arabic routes use `/ar/` with right-to-left layout. Existing English and French URLs are unchanged. Arabic pages have separate translated copy and self-referencing canonicals.

| Route family | English | French | Arabic |
| --- | --- | --- | --- |
| Home | `/` | `/fr/` | `/ar/` |
| Services archive and six details | `/services[/slug]` | `/fr/services[/slug]` | `/ar/services[/slug]` |
| Portfolio archive and eleven case studies | `/realisations[/slug]` | `/fr/realisations[/slug]` | `/ar/realisations[/slug]` |
| About | `/a-propos` | — | `/ar/a-propos` |
| Contact | `/contact` | `/fr/contact` | `/ar/contact` |
| Pricing | `/tarifs` | — | `/ar/tarifs` |
| Budget estimator | `/devis` | `/fr/devis` | `/ar/devis` |
| Process | `/process` | `/fr/process` | `/ar/process` |
| Blog archive and seven articles | — | `/fr/blog[/slug]` | `/ar/blog[/slug]` |
| Local service pages | — | `/fr/creation-site-web-*` | `/ar/creation-site-web-*` |
| Contact API | `/api/contact` | — | — |

The local pages cover Morocco, France, El Jadida, Casablanca, and Agadir. Arabic landing pages are counterparts of these existing pages, not new city pages. Pages without a translated counterpart link to the available locale and use `x-default` to point to English home. Hreflang only advertises actual translated equivalents and is reciprocal between those equivalents.

Arabic content is maintained in `src/data/arabic-content.ts`; Arabic route rendering and metadata use the `(ar)/ar` route group. The route catalog also supplies Arabic sitemap entries so the sitemap does not list unimplemented translations. Arabic quote estimates reuse the existing project estimate calculations and are explicitly presented as indicative.

## Validation

Run `npm run build`, then `npm run validate:i18n`. The production-server validator checks sitemap URLs, rendered language and RTL direction, unique metadata, canonical and reciprocal hreflang values, internal links, JSON-LD, unsupported routes, redirects, and language switching. Public Google indexing and Core Web Vitals still require Search Console and PageSpeed/CrUX access after deployment.
