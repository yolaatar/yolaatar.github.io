# yolaatar.github.io

Personal site: Astro, static, hosted on GitHub Pages. All text lives in `src/data/` and `src/content/`, so you should rarely need to open a component.

## Run it

Needs Node 22.23.4 or newer.

```sh
npm install
npm run dev          # http://localhost:4321, updates as you type
npm run build        # production build into dist/
npm run preview      # serve dist/ locally
npm run todos        # list every placeholder left to fill in
npm run prep-images  # shrink images and strip their metadata
```

**Placeholders.** A value starting with `TODO(youssef)` shows as a yellow note in `npm run dev` and is left out of the live site. Links with an empty `url` are hidden.

## Edit it

| To change | Open |
|---|---|
| Name, tagline, photo, bio, things I like, labels | `src/data/site.yaml` |
| Social links and email | `src/data/links.yaml` |
| Timeline | `src/data/path.yaml` |
| Papers | `src/data/publications.yaml` |
| News | `src/data/news.yaml` |
| CV buttons | `src/data/cv.yaml` |
| Projects | `src/content/portfolio/*.md` |
| Drawings | `src/content/portfolio/drawings/` and `src/data/drawings.yaml` |
| Colours, fonts, spacing | `src/styles/tokens.css` |

**Before committing any photo, run `npm run prep-images`.** The repo is public, and phone photos contain the GPS position they were taken at.

### Photo

Put it in `src/assets/profile/` and set `hero.photo` in `site.yaml` to its filename. Use a square picture, since it is shown in a circle. `hero.hoverPhoto` is the second picture that appears on hover; a click brings the first one back.

### Project

1. Copy `src/content/portfolio/template-1.md`. The filename becomes the URL: `my-thing.md` gives `/portfolio/my-thing/`.
2. Fill in the top block and remove `draft: true`.
3. For a cover, put an image in `src/assets/covers/` and uncomment the `cover` lines. Without one, a doodle is drawn.

### Drawings

1. Drop the image (JPG, PNG or WebP, any shape) in `src/content/portfolio/drawings/`.
2. Run `npm run prep-images`.
3. Optional: add a title, description, date and medium in `src/data/drawings.yaml`.

The placeholder tiles disappear once there is one real drawing.

### Publication

Copy a block in `publications.yaml`. Mark yourself with `me: true`. Teaser figures go in `src/assets/publications/`. For BibTeX, indent the entry under `bibtex: |`:

```yaml
  bibtex: |
    @inproceedings{key,
      title = {...},
    }
```

### Timeline

Copy a block in `path.yaml`, newest first. Each step is a fibre: `colors` fills its ring, and `logo` is a one-colour SVG from `src/assets/logos/` (initials are used without one).

### CVs

Put the PDFs in `public/cv/` using the filenames listed in `cv.yaml`. A button stays disabled until its file exists. Check that the PDFs do not contain your address or phone number.

### Links

Edit `links.yaml`. The email is stored scrambled, so bots cannot read it on the site or in this repo. To change it, run `npm run hide-email -- you@example.com` and paste the result.

### Share image

`public/og.png` is the preview shown when the site is shared. Replace it with any 1200 by 630 image.

### French version, later

Translated data goes in `src/data/fr/`, with the same filenames. `read()` in `src/lib/data.ts` already accepts a language. What remains is passing it from a `src/pages/fr/` folder.

## Deploy

One-time setup: create a public GitHub repo named `yolaatar.github.io`, then in **Settings > Pages**, set **Source** to **GitHub Actions**.

After that, every push to `main` deploys. Progress is in the Actions tab.

## Custom domain, later

1. At your domain registrar, add the DNS records:
   - for `www.example.com`: a `CNAME` record pointing to `yolaatar.github.io`
   - for `example.com`: four `A` records pointing to `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
2. In **Settings > Pages > Custom domain**, enter the domain, and tick **Enforce HTTPS** once it is available.
3. Change `site` in `astro.config.mjs` and the sitemap URL in `public/robots.txt`.
4. Add a file `public/CNAME` containing only the domain name.
