# SCALE

**Towards Whole-Slide Counterfactual Explanations in Cancer Histopathology**

Project website: **https://w8yi.github.io/SCALE/**

This repository contains the public website and its images. The research
implementation is not included; a code release can be added later.

The gallery contains 17 saved examples: 16 selected counterfactuals and one COAD
central 2×2 steering demonstration. Image scope and classifier scope are labeled
separately. Examples without a matching score are presented as qualitative.

## Local preview

```bash
python -m http.server 8000
```

Open http://localhost:8000. This is a static site with no build step, backend,
model dependencies, or API keys. It also works by opening `index.html` directly.

## Hosting

The included GitHub Actions workflow deploys the site to GitHub Pages on pushes
to `main`. In repository Settings → Pages, the source should be GitHub Actions.

## Editing

- `index.html`: project text and sections.
- `styles.css` and `gallery.css`: responsive layouts and typography.
- `site.config.js`: author names, affiliations, and publication links.
- `assets/gallery-data.json` and `.js`: the same public example metadata in two
  formats; update both together when changing the collection.

