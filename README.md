# Sophia Sun Young — Personal Site

Static portfolio site styled to match the [2026 résumé](./Sophia-Young-Resume-2026.pdf): Playfair Display headings, Lato body copy, sage accent (`#bdd5d7`), and a two-column layout.

## Deploy on Vercel

1. Push this repository to GitHub (or connect your existing remote).
2. In [Vercel](https://vercel.com/new), import the repo.
3. Leave **Framework Preset** as **Other** (no build step).
4. **Root Directory**: `.` (repository root).
5. Deploy.

The site is served from `index.html` at the repo root; assets include `photo.png`, the résumé PDF, and `css/styles.css`.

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
