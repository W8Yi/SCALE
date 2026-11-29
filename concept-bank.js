(() => {
  "use strict";
  const bank = window.SCALE_CONCEPT_BANK;
  const section = document.querySelector("#concept-bank");
  if (!bank?.concepts?.length || !section) return;
  const dialog = document.querySelector("#concept-dialog");
  const tiles = document.querySelector("#concept-dialog-tiles");
  const cards = [...section.querySelectorAll(".concept-card")];
  let activeCard;
  const node = (tag, text, className) => {
    const element = document.createElement(tag);
    if (text) element.textContent = text;
    if (className) element.className = className;
    return element;
  };

  function openConcept(concept, card) {
    activeCard = card;
    document.querySelector("#concept-dialog-meta").textContent = `${concept.tissue} · ${concept.taskLabel}`;
    document.querySelector("#concept-dialog-title").textContent = `SAE latent ${concept.latentIndex}`;
    document.querySelector("#concept-dialog-description").textContent = concept.description;
    document.querySelector("#concept-dialog-selection").textContent = concept.selectionDescription;
    tiles.replaceChildren();
    concept.tiles.forEach((tile) => {
      const figure = node("figure");
      const link = node("a");
      link.href = tile.image;
      link.target = "_blank";
      link.rel = "noopener";
      const image = node("img");
      image.src = tile.image;
      image.alt = tile.alt;
      image.width = 256;
      image.height = 256;
      link.append(image);
      const caption = node("figcaption");
      caption.append(node("strong", `${concept.rankLabel} ${tile.rank}`), node("span", tile.slideKey));
      figure.append(link, caption);
      tiles.append(figure);
    });
    dialog.showModal();
  }

  if (typeof dialog.showModal === "function") {
    cards.forEach((card) => card.addEventListener("click", (event) => {
      const concept = bank.concepts.find((item) => item.id === card.dataset.conceptId);
      if (!concept || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      openConcept(concept, card);
    }));
    document.querySelector("#concept-close").addEventListener("click", () => dialog.close());
    dialog.addEventListener("click", (event) => {
      if (event.target !== dialog) return;
      const rect = dialog.getBoundingClientRect();
      if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
    });
    dialog.addEventListener("close", () => activeCard?.focus({ preventScroll: true }));
  }

  const filters = [...section.querySelectorAll("[data-concept-filter]")];
  filters.forEach((button) => button.addEventListener("click", () => {
    const tissue = button.dataset.conceptFilter;
    filters.forEach((filter) => filter.setAttribute("aria-pressed", String(filter === button)));
    let visible = 0;
    cards.forEach((card) => {
      card.hidden = tissue !== "all" && card.dataset.tissue !== tissue;
      if (!card.hidden) visible++;
    });
    document.querySelector("#concept-count").textContent = `${visible} concepts · ${visible * 4} representative tiles`;
  }));
  document.querySelector("#concept-filters").hidden = false;
})();
