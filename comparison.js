(() => {
  "use strict";
  const data = window.SCALE_COMPARISONS;
  const row = document.querySelector("#comparison-case");
  if (!data?.families || !row) return;
  const families = data.families;
  const tumor = row.querySelector("#comparison-tumor");
  const example = row.querySelector("#comparison-example");
  const grid = row.querySelector(".baseline-grid");
  const status = row.querySelector(".baseline-current");
  const roles = ["original", "naive", "ours"];
  const roleNames = { original: "Original tissue", naive: "Naive editing", ours: "SCALE counterfactual" };
  const tissueNames = { coad: "colorectal", prad: "prostate" };

  const directions = { coad: "Normal to tumor", prad: "Well-formed to pattern 4" };
  const remembered = { coad: families.coad[0].id, prad: families.prad[0].id };
  let currentFamily = "coad";
  let current = families.coad[0];
  let request = 0;

  function describe(family, entry) {
    return `${family.toUpperCase()} · ${directions[family]} · ${entry.label} of ${families[family].length}`;
  }

  function options(family, selected) {
    example.replaceChildren();
    families[family].forEach((entry) => {
      const option = document.createElement("option");
      option.value = entry.id;
      option.textContent = entry.label;
      example.append(option);
    });
    example.value = selected;
  }

  async function show(family, caseId) {
    const entry = families[family]?.find((item) => item.id === caseId);
    if (!entry) return;
    const ticket = ++request;
    grid.setAttribute("aria-busy", "true");
    status.textContent = `Loading ${tissueNames[family]} ${entry.label.toLowerCase()}…`;
    try {
      await Promise.all(roles.map((role) => {
        const image = new Image();
        image.src = entry.images[role];
        return image.decode();
      }));
      if (ticket !== request) return;
      roles.forEach((role) => {
        const image = grid.querySelector(`[data-comparison-image="${role}"]`);
        image.src = entry.images[role];
        image.alt = `${roleNames[role]} for ${tissueNames[family]} ${entry.label.toLowerCase()}`;
        image.closest("a").href = entry.images[role];
      });
      currentFamily = family;
      current = entry;
      remembered[family] = entry.id;
      row.dataset.comparisonFamily = family;
      status.textContent = describe(family, entry);
    } catch {
      if (ticket !== request) return;
      tumor.value = currentFamily;
      options(currentFamily, current.id);
      status.textContent = `${describe(currentFamily, current)}. The selected example could not load; please try again.`;
    } finally {
      if (ticket === request) grid.setAttribute("aria-busy", "false");
    }
  }

  tumor.addEventListener("change", () => {
    const family = tumor.value;
    options(family, remembered[family]);
    show(family, example.value);
  });
  example.addEventListener("change", () => show(tumor.value, example.value));
  const targets = new Set(data.targetCells.map(([x, y]) => `${x},${y}`));
  const overlays = [...row.querySelectorAll(".baseline-feature-overlay")];
  overlays.forEach((overlay) => {
    for (let y = 0; y < 4; y++) for (let x = 0; x < 4; x++) {
      const cell = document.createElement("span");
      cell.className = `baseline-grid-cell${targets.has(`${x},${y}`) ? " selected" : ""}`;
      overlay.append(cell);
    }
  });
  row.querySelector("#comparison-targets").addEventListener("change", (event) => {
    overlays.forEach((overlay) => { overlay.hidden = !event.target.checked; });
  });
  tumor.value = currentFamily;
  options(currentFamily, current.id);
  status.textContent = describe(currentFamily, current);
  row.querySelector(".baseline-selectors").hidden = false;
})();
