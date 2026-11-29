(() => {
  "use strict";
  const families = window.SCALE_COMPARISONS?.families;
  if (!families) return;
  const roles = ["original", "naive", "ours"];
  const roleNames = { original: "Original tissue", naive: "Naive editing", ours: "SCALE counterfactual" };
  const tissueNames = { coad: "colorectal", prad: "prostate" };

  document.querySelectorAll("[data-comparison-family]").forEach((row) => {
    const family = row.dataset.comparisonFamily;
    const cases = families[family];
    if (!cases?.length) return;
    const select = row.querySelector("select");
    const grid = row.querySelector(".baseline-grid");
    const status = row.querySelector(".baseline-current");
    let current = cases[0];
    let request = 0;
    const describe = (entry) => `${family.toUpperCase()} · ${entry.label} of ${cases.length} · 1,024 × 1,024 px`;
    select.value = current.id;
    status.textContent = describe(current);
    row.querySelector(".baseline-choice").hidden = false;

    select.addEventListener("change", async () => {
      const entry = cases.find((item) => item.id === select.value);
      if (!entry) return;
      const ticket = ++request;
      grid.setAttribute("aria-busy", "true");
      status.textContent = `Loading ${entry.label.toLowerCase()}…`;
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
        current = entry;
        status.textContent = describe(entry);
      } catch {
        if (ticket !== request) return;
        select.value = current.id;
        status.textContent = `${describe(current)}. The selected example could not load; please try again.`;
      } finally {
        if (ticket === request) grid.setAttribute("aria-busy", "false");
      }
    });
  });
})();
