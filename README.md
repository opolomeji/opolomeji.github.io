# Ọpọlọ Méjì website

Landing and download site for Ọpọlọ Méjì, built with React + Vite and styled from `../OpoloMeji-Brand-Kit/brand-guidelines.html`.

```bash
npm install
npm run dev      # local dev server
npm run build    # production build in dist/
```

## Where to edit

- `src/config.js`: version, release date, download URLs, CLI install command. **The download links are placeholders**: point them at your real release files.
- `src/components/`: page sections (Header, Hero, EditorPreview, Features, Name, Download, Footer).
- `src/styles.css`: brand colours are CSS variables at the top (Òru, Òru Indigo, Ọsàn, Omi, Ẹfun).
- `public/`: favicons, web manifest and Open Graph image copied from the brand kit.

## Deploying to GitHub Pages

`.github/workflows/deploy.yml` builds the site and publishes it on every push to `main` (or when you run it by hand from the Actions tab). It works out the URL from the repository name:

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

The live site is `Artesian-Lab/opolomeji`, served at `https://artesian-lab.github.io/opolomeji/` until a custom domain is set. The workflow reads the domain from the Pages settings, so no code change is needed.

1. Register `opolomeji.dev`. `.dev` domains are HTTPS-only, which GitHub Pages handles.
2. Optional but recommended: verify the domain for the `Artesian-Lab` organization under **Organization settings → Pages → Add a domain**. This stops other accounts from claiming it. It asks you to add a TXT record.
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
   | CNAME | `www` | `artesian-lab.github.io` |

4. Once `dig +short opolomeji.dev` returns the addresses above, attach the domain and redeploy:
   ```bash
   gh api -X PUT repos/Artesian-Lab/opolomeji/pages -f cname=opolomeji.dev
   gh workflow run deploy.yml -R Artesian-Lab/opolomeji
   ```
   Then tick **Enforce HTTPS** under **Settings → Pages** when the certificate is ready (it can take up to an hour).

Set the custom domain only after DNS points at GitHub. Otherwise `artesian-lab.github.io/opolomeji/` redirects to a domain that doesn't resolve yet.

### Building by hand

```bash
BASE_PATH=/ SITE_URL=https://opolomeji.github.io npm run build
```

`BASE_PATH` defaults to `/`. `SITE_URL` makes the Open Graph image URL absolute and adds a canonical link. `CANONICAL_URL` overrides the canonical link.
