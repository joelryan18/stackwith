import { setupLakeCamera, setupLakeSound } from "./atlas-camera.js";
/* Both compositions start with an accessible still until the first rendered frame. */
export function createOpeningRelief(canvas, links, onChange, onActivate) {
  const artwork = canvas?.closest(".atlas-relief");
  const sky = new URLSearchParams(location.search).get("view") !== "stack";
  const cover = artwork?.closest(".atlas-cover");
  const split = cover?.querySelector("[data-split]");
  const camera = sky && cover ? setupLakeCamera(cover, () => renderer, setEclipse) : null;
  const mute = sky && cover ? setupLakeSound() : null;
  if (!sky && canvas) {
    document.body.classList.remove("show-eclipse");
    canvas.dataset.view = "stack";
    const picture = artwork.querySelector("picture");
    picture.querySelectorAll("source").forEach(source => source.remove());
    const image = picture.querySelector("img");
    image.src = "/assets/images/joel-stack.webp";
    image.alt = "Four machined rings with a brushed steel dial and two looped cables.";
    const sceneLink = document.querySelector("[data-scene-link]");
    sceneLink.href = "/";
    sceneLink.firstChild.textContent = "Eclipse study ";
    cover.querySelector(".spin-hint").textContent = "Drag to rotate";
    cover.querySelectorAll(".work-shot").forEach(el => {
      const thumb = document.createElement("img");
      thumb.alt = "";
      thumb.width = 360;
      thumb.height = 270;
      thumb.src = el.dataset.shot;
      el.append(thumb);
    });
  }
  const controls = artwork?.querySelector(".atlas-relief__tools");
  const eclipse = artwork?.closest(".atlas-cover").querySelector("[data-eclipse]");
  const dusk = cover.querySelector("[data-dusk]");
  const lighting = cover.querySelector(".lake-light");
  const invite = cover.querySelector(".lake-invite");
  const fullscreen = document.querySelector(".lake-fullscreen");
  if (sky && fullscreen && document.fullscreenEnabled) {
    fullscreen.hidden = false;
    fullscreen.addEventListener("click", async () => {
      try {
        if (document.fullscreenElement) await document.exitFullscreen();
        else await document.documentElement.requestFullscreen();
      } catch { fullscreen.hidden = true; }
    });
    document.addEventListener("fullscreenchange", () => {
      const active = !!document.fullscreenElement;
      fullscreen.ariaLabel = fullscreen.title = active ? "Exit fullscreen" : "Enter fullscreen";
      fullscreen.querySelector("path").setAttribute("d", active
        ? "M9 3v6H3m12-6v6h6M9 21v-6H3m12 6v-6h6"
        : "M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6");
    });
  }
  const unfold = artwork?.querySelector("#atlas-relief-unfold");
  const turnButtons = artwork?.querySelectorAll("[data-relief-turn]") || [];
  const locator = artwork?.querySelector("[data-moon-target]");
  const moonLabel = locator?.querySelector("[data-moon-label]");
  const title = artwork?.querySelector("[data-relief-title]");
  const figure = artwork?.querySelector("[data-relief-figure]");
  const close = sky ? "Return to shore" : "Assemble";
  const open = sky ? "Fly through rings" : "Pull apart";
  const originalTitle = title?.textContent;
  const originalFigure = figure?.textContent;
  let renderer;
  let generation = 0;
  let live = false;
  let loading = false;
  let failed = false;
  let allowed = false;
  let visible = false;
  let paused = true;
  let expanded = false;
  let travel = 0, route = 0;
  let hovered = null;
  let focused = null;
  let selectedPart = -1;

  function selectPart() {
    const link = live && (hovered || focused);
    const index = link ? Number(link.dataset.world) : -1;
    if (index === selectedPart) return;
    selectedPart = index;
    renderer?.setPreview(index);
    if (figure) figure.textContent = link ? `${sky ? "Moon" : "Part"} ${String(index + 1).padStart(2, "0")}` : originalFigure;
    artwork.toggleAttribute("data-preview", !!link);
    if (title) title.textContent = link ? link.querySelector(".atlas-door__title").textContent : originalTitle;
  }

  function showControls(ready) {
    live = ready;
    camera?.show(ready);
    if (artwork) artwork.dataset.live = String(ready);
    if (controls) controls.hidden = !ready;
    invite.hidden = !ready || !sky;
    lighting.hidden = eclipse.hidden = !sky;
    if (split) split.hidden = !ready || sky;
    if (unfold) unfold.hidden = !sky;
    if (!sky && canvas) canvas.dataset.view = "stack";
    if (!ready) {
      expanded = false;
      artwork?.removeAttribute("data-expanded");
      setEclipse(0, true);
      unfold?.setAttribute("aria-pressed", "false");
      if (split) split.setAttribute("aria-pressed", "false");
      if (unfold) unfold.ariaLabel = unfold.title = open;
      if (locator) locator.hidden = true;
    }
    selectPart();
    onChange();
  }

  function retire() {
    generation++;
    loading = false;
    const previous = renderer;
    renderer = null;
    previous?.dispose();
    if (previous && canvas.isConnected) {
      // The renderer releases its WebGL context on teardown. A fresh canvas
      // can acquire a new context when a visitor later enables motion.
      const replacement = canvas.cloneNode(false);
      canvas.replaceWith(replacement);
      canvas = replacement;
    }
    showControls(false);
  }

  async function load() {
    loading = true;
    const current = ++generation;
    const unavailable = () => {
      if (current !== generation) return;
      failed = true;
      retire();
    };
    try {
      const { mountAtlasRelief } = await import(canvas.dataset.scene);
      if (current !== generation || !visible) return;
      const next = mountAtlasRelief(canvas, {
        previews: sky ? Array.from(links, link => link.querySelector(".work-shot").dataset.shot) : [],
        onReady() { if (current === generation) showControls(true); },
        onUnavailable: unavailable,
        onToggle: sky ? toggleEclipse : toggleParts,
        onActivate(target, event) { onActivate(links[target.index], event, target); },
        onAim(target) {
          locator.hidden = !target;
          if (!target) return;
          const label = links[target.index].querySelector(".atlas-door__title").textContent;
          if (moonLabel.textContent !== label) moonLabel.textContent = label;
          locator.style.setProperty("--moon-x", target.x.toFixed(1) + "px");
          locator.style.setProperty("--moon-y", target.y.toFixed(1) + "px");
          locator.style.setProperty("--moon-radius", (target.radius + 8).toFixed(1) + "px");
        },
      });
      // Mount may report failure synchronously or a preference may have changed
      // during the import. The superseded renderer must never claim the poster.
      if (current !== generation) { next?.dispose(); return; }
      renderer = next;
      if (sky && eclipse.getAttribute("aria-pressed") === "true") renderer.setEclipse(1, true);
      if (selectedPart >= 0) renderer.setPreview(selectedPart);
      renderer.setTravel(travel, route);
      renderer.setPaused(paused);
    } catch {
      unavailable();
    } finally {
      if (current === generation) loading = false;
    }
  }

  function update(eligible, inOpening, suspended, position = 0, distance = 0) {
    if (!canvas) return;
    if (!inOpening || distance > 1) mute?.();
    visible = inOpening;
    if (eligible !== allowed) {
      allowed = eligible;
      failed = false;
      if (!eligible) retire();
    }
    const nextPaused = !inOpening || suspended;
    if (paused !== nextPaused) {
      paused = nextPaused;
      renderer?.setPaused(paused);
    }
    if (allowed && visible && (position !== travel || route !== distance)) {
      travel = position;
      route = distance;
      renderer?.setTravel(travel, route);
    }
    if (allowed && visible && !renderer && !loading && !failed) load();
  }

  function setEclipse(amount, immediate = false) {
    if (!sky) return;
    const night = amount >= .5;
    dusk.setAttribute("aria-pressed", String(!night));
    eclipse.setAttribute("aria-pressed", String(amount >= .5));
    if (renderer && live) renderer.setEclipse(amount, immediate);
    else {
      // The poster path works even when motion or WebGL is unavailable.
      const image = artwork.querySelector("picture img");
      const path = "/assets/images/joel-" + (night ? "totality" : "lake");
      artwork.querySelector("picture source").srcset = path + "-portrait.webp";
      image.src = path + ".webp";
      image.alt = night ? "A blue eclipse above a mountain lake." : "A ringed planet rises above a mountain lake at dusk.";
    }
  }
  function toggleEclipse() {
    setEclipse(eclipse.getAttribute("aria-pressed") === "true" ? 0 : 1);
  }
  if (sky) {
    lighting.hidden = eclipse.hidden = false;
    dusk.addEventListener("click", () => setEclipse(0));
    eclipse.addEventListener("click", () => setEclipse(1));
    document.addEventListener("keydown", event => {
      if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey || event.repeat) return;
      if (!document.body.classList.contains("atlas-opening-visible") || document.body.classList.contains("lake-shooting")
        || document.querySelector("dialog[open]") || !event.target.matches("body, #hero-title, #main")) return;
      const key = event.key.toLowerCase();
      if (key === "e") toggleEclipse();
      if (!live) return;
      if (key === "s" || key === "w") renderer.skyEffect(key);
      if (key === " ") {
        event.preventDefault();
        document.querySelector(".worlds__motion").click();
      }
    });
  }
  function toggleParts() {
    if (!renderer || !live) return;
    expanded = !expanded;
    renderer.setExpanded(expanded);
    unfold.setAttribute("aria-pressed", String(expanded));
    artwork.toggleAttribute("data-expanded", expanded);
    split?.setAttribute("aria-pressed", String(expanded));
    unfold.ariaLabel = unfold.title = expanded ? close : open;
  }
  unfold?.addEventListener("click", toggleParts);
  split?.addEventListener("click", toggleParts);
  for (const button of turnButtons) {
    button.addEventListener("click", () => {
      if (live) renderer?.turn(Number(button.dataset.reliefTurn));
    });
  }
  for (const link of links) {
    link.addEventListener("pointerenter", event => {
      if (event.pointerType !== "touch") { hovered = link; selectPart(); }
    });
    link.addEventListener("pointerleave", () => { hovered = null; selectPart(); });
    link.addEventListener("focus", () => { focused = link; hovered = null; selectPart(); });
    link.addEventListener("blur", () => { focused = null; selectPart(); });
  }

  return {
    update,
    get live() { return live; },
    // Rendering happens synchronously so the neutral artwork can be exported
    // from the same canvas without enabling preserveDrawingBuffer in production.
    renderStill() { return renderer?.renderStill(); },
    stats() { return { ...renderer?.stats(), live, loading, failed, expanded, paused }; },
  };
}
