(() => {
  "use strict";
  const $ = (selector) => document.querySelector(selector);
  const config = window.SCALE_CONFIG || {};
  function safeUrl(value) {
    try { const url = new URL(value); return ["https:", "http:"].includes(url.protocol) ? url.href : null; }
    catch { return null; }
  }
  if (safeUrl(config.repositoryUrl)) document.querySelectorAll("[data-repo-link]").forEach((a) => { a.href = safeUrl(config.repositoryUrl); });
  if (safeUrl(config.paperUrl)) { $("#paper-link").href = safeUrl(config.paperUrl); $("#paper-link").hidden = false; }
  if (config.authors?.length) {
    config.authors.forEach((author, index) => {
      if (index) $("#authors").append(document.createTextNode(" · "));
      const node = document.createElement(safeUrl(author.url) ? "a" : "span");
      node.textContent = author.name;
      if (node.tagName === "A") node.href = safeUrl(author.url);
      $("#authors").append(node);
    });
    $("#authors").hidden = false;
    const affiliations = [...new Set(config.authors.map((a) => a.affiliation).filter(Boolean))];
    if (affiliations.length) { $("#affiliations").textContent = affiliations.join(" · "); $("#affiliations").hidden = false; }
  }
  if (config.citation) $("#citation-text").textContent = config.citation;
  const menu = $(".menu-toggle");
  const nav = $("#primary-nav");
  function closeMenu() { nav.classList.remove("open"); menu.setAttribute("aria-expanded", "false"); menu.setAttribute("aria-label", "Open navigation"); }
  menu.addEventListener("click", () => {
    const open = menu.getAttribute("aria-expanded") !== "true";
    nav.classList.toggle("open", open); menu.setAttribute("aria-expanded", String(open)); menu.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
  });
  nav.querySelectorAll("a").forEach((a) => a.addEventListener("click", closeMenu));
  document.addEventListener("click", (e) => { if (!$(".site-header").contains(e.target)) closeMenu(); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && menu.getAttribute("aria-expanded") === "true") { closeMenu(); menu.focus(); } });
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver((entries) => entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      nav.querySelectorAll('a[href^="#"]').forEach((a) => {
        if (a.hash === `#${entry.target.id}`) a.setAttribute("aria-current", "location"); else a.removeAttribute("aria-current");
      });
    }), { rootMargin: "-15% 0px -55% 0px" });
    document.querySelectorAll("main section[id]").forEach((section) => observer.observe(section));
  }
  $("#hero-range").addEventListener("input", (e) => {
    $(".hero-tissue").style.setProperty("--hero-split", `${e.target.value}%`);
    e.target.setAttribute("aria-valuetext", `${e.target.value}% original image revealed`);
  });
  const range = $("#comparison-range");
  function updateSplit() {
    $("#comparison").style.setProperty("--split", `${range.value}%`);
    range.setAttribute("aria-valuetext", `${range.value}% original image revealed`);
  }
  range.addEventListener("input", updateSplit);
  for (let y = 0; y < 4; y++) for (let x = 0; x < 4; x++) {
    const cell = document.createElement("span");
    cell.className = `selection-cell${x >= 1 && x <= 2 && y >= 1 && y <= 2 ? " selected" : ""}`;
    $("#selection-overlay").append(cell);
  }
  $("#show-selection").addEventListener("change", (e) => { $("#selection-overlay").hidden = !e.target.checked; });
  $("#reset-comparison").addEventListener("click", () => { range.value = "50"; updateSplit(); $("#show-selection").checked = false; $("#selection-overlay").hidden = true; });
  updateSplit();
  $("#copy-citation").addEventListener("click", async () => {
    try {
      if (!navigator.clipboard?.writeText) throw new Error("Clipboard unavailable");
      await navigator.clipboard.writeText($("#citation-text").textContent);
      $("#copy-citation").textContent = "Citation copied"; $("#copy-status").textContent = "Project citation copied to clipboard.";
      setTimeout(() => { $("#copy-citation").textContent = "Copy project citation"; }, 2500);
    } catch {
      $(".citation-details").open = true;
      const selection = window.getSelection(); const textRange = document.createRange(); textRange.selectNodeContents($("#citation-text")); selection.removeAllRanges(); selection.addRange(textRange);
      $("#copy-status").textContent = "Citation selected. Press Control+C or Command+C to copy.";
    }
  });
})();
