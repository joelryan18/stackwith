/* Preview and entrance enhancement only. hub3d owns the native dialog's
   opening, closing, Escape behavior, inert background and focus restoration. */
let initialized = false;

export function initAtlasNavigation() {
  if (initialized || !document.body.classList.contains("atlas-editorial")) return;
  const menu = document.querySelector(".atelier-menu");
  const main = menu?.querySelector(".atlas-menu__main");
  if (!menu || !main) return;
  initialized = true;
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const links = [...menu.querySelectorAll("[data-menu-project]")];
  const previews = [...menu.querySelectorAll("[data-menu-preview]")];
  const animations = new Set();
  let selected = links.find(link => link.classList.contains("is-selected"))?.dataset.menuProject;

  const motionAllowed = () => !reduced.matches && !navigator.connection?.saveData
    && !document.body.classList.contains("worlds-motion-paused");
  const stopMotion = () => animations.forEach(animation => animation.cancel());
  const animate = (element, frames, options) => {
    if (!motionAllowed() || typeof element.animate !== "function") return;
    const animation = element.animate(frames, options);
    animations.add(animation);
    animation.onfinish = animation.oncancel = () => animations.delete(animation);
  };

  function select(key) {
    if (key === selected) return;
    const next = previews.find(preview => preview.dataset.menuPreview === key);
    if (!next) return;
    stopMotion();
    selected = key;
    links.forEach(link => link.classList.toggle("is-selected", link.dataset.menuProject === key));
    previews.forEach(preview => preview.classList.toggle("is-selected", preview === next));
    const picture = next.querySelector("img");
    if (picture && next.getClientRects().length) picture.loading = "eager";
    animate(next, [
      { clipPath: "inset(0 0 12% 0)", opacity: .7, transform: "translateY(12px)" },
      { clipPath: "inset(0)", opacity: 1, transform: "none" },
    ], { duration: 360, easing: "cubic-bezier(.22, 1, .36, 1)" });
  }

  links.forEach(link => {
    link.addEventListener("pointerenter", event => { if (event.pointerType !== "touch") select(link.dataset.menuProject); });
    link.addEventListener("focus", () => select(link.dataset.menuProject));
  });

  const observer = new MutationObserver(() => {
    stopMotion();
    if (!menu.open) return;
    // Load the already-authored screen assets only once the visitor opens the
    // navigator. Save-Data keeps this to the selected project's picture.
    previews.forEach(preview => {
      if (!preview.getClientRects().length) return;
      if (!navigator.connection?.saveData || preview.classList.contains("is-selected")) {
        const picture = preview.querySelector("img");
        if (picture) picture.loading = "eager";
      }
    });
    animate(main, [
      { clipPath: "inset(0 0 8% 0)", opacity: .65, transform: "translateY(20px)" },
      { clipPath: "inset(0)", opacity: 1, transform: "none" },
    ], { duration: 440, easing: "cubic-bezier(.16, 1, .3, 1)" });
  });
  observer.observe(menu, { attributes: true, attributeFilter: ["open"] });
  reduced.addEventListener("change", stopMotion);
  navigator.connection?.addEventListener("change", stopMotion);
  addEventListener("pagehide", stopMotion);
}

/* Share the controller's scroll/resize updates. The header samples the actual
   surface below it, including individual horizontal gallery panels, without
   adding a timer, a second scroll loop or a parallel color palette. */
export function createAtlasWayfinding() {
  const header = document.querySelector(".atelier-nav");
  const menu = document.querySelector(".atelier-menu");
  const links = [...document.querySelectorAll("[data-section-link]")];
  const sections = [...new Set(links.map(link => document.getElementById(link.hash.slice(1))))].filter(Boolean);
  const compact = matchMedia("(max-width: 700px)");
  const controls = document.querySelector(".worlds__controls");
  const settings = menu?.querySelector(".atlas-menu__settings");
  const light = document.querySelector(".worlds__light");
  const motion = document.querySelector(".worlds__motion");
  let current;
  let painted;
  let placedCompact;

  function placeLighting() {
    if (!controls || !settings || !light || compact.matches === placedCompact) return;
    placedCompact = compact.matches;
    const focused = document.activeElement === light;
    if (placedCompact) settings.append(light);
    else controls.insertBefore(light, motion);
    if (focused) {
      // A resized menu still owns modal focus. Never move focus into the inert
      // header when the same lighting control returns to its desktop location.
      const canFocusLight = placedCompact === !!menu.open;
      const destination = canFocusLight ? light : document.querySelector(menu.open ? ".atelier-menu__close" : ".atelier-menu-toggle");
      destination?.focus({ preventScroll: true });
    }
  }

  function update() {
    placeLighting();
    if (!header || menu?.open) return;
    const line = header.getBoundingClientRect().bottom;
    const section = sections.find(element => {
      const rect = element.getBoundingClientRect();
      return rect.top <= line + 32 && rect.bottom > line + 32;
    });
    const next = section?.id || "";
    if (current !== next) {
      current = next;
      links.forEach(link => {
        if (link.hash === `#${current}`) link.setAttribute("aria-current", "location");
        else link.removeAttribute("aria-current");
      });
    }

    const surface = document.elementFromPoint(innerWidth / 2, Math.min(innerHeight - 1, line + 1))?.closest("[data-atlas-surface]");
    if (painted === surface) return;
    painted = surface;
    const style = surface && getComputedStyle(surface);
    const paper = style?.backgroundColor;
    if (!paper || paper === "transparent" || paper === "rgba(0, 0, 0, 0)") {
      header.removeAttribute("data-nav-surface");
      ["--nav-paper", "--nav-ink", "--nav-rule"].forEach(property => header.style.removeProperty(property));
      return;
    }
    const rule = style.getPropertyValue(surface.hasAttribute("data-exhibition-panel")
      ? "--exhibition-rule" : surface.classList.contains("atlas-closing") ? "--rule" : "--studio-line");
    header.dataset.navSurface = surface.id || "closing";
    header.style.setProperty("--nav-paper", paper);
    header.style.setProperty("--nav-ink", style.color);
    header.style.setProperty("--nav-rule", rule.trim());
  }

  placeLighting();
  return { update };
}
