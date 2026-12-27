// Only a deliberate click can request audio, and it never follows the visitor
// into the work itself. The loop is independent of the render clock.
export function setupLakeSound() {
  const button = document.querySelector(".lake-sound");
  const label = button.querySelector("span");
  let player;
  button.hidden = false;
  function update(playing) {
    button.setAttribute("aria-pressed", String(playing));
    button.title = playing ? "Mute lake sounds" : "Play lake sounds";
    label.textContent = playing ? "Sound on" : "Sound off";
  }
  button.addEventListener("click", async () => {
    if (!player) {
      player = new Audio("/assets/audio/shore.mp3");
      player.loop = true;
      player.volume = .75;
      player.onpause = () => update(false);
      player.onplaying = () => update(true);
    }
    if (!player.paused) return player.pause();
    try { await player.play(); }
    catch {
      update(false);
      label.textContent = "Retry sound";
    }
  });
  const stop = () => player?.pause();
  addEventListener("pagehide", stop);
  document.addEventListener("visibilitychange", () => { if (document.hidden) stop(); });
  return stop;
}

export function setupLakeCamera(cover, renderer, setEclipse) {
  const button = cover.querySelector(".lake-camera");
  const bar = cover.querySelector(".lake-exposure");
  const range = bar.querySelector("input");
  const done = bar.querySelector("[data-end-photo]");
  const save = bar.querySelector("[data-save-photo]");
  const status = bar.querySelector(".lake-status");
  function close(restore = true) {
    if (bar.hidden) return;
    document.body.classList.remove("lake-shooting");
    renderer()?.setCameraMode(false);
    button.setAttribute("aria-pressed", "false");
    bar.hidden = true;
    status.textContent = "";
    if (restore) button.focus({ preventScroll: true });
  }
  button.addEventListener("click", () => {
    const scene = renderer();
    if (!scene) return;
    window.scrollTo({ top: 0, behavior: "instant" });
    document.body.classList.add("lake-shooting");
    bar.hidden = false;
    button.setAttribute("aria-pressed", "true");
    scene.setCameraMode(true);
    const current = scene.stats().eclipse;
    range.value = String(current * 100);
    setEclipse(current, true);
    range.focus({ preventScroll: true });
  });
  range.addEventListener("input", () => setEclipse(range.valueAsNumber / 100, true));
  done.addEventListener("click", () => close());
  document.addEventListener("keydown", event => {
    if (bar.hidden) return;
    if (event.key === "Escape") close();
    if (event.key !== "Tab") return;
    const first = cover.querySelector("[data-relief-turn]");
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      save.focus();
    } else if (!event.shiftKey && document.activeElement === save) {
      event.preventDefault();
      first.focus();
    }
  });
  save.addEventListener("click", () => {
    const frame = renderer()?.capture();
    if (!frame) return;
    frame.toBlob(blob => {
      if (!blob) { status.textContent = "Couldn’t capture this view."; return; }
      const link = document.createElement("a");
      link.href = URL.createObjectURL(blob);
      link.download = "Joel-Ryan-" + (range.valueAsNumber > 50 ? "Eclipse" : "Dusk") + ".png";
      link.click();
      setTimeout(() => URL.revokeObjectURL(link.href), 30000);
      status.textContent = "Photo ready";
    }, "image/png");
  });
  addEventListener("pagehide", () => close(false));
  return { show(ready) {
    button.hidden = !ready;
    if (!ready) close(false);
  }};
}
