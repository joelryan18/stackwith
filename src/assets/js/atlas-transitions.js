/* A short handoff from the Atlas to a real project. Links keep their native
   behavior whenever motion, data preferences or the click intent require it. */
let initialized = false;

export function initAtlasTransitions() {
  if (initialized || !document.body.classList.contains("atlas-editorial")) return;
  initialized = true;

  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const selector = "a[data-project-open], a[data-unit], a.atlas-directory__image, a.atlas-tab, a[data-lens-project]";
  const projects = new Map();
  document.querySelectorAll("[data-directory] [data-project]").forEach(project => {
    const link = project.querySelector("a[data-unit]");
    const image = project.querySelector(".atlas-directory__preview img");
    const title = project.querySelector("h3")?.textContent.trim();
    if (!link || !image || !title) return;
    const url = new URL(link.href, location.href);
    if (url.origin !== location.origin) return;
    projects.set(url.pathname, {
      image, title, icon: project.querySelector(".atlas-directory__symbol .atlas-icon"),
      accent: getComputedStyle(project).getPropertyValue("--world-accent").trim(),
    });
  });

  let active = null;

  function clearTransition() {
    if (!active) return;
    clearTimeout(active.timer);
    clearTimeout(active.cleanup);
    active.animations.forEach(animation => animation.cancel());
    active.overlay.remove();
    active = null;
  }

  function visibleImage(link, project) {
    const local = link.closest(".atlas-tab, .atlas-lens, .atlas-aperture, [data-project]")?.querySelector('img:not([hidden]):not([aria-hidden="true"])');
    return [local, project.image].find(image => {
      if (!image || image.closest('[hidden], [aria-hidden="true"]')) return false;
      const bounds = image.getBoundingClientRect();
      return bounds.width > 1 && bounds.height > 1 && bounds.bottom > 0 && bounds.top < innerHeight
        && bounds.right > 0 && bounds.left < innerWidth && getComputedStyle(image).visibility !== "hidden";
    });
  }

  function startTransition(link, project, url) {
    const overlay = document.createElement("div");
    overlay.className = "atlas-route-transition";
    overlay.setAttribute("aria-hidden", "true");
    if (project.accent) overlay.style.setProperty("--transition-accent", project.accent);
    const scrim = document.createElement("div");
    scrim.className = "atlas-route-transition__scrim";
    const frame = document.createElement("div");
    frame.className = "atlas-route-transition__window";
    const bar = document.createElement("div");
    bar.className = "atlas-route-transition__bar";
    if (project.icon) bar.append(project.icon.cloneNode(true));
    const title = document.createElement("span");
    title.className = "atlas-route-transition__title";
    title.textContent = project.title;
    const route = document.createElement("span");
    route.className = "atlas-route-transition__route";
    route.textContent = url.hostname + url.pathname;
    bar.append(title, route);
    const picture = document.createElement("img");
    picture.src = project.image.currentSrc || project.image.src;
    picture.alt = "";
    picture.decoding = "sync";
    picture.draggable = false;
    frame.append(bar, picture);
    overlay.append(scrim, frame);

    const margin = innerWidth <= 700 ? 20 : 64;
    const barHeight = innerWidth <= 700 ? 40 : 46;
    const ratio = (project.image.naturalWidth || Number(project.image.getAttribute("width")) || 1440)
      / (project.image.naturalHeight || Number(project.image.getAttribute("height")) || 960);
    const width = Math.max(1, Math.min(1080, innerWidth - margin * 2, (innerHeight - margin * 2 - barHeight) * ratio));
    const height = width / ratio + barHeight;
    const left = (innerWidth - width) / 2;
    const top = (innerHeight - height) / 2;
    Object.assign(frame.style, { width: `${width}px`, height: `${height}px`, left: `${left}px`, top: `${top}px` });

    const source = visibleImage(link, project)?.getBoundingClientRect();
    const from = source
      ? `translate3d(${source.left + source.width / 2 - innerWidth / 2}px, ${source.top + source.height / 2 - innerHeight / 2}px, 0) scale(${source.width / width}, ${source.height / height})`
      : "translate3d(0, 24px, 0) scale(.93)";

    document.body.append(overlay);
    const current = { overlay, animations: [], timer: 0, cleanup: 0 };
    active = current;
    // Navigation is owned by a timer, never an animation promise. An unavailable
    // animation API or interrupted effect cannot strand the project link.
    current.timer = setTimeout(() => {
      if (active !== current) return;
      location.assign(url.href);
      current.cleanup = setTimeout(() => {
        if (active === current) clearTransition();
      }, 1200);
    }, 360);

    try {
      current.animations.push(scrim.animate([{ opacity: 0 }, { opacity: .84 }], { duration: 280, fill: "both" }));
      current.animations.push(frame.animate([
        { transform: from, opacity: source ? 1 : 0, borderRadius: "2px" },
        { transform: "translate3d(0, 0, 0) scale(1)", opacity: 1, borderRadius: "10px" },
      ], { duration: 360, easing: "cubic-bezier(.16, 1, .3, 1)", fill: "both" }));
      current.animations.push(bar.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 220, delay: 60, fill: "both" }));
    } catch {
      // The fully visible browser preview is already the CSS default.
    }
  }

  document.addEventListener("click", event => {
    const link = event.target instanceof Element ? event.target.closest("a[href]") : null;
    if (!link || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey
      || link.hasAttribute("download") || (link.target && link.target.toLowerCase() !== "_self")) return;
    // A second ordinary link wins, including a chapter, external destination or
    // inline view whose own handler already prevented the native navigation.
    clearTransition();
    if (event.defaultPrevented || !link.matches(selector) || link.closest(".atlas-doors")
      || reduced.matches || navigator.connection?.saveData || document.body.classList.contains("worlds-motion-paused")) return;
    const url = new URL(link.href, location.href);
    if (!/^https?:$/.test(url.protocol) || url.origin !== location.origin || url.hash) return;
    const project = projects.get(url.pathname);
    if (!project) return;
    event.preventDefault();
    try { startTransition(link, project, url); }
    catch {
      clearTransition();
      location.assign(url.href);
    }
  });

  addEventListener("pagehide", clearTransition);
  addEventListener("pageshow", clearTransition);
}
