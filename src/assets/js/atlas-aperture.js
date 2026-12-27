/* A real project window, driven by link intent and the existing scroll clock.
   Its first image and every destination are usable without this enhancement. */
export function createAtlasAperture({ reduced, body } = {}) {
  const noop = () => {};
  const empty = { update: noop, dispose: noop, stats: () => ({ available: false }) };
  const root = document.querySelector("[data-atlas-aperture]");
  const figure = root?.querySelector("[data-aperture-figure]");
  const windowLink = root?.querySelector("[data-aperture-open]");
  const choices = [...(root?.querySelectorAll("[data-aperture-choice]") || [])];
  const images = new Map([...(figure?.querySelectorAll("[data-aperture-image]") || [])]
    .map(image => [image.dataset.apertureImage, image]));
  if (!root || !figure || !windowLink || !choices.length || !images.size) return empty;

  const motion = reduced || matchMedia("(prefers-reduced-motion: reduce)");
  const connection = navigator.connection;
  const pageBody = body || document.body;
  const fine = matchMedia("(hover: hover) and (pointer: fine)");
  const caption = figure.querySelector("[data-aperture-caption]");
  const type = figure.querySelector("[data-aperture-type]");
  const listeners = [];
  let current = choices[0].dataset.apertureChoice;
  let request = 0;
  let disposed = false;
  let reveal = null;
  let value = "";
  let dimensions = "";
  let amount = 1;
  const allowed = () => !motion.matches && !connection?.saveData
    && !pageBody.classList.contains("worlds-motion-paused");
  const listen = (target, event, handler, options) => {
    if (!target?.addEventListener) return;
    target.addEventListener(event, handler, options);
    listeners.push(() => target.removeEventListener(event, handler, options));
  };
  const stopReveal = () => {
    const animation = reveal;
    reveal = null;
    animation?.cancel();
    images.forEach((image, key) => {
      image.hidden = key !== current;
      image.classList.toggle("is-current", key === current);
      image.removeAttribute("aria-hidden");
    });
  };

  async function preview(choice) {
    const key = choice.dataset.apertureChoice;
    const image = images.get(key);
    const token = ++request;
    if (disposed || !image || key === current) return;
    // Hidden lazy images need an explicit load on intent. Keep the old preview
    // until this one is decoded; a failed download never leaves a blank window.
    image.loading = "eager";
    try { await image.decode(); }
    catch { return; }
    if (disposed || token !== request || !image.naturalWidth) return;

    const previous = images.get(current);
    stopReveal();
    current = key;
    images.forEach((item, imageKey) => {
      item.hidden = imageKey !== key;
      item.classList.toggle("is-current", imageKey === key);
    });
    choices.forEach(item => {
      const active = item === choice;
      item.classList.toggle("is-previewing", active);
      figure.classList.toggle(`atlas-world--${item.dataset.apertureTheme}`, active);
    });
    windowLink.href = choice.href;
    windowLink.setAttribute("aria-label", `Open ${choice.dataset.apertureTitle}`);
    if (caption) caption.textContent = `A window into ${choice.dataset.apertureTitle}`;
    if (type) type.textContent = choice.dataset.apertureType;
    if (allowed() && !document.hidden && previous?.naturalWidth && typeof image.animate === "function") {
      // The outgoing screen stays behind the wipe. Every interrupted or
      // motion-off state settles on the fully visible, decoded destination.
      previous.hidden = false;
      previous.setAttribute("aria-hidden", "true");
      try {
        const animation = image.animate([
          { clipPath: "inset(0 100% 0 0)" },
          { clipPath: "inset(0 0% 0 0)" },
        ], { duration: 320, easing: "cubic-bezier(.16, 1, .3, 1)" });
        reveal = animation;
        const settled = () => { if (reveal === animation) stopReveal(); };
        animation.finished.then(settled, settled);
      } catch { stopReveal(); }
    }
  }

  function update() {
    if (disposed) return;
    const bounds = windowLink.getBoundingClientRect();
    const moving = allowed();
    // A true circle at every aspect ratio, measured from the stable link box.
    // The animated mask never participates in its own layout measurement.
    const diameter = Math.min(bounds.width, bounds.height) * .9;
    const geometry = [
      (bounds.width - diameter) / 2,
      (bounds.height - diameter) / 2,
      diameter / 2,
    ].map(size => `${size.toFixed(2)}px`);
    const nextDimensions = geometry.join(" ");
    if (nextDimensions !== dimensions) {
      ["--aperture-inset-x", "--aperture-inset-y", "--aperture-radius"].forEach((name, index) => {
        windowLink.style.setProperty(name, geometry[index]);
      });
      dimensions = nextDimensions;
    }
    root.classList.toggle("is-motion", moving);
    // Open as the image enters, arriving fully open at the viewport's centre.
    // Heading height does not change this timing. Motion-off is always open.
    const start = innerHeight * .9;
    const end = Math.max(0, (innerHeight - bounds.height) / 2);
    amount = moving ? Math.max(0, Math.min(1,
      (start - bounds.top) / Math.max(1, start - end))) : 1;
    const next = amount.toFixed(4);
    if (next !== value) {
      root.style.setProperty("--aperture-open", next);
      value = next;
    }
  }

  choices.forEach(choice => {
    listen(choice, "pointerenter", event => {
      if (fine.matches && event.pointerType !== "touch") preview(choice);
    });
    // Tab focus gives exactly the same preview. The anchor's click behavior is
    // untouched, so touch and modified clicks retain their native destination.
    listen(choice, "focus", () => preview(choice));
  });
  const preferenceChanged = () => { stopReveal(); update(); };
  listen(motion, "change", preferenceChanged);
  listen(connection, "change", preferenceChanged);
  listen(document.querySelector(".worlds__motion"), "click", () => {
    // hub3d toggles the shared state later in this same click dispatch.
    queueMicrotask(preferenceChanged);
  });
  listen(document, "visibilitychange", () => { if (document.hidden) stopReveal(); });
  listen(window, "pagehide", () => { request++; stopReveal(); });

  return {
    update,
    stats: () => ({ available: true, project: current, open: +amount.toFixed(3), motion: allowed(), transitioning: !!reveal }),
    dispose() {
      disposed = true;
      request++;
      stopReveal();
      listeners.forEach(remove => remove());
    },
  };
}
