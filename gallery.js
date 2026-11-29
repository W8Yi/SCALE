(() => {
  "use strict";
  const collection = window.SCALE_GALLERY;
  const $ = (selector) => document.querySelector(selector);
  const grid = $("#gallery-grid");
  if (!collection || !grid) return;
  const dialog = $("#gallery-dialog");
  const labels = { BRCA: "BRCA · Breast", COAD: "COAD · Colorectal", HNSCC: "HNSCC · HPV status", KIRC: "KIRC · Kidney", LUNG: "Lung subtype", PRAD: "PRAD · Prostate" };
  let filtered = [];
  let limit = 12;
  let current = null;
  let openerId = null;
  function element(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  }
  [...new Set(collection.examples.map((item) => item.task))].sort().forEach((task) => {
    const option = element("option", "", labels[task] || task);
    option.value = task;
    $("#gallery-task").append(option);
  });
  function render() {
    const task = $("#gallery-task").value;
    const scope = $("#gallery-scope").value;
    filtered = collection.examples.filter((item) => (task === "all" || item.task === task) && (scope === "all" || item.scope === scope));
    grid.replaceChildren();
    filtered.slice(0, limit).forEach((item) => {
      const card = element("button", "gallery-card");
      card.type = "button";
      card.dataset.exampleId = item.id;
      card.setAttribute("aria-label", `Inspect ${item.task}: ${item.title}`);
      const picture = element("div", "gallery-card-picture");
      const image = element("img");
      image.src = item.thumbnail;
      image.alt = `${item.task}: original tissue on the left, saved counterfactual on the right`;
      image.loading = "lazy"; image.width = 640; image.height = 320;
      picture.append(image);
      const content = element("div", "gallery-card-content");
      const meta = element("div", "gallery-card-meta");
      meta.append(element("span", "", item.task), element("span", "", item.scope === "whole-slide" ? "Whole-slide preview" : "Edited region"));
      content.append(meta, element("h3", "", item.title), element("p", "gallery-card-slide", item.displaySlide));
      const evidence = item.score ? `${item.score.scope} · ${item.score.label}: ${(item.score.source * 100).toFixed(1)}% → ${(item.score.edited * 100).toFixed(1)}%` : "Qualitative example · inspect morphology";
      content.append(element("p", "gallery-card-score", evidence));
      const footer = element("div", "gallery-card-footer");
      const coverage = item.kind === "tile-coverage" ? "40% · 60% · 80% edited" : item.selectedCellCount == null ? "Qualitative showcase" : item.selectedCellCount + " selected cells";
      footer.append(element("span", "", coverage), element("span", "", item.kind === "tile-coverage" ? "Inspect series" : "Inspect pair"));
      content.append(footer); card.append(picture, content);
      card.addEventListener("click", () => { openerId = item.id; openExample(item); });
      grid.append(card);
    });
    $("#gallery-count").textContent = `${filtered.length} ${filtered.length === 1 ? "example" : "examples"}${filtered.length > limit ? ` · showing ${Math.min(limit, filtered.length)}` : ""}`;
    $("#gallery-more").hidden = filtered.length <= limit;
    if (!filtered.length) grid.append(element("p", "gallery-empty", "No examples match these filters."));
  }
  ["#gallery-task", "#gallery-scope"].forEach((selector) => $(selector).addEventListener("change", () => { limit = 12; render(); }));
  $("#gallery-more").addEventListener("click", () => { limit += 12; render(); });
  function openExample(item) {
    current = item;
    $("#gallery-dialog-meta").textContent = `${item.task} · ${item.scope === "whole-slide" ? "Whole-slide image" : "Region image"}`;
    $("#gallery-dialog-title").textContent = item.title;
    $("#gallery-dialog-id").textContent = item.displaySlide;
    $("#gallery-dialog-description").textContent = item.description;
    $("#gallery-before").src = item.original;
    $("#gallery-before").alt = `Original ${item.task} tissue for ${item.id}`;
    $("#gallery-after").src = item.counterfactual;
    $("#gallery-after").alt = `Saved ${item.task} counterfactual for ${item.id}`;
    $("#gallery-comparison").style.aspectRatio = `${item.dimensions[0]} / ${item.dimensions[1]}`;
    $("#gallery-source-link").href = item.original;
    $("#gallery-edited-link").href = item.counterfactual;
    $("#gallery-range").value = "50";
    updateSplit();
    const isSeries = item.kind === "tile-coverage";
    $("#gallery-comparison").hidden = isSeries;
    $("#gallery-series").hidden = !isSeries;
    $("#gallery-series").replaceChildren();
    $("#gallery-figure-help").textContent = isSeries ? "Source and the three saved edited-tile coverage levels. Each image retains its figure crop." : "Drag the divider or use the arrow keys to compare the saved images.";
    if (isSeries) item.variants.forEach((frame) => {
      const figure = element("figure");
      const image = element("img");
      image.src = frame.image; image.alt = `COAD coverage series: ${frame.label}`;
      image.width = frame.dimensions[0]; image.height = frame.dimensions[1];
      figure.append(image, element("figcaption", "", frame.label));
      $("#gallery-series").append(figure);
    });
    $("#gallery-dialog-score").replaceChildren();
    $("#gallery-dialog-score").hidden = !item.score;
    if (item.score) $("#gallery-dialog-score").append(element("p", "", `${item.score.scope} · ${item.score.label}`), element("strong", "", `${(item.score.source * 100).toFixed(2)}% → ${(item.score.edited * 100).toFixed(2)}%`), element("p", "", item.score.note));
    const facts = [["Image scope", item.scope === "whole-slide" ? "Saved whole-slide preview" : "Saved edited region"], [item.imageSourceType === "figure" ? "Extracted figure image" : "Saved source image", `${item.dimensions[0].toLocaleString()} × ${item.dimensions[1].toLocaleString()} px`], ["Classifier evidence", item.score ? item.score.scope : "Qualitative example"]];
    if (item.selectedCellCount != null) facts.push(["Selected cells", String(item.selectedCellCount)]);
    if (isSeries) facts.push(["Edited-tile fractions", "40% / 60% / 80%"]);
    if (item.scope === "whole-slide") facts.push(["Whole-slide canvas", `${item.fullCanvasDimensions[0].toLocaleString()} × ${item.fullCanvasDimensions[1].toLocaleString()} px`]);
    if (item.id === "coad-center-2x2") facts.push(["Local steering support", "Middle 2 × 2 of a 4 × 4 window"]);
    $("#gallery-dialog-facts").replaceChildren();
    facts.forEach(([key, value]) => { const row = element("div"); row.append(element("dt", "", key), element("dd", "", value)); $("#gallery-dialog-facts").append(row); });
    $("#gallery-dialog-evidence").textContent = item.evidenceNote;
    const index = filtered.findIndex((candidate) => candidate.id === item.id);
    $("#gallery-position").textContent = `${index + 1} / ${filtered.length}`;
    $("#gallery-previous").disabled = index <= 0;
    $("#gallery-next").disabled = index >= filtered.length - 1;
    if (!dialog.open) dialog.showModal();
  }
  function updateSplit() {
    $("#gallery-comparison").style.setProperty("--split", `${$("#gallery-range").value}%`);
    $("#gallery-range").setAttribute("aria-valuetext", `${$("#gallery-range").value}% original image revealed`);
  }
  $("#gallery-range").addEventListener("input", updateSplit);
  $("#gallery-close").addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", (event) => {
    if (event.target !== dialog) return;
    const b = dialog.getBoundingClientRect();
    if (event.clientX < b.left || event.clientX > b.right || event.clientY < b.top || event.clientY > b.bottom) dialog.close();
  });
  dialog.addEventListener("close", () => { const restored = openerId ? document.querySelector(`[data-example-id="${CSS.escape(openerId)}"]`) : null; (restored || $("#gallery-task")).focus(); });
  function move(offset) { const index = filtered.findIndex((item) => item.id === current.id); if (filtered[index + offset]) openExample(filtered[index + offset]); }
  $("#gallery-previous").addEventListener("click", () => move(-1));
  $("#gallery-next").addEventListener("click", () => move(1));
  $("#open-coverage-example")?.addEventListener("click", () => {
    $("#gallery-task").value = "all"; $("#gallery-scope").value = "all"; render();
    openerId = "coad-tile-coverage";
    openExample(collection.examples.find((item) => item.id === openerId));
  });
  render();
})();
