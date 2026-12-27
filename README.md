# syedahmedhaidershah.com

Portfolio of Syed Ahmed Haider. Next.js static export, served by GitHub Pages from `docs/` on `main`.

## Work on it

```bash
npm install
npm run dev         # http://localhost:4320
npm run build:docs  # build and copy the site to docs/ (commit docs/ to publish)
```

## Where things are

- `src/lib/copy.js`: home page text. `src/lib/data.js`: name, links, title, description.
- `src/lib/pages.js`: About, project pages and articles. Add an entry to add a page.
- `src/lib/schema.js`: structured data and page metadata.
- `sitemap.xml` and `llms.txt` are built from those files. Update `SITE.updated` in `data.js` when pages change.
- `resume/resume.html`: source of the resume PDF in `public/`.

## License

[MIT](LICENSE)
