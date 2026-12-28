/* Navigation and readable HTML work independently of the optional Atlas.
   worlds-live means a model frame rendered, never just that loading started. */
import { createVoyage } from "./atlas-voyage.js";
import { createAtlasDesk } from "./atlas-desk.js";
import { initAtlasTransitions } from "./atlas-transitions.js";
import { initAtlasNavigation, createAtlasWayfinding } from "./atlas-navigation.js";
import { createAtlasExhibition } from "./atlas-exhibition.js";
import { createAtlasAperture } from "./atlas-aperture.js";
import { createOpeningRelief } from "./atlas-opening-controller.js";
const body = document.body;
// The privacy notice can wrap as fonts load or the viewport narrows.
function reserveNoticeSpace() {
  const notice = body.querySelector(".consent");
  if (notice) {
    const fitNotice = new ResizeObserver(() => {
      if (!notice.isConnected) return fitNotice.disconnect();
      body.style.setProperty("--notice-height", notice.offsetHeight + "px");
    });
    fitNotice.observe(notice);
  }
}
if (document.readyState === "complete") reserveNoticeSpace();
else document.addEventListener("DOMContentLoaded", reserveNoticeSpace, { once: true });
const reduced = matchMedia("(prefers-reduced-motion: reduce)");
const phone = matchMedia("(max-width: 700px)");
const connection = navigator.connection;
const canvas = document.getElementById("hubgl");
const reliefCanvas = document.getElementById("atlas-relief-canvas");
const hero = document.querySelector(".worlds");
const intro = document.querySelector(".worlds__intro");
const header = document.querySelector(".atelier-nav");
const main = document.querySelector(".atelier-main");
const catalog = document.getElementById("catalog");
const voyage = createVoyage(body, intro, catalog);
const updateDesk = createAtlasDesk({ reduced, body });
const exhibition = createAtlasExhibition({ reduced, body, onLayout: measure });
const aperture = createAtlasAperture({ reduced, body });
const wayfinding = createAtlasWayfinding();
initAtlasTransitions();
initAtlasNavigation();
const visual = document.querySelector(".worlds__visual");
const motionButton = document.querySelector(".worlds__motion");
const lightButton = document.querySelector(".worlds__light");
const hint = document.querySelector(".worlds__hint");
const dragSurface = document.querySelector(".worlds__drag");
const pointerHint = document.querySelector(".atlas-pointer");
const pointerLabel = document.querySelector("[data-pointer-label]");
const chapterLinks = [...document.querySelectorAll(".worlds__map a")];
const chapters = [...document.querySelectorAll(".worlds__chapter")];
const landmarkLayer = document.querySelector(".worlds__landmarks");
const landmarks = [...document.querySelectorAll(".worlds__landmarks a")];
const lens = document.querySelector(".atlas-lens");
const detailButton = document.querySelector("[data-lens-detail]");
const detailNote = document.querySelector("[data-lens-detail-note]");
const rotationButtons = [...document.querySelectorAll("[data-lens-turn]")];
const resetRotation = document.querySelector("[data-lens-reset]");
const rotationReadout = document.querySelector("[data-lens-angle]");
const annotationLayer = document.querySelector(".atlas-lens__annotations");
const annotations = [...document.querySelectorAll(".atlas-annotation")];
const featureNames = [
  ["Carved arcade", "Reflecting pool"],
  ["Crystal growths", "Suspended mineral"],
  ["Terracotta seating", "Silver sculpture"],
  ["Elevated skybridge", "Pocket garden"],
];
const detailNotes = [
  "Carved arch stones, fluted columns, and a courtyard full of small things.",
  "Layered mineral growths held inside a turning copper instrument.",
  "Individual seats, terracotta brickwork, and a circuit of light.",
  "Glazed towers, rooftop machinery, and a bridge above the city.",
];
const lensButtons = [...document.querySelectorAll("[data-lens-world]")];
const doorLinks = [...document.querySelectorAll(".atlas-doors a")];
const lensTriggers = [...landmarks, ...doorLinks].filter(Boolean);
const overviewContent = [document.querySelector(".atlas-cover"), document.querySelector(".worlds__map")].filter(Boolean);
const year = document.getElementById("year");
if (year) year.textContent = new Date().getFullYear();

/* Real project screens also supply the inline Atlas close-ups. The exhibition
   controller owns their layout; every article keeps its native project links. */
const directory = document.querySelector("[data-directory]");

/* Native dialog handles focus trapping, Escape, and inert background content. */
const menu = document.querySelector(".atelier-menu");
const menuButton = document.querySelector(".atelier-menu-toggle");
let menuFocusTarget = null;
if (menu && menuButton && typeof menu.showModal === "function") {
  const closeMenu = () => { if (menu.open) menu.close(); };
  menuButton.addEventListener("click", () => {
    menu.showModal();
    syncPlayback();
    menuButton.setAttribute("aria-expanded", "true");
    document.documentElement.classList.add("atelier-menu-open");
  });
  menu.querySelector(".atelier-menu__close")?.addEventListener("click", closeMenu);
  menu.querySelectorAll("a:not([data-section-link])").forEach(link => link.addEventListener("click", closeMenu));
  menu.addEventListener("close", () => {
    menuButton.setAttribute("aria-expanded", "false");
    document.documentElement.classList.remove("atelier-menu-open");
    (menuFocusTarget || menuButton).focus({ preventScroll: true });
    menuFocusTarget = null;
    syncPlayback();
  });
  menuButton.hidden = false;
  body.classList.add("atelier-menu-ready");
}

let scene;
let frames = 0;
let progress = 0;
let targetProgress = 0;
let after = 0;
let targetAfter = 0;
let turn = 0;
let targetTurn = 0;
let phase = 0;
let paused = false;
let inView = true;
let galleryCovered = false;
let openingOwnsFrame = false;
let openingAtHeader = false;
let openingTravel = 0;
let pageActive = true;
let warmTimer = 0;
let raf = 0;
let lastFrame = 0;
let scrollStops = [0, 1, 2, 3, 4];
let loading = false;
let activeLoad;
let reason = "loading";
let disposed = false;
let hasRendered = false;
// The initial hash may land before fonts, either renderer or the shorter
// directory are ready. Correct a small offset once after all three settle.
let initialSection = ["#practice","#notes","#catalog"].includes(location.hash)
  ? document.getElementById(location.hash.slice(1)) : null;
let alignTimer;
const releaseAnchor = () => { clearTimeout(alignTimer); initialSection = null; };
if (initialSection) {
  for (const event of ["wheel","pointerdown","keydown","touchstart","hashchange"]) {
    addEventListener(event,releaseAnchor,{passive:true,once:true});
  }
}
let pressedPointer = null;
let startX = 0;
let startY = 0;
let gestureStart = 0;
let dragged = false;
let startTurn = 0;
let currentChapter = -1;
let inspectedWorld = -1;
let coverReveal;
let coverRevealTimer = 0;
let inspection = 0;
let inspectionStage = 1;
let targetInspectionStage = 1;
let inspectionOrigin = 0;
let inspectionReturn;
let thumbnailRequest = 0;
let nightEnabled = false;
let night = 0;
let detailMode = false;
let detail = 0;
let displayedAngle = null;
const pointer = [0, 0];
const targetPointer = [0, 0];
const eligible = () => !reduced.matches && !connection?.saveData && !disposed;
const opening = createOpeningRelief(reliefCanvas, doorLinks, () => {
  updateSceneControls();
  queueMicrotask(measure);
  // Let the visitor see and turn the sculpture before warming the larger
  // chapter model. Direct chapter visits and link intent take priority.
  if (eligible() && openingOwnsFrame && !scene && !loading && !warmTimer) {
    warmTimer = setTimeout(() => { warmTimer = 0; warmWorlds(); }, 1200);
  }
}, (link, event, target) => {
  if (!scene) { link.click(); return; }
  enterFromCover(Number(link.dataset.world), link, event, target);
});
window.__hubReliefStill = () => opening.renderStill();

window.__hubQ = () => ({
  frames, ready: !!scene, worlds: scene?.stats().worlds || 0,
  progress: +progress.toFixed(3), targetProgress: +targetProgress.toFixed(3),
  after: +after.toFixed(3), targetAfter: +targetAfter.toFixed(3),
  turn: +turn.toFixed(3), targetTurn: +targetTurn.toFixed(3), paused, reduced: reduced.matches, reason,
  inspectedWorld, inspection: +inspection.toFixed(3), inspectionStage: +inspectionStage.toFixed(3),
  nightEnabled, night: +night.toFixed(3), detailMode, detail: +detail.toFixed(3),
  loading, inView, galleryCovered, voyage: {...voyage.state}, openingOwnsFrame, relief: opening.stats(), hidden: document.hidden, scheduled: !!raf,
  lastFrame: Math.round(lastFrame), phase: +phase.toFixed(3),
  scrollStops: scrollStops.map(Math.round), exhibition: exhibition.stats(), aperture: aperture.stats(), ...(scene?.stats() || {}),
});

function stop() {
  cancelAnimationFrame(raf);
  raf = 0;
  lastFrame = 0;
}
function updateSceneControls() {
  if (motionButton) motionButton.hidden = !scene && !opening.live;
  if (lightButton) lightButton.hidden = !scene || openingAtHeader;
  if (hint) hint.hidden = !scene || openingAtHeader;
}

function warmWorlds() {
  if (!eligible() || !pageActive || document.hidden || scene || loading) return;
  if (["loading", "save-data", "reduced-motion"].includes(reason)) boot();
}
function updateChapter(index) {
  if (currentChapter === index) return;
  currentChapter = index;
  body.dataset.atlasWorld = String(index);
  chapterLinks.forEach((link, i) => {
    if (i === index) link.setAttribute("aria-current", "location");
    else link.removeAttribute("aria-current");
  });
}
function readScroll() {
  exhibition.update();
  updateDesk();
  aperture.update();
  if (inspectedWorld >= 0) {
    // Larger reading type can make the phone lens taller than the viewport.
    // Let visitors reach its links before scrolling back into the journey.
    const readingOverflow = Math.max(0, (lens?.scrollHeight || 0) - innerHeight);
    const inspectionScroll = scrollY - inspectionOrigin;
    if (inspectionScroll < -48 || inspectionScroll > readingOverflow + 48) closeInspection(false);
  }
  let next = 1;
  while (next < scrollStops.length && scrollY >= scrollStops[next]) next++;
  if (next === scrollStops.length) targetProgress = 1;
  else {
    const start = scrollStops[next - 1];
    const fraction = Math.max(0, Math.min(1, (scrollY - start) / (scrollStops[next] - start)));
    targetProgress = (next - 1 + fraction) / 4;
  }
  updateChapter(Math.round(targetProgress * 4));
  voyage.update(opening.live && !!scene, inspectedWorld >= 0, scrollStops[1]);
  const continuous = body.classList.contains("voyage-live");
  if (reliefCanvas) {
    const bounds = intro.getBoundingClientRect();
    openingTravel = Math.max(0, Math.min(1, -bounds.top / Math.max(1, innerHeight * .48)));
    openingOwnsFrame = continuous ? voyage.state.horizon : inspectedWorld < 0 && bounds.bottom >= innerHeight * .58;
    const atHeader = inspectedWorld < 0 && (continuous ? scrollY < scrollStops[1]*.56 : bounds.bottom > header.offsetHeight);
    if (atHeader !== openingAtHeader) {
      openingAtHeader = atHeader;
      body.classList.toggle("atlas-opening-visible", atHeader);
      updateSceneControls();
    }
  }
  body.classList.toggle("atlas-scrolled", scrollY > 32);
  body.style.setProperty("--atlas-progress", targetProgress.toFixed(4));
  if (targetProgress > .1) pointerHint?.classList.remove("is-visible");
  intro?.style.setProperty("--atlas-hero-travel", Math.max(0, Math.min(1, scrollY / Math.max(1, scrollStops[1]))).toFixed(4));
  if (catalog && main) {
    const catalogBounds = catalog.getBoundingClientRect();
    const catalogTop = catalogBounds.top;
    const start = catalogTop + scrollY - innerHeight * .8;
    // The pale gallery opens into the viewport using native scroll. No second
    // animation loop; reading, paused and keyboard paths stay fully exposed.
    const aperture = !continuous && !reduced.matches && !paused && innerWidth > 700
      ? Math.max(0, Math.min(1, catalogTop / Math.max(1, innerHeight * .85))) : 0;
    catalog.style.setProperty("--gallery-inset", `${(aperture * Math.min(innerWidth * .045, 72)).toFixed(1)}px`);
    targetAfter = Math.max(0, Math.min(1, (scrollY - start) / Math.max(1, main.offsetHeight - start)));
    body.classList.toggle("worlds-reading", !!scene && scrollY > start);
    // The portfolio sky takes over once the last model has left the frame.
    galleryCovered = continuous ? voyage.state.reading : catalogTop <= 0 && catalogBounds.bottom >= innerHeight;
  }
  wayfinding.update();
  syncPlayback();
}
function updateLandmarks() {
  updateInspectionDetails();
  if (!landmarkLayer) return;
  const visible = !!scene && inspectedWorld < 0 && inspection < .05 && innerWidth > 1050 && progress < .075 && targetProgress < .1;
  landmarkLayer.hidden = !visible;
  if (!visible) return;
  const width = visual.clientWidth;
  scene.landmarks().forEach((point, index) => {
    const x = Math.max(30, Math.min(width - 240, point.x + (point.left ? -232 : 98)));
    const y = Math.max(120, Math.min(innerHeight * .59, point.y - 24));
    landmarks[index].dataset.side = point.left ? "left" : "right";
    landmarks[index].style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`;
  });
}
function updateInspectionDetails() {
  if (!scene || inspectedWorld < 0) return;
  const angle = Math.round(turn * 180 / Math.PI);
  if (rotationReadout && angle !== displayedAngle) {
    rotationReadout.textContent = `${angle > 0 ? "+" : ""}${angle}°`;
    displayedAngle = angle;
  }
  rotationButtons.forEach(button => {
    button.disabled = Number(button.dataset.lensTurn) < 0 ? targetTurn <= -Math.PI + .001 : targetTurn >= Math.PI - .001;
  });
  // Labels are attached to real model positions. Keep them off the copy and
  // controls; phones use the same readable detail note instead of overlays.
  const show = detailMode && inspection > .98 && detail > .96 && innerWidth > 1050;
  if (annotationLayer) annotationLayer.hidden = !show;
  if (!show) return;
  scene.annotations(inspectedWorld).forEach((point, i) => {
    const visible = point.visible && point.x > innerWidth * .49 && point.x < innerWidth - 175
      && point.y > 175 && point.y < innerHeight - 115;
    annotations[i].hidden = !visible;
    if (visible) {
      const offset = Math.max(255, Math.min(innerHeight - 240, point.y)) - point.y;
      annotations[i].style.transform = `translate3d(${point.x.toFixed(1)}px, ${point.y.toFixed(1)}px, 0)`;
      annotations[i].style.setProperty("--annotation-y", `${offset.toFixed(1)}px`);
      annotations[i].style.setProperty("--annotation-length", `${Math.hypot(11, offset).toFixed(1)}px`);
      annotations[i].style.setProperty("--annotation-angle", `${Math.atan2(offset, 11).toFixed(3)}rad`);
    }
  });
}
function measure() {
  exhibition.measure();
  voyage.measure();
  if (!visual || !hero) return;
  const bounds = visual.getBoundingClientRect();
  try {
    scene?.resize(bounds.width, bounds.height, Math.min(devicePixelRatio || 1, phone.matches ? 1.75 : 2));
  } catch (error) { fallback("resize-failed", error); return; }
  const navHeight = header.offsetHeight;
  const heroTop = hero.getBoundingClientRect().top + scrollY;
  scrollStops = [Math.max(0, heroTop - navHeight)];
  chapters.forEach(chapter => {
    const category = chapter.querySelector(".worlds__category").getBoundingClientRect();
    const contentBottom = chapter.lastElementChild.getBoundingClientRect().bottom;
    const copyHeight = contentBottom - category.top;
    const readingLine = phone.matches
      ? Math.max(navHeight + 76, Math.min(innerHeight * .52, innerHeight - 76 - copyHeight))
      : innerHeight * .34;
    const position = category.top + scrollY - readingLine;
    scrollStops.push(Math.max(scrollStops.at(-1) + 1, position));
  });
  readScroll();
  if (initialSection && scene && opening.live) {
    clearTimeout(alignTimer);
    alignTimer = setTimeout(async () => {
      await document.fonts.ready;
      const section = initialSection;
      if (!section || location.hash !== "#" + section.id) return;
      releaseAnchor();
      const offset = section.getBoundingClientRect().top - header.offsetHeight;
      if (Math.abs(offset) < innerHeight * .36) {
        window.scrollBy({top:offset,behavior:"instant"});
        readScroll();
      }
    },160);
  }
  if (paused && scene && !openingOwnsFrame && !galleryCovered) {
    try { scene.render({ progress, turn, time: phase, pointer, after, inspection, inspectionStage, night, detail }); }
    catch (error) { fallback("render-failed", error); }
  }
  updateLandmarks();
}
function frame(now) {
  raf = 0;
  if (!scene || paused || menu?.open || galleryCovered || openingOwnsFrame || !inView || !pageActive || document.hidden) return;
  // Cap idle rendering at 30 fps; native page scrolling remains independent.
  if (lastFrame && now - lastFrame < 32) { raf = requestAnimationFrame(frame); return; }
  const dt = Math.min(.08, lastFrame ? (now - lastFrame) / 1000 : 1 / 30);
  lastFrame = now;
  const ease = 1 - Math.exp(-dt * 8);
  progress += (targetProgress - progress) * ease;
  after += (targetAfter - after) * ease;
  turn += (targetTurn - turn) * ease;
  inspection += ((inspectedWorld >= 0 ? 1 : 0) - inspection) * ease;
  inspectionStage += (targetInspectionStage - inspectionStage) * ease;
  night += ((nightEnabled ? 1 : 0) - night) * ease;
  detail += ((detailMode && inspectedWorld >= 0 ? 1 : 0) - detail) * ease;
  pointer.forEach((value, i) => { pointer[i] = value + (targetPointer[i] - value) * ease; });
  phase += dt;
  try {
    scene.render({ progress, turn, time: phase, pointer, after, inspection, inspectionStage, night, detail });
    updateLandmarks();
    frames++;
  } catch (error) { fallback("render-failed", error); return; }
  raf = requestAnimationFrame(frame);
}
function syncPlayback() {
  const inactive = !pageActive || document.hidden || (!inView && !voyage.state.reading) || !!menu?.open;
  const suspended = inactive || paused;
  const continuous = body.classList.contains("voyage-live");
  // A direct hash link can skip the opening entirely.
  const restoreSky = voyage.state.active && scene && !opening.live && body.classList.contains("worlds-reading");
  const showSky = continuous ? voyage.state.visible : openingOwnsFrame || restoreSky;
  opening.update(eligible(), showSky && !inactive, paused,
    continuous ? Math.min(1,voyage.state.phase) : openingTravel, continuous ? voyage.state.phase : 0);
  if (!openingOwnsFrame && !inactive) warmWorlds();
  if (suspended || openingOwnsFrame || galleryCovered) {
    if (raf) stop();
  } else if (scene && !raf) raf = requestAnimationFrame(frame);
}
function fallback(why, error) {
  stop();
  reason = why;
  activeLoad?.abort(why);
  const previous = scene;
  scene = null;
  body.classList.remove("worlds-live", "worlds-reading");
  closeInspection(false);
  inspection = 0;
  lensTriggers.forEach(link => {
    link.removeAttribute("aria-controls");
    link.removeAttribute("aria-expanded");
  });
  highlightWorld(-1);
  hero?.style.removeProperty("--worlds-bg");
  updateSceneControls();
  if (landmarkLayer) landmarkLayer.hidden = true;
  pressedPointer = null;
  dragSurface?.classList.remove("is-dragging", "is-selectable");
  previous?.dispose();
  measure();
  if (error) console.warn("[atlas] Using the static illustration:", error.message);
}

async function boot() {
  if (!canvas || !hero || !visual || scene || loading || disposed) return;
  if (reduced.matches) { reason = "reduced-motion"; measure(); return; }
  if (connection?.saveData) { reason = "save-data"; measure(); return; }
  loading = true;
  const request = new AbortController();
  activeLoad = request;
  const timeout = setTimeout(() => request.abort(new Error("Atlas loading timed out")), 25000);
  try {
    const { createWorlds } = await import(canvas.dataset.scene);
    request.signal.throwIfAborted();
    if (!eligible()) return;
    const next = await createWorlds(canvas, { signal: request.signal });
    if (!eligible() || request.signal.aborted) { next.dispose(); return; }
    scene = next;
    measure();
    scene.render({ progress: 0, turn: 0, time: 0 });
    frames++;
    // Expanding the atlas chapters moves the catalog below them. Keep a visible
    // fragment at its reading position while promoting the scene to sticky layout.
    const target = !hasRendered && document.querySelector(":target");
    const targetBounds = target && !hero.contains(target) && target.getBoundingClientRect();
    body.classList.add("worlds-live");
    lensTriggers.forEach(link => {
      link.setAttribute("aria-controls", "atlas-lens");
      link.setAttribute("aria-expanded", "false");
    });
    reason = "rendered";
    // Sticky layout changes the reading positions. Remeasure before adopting
    // the current scroll location, including direct chapter links and reloads.
    measure();
    if (!hasRendered) {
      const index = chapters.findIndex(chapter => "#" + chapter.id === location.hash);
      if (index >= 0) {
        window.scrollTo({ top: scrollStops[index + 1], behavior: "instant" });
        readScroll();
      } else if (targetBounds && targetBounds.bottom > 0 && targetBounds.top < innerHeight) {
        window.scrollBy({ top: target.getBoundingClientRect().top - targetBounds.top, behavior: "instant" });
        readScroll();
      }
    }
    hasRendered = true;
    progress = targetProgress;
    after = targetAfter;
    scene.render({ progress, turn, time: phase, pointer, after, inspection, inspectionStage, night, detail });
    updateLandmarks();
    frames++;
    updateSceneControls();
    syncPlayback();
  } catch (error) {
    if (!disposed && !["reduced-motion", "save-data", "context-lost"].includes(request.signal.reason)) {
      fallback("unavailable", error);
    }
  } finally {
    clearTimeout(timeout);
    if (activeLoad === request) activeLoad = null;
    loading = false;
    // A preference may switch off and back on while Draco is decoding.
    if (eligible() && !scene && ["reduced-motion", "save-data"].includes(request.signal.reason)) queueMicrotask(preferenceChanged);
  }
}

motionButton?.addEventListener("click", () => {
  paused = !paused;
  body.classList.toggle("worlds-motion-paused", paused);
  motionButton.setAttribute("aria-pressed", String(paused));
  motionButton.querySelector("[data-motion-label]").textContent = paused ? "Resume motion" : "Pause motion";
  motionButton.title = paused ? "Resume motion" : "Pause motion";
  lens?.querySelector(".atlas-lens__copy").getAnimations().forEach(animation => {
    if (paused) animation.pause(); else animation.play();
  });
  if (paused) {
    cancelCoverReveal();
    // Stop any in-flight native chapter or exhibition glide at this position.
    window.scrollTo({ top: scrollY, left: scrollX, behavior: "instant" });
    readScroll();
  } else syncPlayback();
});

lightButton?.addEventListener("click", () => {
  if (!scene) return;
  nightEnabled = !nightEnabled;
  lightButton.setAttribute("aria-pressed", String(nightEnabled));
  renderInspectionStill();
  syncPlayback();
});

/* The close-up is an inline view of the same atlas, never a modal. Its copy
   and links come from the readable chapters, so there is one content source. */
function renderInspectionStill() {
  if (!paused || !scene) return;
  inspection = inspectedWorld >= 0 ? 1 : 0;
  inspectionStage = targetInspectionStage;
  turn = targetTurn;
  night = nightEnabled ? 1 : 0;
  detail = detailMode && inspectedWorld >= 0 ? 1 : 0;
  try {
    scene.render({ progress, turn, time: phase, pointer, after, inspection, inspectionStage, night, detail });
    frames++;
    updateLandmarks();
  } catch (error) { fallback("render-failed", error); }
}
function inspectWorld(index, trigger) {
  if (!scene || !lens || index < 0 || index >= chapters.length) return;
  const wasOpen = inspectedWorld >= 0;
  const changed = inspectedWorld !== index;
  if (!wasOpen) {
    inspectionReturn = trigger || doorLinks[index];
    inspectionOrigin = scrollY;
    inspectionStage = index + 1;
  }
  inspectedWorld = index;
  targetInspectionStage = index + 1;
  if (detailNote) detailNote.textContent = detailNotes[index];
  annotations.forEach((annotation, i) => {
    annotation.querySelector("[data-annotation-text]").textContent = featureNames[index][i];
    annotation.hidden = true;
  });
  displayedAngle = null;
  if (rotationReadout) rotationReadout.textContent = "0°";
  targetTurn = 0;
  const chapter = chapters[index];
  const project = chapter.querySelector("[data-project-open]");
  const title = chapter.querySelector("h2").textContent.trim();
  const image = directory?.querySelector(`a[href="${project.getAttribute("href")}"]`)?.closest("[data-project]")?.querySelector("img");
  lens.className = "atlas-lens " + [...chapter.classList].find(name => name.startsWith("atlas-world--"));
  lens.querySelector("h2").textContent = title;
  lens.querySelector("[data-lens-lead]").textContent = chapter.querySelector(".worlds__chapter-lead").textContent;
  lens.querySelector("[data-lens-description]").textContent = chapter.querySelector("p:not([class])").textContent;
  lens.querySelector("[data-lens-symbol]").replaceChildren(chapter.querySelector(".worlds__chapter-symbol .atlas-icon").cloneNode(true));
  lens.querySelector("[data-lens-number]").textContent = String(index + 1).padStart(2, "0");
  lens.querySelector("[data-lens-project]").href = project.href;
  lens.querySelector("[data-lens-open]").textContent = project.textContent.replace(/\s+/g, " ").trim();
  lens.querySelector("[data-lens-route]").textContent = "stackwith.me" + new URL(project.href).pathname;
  lens.querySelector("[data-lens-story]").href = "#" + chapter.id;
  if (image) {
    const thumbnail = lens.querySelector("[data-lens-image]");
    const request = ++thumbnailRequest;
    thumbnail.hidden = true;
    thumbnail.src = image.getAttribute("src");
    thumbnail.decode().then(() => {
      if (request === thumbnailRequest) thumbnail.hidden = false;
    }).catch(() => { /* The project link remains readable without its decorative preview. */ });
  }
  lensButtons.forEach((button, i) => button.setAttribute("aria-pressed", String(index === i)));
  lensTriggers.forEach(link => link.setAttribute("aria-expanded", String(Number(link.dataset.world) === index)));
  overviewContent.forEach(element => { element.inert = true; });
  lens.hidden = false;
  body.classList.add("atlas-inspecting");
  highlightWorld(index);
  measure();
  renderInspectionStill();
  updateLandmarks();
  if (!wasOpen) lens.querySelector("h2").focus({ preventScroll: true });
  else if (changed) {
    lens.querySelector("[data-lens-status]").textContent = `${title} World ${index + 1} of ${chapters.length}.`;
    if (!paused && !reduced.matches) {
      const copy = lens.querySelector(".atlas-lens__copy");
      copy.getAnimations().forEach(animation => animation.cancel());
      copy.animate([{ opacity: .35, transform: "translateY(8px)" }, { opacity: 1, transform: "none" }],
        { duration: 380, easing: "cubic-bezier(.22, 1, .36, 1)" });
    }
  }
  syncPlayback();
}
function closeInspection(restoreFocus = true) {
  cancelCoverReveal();
  if (inspectedWorld < 0) return;
  inspectedWorld = -1;
  detailMode = false;
  detailButton?.setAttribute("aria-pressed", "false");
  if (detailNote) detailNote.hidden = true;
  if (annotationLayer) annotationLayer.hidden = true;
  body.classList.remove("atlas-inspecting");
  if (lens) {
    lens.hidden = true;
    lens.querySelector("[data-lens-status]").textContent = "";
    lens.querySelector(".atlas-lens__copy").getAnimations().forEach(animation => animation.cancel());
  }
  overviewContent.forEach(element => { element.inert = false; });
  lensTriggers.forEach(link => link.setAttribute("aria-expanded", "false"));
  targetTurn = 0;
  targetPointer.fill(0);
  highlightWorld(-1);
  measure();
  renderInspectionStill();
  if (restoreFocus) inspectionReturn?.focus({ preventScroll: true });
  syncPlayback();
}
detailButton?.addEventListener("click", () => {
  if (!scene || inspectedWorld < 0) return;
  detailMode = !detailMode;
  detailButton.setAttribute("aria-pressed", String(detailMode));
  if (detailNote) detailNote.hidden = !detailMode;
  lens.querySelector("[data-lens-status]").textContent = detailMode
    ? "Closer view. " + detailNotes[inspectedWorld] : "Full model.";
  renderInspectionStill();
  syncPlayback();
});
function turnWorld(amount) {
  if (!scene || inspectedWorld < 0) return;
  targetTurn = Math.max(-Math.PI, Math.min(Math.PI, amount === 0 ? 0 : targetTurn + amount * Math.PI / 6));
  targetPointer.fill(0);
  lens.querySelector("[data-lens-status]").textContent = amount === 0
    ? "World rotation reset." : `World turned ${Math.round(targetTurn * 180 / Math.PI)} degrees.`;
  renderInspectionStill();
  updateInspectionDetails();
  syncPlayback();
}
rotationButtons.forEach(button => button.addEventListener("click", () => turnWorld(Number(button.dataset.lensTurn))));
resetRotation?.addEventListener("click", () => turnWorld(0));
lens?.querySelector("[data-lens-close]").addEventListener("click", () => closeInspection());
lensButtons.forEach((button, index) => button.addEventListener("click", () => inspectWorld(index)));
lens?.querySelector(".atlas-lens__destinations").addEventListener("keydown", event => {
  const index = lensButtons.indexOf(document.activeElement);
  if (index < 0 || !["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)) return;
  event.preventDefault();
  const next = event.key === "Home" ? 0 : event.key === "End" ? lensButtons.length - 1
    : (index + (event.key === "ArrowRight" ? 1 : -1) + lensButtons.length) % lensButtons.length;
  inspectWorld(next);
  lensButtons[next].focus({ preventScroll: true });
});
document.addEventListener("keydown", event => {
  if (event.key !== "Escape" || (!coverReveal && inspectedWorld < 0) || menu?.open) return;
  event.preventDefault();
  closeInspection();
});

function cancelCoverReveal() {
  if (!coverReveal) return;
  clearTimeout(coverRevealTimer);
  delete coverReveal.dataset.coverLeaving;
  coverReveal = null;
}

function enterFromCover(index, link, event, hit) {
  const cover = link.closest(".atlas-cover");
  const print = cover?.querySelector(".atlas-relief__print")?.getBoundingClientRect();
  if (print && print.bottom > header.offsetHeight && (event.detail || hit) && !paused
      && eligible() && inspectedWorld < 0 && window.CSS?.registerProperty
      && CSS.supports("mask-image", "radial-gradient(transparent, black)")) {
    cancelCoverReveal();
    const box = cover.getBoundingClientRect();
    const [x, y] = opening.stats().center || (print.width < print.height * .95 ? [.50, .27] : [.685, .344]);
    cover.style.setProperty("--cover-eye-x", `${print.left - box.left + (hit?.x ?? print.width * x)}px`);
    cover.style.setProperty("--cover-eye-y", `${print.top - box.top + (hit?.y ?? print.height * y)}px`);
    cover.style.setProperty("--cover-exit-height", `${box.height}px`);
    cover.style.setProperty("--cover-exit-radius", `${Math.ceil(Math.hypot(box.width, box.height))}px`);
    cover.dataset.coverLeaving = "";
    coverReveal = cover;
    // Only the departing cover is masked. The chapter renderer stays live
    // underneath, and keyboard focus moves as soon as the visitor enters.
    coverRevealTimer = setTimeout(cancelCoverReveal, 490);
  }
  inspectWorld(index, link);
}

// Actual chapter anchors remain usable without JavaScript. With the scene
// active, align their copy below the pinned art, including keyboard activation.
function navigateChapter(index) {
  closeInspection(false);
  measure();
  const hash = index ? "#" + chapters[index - 1].id : "#hero";
  history.replaceState(null, "", hash);
  const destination = index ? chapters[index - 1] : document.getElementById("hero-title");
  destination?.focus({ preventScroll: true });
  highlightWorld(-1);
  window.scrollTo({ top: scrollStops[index], behavior: paused || reduced.matches ? "instant" : "smooth" });
}
document.querySelectorAll("[data-section-link]").forEach(link => {
  link.addEventListener("click", event => {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const destination = document.getElementById(link.hash.slice(1));
    if (!destination) return;
    event.preventDefault();
    closeInspection(false);
    if (menu?.open) {
      menuFocusTarget = destination;
      menu.close();
    } else destination.focus({ preventScroll: true });
    measure();
    if (location.hash !== link.hash) history.pushState(null, "", link.hash);
    const top = destination.getBoundingClientRect().top + scrollY - header.offsetHeight;
    const instant = event.detail === 0 || !scene || paused || reduced.matches || connection?.saveData;
    window.scrollTo({ top, behavior: instant ? "instant" : "smooth" });
  });
});
hero?.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener("click", event => {
    if (!scene || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const index = link.hash === "#hero" ? 0 : chapters.findIndex(chapter => "#" + chapter.id === link.hash) + 1;
    if (!index && link.hash !== "#hero") return;
    event.preventDefault();
    if (link.hasAttribute("data-world")) {
      enterFromCover(index - 1, link, event);
      return;
    }
    navigateChapter(index);
  });
});
function highlightWorld(index) {
  if (inspectedWorld >= 0) index = inspectedWorld;
  scene?.hover(index);
  landmarks.forEach((link, i) => link.classList.toggle("is-hovered", index === i));
  chapterLinks.forEach((link, i) => link.classList.toggle("is-previewing", index === i - 1));
  doorLinks.forEach((link, i) => link.classList.toggle("is-previewing", index === i));
}
doorLinks.forEach(link => link.addEventListener("click", event => {
  if (!scene || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  event.preventDefault();
  enterFromCover(Number(link.dataset.world), link, event);
}));
[...chapterLinks, ...landmarks, ...doorLinks].forEach(link => {
  const index = link.hasAttribute("data-world") ? Number(link.dataset.world) : chapters.findIndex(chapter => "#" + chapter.id === link.hash);
  const highlight = () => { if (!paused) highlightWorld(index); };
  const clear = () => highlightWorld(-1);
  link.addEventListener("pointerenter", highlight);
  link.addEventListener("pointerleave", clear);
  link.addEventListener("focus", highlight);
  link.addEventListener("blur", clear);
});
for (const link of lensTriggers) {
  link.addEventListener("pointerenter", warmWorlds, { passive: true });
  link.addEventListener("focus", warmWorlds);
}
function worldAt(event) {
  if (!scene || inspectedWorld >= 0) return -1;
  const bounds = dragSurface.getBoundingClientRect();
  return scene.pick((event.clientX - bounds.left) / bounds.width * 2 - 1,
    -(event.clientY - bounds.top) / bounds.height * 2 + 1);
}
dragSurface?.addEventListener("pointerdown", event => {
  pointerHint?.classList.remove("is-visible");
  if (!scene || paused || event.button !== 0) return;
  pressedPointer = event.pointerId;
  startX = event.clientX;
  startY = event.clientY;
  gestureStart = performance.now();
  dragged = false;
  startTurn = targetTurn;
  dragSurface.setPointerCapture(event.pointerId);
  dragSurface.classList.add("is-dragging");
});
dragSurface?.addEventListener("pointermove", event => {
  if (!scene || paused) return;
  if (pressedPointer === event.pointerId) {
    if (Math.hypot(event.clientX - startX, event.clientY - startY) > 8) dragged = true;
    const limit = inspectedWorld >= 0 ? Math.PI : .8;
    targetTurn = Math.max(-limit, Math.min(limit, startTurn + (event.clientX - startX) * (inspectedWorld >= 0 ? .007 : .004)));
  } else if (event.pointerType === "mouse") {
    const bounds = dragSurface.getBoundingClientRect();
    targetPointer[0] = (event.clientX - bounds.left) / bounds.width * 2 - 1;
    targetPointer[1] = (event.clientY - bounds.top) / bounds.height * 2 - 1;
    const hovered = worldAt(event);
    highlightWorld(hovered);
    dragSurface.classList.toggle("is-selectable", hovered >= 0);
    if (pointerHint && pointerLabel && !reduced.matches && progress < .1) {
      pointerLabel.textContent = hovered >= 0 ? `Explore ${chapters[hovered].querySelector("h2").textContent.replace(/\.$/, "")}` : "Drag to turn";
      pointerHint.style.transform = `translate3d(${Math.min(bounds.width - 190, event.clientX - bounds.left + 18)}px, ${Math.min(bounds.height - 58, event.clientY - bounds.top + 18)}px, 0)`;
      pointerHint.classList.add("is-visible");
    } else pointerHint?.classList.remove("is-visible");
  }
});
const releasePointer = event => {
  if (pressedPointer !== event.pointerId) return;
  pressedPointer = null;
  dragSurface.classList.remove("is-dragging");
  if (event.type === "pointerup" && !dragged && !paused && performance.now() - gestureStart < 650) {
    const selected = worldAt(event);
    if (selected >= 0) inspectWorld(selected, doorLinks[selected]);
  }
};
dragSurface?.addEventListener("pointerup", releasePointer);
dragSurface?.addEventListener("pointercancel", releasePointer);
dragSurface?.addEventListener("lostpointercapture", releasePointer);
dragSurface?.addEventListener("pointerleave", () => {
  pointerHint?.classList.remove("is-visible");
  targetPointer.fill(0);
  highlightWorld(-1);
  dragSurface.classList.remove("is-selectable");
});

addEventListener("scroll", readScroll, { passive: true });
addEventListener("resize", measure);
document.addEventListener("visibilitychange", syncPlayback);
const observer = new IntersectionObserver(([entry]) => {
  inView = entry.isIntersecting;
  syncPlayback();
}, { rootMargin: "80px" });
observer.observe(document.body);
const resizeObserver = new ResizeObserver(measure);
for (const el of [visual, catalog, document.querySelector("#practice"), document.querySelector("#notes")]) {
  if (el) resizeObserver.observe(el);
}
canvas?.addEventListener("webglcontextlost", event => {
  event.preventDefault();
  fallback("context-lost");
});
function preferenceChanged() {
  if (reduced.matches) fallback("reduced-motion");
  else if (connection?.saveData) fallback("save-data");
  else {
    reason = scene ? "rendered" : "loading";
    syncPlayback();
  }
}
reduced.addEventListener("change", preferenceChanged);
connection?.addEventListener("change", preferenceChanged);
addEventListener("pagehide", event => {
  cancelCoverReveal();
  pageActive = false;
  clearTimeout(warmTimer);
  warmTimer = 0;
  syncPlayback();
  if (!event.persisted) {
    disposed = true;
    activeLoad?.abort();
    opening.update(false, false, true);
    observer.disconnect();
    resizeObserver.disconnect();
    exhibition.dispose();
    aperture.dispose();
    scene?.dispose();
    scene = null;
  }
});
addEventListener("pageshow", () => { pageActive = true; measure(); });
document.fonts?.ready.then(measure);
measure();
if (!eligible()) preferenceChanged();
