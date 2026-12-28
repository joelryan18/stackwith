/* A native vertical scroll moves the project exhibition. No wheel capture,
   hidden panels, animation clock or dependency on the WebGL scene. */
export function createAtlasExhibition({ reduced, body, onLayout } = {}) {
  const noop = () => {};
  const empty = { update: noop, measure: noop, dispose: noop, stats: () => ({ mode: "gallery", layout: "reading", projects: 0 }) };
  if (typeof document === "undefined") return empty;
  const root = document.querySelector("[data-directory][data-exhibition]");
  const stage = root?.querySelector("[data-exhibition-stage]");
  const viewport = root?.querySelector("[data-exhibition-viewport]");
  const track = root?.querySelector("[data-exhibition-track]");
  const panels = [...(track?.querySelectorAll("[data-exhibition-panel][data-project]") || [])];
  if (!root || !stage || !viewport || !track || panels.length < 2) return empty;

  const jumps = [...root.querySelectorAll("[data-exhibition-jump]")];
  const previous = root.querySelector("[data-exhibition-prev]");
  const next = root.querySelector("[data-exhibition-next]");
  const counter = root.querySelector("[data-exhibition-current]");
  const views = document.querySelector("[data-exhibition-views]");
  const viewButtons = [...(views?.querySelectorAll("[data-exhibition-view]") || [])]
    .filter(button => button.getAttribute("aria-controls") === root.id);
  const wide = matchMedia("(min-width: 1100px) and (min-height: 740px) and (pointer: fine)");
  const motion = reduced || matchMedia("(prefers-reduced-motion: reduce)");
  const connection = navigator.connection;
  const pageBody = body || document.body;
  const listeners = [];
  const initial = {
    current: counter?.textContent,
    active: root.getAttribute("data-exhibition-active"),
    distance: root.style.getPropertyValue("--exhibition-distance"),
    x: root.style.getPropertyValue("--exhibition-x"),
    mode: root.getAttribute("data-exhibition-mode"),
    layout: root.getAttribute("data-exhibition-layout"),
    viewsHidden: views?.hidden,
    viewButtons: viewButtons.map(button => button.getAttribute("aria-pressed")),
    focus: panels.map(panel => panel.style.getPropertyValue("--exhibit-focus")),
    previous: previous && { hidden: previous.hidden, disabled: previous.disabled },
    next: next && { hidden: next.hidden, disabled: next.disabled },
    panels: panels.map(panel => panel.classList.contains("is-current")),
    jumps: jumps.map(link => ({ current: link.getAttribute("aria-current"), selected: link.classList.contains("is-current") })),
  };
  let enabled = false;
  let disposed = false;
  let measured = false;
  let start = 0;
  let distance = 0;
  let extent = 0;
  let offsets = [];
  let position = 0;
  let selected = -1;
  let writtenX = "";
  let initialPageHash = null;
  let viewMode = "index";
  let measuredMode = "gallery";
  let layout = "reading";
  const writtenFocus = panels.map(() => "");
  // Presentation belongs to this tab, without changing the route or project
  // content. Storage denial leaves both views fully usable for this visit.
  try { if (sessionStorage.getItem("atlas-exhibition-view") === "gallery") viewMode = "gallery"; } catch { /* Optional preference. */ }
  const clamp = value => Math.max(0, Math.min(1, value));
  const panelIndex = key => panels.findIndex(panel => panel.dataset.project === key);
  const eligible = () => viewMode === "gallery" && wide.matches && !motion.matches && !connection?.saveData;
  const smoothNavigation = () => !motion.matches && !connection?.saveData && !pageBody?.classList.contains("worlds-motion-paused");
  const listen = (target, type, handler, options) => {
    if (!target?.addEventListener) return;
    target.addEventListener(type, handler, options);
    listeners.push(() => target.removeEventListener(type, handler, options));
  };
  const hashIndex = () => {
    let hash;
    try { hash = decodeURIComponent(location.hash.slice(1)); }
    catch { return -1; }
    return panels.findIndex(panel => panel.id === hash);
  };
  const requestMeasure = () => {
    if (disposed) return;
    if (typeof onLayout === "function") onLayout();
    else measure();
  };

  function setView(mode) {
    if (disposed || !["gallery", "index"].includes(mode) || mode === viewMode) return;
    viewMode = mode;
    try { sessionStorage.setItem("atlas-exhibition-view", mode); } catch { /* Optional preference. */ }
    // measure() reads the old layout before applying the new presentation.
    // Focus stays on the chosen button and the scene's scroll map is refreshed.
    requestMeasure();
  }

  function contentFits() {
    return panels.every(panel => {
      const heading = panel.querySelector(".atlas-exhibition__heading");
      const copy = panel.querySelector("[data-exhibition-content]");
      const note = panel.querySelector(".atlas-exhibition__note");
      const artwork = panel.querySelector(".atlas-directory__image img");
      if (!heading || !copy || !note || !artwork) return false;
      const headingRect = heading.getBoundingClientRect();
      const copyRect = copy.getBoundingClientRect();
      const noteRect = note.getBoundingClientRect();
      // Centered grid children can overflow both ends without increasing the
      // parent's scrollHeight. Compare the actual text interval as well.
      return copyRect.top >= headingRect.bottom + 8
        && copyRect.bottom <= noteRect.top - 8
        && artwork.getBoundingClientRect().height >= 180
        && heading.scrollWidth <= heading.clientWidth + 1
        && panel.scrollHeight <= panel.clientHeight + 1;
    });
  }

  function select(index) {
    index = Math.max(0, Math.min(panels.length - 1, index));
    if (selected === index) return;
    selected = index;
    const key = panels[index].dataset.project;
    root.dataset.exhibitionActive = key;
    panels.forEach((panel, i) => panel.classList.toggle("is-current", i === index));
    jumps.forEach(link => {
      const current = link.dataset.exhibitionJump === key;
      link.classList.toggle("is-current", current);
      if (current) link.setAttribute("aria-current", "location");
      else link.removeAttribute("aria-current");
    });
    if (counter) counter.textContent = String(index + 1).padStart(2, "0");
    if (previous) previous.disabled = index === 0;
    if (next) next.disabled = index === panels.length - 1;
  }

  function resetHorizontalScroll() {
    if (!enabled) return;
    // Browser focus scrolling can move an overflow:hidden viewport even when
    // it has no scrollbar. The page position is the only exhibition position.
    if (viewport.scrollLeft) viewport.scrollLeft = 0;
    if (stage.scrollLeft) stage.scrollLeft = 0;
  }

  function update() {
    if (disposed || !measured) return;
    if (!enabled) {
      const bounds = root.getBoundingClientRect();
      if (bounds.top >= innerHeight || bounds.bottom <= 0) return;
      let nearest = 0;
      let nearestDistance = Infinity;
      panels.forEach((panel, i) => {
        const rect = panel.getBoundingClientRect();
        const away = Math.abs(rect.top + Math.min(rect.height, innerHeight) * .5 - innerHeight * .5);
        if (away < nearestDistance) { nearestDistance = away; nearest = i; }
      });
      select(nearest);
      return;
    }
    position = clamp((scrollY - start) / distance) * extent;
    const value = `${(-position).toFixed(2)}px`;
    if (value !== writtenX) {
      root.style.setProperty("--exhibition-x", value);
      writtenX = value;
    }
    let nearest = 0;
    offsets.forEach((offset, i) => {
      if (Math.abs(position - offset) < Math.abs(position - offsets[nearest])) nearest = i;
      const focus = clamp(1 - Math.abs(position - offset) / Math.max(1, viewport.clientWidth)).toFixed(3);
      if (focus !== writtenFocus[i]) {
        panels[i].style.setProperty("--exhibit-focus", focus);
        writtenFocus[i] = focus;
      }
    });
    select(nearest);
    resetHorizontalScroll();
  }

  function goTo(index, { smooth = false, remember = false } = {}) {
    if (disposed || index < 0 || index >= panels.length) return;
    if (remember && panels[index].id) {
      const url = new URL(location.href);
      url.hash = panels[index].id;
      // Scrolling through panels never rewrites history. Deliberate project
      // navigation leaves a shareable address without creating scroll entries.
      try { history.replaceState(history.state, "", url); } catch { /* Native links remain available. */ }
    }
    const behavior = smooth && smoothNavigation() ? "smooth" : "instant";
    if (enabled) {
      const top = start + offsets[index] / extent * distance;
      window.scrollTo({ top, behavior });
      resetHorizontalScroll();
      if (behavior === "instant") update();
    } else panels[index].scrollIntoView({ block: "start", behavior });
  }

  function measure() {
    if (disposed) return;
    const wasEnabled = enabled;
    const wasInTravel = wasEnabled && scrollY >= start - 1 && scrollY <= start + distance + 1;
    const progress = distance ? clamp((scrollY - start) / distance) : 0;
    const previousStart = start;
    const previousDistance = distance;
    const bounds = root.getBoundingClientRect();
    const isVisible = bounds.top < innerHeight && bounds.bottom > 0;
    const focusedPanel = document.activeElement?.closest("[data-exhibition-panel]");
    let preserve = panels.indexOf(focusedPanel);
    if (preserve < 0) preserve = Math.max(0, selected);
    const readingBounds = panels[preserve].getBoundingClientRect();
    const isReadingPanel = isVisible && readingBounds.top < innerHeight * .65 && readingBounds.bottom > innerHeight * .25;
    const initialHash = !measured ? hashIndex() : -1;
    if (!measured && initialHash >= 0 && document.readyState !== "complete") initialPageHash = panels[initialHash].id;

    const modeChanged = measuredMode !== viewMode;
    root.dataset.exhibitionMode = viewMode;
    viewButtons.forEach(button => button.setAttribute("aria-pressed", String(button.dataset.exhibitionView === viewMode)));
    if (views && viewButtons.length === 2) views.hidden = false;
    enabled = eligible();
    layout = viewMode === "index" ? "index" : motion.matches ? "reduced-motion"
      : connection?.saveData ? "save-data" : !wide.matches ? "reading" : "horizontal";
    root.classList.toggle("is-exhibition", enabled);
    if (enabled) {
      // Each viewport-wide exhibit receives a deliberate reading interval.
      // Actual panel offsets also support layout gaps without changing the map.
      distance = Math.round(Math.max(560, innerHeight * .82) * (panels.length - 1));
      root.style.setProperty("--exhibition-distance", `${distance}px`);
      const first = panels[0].offsetLeft;
      extent = Math.max(0, track.scrollWidth - viewport.clientWidth);
      offsets = panels.map(panel => Math.max(0, Math.min(extent, panel.offsetLeft - first)));
      if (extent < 1 || viewport.clientWidth < 1) enabled = false;
      else if (!contentFits()) { enabled = false; layout = "content-height"; }
    }
    if (!enabled) {
      root.classList.remove("is-exhibition");
      root.style.removeProperty("--exhibition-distance");
      root.style.removeProperty("--exhibition-x");
      writtenX = "";
      position = distance = extent = 0;
      panels.forEach((panel, i) => {
        panel.style.removeProperty("--exhibit-focus");
        writtenFocus[i] = "";
      });
    }
    root.dataset.exhibitionLayout = layout;
    if (previous) previous.hidden = !enabled;
    if (next) next.hidden = !enabled;
    start = root.getBoundingClientRect().top + scrollY;
    measured = true;
    measuredMode = viewMode;
    if (enabled && initialHash >= 0) goTo(initialHash);
    else if (enabled && !wasEnabled && isReadingPanel) goTo(preserve);
    else if (enabled && wasInTravel && (Math.abs(previousStart - start) > 1 || previousDistance !== distance)) {
      window.scrollTo({ top: start + progress * distance, behavior: "instant" });
    } else if (!enabled && (wasInTravel || (modeChanged && isReadingPanel))) goTo(preserve);
    update();
  }

  function onJump(event) {
    if (!enabled || event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const link = event.target.closest("[data-exhibition-jump]");
    if (!link || !root.contains(link) || link.hasAttribute("download") || (link.target && link.target !== "_self")) return;
    const index = panelIndex(link.dataset.exhibitionJump);
    if (index < 0) return;
    event.preventDefault();
    goTo(index, { smooth: true, remember: true });
  }
  function onFocus(event) {
    if (!enabled) return;
    const panel = event.target.closest("[data-exhibition-panel]");
    const index = panels.indexOf(panel);
    if (index < 0) return;
    resetHorizontalScroll();
    if (Math.abs(position - offsets[index]) > 1) goTo(index);
    // Some engines finish their automatic focus scroll after focusin.
    queueMicrotask(() => { if (!disposed) resetHorizontalScroll(); });
  }
  listen(root, "click", onJump);
  listen(root, "focusin", onFocus);
  listen(viewport, "scroll", resetHorizontalScroll, { passive: true });
  listen(stage, "scroll", resetHorizontalScroll, { passive: true });
  listen(previous, "click", () => goTo(selected - 1, { smooth: true, remember: true }));
  listen(next, "click", () => goTo(selected + 1, { smooth: true, remember: true }));
  viewButtons.forEach(button => listen(button, "click", () => setView(button.dataset.exhibitionView)));
  listen(wide, "change", requestMeasure);
  listen(motion, "change", requestMeasure);
  listen(connection, "change", requestMeasure);
  listen(window, "hashchange", () => { if (enabled) goTo(hashIndex()); });
  listen(window, "pageshow", event => {
    measure();
    // A first-load fragment restoration can occur after module initialization.
    // A bfcache return keeps the browser's saved native scroll position instead.
    const index = hashIndex();
    if (!event.persisted && enabled && index >= 0 && panels[index].id === initialPageHash) goTo(index);
    initialPageHash = null;
  });

  function dispose() {
    if (disposed) return;
    disposed = true;
    listeners.forEach(remove => remove());
    root.classList.remove("is-exhibition");
    for (const [property, value] of [["--exhibition-distance", initial.distance], ["--exhibition-x", initial.x]]) {
      if (value) root.style.setProperty(property, value);
      else root.style.removeProperty(property);
    }
    if (initial.active === null) root.removeAttribute("data-exhibition-active");
    else root.setAttribute("data-exhibition-active", initial.active);
    for (const attribute of ["mode", "layout"]) {
      const value = initial[attribute];
      if (value === null) root.removeAttribute(`data-exhibition-${attribute}`);
      else root.setAttribute(`data-exhibition-${attribute}`, value);
    }
    if (views) views.hidden = initial.viewsHidden;
    viewButtons.forEach((button, i) => {
      if (initial.viewButtons[i] === null) button.removeAttribute("aria-pressed");
      else button.setAttribute("aria-pressed", initial.viewButtons[i]);
    });
    panels.forEach((panel, i) => {
      panel.classList.toggle("is-current", initial.panels[i]);
      if (initial.focus[i]) panel.style.setProperty("--exhibit-focus", initial.focus[i]);
      else panel.style.removeProperty("--exhibit-focus");
    });
    jumps.forEach((link, i) => {
      link.classList.toggle("is-current", initial.jumps[i].selected);
      const value = initial.jumps[i].current;
      if (value === null) link.removeAttribute("aria-current");
      else link.setAttribute("aria-current", value);
    });
    if (counter) counter.textContent = initial.current;
    if (previous) Object.assign(previous, initial.previous);
    if (next) Object.assign(next, initial.next);
  }
  const stats = () => ({ mode: viewMode, layout, horizontal: enabled, projects: panels.length, selected: panels[selected]?.dataset.project || null, distance });
  return { update, measure, dispose, stats };
}
