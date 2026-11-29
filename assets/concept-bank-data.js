window.SCALE_CONCEPT_BANK = {
  "version": "scale-concept-bank-v1",
  "imageType": "real-source-tissue",
  "tileSizePixels": 256,
  "targetMagnification": 20,
  "sae": {
    "architecture": "ReLU SAE",
    "latentDimensions": 12288,
    "checkpointSha256": "0809d9833334606b560e3a5f627329af38ab1de7e5ada616fb57d90779425bfa"
  },
  "selectionNote": "Selected qualitative concept examples. Tiles retain their recorded ranks; availability and source-slide diversity affect which representatives are displayed. Task associations describe the discovery label, not a diagnosis of every displayed tile.",
  "concepts": [
    {
      "id": "coad-normal-9843",
      "tissue": "COAD",
      "tissueName": "Colorectal",
      "taskLabel": "Normal-associated",
      "classLabel": "normal",
      "latentIndex": 9843,
      "description": "Real colorectal tissue tiles associated with SAE latent 9843 in the normal-versus-tumor discovery task. The recorded association is normal.",
      "rankLabel": "Activation rank",
      "selectionDescription": "Four representatives from the saved activation ranking, using available source slides and preferring different slides. Recorded ranks are shown for this latent.",
      "tiles": [
        {
          "image": "./assets/concepts/coad-normal-9843/tile-1.webp",
          "rank": 1,
          "slideKey": "TCGA-A6-3809-11A-01-TS1",
          "sha256": "835f0e32ac2df490e650637a12b71c925f8a8c0111ee7af88beaca0e0771ad5e",
          "alt": "Real colorectal H&E tissue activating SAE latent 9843, recorded activation rank 1"
        },
        {
          "image": "./assets/concepts/coad-normal-9843/tile-2.webp",
          "rank": 4,
          "slideKey": "TCGA-A6-2681-11A-01-TS1",
          "sha256": "1e201202fc0cb6de0a30f3f38050ac339cab1bf4cb9def521725f07ee4d1cd49",
          "alt": "Real colorectal H&E tissue activating SAE latent 9843, recorded activation rank 4"
        },
        {
          "image": "./assets/concepts/coad-normal-9843/tile-3.webp",
          "rank": 5,
          "slideKey": "TCGA-A6-2685-11A-01-TS1",
          "sha256": "774d1cdd124b611b1cd97f731fc4f869b3d5a18afbffa096e3baa08c3169a331",
          "alt": "Real colorectal H&E tissue activating SAE latent 9843, recorded activation rank 5"
        },
        {
          "image": "./assets/concepts/coad-normal-9843/tile-4.webp",
          "rank": 6,
          "slideKey": "TCGA-A6-5667-11A-01-TS1",
          "sha256": "36a78abd477b37ed7667d8111d5c3515805d2ff858a40ecded116b5199746e1d",
          "alt": "Real colorectal H&E tissue activating SAE latent 9843, recorded activation rank 6"
        }
      ],
      "discoveryRank": 6,
      "mosaic": "./assets/concepts/coad-normal-9843/mosaic.webp"
    },
    {
      "id": "coad-tumor-4932",
      "tissue": "COAD",
      "tissueName": "Colorectal",
      "taskLabel": "Tumor-associated",
      "classLabel": "tumor",
      "latentIndex": 4932,
      "description": "Real colorectal tissue tiles associated with SAE latent 4932 in the normal-versus-tumor discovery task. The recorded association is tumor.",
      "rankLabel": "Activation rank",
      "selectionDescription": "Four representatives from the saved activation ranking, using available source slides and preferring different slides. Recorded ranks are shown for this latent.",
      "tiles": [
        {
          "image": "./assets/concepts/coad-tumor-4932/tile-1.webp",
          "rank": 6,
          "slideKey": "TCGA-G4-6627-01Z-00-DX1",
          "sha256": "a1ea4ed7a7da96f74bd90b0149a1756b17fe5743faa3a45f3968a11479fccddc",
          "alt": "Real colorectal H&E tissue activating SAE latent 4932, recorded activation rank 6"
        },
        {
          "image": "./assets/concepts/coad-tumor-4932/tile-2.webp",
          "rank": 7,
          "slideKey": "TCGA-AZ-6608-01Z-00-DX1",
          "sha256": "e5b31cf3177afda02b8e1bac92cda0226b77578375975c86858a1348a50328c4",
          "alt": "Real colorectal H&E tissue activating SAE latent 4932, recorded activation rank 7"
        },
        {
          "image": "./assets/concepts/coad-tumor-4932/tile-3.webp",
          "rank": 8,
          "slideKey": "TCGA-G4-6627-01Z-00-DX1",
          "sha256": "a921b8a5dab04efff92537bb3254de38675a8e087c23bc283871e0fa1ab0a362",
          "alt": "Real colorectal H&E tissue activating SAE latent 4932, recorded activation rank 8"
        },
        {
          "image": "./assets/concepts/coad-tumor-4932/tile-4.webp",
          "rank": 9,
          "slideKey": "TCGA-AZ-6608-01Z-00-DX1",
          "sha256": "ef861c271384ffcd5e729bf8c48b99dcce63d5514cfeb6cd121eaf69aec4f6d7",
          "alt": "Real colorectal H&E tissue activating SAE latent 4932, recorded activation rank 9"
        }
      ],
      "discoveryRank": 1,
      "mosaic": "./assets/concepts/coad-tumor-4932/mosaic.webp"
    },
    {
      "id": "kirc-normal-2170",
      "tissue": "KIRC",
      "tissueName": "Kidney",
      "taskLabel": "Normal-associated",
      "classLabel": "normal",
      "latentIndex": 2170,
      "description": "Real kidney tissue tiles associated with SAE latent 2170 in the normal-versus-tumor discovery task. The recorded association is normal; the latent may also respond to supporting tissue such as stroma.",
      "rankLabel": "Activation rank",
      "selectionDescription": "Four representatives from the saved activation ranking, using available source slides and preferring different slides. Recorded ranks are shown for this latent.",
      "tiles": [
        {
          "image": "./assets/concepts/kirc-normal-2170/tile-1.webp",
          "rank": 1,
          "slideKey": "TCGA-BP-4326-11A-01-TS1",
          "sha256": "de476c9fdd01ed34948f6b0b3c0a73211216790cd100180d7bde361350232f36",
          "alt": "Real kidney H&E tissue activating SAE latent 2170, recorded activation rank 1"
        },
        {
          "image": "./assets/concepts/kirc-normal-2170/tile-2.webp",
          "rank": 2,
          "slideKey": "TCGA-BP-4353-11A-01-TS1",
          "sha256": "33669e4e8372bc21a86e63a9b98ae9793345c97e262b9296d0f2af2f44769c76",
          "alt": "Real kidney H&E tissue activating SAE latent 2170, recorded activation rank 2"
        },
        {
          "image": "./assets/concepts/kirc-normal-2170/tile-3.webp",
          "rank": 6,
          "slideKey": "TCGA-BP-4973-11A-01-TS1",
          "sha256": "92da0a71bb304b7f8868369b089317d5dbfe1fae96a23c21803edcd4bdddbf56",
          "alt": "Real kidney H&E tissue activating SAE latent 2170, recorded activation rank 6"
        },
        {
          "image": "./assets/concepts/kirc-normal-2170/tile-4.webp",
          "rank": 9,
          "slideKey": "TCGA-BP-4988-11A-01-TS1",
          "sha256": "89619a105fe681aea59a1221372b9abcfa8dac20d877eb7cbb14571e0cfdba10",
          "alt": "Real kidney H&E tissue activating SAE latent 2170, recorded activation rank 9"
        }
      ],
      "discoveryRank": 1,
      "mosaic": "./assets/concepts/kirc-normal-2170/mosaic.webp"
    },
    {
      "id": "kirc-tumor-4090",
      "tissue": "KIRC",
      "tissueName": "Kidney",
      "taskLabel": "Tumor-associated",
      "classLabel": "tumor",
      "latentIndex": 4090,
      "description": "Real kidney tissue tiles associated with SAE latent 4090 in the normal-versus-tumor discovery task. The recorded association is tumor; the latent may also respond to supporting tissue such as stroma.",
      "rankLabel": "Activation rank",
      "selectionDescription": "Four representatives from the saved activation ranking, using available source slides and preferring different slides. Recorded ranks are shown for this latent.",
      "tiles": [
        {
          "image": "./assets/concepts/kirc-tumor-4090/tile-1.webp",
          "rank": 13,
          "slideKey": "TCGA-B0-4703-01Z-00-DX1",
          "sha256": "b88d3e945cecf7fc4102b49ab08388db13a905054763af5648706b6e816bd0b7",
          "alt": "Real kidney H&E tissue activating SAE latent 4090, recorded activation rank 13"
        },
        {
          "image": "./assets/concepts/kirc-tumor-4090/tile-2.webp",
          "rank": 17,
          "slideKey": "TCGA-B0-4703-01Z-00-DX1",
          "sha256": "bf4c2f865b031edac90bbc929c6825187a62b2a6c1b56c2e2b285791266d3aa8",
          "alt": "Real kidney H&E tissue activating SAE latent 4090, recorded activation rank 17"
        },
        {
          "image": "./assets/concepts/kirc-tumor-4090/tile-3.webp",
          "rank": 25,
          "slideKey": "TCGA-B0-4703-01Z-00-DX1",
          "sha256": "638274b0397e4eb5b7fafe4f235d7f523d5e697f97bcdd75c135a291b49247d3",
          "alt": "Real kidney H&E tissue activating SAE latent 4090, recorded activation rank 25"
        },
        {
          "image": "./assets/concepts/kirc-tumor-4090/tile-4.webp",
          "rank": 26,
          "slideKey": "TCGA-B0-4703-01Z-00-DX1",
          "sha256": "928b6ec6c01d965084bdf5544e27a809258783795dbd55209c75fe55cef7e822",
          "alt": "Real kidney H&E tissue activating SAE latent 4090, recorded activation rank 26"
        }
      ],
      "discoveryRank": 16,
      "mosaic": "./assets/concepts/kirc-tumor-4090/mosaic.webp"
    },
    {
      "id": "prad-well-3312",
      "tissue": "PRAD",
      "tissueName": "Prostate",
      "taskLabel": "Well-formed group",
      "classLabel": "pattern_1_3_well_formed",
      "latentIndex": 3312,
      "description": "Real prostate tissue tiles associated with SAE latent 3312 in the morphology-group discovery task. The recorded group is patterns 1–3, well-formed glands.",
      "rankLabel": "Activation rank",
      "selectionDescription": "Four representatives from the saved activation ranking, using available source slides and preferring different slides. Recorded ranks are shown for this latent.",
      "tiles": [
        {
          "image": "./assets/concepts/prad-well-3312/tile-1.webp",
          "rank": 1,
          "slideKey": "TCGA-2A-AAYO-01Z-00-DX1",
          "sha256": "f03696bb14ee3ffb7b93694d60aeb3f43bf6399ed5500226baf8fd710fef77c0",
          "alt": "Real prostate H&E tissue activating SAE latent 3312, recorded activation rank 1"
        },
        {
          "image": "./assets/concepts/prad-well-3312/tile-2.webp",
          "rank": 3,
          "slideKey": "TCGA-2A-AAYU-01Z-00-DX1",
          "sha256": "9b50f191563d56a1dc473f57cccdd67af2f745b2c6cec39231b7a853c6370dae",
          "alt": "Real prostate H&E tissue activating SAE latent 3312, recorded activation rank 3"
        },
        {
          "image": "./assets/concepts/prad-well-3312/tile-3.webp",
          "rank": 4,
          "slideKey": "TCGA-2A-A8VL-01Z-00-DX1",
          "sha256": "02819b26dbc34f68e218282cb2d7cc3c57f32123ebf74955a9b2f2fe0ab6ae70",
          "alt": "Real prostate H&E tissue activating SAE latent 3312, recorded activation rank 4"
        },
        {
          "image": "./assets/concepts/prad-well-3312/tile-4.webp",
          "rank": 7,
          "slideKey": "TCGA-2A-A8VV-01Z-00-DX1",
          "sha256": "47e0f6f542c04d3d0ea15efa56d0f6bcb9071c7bd6dd3c4d8cb2a996fcc75476",
          "alt": "Real prostate H&E tissue activating SAE latent 3312, recorded activation rank 7"
        }
      ],
      "discoveryRank": 3,
      "mosaic": "./assets/concepts/prad-well-3312/mosaic.webp"
    },
    {
      "id": "prad-pattern4-8481",
      "tissue": "PRAD",
      "tissueName": "Prostate",
      "taskLabel": "Pattern 4 group",
      "classLabel": "pattern_4_cribriform_poorly_formed_fused",
      "latentIndex": 8481,
      "description": "Real prostate tissue tiles associated with SAE latent 8481 in the morphology-group discovery task. The recorded group is pattern 4, including cribriform, poorly formed, or fused glands.",
      "rankLabel": "Activation rank",
      "selectionDescription": "Four representatives from the saved activation ranking, using available source slides and preferring different slides. Recorded ranks are shown for this latent.",
      "tiles": [
        {
          "image": "./assets/concepts/prad-pattern4-8481/tile-1.webp",
          "rank": 1,
          "slideKey": "TCGA-EJ-5532-01Z-00-DX1",
          "sha256": "b79f3e1543c85fd79ac537d4a5b9f1efb1a9483b459383439d40e07ed7283111",
          "alt": "Real prostate H&E tissue activating SAE latent 8481, recorded activation rank 1"
        },
        {
          "image": "./assets/concepts/prad-pattern4-8481/tile-2.webp",
          "rank": 11,
          "slideKey": "TCGA-EJ-A46I-01Z-00-DX1",
          "sha256": "f83ab16ffdc1c0cfb53e03d4762f783d04d8e27668c1b905ea30ba8c423d2694",
          "alt": "Real prostate H&E tissue activating SAE latent 8481, recorded activation rank 11"
        },
        {
          "image": "./assets/concepts/prad-pattern4-8481/tile-3.webp",
          "rank": 16,
          "slideKey": "TCGA-EJ-5511-01Z-00-DX1",
          "sha256": "dd5505d1e60f03fd49c348f59eb4e1ed165c76c254351e147ee0fac7689cc62a",
          "alt": "Real prostate H&E tissue activating SAE latent 8481, recorded activation rank 16"
        },
        {
          "image": "./assets/concepts/prad-pattern4-8481/tile-4.webp",
          "rank": 21,
          "slideKey": "TCGA-EJ-5512-01Z-00-DX1",
          "sha256": "e4e130ef02636249f956ffdfa7993bd9ff673a88f7f7a2cb08db92f2603fb538",
          "alt": "Real prostate H&E tissue activating SAE latent 8481, recorded activation rank 21"
        }
      ],
      "discoveryRank": 4,
      "mosaic": "./assets/concepts/prad-pattern4-8481/mosaic.webp"
    },
    {
      "id": "hpv-positive-2645",
      "tissue": "HNSCC",
      "tissueName": "Head & neck",
      "taskLabel": "HPV-positive-associated",
      "classLabel": "hpv_pos",
      "latentIndex": 2645,
      "description": "Real head-and-neck tissue tiles used as representatives for SAE latent 2645 in the saved HPV-associated prototype bank. The selected direction is HPV positive.",
      "rankLabel": "Prototype rank",
      "selectionDescription": "Four representatives from the saved HPV-associated prototype ranking. Recorded ranks are shown for this latent.",
      "tiles": [
        {
          "image": "./assets/concepts/hpv-positive-2645/tile-1.webp",
          "rank": 1,
          "slideKey": "TCGA-CN-4735-01Z-00-DX1",
          "sha256": "143863296e07f84c5306be0113e48a33ddddba6d2cdc61bf81cb6e4a45128cd6",
          "alt": "Real head & neck H&E tissue activating SAE latent 2645, recorded prototype rank 1"
        },
        {
          "image": "./assets/concepts/hpv-positive-2645/tile-2.webp",
          "rank": 2,
          "slideKey": "TCGA-CV-A460-01Z-00-DX1",
          "sha256": "8aa1aa468cc9c5cdbdf8c4646e69ec89da1829defc3bae49b7c0b49fabe45622",
          "alt": "Real head & neck H&E tissue activating SAE latent 2645, recorded prototype rank 2"
        },
        {
          "image": "./assets/concepts/hpv-positive-2645/tile-3.webp",
          "rank": 3,
          "slideKey": "TCGA-P3-A5Q5-01Z-00-DX1",
          "sha256": "2a94b2f352a1ced8f2741c5fb9f04b8b9b81803fb7dc256d3b53851af18f6220",
          "alt": "Real head & neck H&E tissue activating SAE latent 2645, recorded prototype rank 3"
        },
        {
          "image": "./assets/concepts/hpv-positive-2645/tile-4.webp",
          "rank": 5,
          "slideKey": "TCGA-CV-6441-01Z-00-DX1",
          "sha256": "f9226bf9d6bb3119e2dc5719a5a68870eba249b4d9be30a36f5257ffff5d918c",
          "alt": "Real head & neck H&E tissue activating SAE latent 2645, recorded prototype rank 5"
        }
      ],
      "mosaic": "./assets/concepts/hpv-positive-2645/mosaic.webp"
    },
    {
      "id": "hpv-negative-7036",
      "tissue": "HNSCC",
      "tissueName": "Head & neck",
      "taskLabel": "HPV-negative-associated",
      "classLabel": "hpv_neg",
      "latentIndex": 7036,
      "description": "Real head-and-neck tissue tiles used as representatives for SAE latent 7036 in the saved HPV-associated prototype bank. The selected direction is HPV negative.",
      "rankLabel": "Prototype rank",
      "selectionDescription": "Four representatives from the saved HPV-associated prototype ranking. Recorded ranks are shown for this latent.",
      "tiles": [
        {
          "image": "./assets/concepts/hpv-negative-7036/tile-1.webp",
          "rank": 1,
          "slideKey": "TCGA-CV-A6K0-01Z-00-DX1",
          "sha256": "0c92f12a5b8139c30d775f13b8716c92a39334d20bf27c072686c852ff8b8779",
          "alt": "Real head & neck H&E tissue activating SAE latent 7036, recorded prototype rank 1"
        },
        {
          "image": "./assets/concepts/hpv-negative-7036/tile-2.webp",
          "rank": 2,
          "slideKey": "TCGA-CV-5979-01Z-00-DX1",
          "sha256": "2917fd27c827ed11895a167b95b7d09d8738158ff494306eedc54f38cc43105a",
          "alt": "Real head & neck H&E tissue activating SAE latent 7036, recorded prototype rank 2"
        },
        {
          "image": "./assets/concepts/hpv-negative-7036/tile-3.webp",
          "rank": 3,
          "slideKey": "TCGA-P3-A6T6-01Z-00-DX1",
          "sha256": "a541eae94bf889c70c234037954dc86092729f67d90a3dcbd309b92cbfedbb32",
          "alt": "Real head & neck H&E tissue activating SAE latent 7036, recorded prototype rank 3"
        },
        {
          "image": "./assets/concepts/hpv-negative-7036/tile-4.webp",
          "rank": 4,
          "slideKey": "TCGA-T2-A6WX-01Z-00-DX1",
          "sha256": "de5ef2b902d38057ee596796677fe64cea5368ca49dba4f12be8d0b5d07f6e34",
          "alt": "Real head & neck H&E tissue activating SAE latent 7036, recorded prototype rank 4"
        }
      ],
      "mosaic": "./assets/concepts/hpv-negative-7036/mosaic.webp"
    }
  ]
};
