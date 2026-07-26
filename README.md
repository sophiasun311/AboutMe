# AboutMe — Personal Site

GitHub: [sophiasun311/AboutMe](https://github.com/sophiasun311/AboutMe)  
Live: [aboutme-sophiasun311-6991s-projects.vercel.app](https://aboutme-sophiasun311-6991s-projects.vercel.app)

Static portfolio site styled to match the [2026 résumé](./Sophia-Young-Resume-2026.pdf): Playfair Display headings, Lato body copy, sage accent (`#bdd5d7`), and a two-column layout.

## Deploy on Vercel

This repo is linked to the Vercel project **aboutme** (matches GitHub **AboutMe**). Pushes to `main` deploy automatically once the [Vercel GitHub App](https://github.com/apps/vercel) has access to this repository (GitHub → Settings → Integrations → Vercel → configure → select **AboutMe**).

Manual deploy from the repo root:

```bash
npx vercel deploy --prod
```

## Local preview

Any static file server works, for example:

```bash
python3 -m http.server 8080
```

Then open `http://localhost:8080`.

## Structure

| Path | Purpose |
|------|---------|
| `index.html` | Single-page site |
| `css/styles.css` | Layout and theme |
| `photo.png` | Headshot (from résumé) |
| `Sophia-Young-Resume-2026.pdf` | Downloadable résumé |
| `robots.txt` | Asks crawlers not to index the site |
| `vercel.json` | Security headers, caching, Vercel config |

## Privacy & crawlers

This site is meant to be **shared by link**, not discovered in search.

- `robots.txt` disallows all crawlers (plus common AI bots).
- Every page sends `noindex` via `<meta name="robots">` and the `X-Robots-Tag` header in `vercel.json`.
- Security headers (e.g. `X-Frame-Options`, `nosniff`) reduce some abuse; they do **not** block determined bots.

If the URL was ever public to Google, use [Search Console](https://search.google.com/search-console) to request removal. For stronger bot filtering without a login wall, consider putting the domain behind [Cloudflare](https://www.cloudflare.com/) (free tier) or Vercel Firewall on a paid plan.
