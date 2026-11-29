(() => {
  "use strict";
  const data = window.SCALE_PROGRESSIVE;
  const section = document.querySelector("#progressive-editing");
  if (!data?.frames?.length || !section) return;
  const $ = (selector) => section.querySelector(selector);
  const image = $("#replay-frame");
  const overlay = $("#replay-overlay");
  const range = $("#replay-range");
  const play = $("#replay-play");
  const motion = matchMedia("(prefers-reduced-motion: reduce)");
  const cached = new Map();
  let current = 0, ticket = 0, sequence = 0, timer;
  let playing = false, used = false, autoStarted = false;

  function load(index) {
    if (!cached.has(index)) {
      const frame = new Image();
      frame.src = data.frames[index].image;
      const ready = frame.decode().catch((error) => { cached.delete(index); throw error; });
      cached.set(index, ready);
    }
    return cached.get(index);
  }

  function rectangle(x, y, width, height, className) {
    const rect = document.createElementNS("http://www.w3.org/2000/svg", "rect");
    Object.entries({ x, y, width, height, class: className, "vector-effect": "non-scaling-stroke" }).forEach(([key, value]) => rect.setAttribute(key, value));
    return rect;
  }

  function paint(frame) {
    overlay.replaceChildren();
    const active = new Set(frame.targetsThisStep.map((cell) => cell.join(",")));
    const edited = new Set(frame.editedCells.map((cell) => cell.join(",")));
    data.targetCells.forEach(([x, y]) => {
      const key = `${x},${y}`;
      const state = active.has(key) ? "current" : edited.has(key) ? "earlier" : "pending";
      overlay.append(rectangle(x * 256 + 3, y * 256 + 3, 250, 250, `replay-cell replay-cell-${state}`));
    });
    if (frame.window) {
      const w = frame.window;
      overlay.append(rectangle(w.x + 4, w.y + 4, w.width - 8, w.height - 8, "replay-window-shadow"));
      overlay.append(rectangle(w.x + 4, w.y + 4, w.width - 8, w.height - 8, "replay-window"));
    }
    $("#replay-step-label").textContent = frame.label;
    $("#replay-count").textContent = `${frame.editedCount} / ${data.targetCount}`;
    $("#replay-progress").value = frame.editedCount;
    $("#replay-position").textContent = `${frame.stage} / ${data.stepCount}`;
    $("#replay-target-legend").textContent = frame.stage ? "This step" : "Planned targets";
    $("#replay-step-detail").textContent = frame.stage
      ? `${frame.targetsThisStep.length} feature targets in this window. ${frame.editedCount} of ${data.targetCount} targets completed.`
      : "26 feature targets selected across an 8 × 8 region grid.";
    range.value = frame.stage;
    range.setAttribute("aria-valuetext", `${frame.label}; ${frame.editedCount} of 26 targets completed`);
  }

  function buttonState() {
    play.textContent = playing ? "Pause" : current === data.stepCount ? "Replay" : "Play";
    play.setAttribute("aria-pressed", String(playing));
  }

  function stop() {
    playing = false;
    sequence++;
    clearTimeout(timer);
    buttonState();
  }

  async function show(index) {
    const update = ++ticket;
    $(".replay-canvas").setAttribute("aria-busy", "true");
    try {
      await load(index);
      if (update !== ticket) return false;
      current = index;
      image.src = data.frames[index].image;
      image.alt = index ? `Saved COAD canvas after editing window ${index} of 8` : "Original COAD region before progressive editing";
      paint(data.frames[index]);
      buttonState();
      return true;
    } catch {
      if (update === ticket) {
        stop();
        range.value = current;
        $("#replay-step-detail").textContent = "This frame could not load. Try Play again, or open the GIF or video below.";
      }
      return false;
    } finally {
      if (update === ticket) $(".replay-canvas").setAttribute("aria-busy", "false");
    }
  }

  function schedule(run) {
    timer = setTimeout(async () => {
      if (!playing || run !== sequence) return;
      const success = await show(current + 1);
      if (!success || !playing || run !== sequence) return;
      if (current === data.stepCount) stop(); else schedule(run);
    }, current === 0 ? 1400 : 1000);
  }

  async function start() {
    const run = ++sequence;
    playing = true;
    buttonState();
    try {
      await Promise.all(data.frames.map((_, index) => load(index)));
      if (!playing || run !== sequence) return;
      if (current === data.stepCount && !await show(0)) return;
      if (playing && run === sequence) schedule(run);
    } catch {
      if (run !== sequence) return;
      stop();
      $("#replay-step-detail").textContent = "The replay could not load completely. You can retry or open the GIF or video below.";
    }
  }

  play.addEventListener("click", () => { used = true; if (playing) stop(); else start(); });
  $("#replay-restart").addEventListener("click", () => { used = true; stop(); show(0); });
  range.addEventListener("input", () => { used = true; stop(); show(Number(range.value)); });
  $("#replay-show-overlay").addEventListener("change", (event) => { overlay.toggleAttribute("hidden", !event.target.checked); });
  document.addEventListener("visibilitychange", () => { if (document.hidden) stop(); });
  motion.addEventListener?.("change", () => { if (motion.matches) stop(); });
  if ("IntersectionObserver" in window) {
    new IntersectionObserver((entries) => entries.forEach((entry) => {
      if (!entry.isIntersecting || entry.intersectionRatio < .35) { stop(); return; }
      if (!autoStarted && !used && !motion.matches) { autoStarted = true; start(); }
    }), { threshold: .35 }).observe($(".replay-viewer"));
  }
  $("#replay-whole-slide-link").addEventListener("click", () => {
    const task = document.querySelector("#gallery-task");
    const scope = document.querySelector("#gallery-scope");
    task.value = "all";
    scope.value = "whole-slide";
    scope.dispatchEvent(new Event("change", { bubbles: true }));
  });
  section.querySelectorAll("[data-replay-control]").forEach((element) => { element.hidden = false; });
  paint(data.frames[0]);
})();
