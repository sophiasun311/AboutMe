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
| `vercel.json` | Vercel static config |
