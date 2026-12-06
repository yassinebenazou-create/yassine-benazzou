# FR / EN Route Map

Baseline commit: `45c5cbb75af4a3d55810b1784eb935867b57ca75`
Implementation branch: `feat/geo-language-seo`

English remains on its existing public URLs. French equivalents use the `/fr/` prefix. The project currently has complete French copy for the home, service, project, contact, quote estimator, and process experiences through its translation dictionaries and localized data. The French-only blog and local landing pages remain French-only and move to `/fr/` URLs. Their current unprefixed URLs will permanently redirect to the corresponding French URL.

| Existing route | Language/content now | English route after change | French route after change | Notes |
| --- | --- | --- | --- | --- |
| `/` | English + FR dictionary | `/` | `/fr/` | Home sections and FAQ data have EN/FR content. |
| `/a-propos` | English | `/a-propos` | — | Dedicated page has no reviewed full-page French translation; switcher falls back to `/fr/`. |
| `/services` | EN + FR | `/services` | `/fr/services` | Existing services data and archive view include both languages. |
| `/services/[slug]` | EN + FR | `/services/[slug]` | `/fr/services/[slug]` | Existing service records have localized copy. |
| `/realisations` | EN + FR | `/realisations` | `/fr/realisations` | Existing project records have localized archive copy. |
| `/realisations/[slug]` | EN + FR | `/realisations/[slug]` | `/fr/realisations/[slug]` | Existing case-study records include French summaries, needs, solutions, features, and deliverables. |
| `/contact` | EN + FR | `/contact` | `/fr/contact` | Contact view and form labels have translations. |
| `/devis` | EN + FR | `/devis` | `/fr/devis` | Estimator and FAQ data have EN/FR content. |
| `/process` | EN + FR | `/process` | `/fr/process` | Process view has EN/FR copy. |
| `/tarifs` | English | `/tarifs` | — | Pricing page and plan copy are English-only; switcher falls back to `/fr/`. |
| `/blog` | French | — | `/fr/blog` | French archive/articles only. Existing URL redirects to the canonical French route. |
| `/blog/[slug]` | French | — | `/fr/blog/[slug]` | French article data only. Existing URL redirects to the canonical French article. |
| `/creation-site-web-maroc` | French | — | `/fr/creation-site-web-maroc` | Existing localized landing page moves under `/fr/`; old URL redirects. |
| `/creation-site-web-france` | French | — | `/fr/creation-site-web-france` | Existing localized landing page moves under `/fr/`; old URL redirects. |
| `/creation-site-web-el-jadida` | French | — | `/fr/creation-site-web-el-jadida` | Existing localized landing page moves under `/fr/`; old URL redirects. |
| `/creation-site-web-casablanca` | French | — | `/fr/creation-site-web-casablanca` | Existing localized landing page moves under `/fr/`; old URL redirects. |
| `/creation-site-web-agadir` | French | — | `/fr/creation-site-web-agadir` | Existing localized landing page moves under `/fr/`; old URL redirects. |
| `/api/contact` | API endpoint | `/api/contact` | — | Non-indexable API route; unchanged. |

The route map intentionally does not add `/fr/a-propos` or `/fr/tarifs`: existing records do not contain full, reviewed translations for those pages. Unsupported French routes return 404, and the language switcher falls back to `/fr/` when a direct equivalent is unavailable.

## Validation

Run `npm run build`, then `npm run validate:i18n`. The validation script starts the production build on an available local port and checks every sitemap URL and internal page link, rendered language, unique metadata, canonical and hreflang values, redirects, unsupported French routes, and language switching.
