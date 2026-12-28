/* The same four ordinary project links can be fanned or spread for comparison. */
export function createAtlasDesk({ reduced, body }) {
  const aside = document.querySelector(".atelier-about__aside");
  const deck = document.querySelector(".atlas-tabs");
  const toggle = document.querySelector("[data-desk-toggle]");
  const cards = [...(deck?.querySelectorAll(".atlas-tab") || [])];
  const chapters = [...document.querySelectorAll(".worlds__chapter")];
  if (!aside || !deck || !toggle) return () => {};
  let spread = false;
  let animations = [];
  const motionAllowed = () => !reduced.matches && !body.classList.contains("worlds-motion-paused");
  const stopAnimations = () => {
    animations.forEach(animation => animation.cancel());
    animations = [];
  };
  toggle.hidden = false;
  toggle.setAttribute("aria-expanded", "false");
  toggle.addEventListener("click", () => {
    stopAnimations();
    const before = cards.map(card => card.getBoundingClientRect());
    spread = !spread;
    aside.classList.toggle("is-spread", spread);
    toggle.setAttribute("aria-expanded", String(spread));
    toggle.querySelector("[data-desk-label]").textContent = spread ? "Close tabs" : "Open my tabs";
    if (!motionAllowed() || !Element.prototype.animate) return;
    cards.forEach((card, i) => {
      const after = card.getBoundingClientRect();
      const end = getComputedStyle(card).transform;
      if (!before[i].width || !after.width) return;
      animations.push(card.animate([
        { transform: `translate(${before[i].left - after.left}px, ${before[i].top - after.top}px) scale(${before[i].width / after.width}, ${before[i].height / after.height})`, transformOrigin: "0 0" },
        { transform: end, transformOrigin: "0 0" },
      ], { duration: 540, easing: "cubic-bezier(.22, 1, .36, 1)" }));
    });
  });
  reduced.addEventListener("change", stopAnimations);
  document.querySelector(".worlds__motion")?.addEventListener("click", stopAnimations);
  addEventListener("pagehide", stopAnimations);
  return function updateDesk() {
    if (!motionAllowed()) return;
    const bounds = aside.getBoundingClientRect();
    if (bounds.top < innerHeight && bounds.bottom > 0 && !body.classList.contains("voyage-live")) {
      const amount = Math.max(0, Math.min(1, (innerHeight - bounds.top) / (innerHeight * .9)));
      deck.style.setProperty("--desk-spread", amount.toFixed(3));
    }
    if (!body.classList.contains("worlds-live")) return;
    chapters.forEach(chapter => {
      const bounds = chapter.getBoundingClientRect();
      if (bounds.bottom < 0 || bounds.top > innerHeight) return;
      const distance = Math.abs((bounds.top + bounds.height * .5) - innerHeight * .52);
      const focus = 1 - Math.min(1, distance / (innerHeight * .85));
      chapter.style.setProperty("--chapter-focus", focus.toFixed(3));
    });
  };
}
