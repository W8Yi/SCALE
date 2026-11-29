window.SCALE_GALLERY = {
  "version": "scale-selected-pdf-examples-v2",
  "selection": "The 16 approved examples, the central 2x2 demonstration, the supplied COAD showcase, and the edited-tile coverage series.",
  "counts": {
    "region": 18,
    "whole-slide": 1
  },
  "examples": [
    {
      "id": "coad-qual-showcase",
      "task": "COAD",
      "direction": "normal_to_tumor",
      "title": "Normal-to-tumor concept steering",
      "scope": "region",
      "slide": "COAD qualitative showcase",
      "displaySlide": "COAD · Author-provided showcase",
      "description": "The first colorectal source and counterfactual pair from the supplied qualitative figure. The generated view changes local glandular morphology while retaining the surrounding tissue context.",
      "evidenceNote": "Qualitative source/counterfactual pair extracted directly from the supplied figure. No classifier probability or absolute edit count is attached to this view.",
      "dimensions": [
        484,
        484
      ],
      "fullCanvasDimensions": [
        484,
        484
      ],
      "selectedCellCount": null,
      "score": null,
      "imageSourceType": "figure",
      "original": "./assets/figures/coad-showcase-original.jpg",
      "counterfactual": "./assets/figures/coad-showcase-counterfactual.jpg",
      "thumbnail": "./assets/figures/coad-showcase-pair.webp",
      "provenance": {
        "source": "Author-provided qualitative figure, first COAD pair",
        "processing": "Native embedded JPEGs extracted without retouching; thumbnail resized with aspect ratio preserved.",
        "assets": [
          {
            "path": "./assets/figures/coad-showcase-original.jpg",
            "sha256": "433a814f429206eeb54fe289d045ad82bbced973cf3c9b15eed14fdf5d14a43d"
          },
          {
            "path": "./assets/figures/coad-showcase-counterfactual.jpg",
            "sha256": "c6a7a6e414a146b36d4b0634a989869c17c83616f16edbfab9018207d64629da"
          },
          {
            "path": "./assets/figures/coad-showcase-pair.webp",
            "sha256": "6b7aa7293ca3e67ebd52b39ebf95f407c50575aa2e23978b2d4be678b8598ec4"
          }
        ]
      }
    },
    {
      "id": "coad-tile-coverage",
      "kind": "tile-coverage",
      "task": "COAD",
      "direction": "normal_to_tumor",
      "title": "Choose how many tiles to edit",
      "scope": "region",
      "slide": "COAD edited-tile coverage series",
      "displaySlide": "COAD · 40%, 60%, 80% edited",
      "description": "The same colorectal source is shown with 40%, 60%, and 80% of tiles edited, following the labels in the supplied figure. This varies edit coverage rather than reporting model confidence.",
      "evidenceNote": "The supplied figure reports edited-tile percentages. Absolute tile counts, classifier probabilities, and a matched prototype-strength control are not provided; none are inferred here. Frames retain their original figure crops.",
      "dimensions": [
        716,
        570
      ],
      "fullCanvasDimensions": [
        716,
        570
      ],
      "selectedCellCount": null,
      "score": null,
      "imageSourceType": "figure",
      "original": "./assets/figures/coad-coverage-00.jpg",
      "counterfactual": "./assets/figures/coad-coverage-80.jpg",
      "thumbnail": "./assets/figures/coad-tile-coverage-pair.webp",
      "variants": [
        {
          "percent": 0,
          "label": "Source",
          "image": "./assets/figures/coad-coverage-00.jpg",
          "dimensions": [
            716,
            570
          ],
          "sha256": "1587f9a1c4d82f2878829ff8b63142d7b5f92f72a94fe3cd5db137ed84ea53f5"
        },
        {
          "percent": 40,
          "label": "40% edited",
          "image": "./assets/figures/coad-coverage-40.jpg",
          "dimensions": [
            716,
            570
          ],
          "sha256": "4763bca24a9bf0b992671988b2c723e89efe2f1fbf22bad03319ef999d485f65"
        },
        {
          "percent": 60,
          "label": "60% edited",
          "image": "./assets/figures/coad-coverage-60.jpg",
          "dimensions": [
            716,
            570
          ],
          "sha256": "dfdfd5616e01f723d268b5b1cde7f677f27a0b442f9a3f8f09c48bb221622e4a"
        },
        {
          "percent": 80,
          "label": "80% edited",
          "image": "./assets/figures/coad-coverage-80.jpg",
          "dimensions": [
            710,
            570
          ],
          "sha256": "267a846236655df8ec6f8ccc9f0714fa372a9363b1318117ab23559d8a823d39"
        }
      ],
      "provenance": {
        "source": "Author-provided qualitative figure, edited-tile coverage panel",
        "processing": "Native embedded JPEGs extracted without retouching. Each frame retains its native dimensions.",
        "assets": [
          {
            "path": "./assets/figures/coad-coverage-00.jpg",
            "sha256": "1587f9a1c4d82f2878829ff8b63142d7b5f92f72a94fe3cd5db137ed84ea53f5"
          },
          {
            "path": "./assets/figures/coad-coverage-40.jpg",
            "sha256": "4763bca24a9bf0b992671988b2c723e89efe2f1fbf22bad03319ef999d485f65"
          },
          {
            "path": "./assets/figures/coad-coverage-60.jpg",
            "sha256": "dfdfd5616e01f723d268b5b1cde7f677f27a0b442f9a3f8f09c48bb221622e4a"
          },
          {
            "path": "./assets/figures/coad-coverage-80.jpg",
            "sha256": "267a846236655df8ec6f8ccc9f0714fa372a9363b1318117ab23559d8a823d39"
          },
          {
            "path": "./assets/figures/coad-tile-coverage-pair.webp",
            "sha256": "80113097dcc17843ecc51880c586b7bcefdee9a645a92488cd063b55aaa04db4"
          }
        ]
      }
    },
    {
      "id": "lung-luad-to-lusc-01",
      "task": "LUNG",
      "direction": "luad_to_lusc",
      "title": "Lung adenocarcinoma to squamous concepts",
      "scope": "region",
      "slide": "TCGA-44-7672-01Z-00-DX1",
      "displaySlide": "TCGA-44-7672-01Z-00-DX1",
      "description": "A saved lung subtype intervention on one tissue region, with recorded whole-slide scores after generated target-cell features were reinserted into the slide feature bag.",
      "evidenceNote": "The displayed image is a region; the recorded probability is a whole-slide classifier response. It is not a regional classifier score or an unbiased performance estimate.",
      "dimensions": [
        2048,
        2048
      ],
      "fullCanvasDimensions": [
        2048,
        2048
      ],
      "selectedCellCount": 64,
      "score": {
        "label": "P(LUSC)",
        "source": 1.8141925465897657e-05,
        "edited": 0.9993568062782288,
        "scope": "Whole-slide classifier",
        "note": "Whole-slide score after replacing generated target-cell features; displayed tissue is one edited region."
      },
      "original": "./assets/gallery/lung-luad-to-lusc-01-original.webp",
      "counterfactual": "./assets/gallery/lung-luad-to-lusc-01-counterfactual.webp",
      "thumbnail": "./assets/gallery/lung-luad-to-lusc-01-pair.webp",
      "provenance": {
        "source": "Saved SCALE experiment on TCGA histology",
        "processing": "Aspect-preserving resize for web display; no tissue retouching.",
        "assets": [
          {
            "path": "./assets/gallery/lung-luad-to-lusc-01-original.webp",
            "sha256": "8a29dae7c76f4e7ab5be087d13a1d61ba4f723a4c7cd81171e96f4a571fcd668"
          },
          {
            "path": "./assets/gallery/lung-luad-to-lusc-01-counterfactual.webp",
            "sha256": "59caa7a6deb5b12eafd5243fb68e67163a435fcdb952e2cebc6b9da85bec4739"
          },
          {
            "path": "./assets/gallery/lung-luad-to-lusc-01-pair.webp",
            "sha256": "b411b063fc8e96886ef509d4274dad29c49b43b5e42b2119b7b4adb7bbb79114"
          }
        ]
      }
    },
    {
      "id": "hnscc-hpv-neg-to-hpv-pos-06",
      "task": "HNSCC",
      "direction": "hpv_neg_to_hpv_pos",
      "title": "HPV-negative to HPV-positive concepts",
      "scope": "region",
      "slide": "TCGA-CV-6934",
      "displaySlide": "TCGA-CV-6934",
      "description": "A saved concept-directed tissue intervention. Compare local morphology, preservation of surrounding context, and any visible edit boundaries.",
      "evidenceNote": "Qualitative example. No classifier scores are attached to this exact view, so a prediction flip is not claimed. Visual selection is preliminary and is not an independent pathology review.",
      "dimensions": [
        2048,
        2048
      ],
      "fullCanvasDimensions": [
        2048,
        2048
      ],
      "selectedCellCount": 32,
      "score": null,
      "original": "./assets/gallery/hnscc-hpv-neg-to-hpv-pos-06-original.webp",
      "counterfactual": "./assets/gallery/hnscc-hpv-neg-to-hpv-pos-06-counterfactual.webp",
      "thumbnail": "./assets/gallery/hnscc-hpv-neg-to-hpv-pos-06-pair.webp",
      "provenance": {
        "source": "Saved SCALE experiment on TCGA histology",
        "processing": "Aspect-preserving resize for web display; no tissue retouching.",
        "assets": [
          {
            "path": "./assets/gallery/hnscc-hpv-neg-to-hpv-pos-06-original.webp",
            "sha256": "aed2c269a535cf352bc144664da83d4de9596390690b350fd2f439ee186a0335"
          },
          {
            "path": "./assets/gallery/hnscc-hpv-neg-to-hpv-pos-06-counterfactual.webp",
            "sha256": "3edce97bc1ec14c7de088f057f2c94b06eb1acab1ae168e722bb39a8ef7fe480"
          },
          {
            "path": "./assets/gallery/hnscc-hpv-neg-to-hpv-pos-06-pair.webp",
            "sha256": "a7dc95dc825f797699735bdcf70c5b780af710793b1d1e92915163998321ee1b"
          }
        ]
      }
    },
    {
      "id": "kirc-normal-to-tumor-04",
      "task": "KIRC",
      "direction": "normal_to_tumor",
      "title": "Normal-to-tumor concept steering",
      "scope": "region",
      "slide": "TCGA-CZ-5987-11A-01-TS1",
      "displaySlide": "TCGA-CZ-5987-11A-01-TS1",
      "description": "A saved concept-directed tissue intervention. Compare local morphology, preservation of surrounding context, and any visible edit boundaries.",
      "evidenceNote": "Qualitative example. No classifier scores are attached to this exact view, so a prediction flip is not claimed. Visual selection is preliminary and is not an independent pathology review.",
      "dimensions": [
        2048,
        2048
      ],
      "fullCanvasDimensions": [
        2048,
        2048
      ],
      "selectedCellCount": 27,
      "score": null,
      "original": "./assets/gallery/kirc-normal-to-tumor-04-original.webp",
      "counterfactual": "./assets/gallery/kirc-normal-to-tumor-04-counterfactual.webp",
      "thumbnail": "./assets/gallery/kirc-normal-to-tumor-04-pair.webp",
      "provenance": {
        "source": "Saved SCALE experiment on TCGA histology",
        "processing": "Aspect-preserving resize for web display; no tissue retouching.",
        "assets": [
          {
            "path": "./assets/gallery/kirc-normal-to-tumor-04-original.webp",
            "sha256": "eb8c84ee3337b0981da16e157fda0696fed576cad2ebf8f71004c6b840916037"
          },
          {
            "path": "./assets/gallery/kirc-normal-to-tumor-04-counterfactual.webp",
            "sha256": "3ccdd91e38a5868b64c49620e7f3c8696fb52106de74161247cac8bff17d76fa"
          },
          {
            "path": "./assets/gallery/kirc-normal-to-tumor-04-pair.webp",
            "sha256": "69d33f087c7fb661c4b010f21fa8b01d477a060db4d2c7f657ec97f7ad40f38e"
          }
        ]
      }
    },
    {
      "id": "brca-normal-to-tumor-02",
      "task": "BRCA",
      "direction": "normal_to_tumor",
      "title": "Normal-to-tumor concept steering",
      "scope": "region",
      "slide": "TCGA-BH-A0AZ-11A-02-TSB",
      "displaySlide": "TCGA-BH-A0AZ-11A-02-TSB",
      "description": "A saved concept-directed tissue intervention. Compare local morphology, preservation of surrounding context, and any visible edit boundaries.",
      "evidenceNote": "Qualitative example. No classifier scores are attached to this exact view, so a prediction flip is not claimed. Visual selection is preliminary and is not an independent pathology review.",
      "dimensions": [
        2048,
        2048
      ],
      "fullCanvasDimensions": [
        2048,
        2048
      ],
      "selectedCellCount": 32,
      "score": null,
      "original": "./assets/gallery/brca-normal-to-tumor-02-original.webp",
      "counterfactual": "./assets/gallery/brca-normal-to-tumor-02-counterfactual.webp",
      "thumbnail": "./assets/gallery/brca-normal-to-tumor-02-pair.webp",
      "provenance": {
        "source": "Saved SCALE experiment on TCGA histology",
        "processing": "Aspect-preserving resize for web display; no tissue retouching.",
        "assets": [
          {
            "path": "./assets/gallery/brca-normal-to-tumor-02-original.webp",
            "sha256": "bd3351a37c7617fa6eb015e6f8a9758bc0817ec2a6df03a7563768c7bee18a0e"
          },
          {
            "path": "./assets/gallery/brca-normal-to-tumor-02-counterfactual.webp",
            "sha256": "9202491661fc9699677f1d98895e36527eb05a388b373ca0301f46a55a5116b2"
          },
          {
            "path": "./assets/gallery/brca-normal-to-tumor-02-pair.webp",
            "sha256": "09cf6e0febf00165c879795422eca01c696d2ed679406e1a0652caf977829a9b"
          }
        ]
      }
    },
    {
      "id": "lung-luad-to-lusc-02",
      "task": "LUNG",
      "direction": "luad_to_lusc",
      "title": "Lung adenocarcinoma to squamous concepts",
      "scope": "region",
      "slide": "TCGA-49-AAR9-01Z-00-DX1",
      "displaySlide": "TCGA-49-AAR9-01Z-00-DX1",
      "description": "A saved lung subtype intervention on one tissue region, with recorded whole-slide scores after generated target-cell features were reinserted into the slide feature bag.",
      "evidenceNote": "The displayed image is a region; the recorded probability is a whole-slide classifier response. It is not a regional classifier score or an unbiased performance estimate.",
      "dimensions": [
        2048,
        2048
      ],
      "fullCanvasDimensions": [
        2048,
        2048
      ],
      "selectedCellCount": 64,
      "score": {
        "label": "P(LUSC)",
        "source": 0.001332117710262537,
        "edited": 0.9999951124191284,
        "scope": "Whole-slide classifier",
        "note": "Whole-slide score after replacing generated target-cell features; displayed tissue is one edited region."
      },
      "original": "./assets/gallery/lung-luad-to-lusc-02-original.webp",
      "counterfactual": "./assets/gallery/lung-luad-to-lusc-02-counterfactual.webp",
      "thumbnail": "./assets/gallery/lung-luad-to-lusc-02-pair.webp",
      "provenance": {
        "source": "Saved SCALE experiment on TCGA histology",
        "processing": "Aspect-preserving resize for web display; no tissue retouching.",
        "assets": [
          {
            "path": "./assets/gallery/lung-luad-to-lusc-02-original.webp",
            "sha256": "b75b104237a85c604e19307f14292f49b221aa4cdba876c5de2767fc8b701da0"
          },
          {
            "path": "./assets/gallery/lung-luad-to-lusc-02-counterfactual.webp",
            "sha256": "ea998fd6dae701744ca5f4410cd99f0e69a1f95ce9ed98f3819bcfb6c6b459b3"
          },
          {
            "path": "./assets/gallery/lung-luad-to-lusc-02-pair.webp",
            "sha256": "4aea004745f42b6dd194a06772f888a427c1fca47faad72d39dc1bf1aed612f9"
          }
        ]
      }
    },
    {
      "id": "prad-well-to-p5-04",
      "task": "PRAD",
      "direction": "well_to_p5",
      "title": "Well-formed glands to pattern 5 concepts",
      "scope": "region",
      "slide": "TCGA-V1-A9OT-01Z-00-DX1",
      "displaySlide": "TCGA-V1-A9OT-01Z-00-DX1",
      "description": "A saved concept-directed tissue intervention. Compare local morphology, preservation of surrounding context, and any visible edit boundaries.",
      "evidenceNote": "Qualitative example. No classifier scores are attached to this exact view, so a prediction flip is not claimed. Visual selection is preliminary and is not an independent pathology review.",
      "dimensions": [
        2048,
        2048
      ],
      "fullCanvasDimensions": [
        2048,
        2048
      ],
      "selectedCellCount": 32,
      "score": null,
      "original": "./assets/gallery/prad-well-to-p5-04-original.webp",
      "counterfactual": "./assets/gallery/prad-well-to-p5-04-counterfactual.webp",
      "thumbnail": "./assets/gallery/prad-well-to-p5-04-pair.webp",
      "provenance": {
        "source": "Saved SCALE experiment on TCGA histology",
        "processing": "Aspect-preserving resize for web display; no tissue retouching.",
        "assets": [
          {
            "path": "./assets/gallery/prad-well-to-p5-04-original.webp",
            "sha256": "4d7887482d88233271fa5d8b2c7bc978863d48ece73937106ddbd034a249c306"
          },
          {
            "path": "./assets/gallery/prad-well-to-p5-04-counterfactual.webp",
            "sha256": "4d7f045e546f027394c959c28a144f59a7881bc869171621c51d08c91b938747"
          },
          {
            "path": "./assets/gallery/prad-well-to-p5-04-pair.webp",
            "sha256": "a625911289ca161a25b92fc540836104003121e423157b51d121a3db5772eb89"
          }
        ]
      }
    },
    {
      "id": "wsi-prad-01",
      "task": "PRAD",
      "direction": "well_to_p5",
      "title": "Well-formed glands to pattern 5 concepts",
      "scope": "whole-slide",
      "slide": "TCGA-HC-7075-01Z-00-DX1",
      "displaySlide": "TCGA-HC-7075-01Z-00-DX1",
      "description": "A saved whole-slide progressive edit, displayed as a downsampled overview. Local generation windows share a global canvas.",
      "evidenceNote": "This exact slide/budget has a matching saved classifier record. The preview may expose grid or commit boundaries; inspect them before selecting a publication figure. This selected example is not an aggregate performance estimate.",
      "dimensions": [
        4096,
        2560
      ],
      "fullCanvasDimensions": [
        16384,
        10240
      ],
      "selectedCellCount": 286,
      "budget": "frac_0p75",
      "score": {
        "label": "P(pattern 5)",
        "source": 3.655974865068856e-07,
        "edited": 0.8837742805480957,
        "scope": "Whole-slide classifier",
        "note": "Recorded score for this exact budget and slide; images show saved downsampled whole-slide previews."
      },
      "original": "./assets/gallery/wsi-prad-01-original.webp",
      "counterfactual": "./assets/gallery/wsi-prad-01-counterfactual.webp",
      "thumbnail": "./assets/gallery/wsi-prad-01-pair.webp",
      "provenance": {
        "source": "Saved SCALE experiment on TCGA histology",
        "processing": "Aspect-preserving resize for web display; no tissue retouching.",
        "assets": [
          {
            "path": "./assets/gallery/wsi-prad-01-original.webp",
            "sha256": "f7ec20676bd7377e3cd6014f13ae8f7d7f0bb3184828c73e8797464c190e9f5d"
          },
          {
            "path": "./assets/gallery/wsi-prad-01-counterfactual.webp",
            "sha256": "d9e38b41644a9a5d2e013e572444988049b2efc0ff191dd47e8bcec77301760a"
          },
          {
            "path": "./assets/gallery/wsi-prad-01-pair.webp",
            "sha256": "bb6da032c83bd720c2a400a4be35bac626011a511abf6609e04dbade9cd00e06"
          }
        ]
      }
    },
    {
      "id": "kirc-normal-to-tumor-02",
      "task": "KIRC",
      "direction": "normal_to_tumor",
      "title": "Normal-to-tumor concept steering",
      "scope": "region",
      "slide": "TCGA-B2-3924-11A-01-TS1",
      "displaySlide": "TCGA-B2-3924-11A-01-TS1",
      "description": "A saved concept-directed tissue intervention. Compare local morphology, preservation of surrounding context, and any visible edit boundaries.",
      "evidenceNote": "Qualitative example. No classifier scores are attached to this exact view, so a prediction flip is not claimed. Visual selection is preliminary and is not an independent pathology review.",
      "dimensions": [
        2048,
        2048
      ],
      "fullCanvasDimensions": [
        2048,
        2048
      ],
      "selectedCellCount": 32,
      "score": null,
      "original": "./assets/gallery/kirc-normal-to-tumor-02-original.webp",
      "counterfactual": "./assets/gallery/kirc-normal-to-tumor-02-counterfactual.webp",
      "thumbnail": "./assets/gallery/kirc-normal-to-tumor-02-pair.webp",
      "provenance": {
        "source": "Saved SCALE experiment on TCGA histology",
        "processing": "Aspect-preserving resize for web display; no tissue retouching.",
        "assets": [
          {
            "path": "./assets/gallery/kirc-normal-to-tumor-02-original.webp",
            "sha256": "57696c71ee696906aeb98416f8e2f6c6c84219d8b71bd11dc8a69ee06222542e"
          },
          {
            "path": "./assets/gallery/kirc-normal-to-tumor-02-counterfactual.webp",
            "sha256": "26c9b0044172d000e2aed44bc690b389184afa53b2935e975d9c6b53d3e57ac5"
          },
          {
            "path": "./assets/gallery/kirc-normal-to-tumor-02-pair.webp",
            "sha256": "6eb41556991573eba80efdc7c0b2c9e8bc4f584d2ae6e12cced3d125b7478395"
          }
        ]
      }
    },
    {
      "id": "prad-well-to-p4-01",
      "task": "PRAD",
      "direction": "well_to_p4",
      "title": "Well-formed glands to pattern 4 concepts",
      "scope": "region",
      "slide": "TCGA-HC-7075-01Z-00-DX1",
      "displaySlide": "TCGA-HC-7075-01Z-00-DX1",
      "description": "A saved concept-directed tissue intervention. Compare local morphology, preservation of surrounding context, and any visible edit boundaries.",
      "evidenceNote": "Qualitative example. No classifier scores are attached to this exact view, so a prediction flip is not claimed. Visual selection is preliminary and is not an independent pathology review.",
      "dimensions": [
        2048,
        2048
      ],
      "fullCanvasDimensions": [
        2048,
        2048
      ],
      "selectedCellCount": 32,
      "score": null,
      "original": "./assets/gallery/prad-well-to-p4-01-original.webp",
      "counterfactual": "./assets/gallery/prad-well-to-p4-01-counterfactual.webp",
      "thumbnail": "./assets/gallery/prad-well-to-p4-01-pair.webp",
      "provenance": {
        "source": "Saved SCALE experiment on TCGA histology",
        "processing": "Aspect-preserving resize for web display; no tissue retouching.",
        "assets": [
          {
            "path": "./assets/gallery/prad-well-to-p4-01-original.webp",
            "sha256": "b8e3022032165e78c86eeba043217b54d064b696fe9934f084541a633e9925ec"
          },
          {
            "path": "./assets/gallery/prad-well-to-p4-01-counterfactual.webp",
            "sha256": "46514f7da54224a11c75a10562acbd28e44a9428a995dc834b5e96da19804f1b"
          },
          {
            "path": "./assets/gallery/prad-well-to-p4-01-pair.webp",
            "sha256": "3aefef585477deb5f0fa694046eabf963cfec4323f84c92aed43f0b592d8f954"
          }
        ]
      }
    },
    {
      "id": "prad-well-to-p4-03",
      "task": "PRAD",
      "direction": "well_to_p4",
      "title": "Well-formed glands to pattern 4 concepts",
      "scope": "region",
      "slide": "TCGA-V1-A9OQ-01Z-00-DX1",
      "displaySlide": "TCGA-V1-A9OQ-01Z-00-DX1",
      "description": "A saved concept-directed tissue intervention. Compare local morphology, preservation of surrounding context, and any visible edit boundaries.",
      "evidenceNote": "Qualitative example. No classifier scores are attached to this exact view, so a prediction flip is not claimed. Visual selection is preliminary and is not an independent pathology review.",
      "dimensions": [
        2048,
        2048
      ],
      "fullCanvasDimensions": [
        2048,
        2048
      ],
      "selectedCellCount": 32,
      "score": null,
      "original": "./assets/gallery/prad-well-to-p4-03-original.webp",
      "counterfactual": "./assets/gallery/prad-well-to-p4-03-counterfactual.webp",
      "thumbnail": "./assets/gallery/prad-well-to-p4-03-pair.webp",
      "provenance": {
        "source": "Saved SCALE experiment on TCGA histology",
        "processing": "Aspect-preserving resize for web display; no tissue retouching.",
        "assets": [
          {
            "path": "./assets/gallery/prad-well-to-p4-03-original.webp",
            "sha256": "a2d640a34796eae7024f37ce704070d6d92006b9ab0273bce0cdc2cf9ef9b388"
          },
          {
            "path": "./assets/gallery/prad-well-to-p4-03-counterfactual.webp",
            "sha256": "7dd6cfb7856e89c9498dfd1b3489c2801924098c17e7cff34ccf1500f61e7588"
          },
          {
            "path": "./assets/gallery/prad-well-to-p4-03-pair.webp",
            "sha256": "00268c8ed224e7fca53a4b4726d518d7343a59421d39f380388d7703af0067c3"
          }
        ]
      }
    },
    {
      "id": "prad-well-to-p4-04",
      "task": "PRAD",
      "direction": "well_to_p4",
      "title": "Well-formed glands to pattern 4 concepts",
      "scope": "region",
      "slide": "TCGA-V1-A9OT-01Z-00-DX1",
      "displaySlide": "TCGA-V1-A9OT-01Z-00-DX1",
      "description": "A saved concept-directed tissue intervention. Compare local morphology, preservation of surrounding context, and any visible edit boundaries.",
      "evidenceNote": "Qualitative example. No classifier scores are attached to this exact view, so a prediction flip is not claimed. Visual selection is preliminary and is not an independent pathology review.",
      "dimensions": [
        2048,
        2048
      ],
      "fullCanvasDimensions": [
        2048,
        2048
      ],
      "selectedCellCount": 30,
      "score": null,
      "original": "./assets/gallery/prad-well-to-p4-04-original.webp",
      "counterfactual": "./assets/gallery/prad-well-to-p4-04-counterfactual.webp",
      "thumbnail": "./assets/gallery/prad-well-to-p4-04-pair.webp",
      "provenance": {
        "source": "Saved SCALE experiment on TCGA histology",
        "processing": "Aspect-preserving resize for web display; no tissue retouching.",
        "assets": [
          {
            "path": "./assets/gallery/prad-well-to-p4-04-original.webp",
            "sha256": "609c37312302136455426b2f1e98581674887befd719cbfe1431d38396f562ab"
          },
          {
            "path": "./assets/gallery/prad-well-to-p4-04-counterfactual.webp",
            "sha256": "98a2d5daf484eb3e01d4dbcd67b77709bff97a0240cb26840a2739a2b1365ce5"
          },
          {
            "path": "./assets/gallery/prad-well-to-p4-04-pair.webp",
            "sha256": "9141ac2b9fe27c963aa2249cb7da617eadd8df3abae42d7d6b4e74152c358ef0"
          }
        ]
      }
    },
    {
      "id": "prad-well-to-p5-01",
      "task": "PRAD",
      "direction": "well_to_p5",
      "title": "Well-formed glands to pattern 5 concepts",
      "scope": "region",
      "slide": "TCGA-HC-7075-01Z-00-DX1",
      "displaySlide": "TCGA-HC-7075-01Z-00-DX1",
      "description": "A saved concept-directed tissue intervention. Compare local morphology, preservation of surrounding context, and any visible edit boundaries.",
      "evidenceNote": "Qualitative example. No classifier scores are attached to this exact view, so a prediction flip is not claimed. Visual selection is preliminary and is not an independent pathology review.",
      "dimensions": [
        2048,
        2048
      ],
      "fullCanvasDimensions": [
        2048,
        2048
      ],
      "selectedCellCount": 32,
      "score": null,
      "original": "./assets/gallery/prad-well-to-p5-01-original.webp",
      "counterfactual": "./assets/gallery/prad-well-to-p5-01-counterfactual.webp",
      "thumbnail": "./assets/gallery/prad-well-to-p5-01-pair.webp",
      "provenance": {
        "source": "Saved SCALE experiment on TCGA histology",
        "processing": "Aspect-preserving resize for web display; no tissue retouching.",
        "assets": [
          {
            "path": "./assets/gallery/prad-well-to-p5-01-original.webp",
            "sha256": "5ecfb1d4fd2c2790cad205c2b6d2efa626621c815dd2412cb1c5ec8aa639263e"
          },
          {
            "path": "./assets/gallery/prad-well-to-p5-01-counterfactual.webp",
            "sha256": "e2daa8d7ea81896031513daba9db953bc0d2ecaacf6a03441b5a8823ac921493"
          },
          {
            "path": "./assets/gallery/prad-well-to-p5-01-pair.webp",
            "sha256": "abdf3d176142dc3efd66027b8b330d61acf36b9c22b2de3e2e2e6f80ef2fc620"
          }
        ]
      }
    },
    {
      "id": "prad-well-to-p5-02",
      "task": "PRAD",
      "direction": "well_to_p5",
      "title": "Well-formed glands to pattern 5 concepts",
      "scope": "region",
      "slide": "TCGA-V1-A9OQ-01Z-00-DX1",
      "displaySlide": "TCGA-V1-A9OQ-01Z-00-DX1",
      "description": "A saved concept-directed tissue intervention. Compare local morphology, preservation of surrounding context, and any visible edit boundaries.",
      "evidenceNote": "Qualitative example. No classifier scores are attached to this exact view, so a prediction flip is not claimed. Visual selection is preliminary and is not an independent pathology review.",
      "dimensions": [
        2048,
        2048
      ],
      "fullCanvasDimensions": [
        2048,
        2048
      ],
      "selectedCellCount": 32,
      "score": null,
      "original": "./assets/gallery/prad-well-to-p5-02-original.webp",
      "counterfactual": "./assets/gallery/prad-well-to-p5-02-counterfactual.webp",
      "thumbnail": "./assets/gallery/prad-well-to-p5-02-pair.webp",
      "provenance": {
        "source": "Saved SCALE experiment on TCGA histology",
        "processing": "Aspect-preserving resize for web display; no tissue retouching.",
        "assets": [
          {
            "path": "./assets/gallery/prad-well-to-p5-02-original.webp",
            "sha256": "a2d640a34796eae7024f37ce704070d6d92006b9ab0273bce0cdc2cf9ef9b388"
          },
          {
            "path": "./assets/gallery/prad-well-to-p5-02-counterfactual.webp",
            "sha256": "002e8ddce703a84c94fd9fb3615e2234ab1edd1daf15148d86f51e7a6cdf0c77"
          },
          {
            "path": "./assets/gallery/prad-well-to-p5-02-pair.webp",
            "sha256": "f88819c8694f5e0b4d83e5fc6a5702777088f4b8a96c7728ade9c287eef9922a"
          }
        ]
      }
    },
    {
      "id": "prad-p4-to-p5-02",
      "task": "PRAD",
      "direction": "p4_to_p5",
      "title": "Pattern 4 to pattern 5 concepts",
      "scope": "region",
      "slide": "TCGA-XK-AAIR-01Z-00-DX1",
      "displaySlide": "TCGA-XK-AAIR-01Z-00-DX1",
      "description": "A saved concept-directed tissue intervention. Compare local morphology, preservation of surrounding context, and any visible edit boundaries.",
      "evidenceNote": "Qualitative example. No classifier scores are attached to this exact view, so a prediction flip is not claimed. Visual selection is preliminary and is not an independent pathology review.",
      "dimensions": [
        2048,
        2048
      ],
      "fullCanvasDimensions": [
        2048,
        2048
      ],
      "selectedCellCount": 32,
      "score": null,
      "original": "./assets/gallery/prad-p4-to-p5-02-original.webp",
      "counterfactual": "./assets/gallery/prad-p4-to-p5-02-counterfactual.webp",
      "thumbnail": "./assets/gallery/prad-p4-to-p5-02-pair.webp",
      "provenance": {
        "source": "Saved SCALE experiment on TCGA histology",
        "processing": "Aspect-preserving resize for web display; no tissue retouching.",
        "assets": [
          {
            "path": "./assets/gallery/prad-p4-to-p5-02-original.webp",
            "sha256": "da250012dbda84f6392189e80a652a2d1ba03ceb3e82cdd29252628cabfd7851"
          },
          {
            "path": "./assets/gallery/prad-p4-to-p5-02-counterfactual.webp",
            "sha256": "30dd3ca15e32f8e8604ad6cf6fd9af857ef891bdb9a3605dd2216606c328423d"
          },
          {
            "path": "./assets/gallery/prad-p4-to-p5-02-pair.webp",
            "sha256": "b4e1003ef6e472bd18d71be187b25c64f751beb08910db3d7e51a2d929df6afe"
          }
        ]
      }
    },
    {
      "id": "prad-p4-to-p5-04",
      "task": "PRAD",
      "direction": "p4_to_p5",
      "title": "Pattern 4 to pattern 5 concepts",
      "scope": "region",
      "slide": "TCGA-EJ-5532-01Z-00-DX1",
      "displaySlide": "TCGA-EJ-5532-01Z-00-DX1",
      "description": "A saved concept-directed tissue intervention. Compare local morphology, preservation of surrounding context, and any visible edit boundaries.",
      "evidenceNote": "Qualitative example. No classifier scores are attached to this exact view, so a prediction flip is not claimed. Visual selection is preliminary and is not an independent pathology review.",
      "dimensions": [
        2048,
        2048
      ],
      "fullCanvasDimensions": [
        2048,
        2048
      ],
      "selectedCellCount": 32,
      "score": null,
      "original": "./assets/gallery/prad-p4-to-p5-04-original.webp",
      "counterfactual": "./assets/gallery/prad-p4-to-p5-04-counterfactual.webp",
      "thumbnail": "./assets/gallery/prad-p4-to-p5-04-pair.webp",
      "provenance": {
        "source": "Saved SCALE experiment on TCGA histology",
        "processing": "Aspect-preserving resize for web display; no tissue retouching.",
        "assets": [
          {
            "path": "./assets/gallery/prad-p4-to-p5-04-original.webp",
            "sha256": "2d46711a004f21308602f8359da1547a7ce332bae94aa135f3cd9c034bec2d1e"
          },
          {
            "path": "./assets/gallery/prad-p4-to-p5-04-counterfactual.webp",
            "sha256": "4eac283244ecba7a5edf5ba91eec62fccfe0ba9cee56dd2d5d609c612b68fa3c"
          },
          {
            "path": "./assets/gallery/prad-p4-to-p5-04-pair.webp",
            "sha256": "ed1f56c89c08707edec41c88d7f44fef60626393bc280bff2019b8a72166281e"
          }
        ]
      }
    },
    {
      "id": "prad-p4-to-p5-07",
      "task": "PRAD",
      "direction": "p4_to_p5",
      "title": "Pattern 4 to pattern 5 concepts",
      "scope": "region",
      "slide": "TCGA-HC-8256-01Z-00-DX1",
      "displaySlide": "TCGA-HC-8256-01Z-00-DX1",
      "description": "A saved concept-directed tissue intervention. Compare local morphology, preservation of surrounding context, and any visible edit boundaries.",
      "evidenceNote": "Qualitative example. No classifier scores are attached to this exact view, so a prediction flip is not claimed. Visual selection is preliminary and is not an independent pathology review.",
      "dimensions": [
        2048,
        2048
      ],
      "fullCanvasDimensions": [
        2048,
        2048
      ],
      "selectedCellCount": 29,
      "score": null,
      "original": "./assets/gallery/prad-p4-to-p5-07-original.webp",
      "counterfactual": "./assets/gallery/prad-p4-to-p5-07-counterfactual.webp",
      "thumbnail": "./assets/gallery/prad-p4-to-p5-07-pair.webp",
      "provenance": {
        "source": "Saved SCALE experiment on TCGA histology",
        "processing": "Aspect-preserving resize for web display; no tissue retouching.",
        "assets": [
          {
            "path": "./assets/gallery/prad-p4-to-p5-07-original.webp",
            "sha256": "5019a2b6ea7c8eda369d08e85ec196841058abe2c72eecafe38249c62a420d13"
          },
          {
            "path": "./assets/gallery/prad-p4-to-p5-07-counterfactual.webp",
            "sha256": "cf3ec60c01debf424c9e1d22e8d31fc18b4bc90c771c4bcce902ed9de2eb428d"
          },
          {
            "path": "./assets/gallery/prad-p4-to-p5-07-pair.webp",
            "sha256": "1f13cdaefe8800df17502e2fc8a9a3106623181b5728f9ace4db38eacd52825a"
          }
        ]
      }
    },
    {
      "id": "coad-center-2x2",
      "task": "COAD",
      "direction": "normal_to_tumor",
      "title": "Central 2×2 concept steering",
      "scope": "region",
      "slide": "TCGA-AZ-6599-11A-01-TS1",
      "displaySlide": "TCGA-AZ-6599-11A-01-TS1",
      "description": "Four central cells of a local 4×4 feature window receive tumor-associated concept steering, within a larger saved colorectal tissue region.",
      "evidenceNote": "A qualitative regional example. The central 2×2 cells are the steering targets; surrounding tissue provides generation context. No classifier score is attached to this view.",
      "dimensions": [
        2048,
        2048
      ],
      "fullCanvasDimensions": [
        2048,
        2048
      ],
      "selectedCellCount": 4,
      "score": null,
      "original": "./assets/gallery/coad-center-2x2-original.webp",
      "counterfactual": "./assets/gallery/coad-center-2x2-counterfactual.webp",
      "thumbnail": "./assets/gallery/coad-center-2x2-pair.webp",
      "provenance": {
        "source": "Saved SCALE central 2×2 editing example on TCGA colorectal histology",
        "processing": "Aspect-preserving resize for web display; no tissue retouching.",
        "localWindow": {
          "gridShape": [
            4,
            4
          ],
          "stepPixels": 256,
          "selectedCells": [
            [
              1,
              1
            ],
            [
              2,
              1
            ],
            [
              1,
              2
            ],
            [
              2,
              2
            ]
          ],
          "cropWithinRegion": [
            768,
            768,
            1792,
            1792
          ]
        },
        "assets": [
          {
            "path": "./assets/gallery/coad-center-2x2-original.webp",
            "sha256": "5afdcce2ba5239cd986f249ddbcc2477acd5f0bd14133b2a687b43b2612812ba"
          },
          {
            "path": "./assets/gallery/coad-center-2x2-counterfactual.webp",
            "sha256": "f128446be2240d0687cb2b899d65bcd97f49a50f86cc0649066216626c6e6446"
          },
          {
            "path": "./assets/gallery/coad-center-2x2-pair.webp",
            "sha256": "3565d4c8ed6f3fb5cc6ea53239a5ef464a1f46bdb3d4b573d748a0c2abb61de5"
          }
        ]
      }
    }
  ]
};
