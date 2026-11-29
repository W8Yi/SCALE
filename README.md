# SCALE

**Towards Whole-Slide Counterfactual Explanations in Cancer Histopathology**

Project website: **https://w8yi.github.io/SCALE/**

This repository contains the public website and its images. The research
implementation is not included; a code release can be added later.

The gallery contains 19 examples: 16 selected counterfactuals, a COAD central
2×2 steering demonstration, a COAD showcase, and a 40%/60%/80% edited-tile series. Image scope and classifier scope are labeled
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


## Figure examples

The default showcase is the first COAD source/counterfactual pair from the
author-provided qualitative figure. Its edited-tile coverage panel is presented
as a separate example with Source, 40%, 60%, and 80% frames. Percentages are
retained as labeled; absolute tile counts and classifier scores are not inferred.

The naive comparison uses cropped naive and reference images from the supplied
comparison figure. Reference images are not labeled as SCALE outputs. The SCALE
images are saved outputs for the same source regions; this is a qualitative
comparison with unmatched edit budgets, not a quantitative benchmark.
