# Ọpọlọ Méjì website

Landing and download site for Ọpọlọ Méjì, built with React + Vite and styled from `../OpoloMeji-Brand-Kit/brand-guidelines.html`.

```bash
npm install
npm run dev      # local dev server
npm run build    # production build in dist/
```

## Where to edit

- `src/config.js`: version, release date, download URLs, CLI install command. Downloads point at the latest release of [opolomeji/opolomeji](https://github.com/opolomeji/opolomeji/releases).
- `public/install.sh`: the script behind `curl -fsSL https://opolomeji.github.io/install.sh | sh`. It installs from the same releases.
- `src/main.js`: the only JavaScript visitors download. It picks their OS for the download button, marks "Your system", runs the Copy button and starts the router.
- `src/routes.js`: the site's URLs. `/`, `/features`, `/name` and `/download` are the home page at each section, each with its own title and description; `/language-transcribe` is its own page; old URLs that 404.html sends on.
- `src/router.js`: moves between those URLs without reloading (see "Routes" below).
- `src/pages/LanguageTranscribe.jsx`: the Language Transcribe guide at `/language-transcribe` (programming in Yoruba, Hausa, Igbo, Chinese or Russian). Its word list (`src/data/transcribe-words.js`) and examples (`src/data/transcribe-examples.js`) come from the IDE's transcriber; see the comments at the top of each file. The old `/language-transcribe/` and `/typescript/` URLs are sent on to it.
- `src/pages/NotFound.jsx`: the page GitHub Pages shows for a missing URL (`404.html`).
- `src/components/`: page sections (Header, Hero, EditorPreview, Features, Name, Download, Footer).
- `src/styles.css`: brand colours are CSS variables at the top (Òru, Òru Indigo, Ọsàn, Omi, Ẹfun).
- `public/`: favicons, web manifest and Open Graph image copied from the brand kit.
- `src/fonts/`: self-hosted Inter and JetBrains Mono, declared in `src/fonts.css`.

## How the page is built

The components are React, but React never reaches the browser. `npm run build` renders them to static HTML (`src/entry-server.jsx`, then `scripts/prerender.js`), inlines the CSS and `src/main.js` into each page, and preloads the main font. The whole page arrives in one ~15 kB gzipped request; fonts follow, and only the subsets the text uses are fetched. `npm run dev` renders the same way.

### Routes

Every URL is a real HTML file, so a reload, a link opened in a new tab or a search engine gets the whole page. GitHub Pages serves `features.html` at `/features`. `scripts/prerender.js` writes `features.html`, `name.html` and `download.html` as copies of the home page with their own title, description and canonical URL, and the router scrolls to the section when one opens.

In the browser, `src/router.js` handles clicks on the site's own links like a single-page app. A section of the page already shown scrolls into view and the address changes. Another page is fetched (as soon as the pointer is on its link) and swapped in, with no reload. Back and forward work, and while the home page scrolls the address and the nav follow the section in view. Links to `#ids` within a page (the Language Transcribe contents) are left to the browser.

### Adding a page

Each page is an HTML file whose `<div id="root" data-page="NAME">` holds `<!--app:NAME-->`, like `language-transcribe.html`. Add the file to `build.rollupOptions.input` in `vite.config.js`, its component to `pages` in `src/entry-server.jsx`, and its path to `pages` in `src/routes.js`. A new home section needs only an entry in `sections` in `src/routes.js` and its `id` on the section's element.

Because the page is static, components can't use state or effects (`useState`, `useEffect`, event handlers): put any behaviour in `src/main.js` (its `setup` runs again on each page the router swaps in) and mark the elements it needs with `data-` attributes.

## Releases

Releases are built by the **Release** workflow in the private source repo, [Artesian-Lab/alcatrace-ide](https://github.com/Artesian-Lab/alcatrace-ide) (`.github/workflows/release.yml`). Pushing a tag like `v0.1.0` there builds `golem-ide`, ships it as the program `opolo-meji`, and publishes these files to the public repo [opolomeji/opolomeji](https://github.com/opolomeji/opolomeji/releases):

| File | Contents | Used by |
|---|---|---|
| `opolomeji-macos-arm64.pkg`, `opolomeji-macos-x64.pkg` | Installer that puts `Ọpọlọ Méjì.app` in `/Applications` | macOS links |
| `opolomeji-macos-arm64.tar.gz`, `opolomeji-macos-x64.tar.gz` | `Ọpọlọ Méjì.app` | install.sh |
| `opolomeji-linux-x64.tar.gz`, `opolomeji-linux-arm64.tar.gz` | `opolo-meji` | install.sh, Linux links |
| `OpoloMeji-win-x64.zip` | `opolo-meji.exe` | Windows link |

Each file has a matching `.sha256`, which install.sh checks. On macOS, install.sh copies the app to `/Applications` and adds an `opolo-meji` command that opens it. On Linux, `opolo-meji` is installed to `~/.local/bin`. If you rename a file, change it in the workflow, `src/config.js` and `public/install.sh` together.

Update `release.version` and `release.date` in `src/config.js` when you cut a release. Set `release.hasLanguageTranscribe` to `true` once a release includes Language Transcribe; until then its page says the feature arrives in the next release.

## Deploying to GitHub Pages

`.github/workflows/deploy.yml` builds the site and publishes it on every push to `main` (or when you run it by hand from the Actions tab). Without a custom domain, the URL follows the repository name:

| Repository | Site URL |
|---|---|
| `opolomeji/opolomeji.github.io` | `https://opolomeji.github.io/` |
| `twobrains/twobrains.github.io` | `https://twobrains.github.io/` |
| `<you>/opolomeji-website` | `https://<you>.github.io/opolomeji-website/` |

### One domain

1. Create the GitHub account or organization (`opolomeji` or `twobrains`) if it does not exist yet.
2. Create a public repository in it named exactly `<name>.github.io`.
3. Push this folder to that repository's `main` branch:
   ```bash
   git init -b main
   git add .
   git commit -m "Initial site"
   git remote add origin https://github.com/opolomeji/opolomeji.github.io.git
   git push -u origin main
   ```
4. In the repository, go to **Settings → Pages** and set **Source** to **GitHub Actions**. The first run publishes the site.

### Both domains

Set up the primary domain as above (for example `opolomeji/opolomeji.github.io`). Then:

1. Create the second repository (for example `twobrains/twobrains.github.io`). It can be empty.
2. Create a fine-grained personal access token with **Contents: Read and write** on that second repository only.
3. In the **primary** repository, under **Settings → Secrets and variables → Actions**:
   - add the variable `MIRROR_REPO` = `twobrains/twobrains.github.io`
   - add the secret `MIRROR_DEPLOY_TOKEN` = the token
4. Push to `main`. The workflow also builds a copy for the second domain and pushes it to that repository's `gh-pages` branch.
5. In the **second** repository, go to **Settings → Pages** and set **Source** to **Deploy from a branch**, then choose `gh-pages` / `(root)`.

The copy on the second domain carries a `<link rel="canonical">` pointing at the primary domain, so search engines don't treat it as a duplicate.

### Custom domain (opolomeji.dev)

The live site is `opolomeji/opolomeji.github.io`, served at `https://opolomeji.github.io/` until a custom domain is set. The workflow reads the domain from the Pages settings, so no code change is needed.

1. Register `opolomeji.dev`. `.dev` domains are HTTPS-only, which GitHub Pages handles.
2. Optional but recommended: verify the domain for the `opolomeji` organization under **Organization settings → Pages → Add a domain**. This stops other accounts from claiming it. It asks you to add a TXT record.
3. At your DNS provider, add these records:

   | Type | Name | Value |
   |---|---|---|
   | A | `@` | `185.199.108.153` |
   | A | `@` | `185.199.109.153` |
   | A | `@` | `185.199.110.153` |
   | A | `@` | `185.199.111.153` |
   | AAAA | `@` | `2606:50c0:8000::153` |
   | AAAA | `@` | `2606:50c0:8001::153` |
   | AAAA | `@` | `2606:50c0:8002::153` |
   | AAAA | `@` | `2606:50c0:8003::153` |
   | CNAME | `www` | `opolomeji.github.io` |

4. Once `dig +short opolomeji.dev` returns the addresses above, attach the domain and redeploy:
   ```bash
   gh api -X PUT repos/opolomeji/opolomeji.github.io/pages -f cname=opolomeji.dev
   gh workflow run deploy.yml -R opolomeji/opolomeji.github.io
   ```
   Then tick **Enforce HTTPS** under **Settings → Pages** when the certificate is ready (it can take up to an hour).

Set the custom domain only after DNS points at GitHub. Otherwise `opolomeji.github.io` redirects to a domain that doesn't resolve yet.

### Building by hand

```bash
BASE_PATH=/ SITE_URL=https://opolomeji.github.io npm run build
```

`BASE_PATH` defaults to `/`. `SITE_URL` makes the Open Graph image URL absolute and adds a canonical link. `CANONICAL_URL` overrides the canonical link.
