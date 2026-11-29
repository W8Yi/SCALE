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
- `concept-bank.css` and `concept-bank.js`: concept filters and the tissue-tile viewer.
- `assets/concept-bank-data.json` and `.js`: concept metadata, recorded ranks,
  and source-tile links; update both formats together.
- `comparison.js` and `assets/comparison-data.json` / `.js`: the matched-window
  comparison selector and its public image index.
- `progressive.js`, `progressive.css`, and `assets/progressive-data.json` / `.js`:
  the saved-window replay and the explanation of extension to slide coordinates.


## Figure examples

The default cover uses the author-provided image57/image58 pair as original
and counterfactual. Full-resolution 2,048 × 2,048-pixel lossless WebP exports
preserve the source RGB pixels; responsive 768- and 1,280-pixel versions serve
smaller displays. The link-sharing image uses the same pair.

The gallery retains the first COAD source/counterfactual pair from the supplied
qualitative figure. Its edited-tile coverage panel is presented as a separate
example with Source, 40%, 60%, and 80% frames. Percentages are retained as
labeled; absolute tile counts and classifier scores are not inferred.

The focused-intervention section combines the central 2×2 explanation with one
Original / Naive / SCALE comparison row. Tumor and example selectors provide ten
colorectal and ten prostate cases, remembering the selected case for each tumor.
A compact 4×4 diagram explains the four central feature targets; a checkbox
overlays the same targets on all three images. The triplet stays in one row on
phones as well. Images for other cases load when selected, without thumbnails,
and all three images switch together once the selected case has loaded. The
separate large central-edit section has been merged into this view; its saved
COAD example remains in the gallery.

These examples use the same 1,024 × 1,024-pixel source window and target the
middle 2×2 cells in a 4×4 feature grid. Generation and blending differ between
methods. The source PNG pixels are preserved in lossless WebP exports. The
comparison is qualitative and has no attached classifier scores.

## SAE concept bank

The concept bank shows eight selected ReLU SAE latents and 32 real source tiles
from colorectal, kidney, prostate, and head-and-neck tasks. Each concept opens
four individual tiles with its latent ID, source slide IDs, and recorded
activation or prototype ranks. Tissue filters let visitors compare examples
within a task. The mosaics and image links remain available without JavaScript.

Tiles are extracted from the recorded level-0 slide coordinates as 256 × 256
images at 20× and saved as lossless WebP. Each mosaic joins four tiles with a
white gutter. The associated discovery label describes the concept's task
association; it is not a diagnosis of every displayed tile. Representative
selection depends on available slides and favors source-slide diversity.

## Progressive editing replay

The progressive section replays eight recorded local windows on a 2,048 × 2,048
COAD region, with 26 feature targets on an 8×8 grid. The source is the same
region as the cover; this recorded run has its own saved final output.

Every reconstructed input window and the final full-resolution canvas match the
saved run pixel for pixel. The website presents resized lossless frames with
play/pause, a stage slider, restart, and optional window/target overlays. Playback
starts once when the viewer enters the viewport, respects reduced-motion
preferences, and pauses when the viewer or tab is hidden. GIF and MP4 downloads
use the same recorded states with illustrative playback timing.

The scale panels connect the local window to the regional canvas and the
original source slide. The marked region was verified against the raw slide
crop. The slide panel explains extension of the coordinate schedule and is
labeled as the original slide, not a generated whole-slide result. The gallery
link filters to the existing whole-slide example. No new classifier scores are
inferred. This archived regional run includes border targets; it is distinct
from the focused central 2×2 demonstration.
