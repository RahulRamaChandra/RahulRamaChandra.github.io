# Rahul Rama Chandran

Personal site for [rahul-ramachandran.com](https://rahul-ramachandran.com). It is a static [Astro](https://astro.build) site: pages are plain HTML at build time, and GitHub Actions publishes the `dist` folder with GitHub Pages.

Profile, experience, education, certifications, skills, and project cards all live in one file:

[`src/data/profile.json`](src/data/profile.json)

## Colour

The palette is the block of variables at the top of [`src/styles/global.css`](src/styles/global.css): `--surface`, `--primary`, `--text`, `--muted`, `--border`, `--accent`, and `--accent-text`. Change those values to restyle the site. The current accent `#4CAF50` is the green from the candlestick reference. `--accent-text` is a darker shade of that green so links stay readable on white.

## Edit the site

Change `src/data/profile.json`, then rebuild. You do not need to touch the page templates for ordinary updates.

| Field | What it does |
| --- | --- |
| `name`, `role`, `tagline`, `location` | Hero text |
| `about` | Paragraphs in the About section. Remove a paragraph by deleting it. An empty array hides About. |
| `facts` | The short list beside About |
| `email` | Contact address. Leave `""` to hide every email link. |
| `github`, `linkedin` | Profile links. Leave `""` to hide that link. |
| `focus` | Text skills with no logo (architecture, responsible AI, GDPR, and so on) |
| `skills` | Logo grid. `logo` is a path under `public/`, such as `/icons/python.svg`. Leave `logo` as `""` for a text-only chip. |
| `experience` | Jobs, grouped by organisation. Each role has `title`, `start`, `end`, `location`, `highlights`, and optional `links`. |
| `education` | Schools. `credential` is the degree line. |
| `certifications` | `featured: true` makes a large card. Others are a compact list. |
| `projects` | `featured: true` is a card. The rest are the shorter list. `url` is the main link. `links` are extra links. |
| `seo.title`, `seo.description` | Browser title, meta description, and social cards |

Dates are `YYYY-MM` (for example `2026-08`) or a year (`2018`). An empty `end` renders as Present.

### Hide something

- Delete the entry, or set `"placeholder": true` on a role, school, certification, skill, or project. Placeholder entries are left out of the page.
- If every entry in a section is removed or marked placeholder, that section and its navigation link disappear.

### Logos

Skill marks are self-hosted SVG files in [`public/icons/`](public/icons/). Drop in a new SVG and point `logo` at it.

Certification and issuer marks:

| File | Use |
| --- | --- |
| `/logos/microsoft-certified-associate.svg` | Official Microsoft Certified Associate badge (Azure AI Engineer Associate) |
| `/logos/issuers/claude.svg` | Claude mark (Anthropic) |
| `/logos/issuers/anthropic.svg` | Anthropic wordmark |
| `/icons/microsoft-fabric.svg` | Microsoft Fabric product icon |
| `/icons/azure.svg` | Azure logo, also used for Azure AI Foundry credentials |
| `/logos/issuers/microsoft.svg` | Microsoft logo |
| `/logos/issuers/aws.svg` | AWS logo |
| `/logos/issuers/google.svg` | Google logo |
| `/logos/issuers/ibm.svg` | IBM logo |
| `/logos/issuers/coursera.svg` | Coursera logo |

On a certification, set `logo` to one of those paths, or to a Credly badge image URL (`https://images.credly.com/...`). Set `credentialUrl` when you have a public credential link, and `issued` as `YYYY-MM` when you want a date. Leave both as `""` if you do not have them. Logos are trademarks of their owners and are used here only to identify the skill or issuer.

Icon sources: [Simple Icons](https://simpleicons.org) (CC0) for most technology marks, including the Power BI mark; [Devicon](https://github.com/devicons/devicon) v2.16.0 (MIT) for Azure; the Microsoft Learn associate badge from Microsoft’s certification media; the Microsoft Fabric icon from Microsoft’s `@fabric-msft/svg-icons` set.

### Run it locally

```bash
npm install
npm run dev
```

Open the URL Astro prints (usually http://localhost:4321). `npm run build` writes the site to `dist/`. `npm run preview` serves that folder.

## Deploy

The site is built and deployed by [`.github/workflows/pages.yml`](.github/workflows/pages.yml) on every push to `main`, using `actions/upload-pages-artifact` and `actions/deploy-pages`. The published files include a `CNAME` of `rahul-ramachandran.com`, which is what GitHub Pages reads as the custom domain.

This is a build-and-deploy setup, not a no-build branch deploy. The Pages source has to be **GitHub Actions**.

### What to set in the repository

1. **Settings → Pages → Build and deployment → Source:** GitHub Actions.
2. **Custom domain:** `rahul-ramachandran.com`. Saving this should match the `CNAME` file. Leave the domain as the apex, not `www`.
3. After DNS has propagated, turn on **Enforce HTTPS**.

GitHub Pages redirects `www.rahul-ramachandran.com` to the apex once both hostnames resolve and the Pages custom domain is the apex.

### DNS at the registrar

Apex (`rahul-ramachandran.com`):

| Type | Host | Value |
| --- | --- | --- |
| A | `@` | `185.199.108.153` |
| A | `@` | `185.199.109.153` |
| A | `@` | `185.199.110.153` |
| A | `@` | `185.199.111.153` |

Optional IPv6:

| Type | Host | Value |
| --- | --- | --- |
| AAAA | `@` | `2606:50c0:8000::153` |
| AAAA | `@` | `2606:50c0:8001::153` |
| AAAA | `@` | `2606:50c0:8002::153` |
| AAAA | `@` | `2606:50c0:8003::153` |

`www`:

| Type | Host | Value |
| --- | --- | --- |
| CNAME | `www` | `RahulRamaChandra.github.io` |

Remove any other A, AAAA, or CNAME records on the apex or `www` that point somewhere else, or they will fight these.
