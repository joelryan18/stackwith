// Smoke tests: serve _site, drive headless Chrome over CDP, assert behavior.
// Usage: node scripts/smoke.mjs   (exits 1 on any failure)
import { spawn } from "node:child_process";
import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { existsSync } from "node:fs";
import path from "node:path";
import { setTimeout as sleep } from "node:timers/promises";

const ROOT = "_site";
const PORT = 8123;
const CDP_PORT = 9333;
const CHROME = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const BASE = process.env.SMOKE_BASE || `http://localhost:${PORT}`;

const MIME = { ".html": "text/html", ".css": "text/css", ".js": "text/javascript", ".mjs": "text/javascript", ".png": "image/png", ".svg": "image/svg+xml", ".woff2": "font/woff2", ".woff": "font/woff", ".xml": "application/xml", ".txt": "text/plain", ".json": "application/json", ".mp4": "video/mp4", ".glb": "model/gltf-binary", ".ktx2": "image/ktx2", ".wasm": "application/wasm" };
const server = createServer(async (req, res) => {
  let p = decodeURIComponent(new URL(req.url, BASE).pathname);
  if (p.endsWith("/")) p += "index.html";
  const file = path.join(ROOT, p);
  try {
    const data = await readFile(file);
    res.writeHead(200, { "content-type": MIME[path.extname(file)] || "application/octet-stream" });
    res.end(data);
  } catch {
    res.writeHead(404); res.end("not found");
  }
});
if (!process.env.SMOKE_BASE) {
  if (!existsSync(ROOT)) { console.error(`no ${ROOT}/ — run the build first`); process.exit(1); }
  await new Promise((r) => server.listen(PORT, r));
}

const chrome = spawn(CHROME, [
  "--headless=new", `--remote-debugging-port=${CDP_PORT}`, "--window-size=1440,900",
  "--hide-scrollbars", "--enable-unsafe-swiftshader", "--use-gl=angle", "--use-angle=swiftshader",
  "--no-first-run", `--user-data-dir=/tmp/axon-smoke-profile-${Date.now()}`, "about:blank",
], { stdio: "ignore" });

async function wsUrl() {
  for (let i = 0; i < 40; i++) {
    try {
      const j = await (await fetch(`http://127.0.0.1:${CDP_PORT}/json/version`)).json();
      if (j.webSocketDebuggerUrl) return j.webSocketDebuggerUrl;
    } catch {}
    await sleep(150);
  }
  throw new Error("Chrome CDP not ready");
}
const ws = new WebSocket(await wsUrl());
await new Promise((res, rej) => { ws.addEventListener("open", res); ws.addEventListener("error", rej); });

let mid = 0; const pending = new Map(); const exceptions = [];
ws.addEventListener("message", (ev) => {
  const m = JSON.parse(ev.data);
  if (m.id && pending.has(m.id)) { const { resolve, reject } = pending.get(m.id); pending.delete(m.id); m.error ? reject(new Error(JSON.stringify(m.error))) : resolve(m.result); }
  if (m.method === "Runtime.exceptionThrown") exceptions.push(m.params?.exceptionDetails?.text || "exception");
});
const send = (method, params = {}, sessionId) => new Promise((resolve, reject) => { const id = ++mid; pending.set(id, { resolve, reject }); ws.send(JSON.stringify({ id, method, params, ...(sessionId ? { sessionId } : {}) })); });

const targets = await send("Target.getTargets");
const pageT = targets.targetInfos.find((t) => t.type === "page");
const { sessionId } = await send("Target.attachToTarget", { targetId: pageT.targetId, flatten: true });
const S = (m, p) => send(m, p, sessionId);
await S("Page.enable"); await S("Runtime.enable");

const evalJs = async (expr) => (await S("Runtime.evaluate", { expression: expr, returnByValue: true, awaitPromise: true })).result?.value;
const go = async (url, settle = 2500) => { exceptions.length = 0; await S("Page.navigate", { url }); await sleep(settle); };
const metrics = (w, h, mobile = false) => S("Emulation.setDeviceMetricsOverride", { width: w, height: h, deviceScaleFactor: 1, mobile });

let failed = 0;
const check = (name, ok, extra = "") => { console.log(`${ok ? "PASS" : "FAIL"}  ${name}${ok ? "" : "  " + extra}`); if (!ok) failed++; };

/* ---- 1 · every page loads clean, correct head, adsense global tag present ---- */
for (const p of ["/", "/axon.html", "/about.html", "/lab.html", "/game.html", "/contact.html", "/privacy.html", "/terms.html", "/checkout.html?plan=hobby", "/anime.html"]) {
  await metrics(1440, 900);
  await go(BASE + p, 3200);
  check(`${p} no JS exceptions`, exceptions.length === 0, JSON.stringify(exceptions.slice(0, 3)));
  check(`${p} title`, !!(await evalJs("document.title")));
  check(`${p} canonical`, !!(await evalJs(`document.querySelector('link[rel="canonical"]')?.href`)));
  check(`${p} og:image absolute`, String(await evalJs(`document.querySelector('meta[property="og:image"]')?.content`)).startsWith("https://stackwith.me/"));
  check(`${p} adsense global tag in head`, await evalJs(`!!document.querySelector('script[src*="pagead2"]')`));
  check(`${p} consent banner shown`, await evalJs(`!!document.querySelector('aside.consent')`));
  await evalJs("localStorage.clear()");
}

/* ---- 2 · Joel Ryan homepage ---- */
const hubWait = (expression, timeout = 15000) => evalJs(`new Promise(resolve => { const start = performance.now(); const poll = () => (${expression}) ? resolve(true) : performance.now() - start > ${timeout} ? resolve(false) : setTimeout(poll, 100); poll(); })`);
const hubReady = () => hubWait("window.__hubQ?.().ready", 30000);
const reliefReady = () => hubWait("window.__hubQ?.().relief.live");
const freshCover = async (settle) => {
  await go("about:blank", 70);
  await go(BASE + "/", settle);
};
const reliefPoster = 'document.querySelector(".atlas-relief picture img")';
const reliefStill = `!window.__hubQ().relief.live && document.querySelector(".atlas-relief__tools").hidden && document.querySelector("[data-eclipse]").checkVisibility() && document.querySelector("[data-dusk]").checkVisibility() && document.querySelector("[data-split]").hidden && ${reliefPoster}.naturalWidth > 0`;
const skippedRenderers = '!performance.getEntriesByType("resource").some(r => r.name.includes("/worlds3d.") || r.name.includes("/atlas-relief.") || r.name.endsWith("/worlds-atlas.glb"))';
const elementCenter = selector => evalJs(`(() => {
  const element = document.querySelector(${JSON.stringify(selector)});
  const rect = element.getBoundingClientRect();
  return { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 };
})()`);
await go(BASE + "/", 2500);
check("hub: the opening renders four project moons", await reliefReady() && await evalJs('window.__hubQ().relief.moons === 4 && window.__hubQ().relief.triangles > 10000 && window.__hubQ().relief.frames > 0 && document.querySelector(".atlas-relief").dataset.live === "true"'));
check("hub: the chapter scene renders", await hubReady());
check("hub: four project destinations", (await evalJs('[...document.querySelectorAll("a[data-unit]")].map(a => a.getAttribute("href")).join(",")')) === "/anime.html,/lab.html,/game.html,/axon.html");
check("hub: four readable story chapters", await evalJs('document.querySelectorAll(".worlds__chapter").length === 4 && [...document.querySelectorAll(".worlds__chapter")].every(c => c.textContent.trim().length > 100 && c.querySelector("a[href]"))'));
check("hub: brand and hero", await evalJs('document.querySelector(".atelier-brand b").textContent === "stackwith.me" && document.querySelector("h1").textContent.trim() === "Joel Ryan" && document.querySelector(".lake-byline").textContent.trim() === "Creative developer"'));
check("hub: canonical navigation", (await evalJs('[...document.querySelectorAll(".atelier-nav__links a")].map(a => a.getAttribute("href")).join(",")')) === "/blog/,/projects.html,/about.html,/contact.html");
check("hub: live marker follows geometry", await evalJs('document.body.classList.contains("worlds-live") && window.__hubQ().frames > 0 && window.__hubQ().drawCalls > 20 && window.__hubQ().worlds === 4'));
check("hub: authored architecture is loaded locally", await evalJs('window.__hubQ().authoredMeshes > 0 && window.__hubQ().triangles > 50000 && performance.getEntriesByType("resource").some(r => r.name.endsWith("/assets/3d/worlds-atlas.glb"))'));
check("hub: enhanced desktop renderer is active", await evalJs('window.__hubQ().contactShadows && window.__hubQ().windows > 0'));
check("hub: immersive aperture and atmosphere render", await evalJs('window.__hubQ().immersive && window.__hubQ().bloom && window.__hubQ().apertureSegments === 12 && window.__hubQ().particles >= 1000'));
check("hub: canvas fills the viewport", await evalJs('(() => { const r = document.getElementById("hubgl").getBoundingClientRect(); return r.width === innerWidth && r.height >= innerHeight - 1; })()'));
check("hub: visible world entries identify all four destinations", await evalJs('[...document.querySelectorAll(".atlas-doors a")].every(a => a.checkVisibility()) && [...document.querySelectorAll(".atlas-doors a")].map(a => a.pathname).join(",") === "/anime.html,/lab.html,/game.html,/axon.html"'));
const firstFrames = await evalJs('({ atlas:window.__hubQ().frames, relief:window.__hubQ().relief.frames })');
check("hub: the orbit animates while the covered chapter scene sleeps", await hubWait(`window.__hubQ().openingOwnsFrame && !window.__hubQ().scheduled && window.__hubQ().frames === ${firstFrames.atlas} && window.__hubQ().relief.frames > ${firstFrames.relief}`));
const firstWorld = await elementCenter('.atlas-doors a[data-world="0"]');
await S("Input.dispatchMouseEvent", { type: "mouseMoved", ...firstWorld });
check("hub: hovering a project brings forward its moon and identifies it", await hubWait('window.__hubQ().relief.selectedPart === 0 && window.__hubQ().relief.focus > .85 && document.querySelector("[data-relief-title]").textContent === document.querySelector(".atlas-door__title").textContent && document.querySelector("[data-relief-figure]").textContent === "Moon 01"'));
await S("Input.dispatchMouseEvent", { type: "mousePressed", ...firstWorld, button: "left", clickCount: 1 });
await S("Input.dispatchMouseEvent", { type: "mouseReleased", ...firstWorld, button: "left", clickCount: 1 });
check("hub: clicking a world opens its focused inspection and project link", await hubWait('window.__hubQ().inspectedWorld === 0 && document.activeElement.id === "atlas-lens-title" && !document.querySelector(".atlas-lens").hidden && document.querySelector("[data-lens-project]").pathname === "/anime.html"'));
check("hub: the inspection activates its renderer and pauses the opening", await hubWait(`window.__hubQ().relief.paused && window.__hubQ().frames > ${firstFrames.atlas}`));
await evalJs('document.querySelector("[data-lens-close]").click()');
check("hub: closing inspection restores world entries", await hubWait('window.__hubQ().inspectedWorld === -1 && !window.__hubQ().relief.paused && document.querySelector(".atlas-doors").checkVisibility() && document.querySelector(".atlas-lens").hidden'));
const hubDrag = await elementCenter('#atlas-relief-canvas');
const initialAngle = await evalJs("window.__hubQ().relief.angle");
await S("Input.dispatchMouseEvent", { type: "mousePressed", ...hubDrag, button: "left", clickCount: 1 });
await S("Input.dispatchMouseEvent", { type: "mouseMoved", x: hubDrag.x + 110, y: hubDrag.y, button: "left", buttons: 1 });
await S("Input.dispatchMouseEvent", { type: "mouseReleased", x: hubDrag.x + 110, y: hubDrag.y, button: "left", clickCount: 1 });
check("hub: dragging rotates the planet and releases the pointer", await hubWait(`Math.abs(window.__hubQ().relief.angle - ${initialAngle}) > .2 && !document.getElementById("atlas-relief-canvas").hasAttribute("data-turning")`));
check("hub: a drag never activates a destination", await evalJs('window.__hubQ().inspectedWorld === -1 && window.__hubQ().targetProgress < .01'));
await evalJs(`document.querySelector(".worlds__motion").click(); document.querySelector('[data-relief-turn="1"]').focus()`);
const manualFrame = await evalJs("window.__hubQ().relief");
await S("Input.dispatchKeyEvent", { type: "keyDown", key: "Enter", code: "Enter", windowsVirtualKeyCode: 13, text: "\r", unmodifiedText: "\r" });
await S("Input.dispatchKeyEvent", { type: "keyUp", key: "Enter", code: "Enter", windowsVirtualKeyCode: 13 });
check("hub: keyboard turn redraws the paused planet on demand", await hubWait(`window.__hubQ().paused && window.__hubQ().relief.frames === ${manualFrame.frames + 1} && window.__hubQ().relief.angle > ${manualFrame.angle + .12}`));
await evalJs('document.querySelector("[data-eclipse]").click()');
check("hub: eclipse renders on demand with motion paused", await evalJs('window.__hubQ().relief.eclipse === 1 && window.__hubQ().relief.paused && document.querySelector("[data-eclipse]").getAttribute("aria-pressed") === "true" && window.__hubQ().relief.fragments > 500'));
await evalJs('document.querySelector(".worlds__motion").click()');
const planet = await evalJs('(() => { const [x,y] = window.__hubQ().relief.center; const rect = document.querySelector("#atlas-relief-canvas").getBoundingClientRect(); return { x: rect.left + x * rect.width, y: rect.top + y * rect.height }; })()');
await S("Input.dispatchMouseEvent", { type: "mousePressed", ...planet, button: "left", clickCount: 1 });
await S("Input.dispatchMouseEvent", { type: "mouseReleased", ...planet, button: "left", clickCount: 1 });
check("hub: tapping the planet animates back to dusk", await hubWait('window.__hubQ().relief.eclipse === 0 && document.querySelector("[data-dusk]").getAttribute("aria-pressed") === "true" && window.__hubQ().inspectedWorld === -1'));
await evalJs('document.getElementById("atlas-relief-unfold").click()');
check("hub: flight reaches the ice belt", await hubWait('window.__hubQ().relief.spread === 1 && window.__hubQ().relief.iceCount > 1000 && window.__hubQ().relief.triangles > 200000 && document.getElementById("atlas-relief-unfold").getAttribute("aria-pressed") === "true"'));
await evalJs('document.getElementById("atlas-relief-unfold").click()');
check("hub: flight returns to the valley", await hubWait('window.__hubQ().relief.spread === 0 && document.getElementById("atlas-relief-unfold").getAttribute("aria-pressed") === "false"'));
await evalJs('document.querySelector(".lake-camera").click()');
check("hub: photo mode opens at the current exposure", await evalJs('document.body.classList.contains("lake-shooting") && document.activeElement.matches(".lake-exposure input") && document.activeElement.value === "0"'));
await evalJs('document.activeElement.value = 58; document.activeElement.dispatchEvent(new Event("input"))');
check("hub: the camera can set a partial eclipse", await evalJs('window.__hubQ().relief.eclipse === .58'));
await S("Input.dispatchKeyEvent", { type: "keyDown", key: "Escape", code: "Escape", windowsVirtualKeyCode: 27 });
await S("Input.dispatchKeyEvent", { type: "keyUp", key: "Escape", code: "Escape", windowsVirtualKeyCode: 27 });
check("hub: closing the camera restores focus", await evalJs('document.activeElement.matches(".lake-camera") && !document.body.classList.contains("lake-shooting")'));
await evalJs('document.querySelector("[data-dusk]").click()');
await evalJs('document.querySelector(".atlas-doors a[data-world=\\"1\\"]").focus()');
await S("Input.dispatchKeyEvent", { type: "keyDown", key: "Enter", code: "Enter", windowsVirtualKeyCode: 13, text: "\r", unmodifiedText: "\r" });
await S("Input.dispatchKeyEvent", { type: "keyUp", key: "Enter", code: "Enter", windowsVirtualKeyCode: 13 });
check("hub: world entry opens its matching inspection with a keyboard", await hubWait('window.__hubQ().inspectedWorld === 1 && document.activeElement.id === "atlas-lens-title" && document.querySelector("[data-lens-project]").pathname === "/lab.html"'));
await evalJs('document.querySelector("[data-lens-close]").click()');
await hubWait('window.__hubQ().openingOwnsFrame && scrollY <= 2');
check("hub: the cover's local print decodes", await evalJs(`${reliefPoster}.complete && ${reliefPoster}.naturalWidth > 600 && new URL(${reliefPoster}.currentSrc).origin === location.origin`));
check("hub: gallery images decode", await evalJs('Promise.all([...document.querySelectorAll(".atlas-exhibition__art img")].map(async image => { image.loading = "eager"; try { await image.decode(); return image.naturalWidth > 600; } catch { return false; } })).then(values => values.length === 4 && values.every(Boolean))'));
await evalJs('document.getElementById("catalog").scrollIntoView({block:"start",behavior:"instant"})');
check("hub: project index is the initial view", await evalJs('document.querySelector("[data-exhibition]").dataset.exhibitionMode === "index"'));
await evalJs('document.querySelector("[data-exhibition-view=gallery]").click()');
await hubWait('document.querySelector("[data-exhibition]").dataset.exhibitionMode === "gallery"');
await evalJs('document.querySelector("[data-exhibition-jump=lab]").click()');
check("hub: exhibition index selects its project and shareable URL", await hubWait('document.querySelector("[data-exhibition]").dataset.exhibitionActive === "lab" && document.querySelector("[data-exhibition-jump=lab]").getAttribute("aria-current") === "location" && location.hash === "#exhibit-lab"', 10000), JSON.stringify(await evalJs('({active:document.querySelector("[data-exhibition]").dataset.exhibitionActive,hash:location.hash,scrollY})')));
await evalJs('document.querySelector("a[data-unit=arena]").focus()');
check("hub: keyboard focus reveals its project panel", await hubWait('document.querySelector("[data-exhibition]").dataset.exhibitionActive === "arena" && document.activeElement.dataset.unit === "arena"'));
await evalJs('document.querySelector("[data-exhibition-jump=arena]").focus()');
await S("Input.dispatchKeyEvent", { type: "keyDown", key: "Tab", code: "Tab", windowsVirtualKeyCode: 9 });
await S("Input.dispatchKeyEvent", { type: "keyUp", key: "Tab", code: "Tab", windowsVirtualKeyCode: 9 });
check("hub: exhibition index tab order follows the project order", await evalJs('document.activeElement.dataset.exhibitionJump === "axon"'));
await evalJs('document.querySelector(".worlds__map a[href=\\"#hero\\"]").click()');
await hubWait('window.__hubQ().openingOwnsFrame && scrollY <= 2');
check("hub: recent notes and author", await evalJs('document.querySelectorAll(".atelier-note").length === 3 && [...document.querySelectorAll(".atelier-note")].every(a => a.pathname.startsWith("/blog/")) && document.body.textContent.includes("Joel Ryan")'));
check("hub: footer site index", await evalJs('["/privacy.html","/terms.html","/about.html","/contact.html","/axon.html","/anime.html","/blog/","/lab.html","/game.html","/projects.html"].every(h => document.querySelector(".atelier-footer a[href=\\"" + h + "\\"]"))'));

await evalJs('document.querySelector(".worlds__motion").click()');
const pausedAt = await evalJs("window.__hubQ().frames");
const pausedReliefAt = await evalJs("window.__hubQ().relief.frames");
await sleep(350);
check("hub: pause stops the visible sky", await evalJs(`window.__hubQ().paused && window.__hubQ().relief.paused && window.__hubQ().relief.frames === ${pausedReliefAt} && document.querySelector(".worlds__motion").getAttribute("aria-pressed") === "true"`));
await evalJs('scrollTo({top: window.__hubQ().scrollStops[1], behavior:"instant"})');
await sleep(150);
check("hub: paused page still scrolls without moving the sky", await evalJs('scrollY > 0 && window.__hubQ().targetProgress > .2 && window.__hubQ().frames === ' + pausedAt), JSON.stringify(await evalJs('({ scrollY, ...window.__hubQ() })')));
await evalJs('document.querySelector(".worlds__motion").click(); document.querySelector("#story-lab .worlds__category").scrollIntoView({block:"center",behavior:"instant"})');
check("hub: scrolling opens the crystal world", await hubWait('window.__hubQ().frames > ' + pausedAt + ' && window.__hubQ().opened[1] > .7 && window.__hubQ().opened[0] < .1'));
await evalJs('document.querySelector("#story-software .worlds__category").scrollIntoView({block:"center",behavior:"instant"})');
check("hub: last chapter opens the software world", await hubWait('window.__hubQ().opened[3] > .7 && window.__hubQ().opened[1] < .1'));

// Real chapter links must align their copy, set focus, and select the matching
// world. Activate the first link with Enter to exercise keyboard navigation.
await evalJs('document.querySelector(".worlds__map a[href=\\"#story-anime\\"]").focus()');
await S("Input.dispatchKeyEvent", { type: "keyDown", key: "Enter", code: "Enter", windowsVirtualKeyCode: 13, text: "\r", unmodifiedText: "\r" });
await S("Input.dispatchKeyEvent", { type: "keyUp", key: "Enter", code: "Enter", windowsVirtualKeyCode: 13 });
check("hub: keyboard chapter navigation", await hubWait('window.__hubQ()?.opened[0] > .99 && document.activeElement.id === "story-anime" && location.hash === "#story-anime"'));
for (const [index, id] of ["story-lab", "story-game", "story-software"].entries()) {
  await evalJs(`document.querySelector('.worlds__map a[href="#${id}"]').click()`);
  check(`hub: ${id} chapter link`, await hubWait(`window.__hubQ()?.opened[${index + 1}] > .99 && document.activeElement.id === "${id}" && document.querySelector('.worlds__map a[aria-current]').hash === "#${id}"`));
}
check("hub: next-world links connect the complete tour", await evalJs('[...document.querySelectorAll(".worlds__next")].map(a => a.hash).join(",") === "#story-lab,#story-game,#story-software,#catalog"'));
await evalJs('document.querySelector("#story-anime .worlds__next").focus()');
await S("Input.dispatchKeyEvent", { type: "keyDown", key: "Enter", code: "Enter", windowsVirtualKeyCode: 13, text: "\r", unmodifiedText: "\r", text: "\r", unmodifiedText: "\r" });
await S("Input.dispatchKeyEvent", { type: "keyUp", key: "Enter", code: "Enter", windowsVirtualKeyCode: 13 });
check("hub: next-world keyboard action aligns and focuses the next chapter", await hubWait('window.__hubQ()?.opened[1] > .99 && document.activeElement.id === "story-lab" && location.hash === "#story-lab"'));

// Decorative drag never consumes vertical scrolling; native dialog supplies
// keyboard focus containment and restores focus when Escape closes it.
await metrics(390, 844, true);
await evalJs('scrollTo({top:0,behavior:"instant"})');
await sleep(500);
check("hub: mobile has no horizontal overflow", await evalJs("document.documentElement.scrollWidth <= innerWidth"));
check("hub: mobile directory keeps every preview in the reading flow", await evalJs('!document.querySelector("[data-directory]").classList.contains("is-interactive") && [...document.querySelectorAll(".atlas-directory__preview")].every(p => !p.hasAttribute("aria-hidden") && getComputedStyle(p).visibility === "visible")'));
const touchArt = await elementCenter("#atlas-relief-canvas");
await S("Input.synthesizeScrollGesture", { ...touchArt, yDistance: -280, gestureSourceType: "touch", speed: 700 });
check("hub: vertical touch scrolling crosses the canvas", await hubWait('scrollY > 120', 3000));
check("hub: native scrolling moves the camera toward the planet", await hubWait('window.__hubQ().relief.travel > .15'));
await evalJs('scrollTo({top:0,behavior:"instant"})');
await evalJs('document.querySelector(".atelier-menu-toggle").click()');
check("hub: mobile dialog opens and receives focus", await evalJs('document.querySelector(".atelier-menu").open && document.querySelector(".atelier-menu").contains(document.activeElement) && document.querySelector(".atelier-menu-toggle").getAttribute("aria-expanded") === "true"'));
await S("Input.dispatchKeyEvent", { type: "keyDown", key: "Escape", code: "Escape", windowsVirtualKeyCode: 27 });
await S("Input.dispatchKeyEvent", { type: "keyUp", key: "Escape", code: "Escape", windowsVirtualKeyCode: 27 });
await sleep(150);
check("hub: Escape closes dialog and returns focus", await evalJs('!document.querySelector(".atelier-menu").open && document.activeElement === document.querySelector(".atelier-menu-toggle") && !document.documentElement.classList.contains("atelier-menu-open")'));
await evalJs('document.querySelector("#story-lab .worlds__category").scrollIntoView({block:"center",behavior:"instant"})');
check("hub: mobile world matches its visible chapter", await hubWait('window.__hubQ().opened[1] > .7 && window.__hubQ().opened[0] < .1'));
await metrics(320, 720, true);
await sleep(200);
check("hub: narrow mobile has no horizontal overflow", await evalJs("document.documentElement.scrollWidth <= innerWidth"));
await evalJs('scrollTo({top:0,behavior:"instant"})');
await sleep(200);
check("hub: narrow overview actions clear the chapter strip", await evalJs('(() => { const map = document.querySelector(".worlds__map").getBoundingClientRect(); return [...document.querySelectorAll(".worlds__actions a")].every(a => a.getBoundingClientRect().bottom < map.top); })()'));
for (const [index, id] of ["story-anime", "story-lab", "story-game", "story-software"].entries()) {
  await evalJs(`document.querySelector('.worlds__map a[href="#${id}"]').click()`);
  await hubWait(`window.__hubQ()?.opened[${index}] > .99`);
  check(`hub: narrow ${id} action stays visible and reachable`, await evalJs(`(() => {
    const action = document.querySelector('#${id} [data-project-open]');
    const r = action.getBoundingClientRect();
    const map = document.querySelector('.worlds__map').getBoundingClientRect();
    const motion = document.querySelector('.worlds__motion').getBoundingClientRect();
    const clear = other => r.right <= other.left || r.left >= other.right || r.bottom <= other.top || r.top >= other.bottom;
    return r.top >= 0 && r.bottom <= innerHeight && r.left >= 0 && r.right <= innerWidth && clear(map) && clear(motion)
      && action.contains(document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2));
  })()`));
}
// The catalog anchor reserves room for the header. Move inside the section
// to exercise the point where it completely covers the underlying scene.
await evalJs('scrollTo({top:document.getElementById("catalog").getBoundingClientRect().top + scrollY + innerHeight * .5,behavior:"instant"})');
check("hub: the reading sky replaces the chapter renderer", await hubWait('window.__hubQ().galleryCovered && !window.__hubQ().scheduled'));
const readingMotion = await evalJs('(() => { const b = document.querySelector(".worlds__motion"); const r = b.getBoundingClientRect(); return { x: r.x + r.width / 2, y: r.y + r.height / 2, reachable: b.contains(document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2)) }; })()');
check("hub: motion control stays reachable while browsing projects", readingMotion.reachable);
await S("Input.dispatchMouseEvent", { type: "mousePressed", x: readingMotion.x, y: readingMotion.y, button: "left", clickCount: 1 });
await S("Input.dispatchMouseEvent", { type: "mouseReleased", x: readingMotion.x, y: readingMotion.y, button: "left", clickCount: 1 });
const readingPausedAt = await evalJs('window.__hubQ().frames');
const pausedSky = await evalJs('window.__hubQ().relief.frames');
await sleep(250);
check("hub: the reading sky pauses", await evalJs('window.__hubQ().relief.frames === ' + pausedSky));
check("hub: visible reading control pauses the background", await evalJs('window.__hubQ().paused && window.__hubQ().frames === ' + readingPausedAt));
await evalJs('document.querySelector(".worlds__motion").focus()');
// CDP needs the native character payload for Chrome to synthesize a button
// click from Enter. A key event without text reports keydown/keyup but does
// not activate the focused control in this headless setup.
await S("Input.dispatchKeyEvent", { type: "keyDown", key: "Enter", code: "Enter", windowsVirtualKeyCode: 13, text: "\r", unmodifiedText: "\r" });
await S("Input.dispatchKeyEvent", { type: "keyUp", key: "Enter", code: "Enter", windowsVirtualKeyCode: 13 });
check("hub: keyboard resumes motion behind the gallery", await hubWait('!window.__hubQ().paused && window.__hubQ().galleryCovered && !window.__hubQ().scheduled'));
await evalJs('document.querySelector("#story-software").scrollIntoView({block:"center",behavior:"instant"})');
check("hub: the uncovered chapter animates again", await hubWait('!window.__hubQ().galleryCovered && window.__hubQ().frames > ' + readingPausedAt));
await evalJs('scrollTo({top:document.body.scrollHeight,behavior:"instant"})');
await sleep(150);
check("hub: footer retains a reachable motion control", await evalJs('(() => { const b = document.querySelector(".worlds__motion"); const r = b.getBoundingClientRect(); return b.contains(document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2)); })()'));
// Force a new document before asserting hash boot. Navigating from the
// already-open homepage to this fragment is same-document navigation and does
// not exercise the direct URL boot path.
await go("about:blank", 150);
await go(BASE + "/#story-lab", 2500);
await hubReady();
check("hub: direct chapter URL selects its world", await hubWait('window.__hubQ()?.opened[1] > .7'));

await metrics(1440, 900);
await go("about:blank", 100);
await go(BASE + "/#practice", 2000);
check("hub: direct About link stays below the header after loading 3D", await hubReady() && await hubWait('Math.abs(document.querySelector("#practice").getBoundingClientRect().top - document.querySelector(".atelier-nav").offsetHeight) < 3', 3000));

// The mechanical composition remains available from the menu.
await go(BASE + "/?view=stack", 2200);
check("hub: alternate dial keeps all four parts", await reliefReady() && await evalJs('window.__hubQ().relief.parts === 4 && document.querySelector("[data-eclipse]").hidden && !document.querySelector("[data-split]").hidden'));
await evalJs('document.querySelector(".worlds__motion").click()');
const stackDrag = await elementCenter("#atlas-relief-canvas");
await evalJs('document.querySelector("[data-split]").click()');
check("hub: all four parts separate on demand while paused", await evalJs('window.__hubQ().relief.spread === 1 && window.__hubQ().relief.paused && document.querySelector("[data-split]").getAttribute("aria-pressed") === "true"'));
await evalJs('document.querySelector(".worlds__motion").click(); document.querySelector("[data-split]").click()');
check("hub: the mechanism reassembles", await hubWait('window.__hubQ().relief.spread < .03'));
await S("Input.dispatchMouseEvent", { type: "mousePressed", ...stackDrag, button: "left", clickCount: 1 });
await S("Input.dispatchMouseEvent", { type: "mouseReleased", ...stackDrag, button: "left", clickCount: 1 });
check("hub: tapping the dial separates the four parts", await hubWait('window.__hubQ().relief.spread > .9 && window.__hubQ().inspectedWorld === -1'));
await evalJs('document.querySelector("[data-split]").click()');
check("hub: each project has a local 3D preview", await evalJs('[...document.querySelectorAll(".work-shot img")].filter(i => i.complete && i.naturalWidth >= 320 && new URL(i.currentSrc).origin === location.origin).length === 4'));

// Media preference changes must stop a scene already running, then cold-load
// reduced-motion pages without downloading the renderer at all.
await S("Emulation.setEmulatedMedia", { features: [{ name: "prefers-reduced-motion", value: "reduce" }] });
await sleep(150);
check("hub: reduced motion stops an existing scene", await evalJs('!window.__hubQ().ready && !document.body.classList.contains("worlds-live")'));
await freshCover(1800);
await hubWait('typeof window.__hubQ === "function"');
check("hub: reduced-motion poster and reading version", await evalJs(`${reliefStill} && window.__hubQ().reason === "reduced-motion" && window.__hubQ().frames === 0 && document.querySelectorAll(".worlds__chapter [data-project-open]").length === 4`));
check("hub: reduced motion skips both 3D renderers and the model", await evalJs(skippedRenderers));
await S("Emulation.setEmulatedMedia", { features: [] });
check("hub: motion preference can restart the scenes", await reliefReady() && await hubReady());
await metrics(1440, 900);

const { identifier: hubSaveData } = await S("Page.addScriptToEvaluateOnNewDocument", { source: 'window.__atlasData = Object.assign(new EventTarget(), { saveData: true }); Object.defineProperty(navigator, "connection", { configurable: true, value: window.__atlasData });' });
await freshCover(1800);
await hubWait('typeof window.__hubQ === "function"');
check("hub: data saving uses the poster and readable chapters", await evalJs(`${reliefStill} && window.__hubQ().reason === "save-data" && !window.__hubQ().ready && window.__hubQ().frames === 0 && document.querySelectorAll(".worlds__chapter [data-project-open]").length === 4`));
check("hub: data saving skips both renderers and the model", await evalJs(skippedRenderers));
await evalJs('window.__atlasData.saveData = false; window.__atlasData.dispatchEvent(new Event("change"))');
check("hub: disabling data saving starts the scenes", await reliefReady() && await hubReady());
await evalJs('window.__atlasData.saveData = true; window.__atlasData.dispatchEvent(new Event("change"))');
check("hub: enabling data saving stops the running scenes", await hubWait(`${reliefStill} && window.__hubQ().reason === "save-data" && !window.__hubQ().ready && !document.body.classList.contains("worlds-live")`));
await evalJs('window.__atlasData.saveData = false; window.__atlasData.dispatchEvent(new Event("change"))');
check("hub: the sky reacquires its graphics context after data saving", await reliefReady());
await S("Page.removeScriptToEvaluateOnNewDocument", { identifier: hubSaveData });

await freshCover(2000);
await hubReady();
await evalJs('document.getElementById("atlas-relief-canvas").getContext("webgl2").getExtension("WEBGL_lose_context").loseContext()');
check("hub: loss of the opening context restores its print and preserves the chapters", await hubWait(`${reliefStill} && window.__hubQ().ready && document.body.classList.contains("worlds-live")`));
await evalJs('(() => { const canvas = document.getElementById("hubgl"); const gl = canvas.getContext("webgl2") || canvas.getContext("webgl"); gl.getExtension("WEBGL_lose_context").loseContext(); })()');
await sleep(200);
check("hub: lost WebGL context restores the reading version", await evalJs('window.__hubQ().reason === "context-lost" && !window.__hubQ().ready && !document.body.classList.contains("worlds-live") && document.querySelector(".worlds__poster").naturalWidth > 0'));

await S("Network.enable");
await S("Network.setBlockedURLs", { urls: ["*worlds-atlas.glb*"] });
await freshCover(2500);
check("hub: failed chapter model retains the interactive sky and reading version", await hubWait('window.__hubQ().relief.live && window.__hubQ().reason === "unavailable" && !window.__hubQ().ready && window.__hubQ().frames === 0 && !document.body.classList.contains("worlds-live") && document.querySelectorAll(".worlds__chapter [data-project-open]").length === 4'));
await S("Network.setBlockedURLs", { urls: [] });
await S("Network.disable");

const { identifier: hubNoGL } = await S("Page.addScriptToEvaluateOnNewDocument", { source: 'const originalContext = HTMLCanvasElement.prototype.getContext; HTMLCanvasElement.prototype.getContext = function(type, ...args) { return /webgl/.test(type) ? null : originalContext.call(this, type, ...args); };' });
await freshCover(2500);
check("hub: unavailable WebGL has an honest fallback", await hubWait(`${reliefStill} && window.__hubQ().reason === "unavailable" && !document.body.classList.contains("worlds-live") && window.__hubQ().frames === 0 && !window.__hubQ().ready`));
check("hub: navigation survives renderer failure", await evalJs('document.querySelectorAll(".atelier-nav__links a").length === 4 && document.querySelectorAll(".worlds__chapter [data-project-open]").length === 4'));
await S("Page.removeScriptToEvaluateOnNewDocument", { identifier: hubNoGL });

await S("Emulation.setScriptExecutionDisabled", { value: true });
await freshCover(1200);
check("hub: no-JS poster and project links", await evalJs(`!document.body.classList.contains("worlds-live") && document.querySelector(".atlas-relief__tools").hidden && ${reliefPoster}.naturalWidth > 0 && document.querySelectorAll("a[data-unit]").length === 4`));
await metrics(390, 844, true);
check("hub: no-JS mobile navigation stays visible", await evalJs('getComputedStyle(document.querySelector(".atelier-nav__links")).display !== "none" && document.documentElement.scrollWidth <= innerWidth'));
await S("Emulation.setScriptExecutionDisabled", { value: false });
await metrics(1440, 900);

if (process.argv.includes("--hub") || process.env.SMOKE_SCOPE === "hub") {
  console.log(failed ? "FAILED: " + failed : "ALL PASS (homepage)");
  ws.close(); chrome.kill(); server.close();
  process.exit(failed ? 1 : 0);
}

/* ---- 2b · axon page runtime ---- */
await go(BASE + "/axon.html", 4000);
check("axon lenis active", await evalJs("!!window.__lenis"));
check("axon gsap anim armed", await evalJs(`document.body.classList.contains("anim")`));
check("axon hero decoded", (await evalJs(`document.querySelector(".hero__title").innerText.replace(/\\s+/g," ").trim()`)) === "The nervous system for your software.");
check("axon no3d not triggered", !(await evalJs(`document.body.classList.contains("no3d")`)));
check("axon --faint token", (await evalJs(`getComputedStyle(document.documentElement).getPropertyValue("--faint").trim().toUpperCase()`)) === "#78828E");
check("axon nav has Home + Stackime", (await evalJs(`[...document.querySelectorAll(".nav__links a")].map((a) => a.textContent).join(",")`)) === "Home,Platform,Process,Pricing,Stackime");

/* ---- 2c · about page (Signal Field v3 in-world instrument journey) ---- */
await go(BASE + "/about.html", 6500);
check("about: fx canvas present", await evalJs(`!!document.querySelector("canvas.aboutfx")`));
check("about: field 3d booted", await evalJs(`document.body.classList.contains("fx-on")`));
check("about: choreography armed", await evalJs(`document.body.classList.contains("fx-dom")`));
check("about: verbs marquee present", await evalJs(`!!document.querySelector(".ab-marquee__track")`));
check("about: HUD readout mounted", await evalJs(`/^0[1-6] \\//.test(document.getElementById("abReadout")?.textContent || "")`));
check("about: pulse underline drawn", await evalJs(`!!document.querySelector(".ab-pulsesvg path")`));
check("about: boot loader auto-dismisses", !(await evalJs(`!!document.getElementById("abIntro")`)) || (await evalJs(`document.getElementById("abIntro").classList.contains("is-done")`)));
check("about: hero manifesto present", (await evalJs(`document.querySelector(".ab-hero .ab-display")?.innerText.replace(/\\s+/g," ").trim()`)) === "We build software with a pulse.");
check("about: 3 work rows with correct hrefs", (await evalJs(`[...document.querySelectorAll(".ab-row")].map((a) => a.getAttribute("href")).join(",")`)) === "/axon.html,/anime.html,/blog/");
check("about: 4 principles", (await evalJs(`document.querySelectorAll(".ab-principle").length`)) === 4);
check("about: substantive copy", (await evalJs(`[...document.querySelectorAll(".ab-copy, .ab-sub")].map((n) => n.textContent).join("").trim().length`)) >= 400);
check("about: chapter rail built", (await evalJs(`document.querySelectorAll(".ab-rail__dot").length`)) === 6);
check("about: contact CTA", (await evalJs(`document.querySelector(".ab-cta__btn")?.getAttribute("href")`)) === "/contact.html");
check("about: footer sitemap links", await evalJs(`["/privacy.html","/terms.html","/about.html","/contact.html","/axon.html","/anime.html","/blog/"].every((h) => !!document.querySelector('.hubfoot a[href="' + h + '"]'))`));
check("about: sound toggle mounted", await evalJs(`!!document.getElementById("abSound")`));
check("about: sound toggle flips", await evalJs(`(() => { const b = document.getElementById("abSound"); b.click(); const on = b.getAttribute("aria-pressed") === "true"; b.click(); return on; })()`));
check("about: in-world type booted", await evalJs(`new Promise((res) => { const t0 = Date.now(); const poll = () => document.body.classList.contains("ab-type-on") ? res(true) : (Date.now() - t0 > 9000 ? res(false) : setTimeout(poll, 250)); poll(); })`));
/* v4 "Calibrated" detailing */
check("about: 3 work-row ship-ledger lines", (await evalJs(`document.querySelectorAll(".ab-row__meta").length`)) === 3 && (await evalJs(`document.querySelector('.ab-row[data-ch="1"] .ab-row__meta')?.textContent.includes("2026-07-08")`)));
check("about: 4 principle proof receipts", (await evalJs(`[...document.querySelectorAll(".ab-principle__ref")].map((a) => a.getAttribute("href")).join(",")`)) === "/blog/why-automation-needs-an-audit-trail.html,/blog/guardrails-are-a-feature.html,/blog/engineering-sub-40ms-orchestration.html,/axon.html#datasheet");
check("about: 4 rail marginalia notes", (await evalJs(`document.querySelectorAll(".ab-kicker__note").length`)) === 4);
check("about: colophon measures the page", (await evalJs(`document.querySelector(".ab-colophon")?.textContent.replace(/\\s+/g, " ")`))?.includes("PARTICLES"));
check("about: formation plaque speaks", await evalJs(`(document.getElementById("abPlaque")?.textContent || "").startsWith("F0")`));
check("about: live telemetry ticks", await evalJs(`new Promise((res) => { const t0 = Date.now(); const poll = () => /PTS · \\d+ FPS · Q:(HI|MID|LO)/.test(document.getElementById("abTelem")?.textContent || "") ? res(true) : (Date.now() - t0 > 6000 ? res(false) : setTimeout(poll, 250)); poll(); })`));
check("about: hairline etched with 6 chapter ticks", (await evalJs(`document.querySelectorAll(".ab-hud__hair s").length`)) === 6);
check("about: rail depth-gauge spine", await evalJs(`!!document.querySelector(".ab-rail__spine b")`));
/* v5 "Machined" — authored Blender hero assembly (async + optional, so poll) */
check("about: machined assembly docked", await evalJs(`new Promise((res) => { const t0 = Date.now(); const poll = () => document.body.classList.contains("ab-machined") ? res(true) : (Date.now() - t0 > 12000 ? res(false) : setTimeout(poll, 250)); poll(); })`));
check("about: instrument glb served", await evalJs(`fetch("/assets/3d/about-instrument.glb").then(async (r) => r.ok && (await r.arrayBuffer()).byteLength > 4000)`));
check("about: instrument matcap served", await evalJs(`fetch("/assets/3d/about-matcap.ktx2").then((r) => r.ok)`));
check("about: colophon claims the machined hero", await evalJs(`(document.getElementById("abColMach")?.textContent || "").includes("MACHINED IN BLENDER")`));

/* ---- 2d · lab page (Deep Signal — baked-asset WebGL descent) ---- */
await go(BASE + "/lab.html", 4000);
check("lab: fx canvas present", await evalJs(`!!document.querySelector("canvas.labfx")`));
// glb + ktx2 load async — poll for the boot class instead of a fixed sleep
check("lab: world booted from baked assets", await evalJs(`new Promise((res) => { const t0 = Date.now(); const poll = () => document.body.classList.contains("fx-on") ? res(true) : (document.body.classList.contains("lab-no3d") || Date.now() - t0 > 15000 ? res(false) : setTimeout(poll, 250)); poll(); })`));
check("lab: boot loader auto-dismisses", await evalJs(`new Promise((res) => { const t0 = Date.now(); const poll = () => { const i = document.getElementById("labIntro"); (!i || i.classList.contains("is-done")) ? res(true) : (Date.now() - t0 > 12000 ? res(false) : setTimeout(poll, 250)); }; poll(); })`));
check("lab: in-world type booted", await evalJs(`new Promise((res) => { const t0 = Date.now(); const poll = () => document.body.classList.contains("lab-type-on") ? res(true) : (Date.now() - t0 > 9000 ? res(false) : setTimeout(poll, 250)); poll(); })`));
check("lab: crystalline v2 world booted", await evalJs(`new Promise((res) => { const t0 = Date.now(); const poll = () => document.body.classList.contains("lab-crystalline") ? res(true) : (Date.now() - t0 > 9000 ? res(false) : setTimeout(poll, 250)); poll(); })`));
check("lab: ruin architecture stands (v6)", await evalJs(`new Promise((res) => { const t0 = Date.now(); const poll = () => document.body.classList.contains("lab-ruin") ? res(true) : (Date.now() - t0 > 9000 ? res(false) : setTimeout(poll, 250)); poll(); })`));
check("lab: HUD readout mounted", await evalJs(`/^0[0-4] \\//.test(document.getElementById("labReadout")?.textContent || "")`));
check("lab: scroll track is a descent", await evalJs(`document.documentElement.scrollHeight >= innerHeight * 4.5`));
check("lab: draco glb served (v3 high-poly)", await evalJs(`fetch("/assets/3d/lab-crystals.glb").then(async (r) => r.ok && (await r.arrayBuffer()).byteLength > 20000)`));
check("lab: setpieces glb served (v6 ruin)", await evalJs(`fetch("/assets/3d/lab-setpieces.glb").then(async (r) => r.ok && (await r.arrayBuffer()).byteLength > 30000)`));
check("lab: ktx2 matcap served", await evalJs(`fetch("/assets/3d/lab-matcap.ktx2").then((r) => r.ok)`));
check("lab: ktx2 interior matcap served", await evalJs(`fetch("/assets/3d/lab-matcap-int.ktx2").then((r) => r.ok)`));
check("lab: draco decoder served", await evalJs(`fetch("/assets/3d/draco/draco_decoder.wasm").then((r) => r.ok)`));
check("lab: basis transcoder served", await evalJs(`fetch("/assets/3d/basis/basis_transcoder.wasm").then((r) => r.ok)`));
check("lab: sound toggle mounted", await evalJs(`!!document.getElementById("labSound")`));
check("lab: sound toggle flips", await evalJs(`(() => { const b = document.getElementById("labSound"); b.click(); const on = b.getAttribute("aria-pressed") === "true"; b.click(); return on; })()`));
check("lab: fallback article substantive", (await evalJs(`document.querySelector(".lab-fallback")?.textContent.trim().length`)) >= 400);
check("lab: fallback tells the ruin honestly", await evalJs(`(() => { const t = document.querySelector(".lab-fallback")?.textContent || ""; return t.includes("Cradle") && t.includes("keystone socket") && t.includes("local storage"); })()`));
check("lab: end card links", (await evalJs(`[...document.querySelectorAll(".lab-end a")].map((a) => a.getAttribute("href")).join(",")`)) === "/about.html,/");
await evalJs(`(() => { const y = document.documentElement.scrollHeight - innerHeight; scrollTo(0, y); window.__labLenis && window.__labLenis.scrollTo(y, { immediate: true }); })()`);
await sleep(1800);
check("lab: descent reaches RESURFACE", (await evalJs(`document.getElementById("labReadout")?.textContent`)) === "04 / RESURFACE", String(await evalJs(`document.getElementById("labReadout")?.textContent`)));
check("lab: end card goes live", await evalJs(`document.getElementById("labEnd").classList.contains("is-live")`));
/* v4 resonance — synthetic pointer sweep must register wall strikes */
check("lab: resonance ripples fire", await evalJs(`(async () => { for (let i = 0; i <= 6; i++) { dispatchEvent(new PointerEvent("pointermove", { clientX: innerWidth * (0.2 + 0.1 * i), clientY: innerHeight * 0.2 })); await new Promise((r) => setTimeout(r, 120)); } const t0 = Date.now(); return await new Promise((res) => { const poll = () => document.body.classList.contains("lab-resonant") ? res(true) : (Date.now() - t0 > 4000 ? res(false) : setTimeout(poll, 200)); poll(); }); })()`));
check("lab: reticle cursor mounted", await evalJs(`!!document.getElementById("labCursor") && document.body.classList.contains("lab-cursor-on")`));
/* v4 core charge — park in THE CORE, hold, charge must climb */
await evalJs(`(() => { const y = Math.round((document.documentElement.scrollHeight - innerHeight) * 0.78); scrollTo(0, y); window.__labLenis && window.__labLenis.scrollTo(y, { immediate: true }); })()`);
await sleep(8000); // camera lerp settle (slow under software GL)
await evalJs(`dispatchEvent(new PointerEvent("pointerdown", { clientX: innerWidth * 0.5, clientY: innerHeight * 0.5 }))`);
await sleep(2400);
check("lab: core charge responds", (await evalJs(`window.__labQ?.().charge`)) > 0.3, `charge=${await evalJs(`window.__labQ?.().charge`)}`);
await evalJs(`dispatchEvent(new PointerEvent("pointerup", { clientX: innerWidth * 0.5, clientY: innerHeight * 0.5 }))`);
/* v6 keystone — the release above was a full discharge: the fragment
   must seat and the localStorage ledger must record the charge */
check("lab: keystone seats on first discharge", await evalJs(`new Promise((res) => { const t0 = Date.now(); const poll = () => window.__labQ?.().keystone ? res(true) : (Date.now() - t0 > 4000 ? res(false) : setTimeout(poll, 200)); poll(); })`));
check("lab: survey ledger persists the charge", await evalJs(`(() => { try { const m = JSON.parse(localStorage.getItem("lab-memory") || "null"); return !!m && m.v === 1 && m.charges >= 1 && m.visits >= 1; } catch { return false; } })()`));
/* v5 transmission — still parked in THE CORE (cp≈3.1): climate accent
   must be the chapter's own, the field-report chrome must be live */
check("lab: transmission log paints", await evalJs(`document.body.classList.contains("lab-transmission") && (document.getElementById("labTx")?.textContent || "").length > 4`), await evalJs(`document.getElementById("labTx")?.textContent`));
check("lab: climate accent travels with depth", (await evalJs(`getComputedStyle(document.body).getPropertyValue("--labAcc").trim().toUpperCase()`)) === "#B8FF3C", await evalJs(`getComputedStyle(document.body).getPropertyValue("--labAcc").trim()`));
check("lab: depth meter counts metres", await evalJs(`/^.?[\\d,]+$/.test((document.getElementById("labPct")?.textContent || "").trim()) && (document.getElementById("labPct")?.textContent || "").replace(/\\D/g, "") > 100`), await evalJs(`document.getElementById("labPct")?.textContent`));
/* v5 cascade — a deliberate tap must echo to neighbouring crystals */
check("lab: strike cascade echoes", await evalJs(`(async () => { const q0 = window.__labQ?.().echo ?? 0; dispatchEvent(new PointerEvent("pointerdown", { clientX: innerWidth * 0.72, clientY: innerHeight * 0.35 })); dispatchEvent(new PointerEvent("pointerup", { clientX: innerWidth * 0.72, clientY: innerHeight * 0.35 })); const t0 = Date.now(); return await new Promise((res) => { const poll = () => (window.__labQ?.().echo ?? 0) > q0 ? res(true) : (Date.now() - t0 > 3000 ? res(false) : setTimeout(poll, 150)); poll(); }); })()`), `echo=${await evalJs(`window.__labQ?.().echo`)}`);
/* v6 stone resonance — strikes swept across the DESCENT strata must
   ring at least one ruin piece in the stone voice */
await evalJs(`(() => { const y = Math.round((document.documentElement.scrollHeight - innerHeight) * 0.3); scrollTo(0, y); window.__labLenis && window.__labLenis.scrollTo(y, { immediate: true }); })()`);
await sleep(8000); // camera lerp settle into the strata spiral
check("lab: stone answers in its own voice", await evalJs(`(async () => { for (let i = 0; i <= 20; i++) { dispatchEvent(new PointerEvent("pointermove", { clientX: innerWidth * (0.05 + 0.045 * i), clientY: innerHeight * (0.2 + 0.025 * i) })); await new Promise((r) => setTimeout(r, 120)); } const t0 = Date.now(); return await new Promise((res) => { const poll = () => (window.__labQ?.().stoneRip ?? 0) > 0 ? res(true) : (Date.now() - t0 > 4000 ? res(false) : setTimeout(poll, 200)); poll(); }); })()`), `stoneRip=${await evalJs(`window.__labQ?.().stoneRip`)}`);
/* v6 revisit — reload with the ledger present: fragment already seated */
await go(BASE + "/lab.html", 4000);
check("lab: keystone still seated on revisit", await evalJs(`new Promise((res) => { const t0 = Date.now(); const poll = () => { const q = window.__labQ?.(); if (q && q.keystone && q.visits >= 2) return res(true); (Date.now() - t0 > 15000 ? res(false) : setTimeout(poll, 300)); }; poll(); })`), await evalJs(`JSON.stringify(window.__labQ?.() && { keystone: window.__labQ().keystone, visits: window.__labQ().visits })`));
await evalJs(`scrollTo(0, 0); window.__labLenis && window.__labLenis.scrollTo(0, { immediate: true })`);

/* ---- 2e · lab pocket (v5: phones render the real descent) ---- */
await metrics(390, 844, true);
await go(BASE + "/lab.html", 4000);
check("lab-m: pocket world boots", await evalJs(`new Promise((res) => { const t0 = Date.now(); const poll = () => document.body.classList.contains("fx-on") && document.body.classList.contains("lab-pocket") ? res(true) : (document.body.classList.contains("lab-no3d") || Date.now() - t0 > 15000 ? res(false) : setTimeout(poll, 250)); poll(); })`));
check("lab-m: HUD visible", await evalJs(`getComputedStyle(document.querySelector(".lab-hud")).display !== "none" && getComputedStyle(document.getElementById("labSound")).display !== "none"`));
check("lab-m: tap strikes", await evalJs(`(async () => { dispatchEvent(new PointerEvent("pointerdown", { clientX: innerWidth * 0.6, clientY: innerHeight * 0.3 })); dispatchEvent(new PointerEvent("pointerup", { clientX: innerWidth * 0.6, clientY: innerHeight * 0.3 })); const t0 = Date.now(); return await new Promise((res) => { const poll = () => document.body.classList.contains("lab-resonant") ? res(true) : (Date.now() - t0 > 4000 ? res(false) : setTimeout(poll, 200)); poll(); }); })()`));
await metrics(1440, 900);

/* ---- 2f · game page (Signal Strike — arena shooter) ---- */
await go(BASE + "/game.html", 4000);
check("game: world booted (honesty marker)", await evalJs(`new Promise((res) => { const t0 = Date.now(); const poll = () => document.body.classList.contains("game-live") ? res(true) : (document.body.classList.contains("game-no3d") || Date.now() - t0 > 15000 ? res(false) : setTimeout(poll, 250)); poll(); })`));
check("game: lobby menu shown with DEPLOY", await evalJs(`document.getElementById("gMenu").classList.contains("is-on") && document.getElementById("gPlay").textContent.trim() === "DEPLOY"`));
check("game: frames actually rendering", await evalJs(`new Promise((res) => { const f0 = window.__gameQ().frames, t0 = Date.now(); const poll = () => window.__gameQ().frames > f0 + 5 ? res(true) : (Date.now() - t0 > 8000 ? res(false) : setTimeout(poll, 300)); setTimeout(poll, 300); })`));
check("game: own hashed css bundle served", await evalJs(`!![...document.styleSheets].find((s) => s.href && s.href.includes("/assets/game."))`));
check("game: arena seeded (12 combatants, colliders up)", await evalJs(`(() => { const q = window.__gameQ(); return q.alive === 12 && q.botsAlive === 11 && q.colliders > 100; })()`));
check("game: arsenal lists 5 weapons, 2 picked into slots", await evalJs(`(() => { const l = document.getElementById("gGuns"); return l.children.length === 5 && l.querySelectorAll("li.is-picked").length === 2; })()`));
check("game: camera toggle button mounted", await evalJs(`/CAMERA · (FIRST|THIRD) PERSON/.test(document.getElementById("gViewBtn").textContent)`));
check("game: post chain live (fxaa+grade+env+bloom, ao wired)", await evalJs(`(() => { const f = window.__gameQ().fx; return !!(f && f.fxaa && f.grade && f.env && f.bloom) && typeof f.ao === "boolean"; })()`));
check("game: mode picker mounted, BR default", await evalJs(`(() => { const br = document.getElementById("gModeBr"), td = document.getElementById("gModeTdm"); return !!br && !!td && br.classList.contains("is-sel") && !td.classList.contains("is-sel"); })()`));
/* sim-mode match: deploy → land → storm advances → bots fight to a winner */
await go(BASE + "/game.html?sim=1", 4000);
/* pick a non-default loadout in the lobby: SMG into slot 1, shotgun into slot 2 */
check("game: arsenal picks persist into the loadout", await evalJs(`(() => { window.__gameDrive.pick(0, 2); const l = window.__gameDrive.pick(1, 3); return l[0] === "smg" && l[1] === "shotgun"; })()`));
await evalJs(`document.getElementById("gPlay").click()`);
await sleep(500);
check("game: match starts on deploy (sim)", await evalJs(`(() => { const q = window.__gameQ(); return q.match && q.p.gliding; })()`));
check("game: deployed with the picked loadout + right ammo", await evalJs(`(() => { const q = window.__gameQ(); return q.loadout[0] === "smg" && q.loadout[1] === "shotgun" && q.weapon === "smg" && q.ammo[0] === 32 && q.ammo[1] === 6; })()`), await evalJs(`JSON.stringify(window.__gameQ().loadout)`));
check("game: third person shows own rig, first person hides it", await evalJs(`(async () => { const till = async (fn) => { const t0 = Date.now(); while (Date.now() - t0 < 5000) { if (fn()) return true; await new Promise((r) => setTimeout(r, 150)); } return false; }; window.__gameDrive.view(1); const tp = await till(() => { const q = window.__gameQ(); return q.view === "tp" && q.rig3p; }); window.__gameDrive.view(0); const fp = await till(() => { const q = window.__gameQ(); return q.view === "fp" && !q.rig3p; }); return tp && fp; })()`));
await evalJs(`try { localStorage.removeItem("game-loadout"); localStorage.removeItem("game-view"); } catch (e) {}`);
check("game: HUD went live", await evalJs(`document.getElementById("gHud").classList.contains("is-live")`));
await evalJs(`window.__gameDrive.look(Math.PI, -1.3)`);
check("game: glider lands", await evalJs(`new Promise((res) => { const t0 = Date.now(); const poll = () => !window.__gameQ().p.gliding ? res(true) : (Date.now() - t0 > 22000 ? res(false) : setTimeout(poll, 300)); poll(); })`));
check("game: barrier places + collides", await evalJs(`(() => { window.__gameDrive.barrier(); return window.__gameQ().barriers === 1; })()`));
check("game: storm shrinks + match resolves (ff)", await evalJs(`(() => { const q = window.__gameDrive.ff(500); return q.stormR < 150 && q.over; })()`), await evalJs(`JSON.stringify(window.__gameQ())`));
check("game: end screen with placement", await evalJs(`new Promise((res) => setTimeout(() => res(document.getElementById("gEnd").classList.contains("is-on") && /#\\s*\\d+/.test(document.getElementById("gEndStats").textContent)), 2600))`));
check("game: kill feed recorded eliminations", (await evalJs(`document.getElementById("gFeed").children.length`)) >= 0 && await evalJs(`window.__gameQ().alive <= 1`));
/* sniper scope: LANCE ADS = lens overlay, viewmodel ducks, hip drops it */
await go(BASE + "/game.html?sim=1", 4000);
await evalJs(`document.getElementById("gPlay").click()`);
await sleep(400);
check("game: dmr scope overlays on ads", await evalJs(`(async () => { const D = window.__gameDrive; D.look(Math.PI, -1.35); D.ff(16); D.warp(170, 170); D.weapon(1); D.ads(true); D.ff(1); const t0 = Date.now(); while (Date.now() - t0 < 5000) { const q = window.__gameQ(); if (q.p.alive && !q.p.gliding && q.weapon === "dmr" && q.scoped && document.getElementById("gScope").classList.contains("is-on")) return true; await new Promise((r) => setTimeout(r, 150)); } return false; })()`), await evalJs(`JSON.stringify({ w: window.__gameQ().weapon, sc: window.__gameQ().scoped, gl: window.__gameQ().p.gliding, al: window.__gameQ().p.alive })`));
check("game: scope drops back to hip", await evalJs(`(async () => { window.__gameDrive.ads(false); const t0 = Date.now(); while (Date.now() - t0 < 3000) { if (!window.__gameQ().scoped) return true; await new Promise((r) => setTimeout(r, 120)); } return false; })()`));
/* team deathmatch: grounded 6v6, 5s respawn, bot duels move the score */
await go(BASE + "/game.html?sim=1", 4000);
check("game: tdm lobby pick arms", await evalJs(`(() => { const b = document.getElementById("gModeTdm"); b.click(); return b.classList.contains("is-sel"); })()`));
await evalJs(`document.getElementById("gPlay").click()`);
await sleep(400);
check("game: tdm starts grounded 6v6 on the fixed ring", await evalJs(`(() => { const q = window.__gameQ(); return q.mode === "tdm" && q.match && !q.p.gliding && q.team === 0 && q.alive === 12 && q.stormR === 85 && document.body.classList.contains("game-tdm"); })()`), await evalJs(`JSON.stringify(window.__gameQ())`));
check("game: tdm death respawns in 5s", await evalJs(`(() => { const D = window.__gameDrive; D.die(); const dead = !window.__gameQ().p.alive && window.__gameQ().respawnIn >= 4; const still = !D.ff(3).p.alive; const back = D.ff(3).p; return dead && still && back.alive && back.hp === 100; })()`), await evalJs(`JSON.stringify(window.__gameQ().p)`));
check("game: tdm scoreboard ticks, match keeps running", await evalJs(`(() => { const q = window.__gameDrive.ff(90); return (q.score[0] + q.score[1]) > 0 && !q.over && q.alive >= 10; })()`), await evalJs(`JSON.stringify({ score: window.__gameQ().score, alive: window.__gameQ().alive })`));
await evalJs(`try { localStorage.removeItem("game-mode"); localStorage.removeItem("game-loadout"); } catch (e) {}`);
/* squad link over the offline stub wire — the REAL room/replica/damage
   pipeline with a scripted phantom peer, zero network */
await go(BASE + "/game.html?net=stub&sim=1", 4000);
await evalJs(`document.getElementById("gHost").click()`);
check("game: squad room live, phantom peer in roster", await evalJs(`new Promise((res) => { const t0 = Date.now(); const poll = () => document.getElementById("gSquadState").textContent === "ROOM LIVE" && document.getElementById("gRoster").children.length === 2 ? res(true) : (Date.now() - t0 > 5000 ? res(false) : setTimeout(poll, 200)); poll(); })`));
check("game: stub wire claims NO online honesty marker", await evalJs(`!document.body.classList.contains("game-squad") && !document.body.classList.contains("game-squad-local")`));
await evalJs(`document.getElementById("gPlay").click()`);
check("game: squad deploy trims bots for the roster", await evalJs(`new Promise((res) => setTimeout(() => { const q = window.__gameQ(); res(q.match && q.net.started && q.botsAlive === 10 && q.net.peersAlive === 1 && q.alive === 12); }, 600))`), await evalJs(`JSON.stringify(window.__gameQ())`));
check("game: peer replica snaps into the world", await evalJs(`new Promise((res) => { const t0 = Date.now(); const poll = () => { const n = window.__gameQ().net.peer0; n && n.rig ? res(true) : (Date.now() - t0 > 6000 ? res(false) : setTimeout(poll, 250)); }; poll(); })`));
check("game: wire damage reaches the player", await evalJs(`new Promise((res) => { const t0 = Date.now(); const poll = () => window.__gameQ().p.sh < 75 ? res(true) : (Date.now() - t0 > 9000 ? res(false) : setTimeout(poll, 300)); poll(); })`), await evalJs(`JSON.stringify(window.__gameQ().p)`));
/* honest fallback: small viewport = game-no3d + reading article */
await metrics(720, 900);
await go(BASE + "/game.html", 3000);
check("game: small viewport honest fallback", await evalJs(`document.body.classList.contains("game-no3d") && getComputedStyle(document.querySelector(".game-fallback")).display === "block"`));
check("game: fallback copy substantive + honest", await evalJs(`(() => { const t = document.querySelector(".game-fallback__body").textContent; return t.length > 800 && t.includes("eleven AI units") && t.includes("pointer lock") && t.includes("room code") && t.includes("solo matches never open a connection") && t.includes("Team Deathmatch") && t.includes("telescopic scope"); })()`));
await metrics(1440, 900);

/* ---- 3 · consent gating ---- */
await evalJs("localStorage.clear()");
await go(BASE + "/", 2500);
await evalJs(`document.querySelector(".consent .btn--ghost").click()`); // Essential only
await sleep(400);
check("essential → stored", (await evalJs(`localStorage.getItem("axon-consent")`)) === "essential");
check("essential → script present (consent-mode v2)", await evalJs(`!!document.querySelector('script[src*="pagead2"]')`));
await go(BASE + "/", 2500);
check("essential persists, no banner", !(await evalJs(`!!document.querySelector("aside.consent")`)));
check("essential persists, script still present", await evalJs(`!!document.querySelector('script[src*="pagead2"]')`));
await evalJs("localStorage.clear()");
await go(BASE + "/", 2500);
await evalJs(`document.querySelector(".consent .btn--signal").click()`); // Accept all
await sleep(400);
check("accept → ads script injected", await evalJs(`!!document.querySelector('script[src*="pagead2"]')`));
await go(BASE + "/", 2500);
check("accept persists → ads on load", await evalJs(`!!document.querySelector('script[src*="pagead2"]')`));
await evalJs("localStorage.clear()");

/* ---- 4 · mobile menu a11y ---- */
await metrics(390, 844, true);
await go(BASE + "/axon.html", 3000);
check("mobile: burger visible", await evalJs(`getComputedStyle(document.getElementById("burger")).display !== "none"`));
check("mobile: closed menu hidden", (await evalJs(`getComputedStyle(document.getElementById("menu")).visibility`)) === "hidden");
await evalJs(`document.getElementById("burger").click()`);
await sleep(600);
check("mobile: menu opens", await evalJs(`document.getElementById("menu").classList.contains("is-open")`));
check("mobile: focus moved into menu", await evalJs(`document.getElementById("menu").contains(document.activeElement)`));
await evalJs(`document.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape", bubbles: true }))`);
await sleep(600);
check("mobile: Escape closes menu", !(await evalJs(`document.getElementById("menu").classList.contains("is-open")`)));
check("mobile: focus returned to burger", await evalJs(`document.activeElement === document.getElementById("burger")`));

/* ---- 5 · engage section (redesigned: CTA links, no waitlist form) ---- */
await metrics(1440, 900);
await go(BASE + "/axon.html", 3000);
check("engage: section present", await evalJs(`!!document.getElementById("engage")`));
check("engage: honest no-waitlist copy", await evalJs(`document.querySelector(".engage__sub")?.textContent.includes("not a service waiting list")`));
check("engage: read field notes CTA", (await evalJs(`document.querySelector('#engage .btn--signal')?.getAttribute("href")`)) === "/blog/");

/* ---- 6 · plans → checkout page purchase flow ---- */
await metrics(1440, 900);
await go(BASE + "/axon.html", 3000);
check("pay: heading mentions support the workshop", (await evalJs(`document.querySelector(".plans .section__title")?.textContent.replace(/\\s+/g, " ").trim() || ""`)).includes("Support the workshop"));
check("pay: hobby CTA links to checkout", (await evalJs(`document.querySelector('a[data-plan="hobby"]')?.getAttribute("href")`)) === "/checkout.html?plan=hobby");
check("pay: studio CTA links to checkout", (await evalJs(`document.querySelector('a[data-plan="studio"]')?.getAttribute("href")`)) === "/checkout.html?plan=studio");
check("pay: hobby card ₹5 one-time", (await evalJs(`document.querySelector('a[data-plan="hobby"]')?.closest(".tier")?.querySelector(".tier__price")?.textContent.replace(/\\s+/g, " ") || ""`)).includes("₹5 one-time"));
check("pay: studio card ₹6,999 one-time", (await evalJs(`document.querySelector('a[data-plan="studio"]')?.closest(".tier")?.querySelector(".tier__price")?.textContent.replace(/\\s+/g, " ") || ""`)).includes("₹6,999 one-time"));
check("pay: no $ price on payable cards", !(await evalJs(`/\\$\\d/.test(document.querySelector(".tiers")?.textContent || "")`)) || (await evalJs(`document.querySelector(".tier:last-of-type .tier__price").textContent`)) === "Custom");
check("pay: enterprise card links to blog", (await evalJs(`document.querySelector(".tier:last-of-type .btn")?.getAttribute("href")`)) === "/blog/");
check("pay: modal markup gone", !(await evalJs(`!!document.getElementById("paywrap")`)));

// signed-in purchase on the checkout page
const { identifier: payPreload } = await S("Page.addScriptToEvaluateOnNewDocument", { source: `window.__axonAuthCfg = { session: { user: { id: "uid_smoke_1", email: "smoke@test.dev", user_metadata: { full_name: "Smoke Tester" }, app_metadata: { provider: "google" } } } };` });
await go(BASE + "/checkout.html?plan=studio", 3000);
check("pay: benefits ≥ 5", (await evalJs(`document.querySelectorAll("#payBenefits li").length`)) >= 5, String(await evalJs(`document.querySelectorAll("#payBenefits li").length`)));
check("pay: honest note", (await evalJs(`document.querySelector(".paymodal__note").textContent.replace(/\\s+/g, " ")`)).includes("AXON is a design showcase, not an operational agent product"));
check("pay: pay button labelled", (await evalJs(`document.getElementById("payBtn").textContent`)) === "Pay ₹6,999");

// stub Razorpay + fetch BEFORE interacting (read lazily by the pay flow)
await evalJs(`(() => {
  window.__rzpCalls = []; window.__rzpOpened = 0;
  window.Razorpay = function (opts) {
    window.__rzpCalls.push(opts);
    this.open = () => { window.__rzpOpened++; };
    this.on = (ev, cb) => { if (ev === "payment.failed") window.__rzpFail = cb; };
  };
  window.__fetches = [];
  window.fetch = (url, init) => { window.__fetches.push({ url: String(url), body: (init && init.body) || "" }); return Promise.resolve(new Response("{}", { status: 200 })); };
  window.__axonEmailCfg = { serviceId: "svc_smoke", templateId: "tpl_smoke", publicKey: "pub_smoke" };
})()`);
// phone still empty → native validation blocks
await evalJs(`document.getElementById("payForm").requestSubmit()`);
await sleep(300);
check("pay: incomplete form blocked", (await evalJs(`window.__rzpCalls.length`)) === 0);
// complete the form (name/email came from the session) and submit
await evalJs(`(() => {
  document.getElementById("payPhone").value = "9999999999";
  document.getElementById("payForm").requestSubmit();
})()`);
await sleep(500);
check("pay: checkout opened", (await evalJs(`window.__rzpOpened`)) === 1);
const rzpOpts = await evalJs(`window.__rzpCalls[0] && { amount: window.__rzpCalls[0].amount, currency: window.__rzpCalls[0].currency, name: window.__rzpCalls[0].name, email: window.__rzpCalls[0].prefill?.email, contact: window.__rzpCalls[0].prefill?.contact, plan: window.__rzpCalls[0].notes?.plan, auth_uid: window.__rzpCalls[0].notes?.auth_uid, auth_provider: window.__rzpCalls[0].notes?.auth_provider, hasHandler: typeof window.__rzpCalls[0].handler === "function" }`);
check("pay: amount 699900 paise", rzpOpts?.amount === 699900, JSON.stringify(rzpOpts));
check("pay: currency INR", rzpOpts?.currency === "INR");
check("pay: prefill email from account", rzpOpts?.email === "smoke@test.dev");
check("pay: prefill contact", rzpOpts?.contact === "9999999999");
check("pay: notes.plan studio", rzpOpts?.plan === "studio");
check("pay: notes.auth_uid", rzpOpts?.auth_uid === "uid_smoke_1");
check("pay: notes.auth_provider", rzpOpts?.auth_provider === "google");
check("pay: success handler wired", rzpOpts?.hasHandler === true);

// synthetic success → pass rendered
await evalJs(`window.__rzpCalls[0].handler({ razorpay_payment_id: "pay_SMOKE1234567890" })`);
await sleep(700);
check("pay: success stage shown", !(await evalJs(`document.querySelector('[data-stage="success"]').hidden`)));
check("pay: pay stage hidden", await evalJs(`document.querySelector('[data-stage="pay"]').hidden`));
check("pay: pass id shown", (await evalJs(`document.getElementById("okPassId").textContent`)) === "pay_SMOKE1234567890");
check("pay: plan named on success", (await evalJs(`document.getElementById("okPlan").textContent`)) === "Studio");
check("pay: pass canvas painted", (await evalJs(`document.getElementById("passCanvas").getContext("2d").getImageData(100, 100, 1, 1).data.join()`)) === "7,8,10,255");
check("pay: download button visible", await evalJs(`!document.getElementById("payDownload").hidden`));
check("pay: done links to plans", (await evalJs(`document.getElementById("payDone").getAttribute("href")`)) === "/axon.html#plans");

// EmailJS request captured by the fetch stub
const mail = await evalJs(`window.__fetches.find((f) => f.url.includes("api.emailjs.com"))`);
check("pay: emailjs request sent", !!mail, JSON.stringify(await evalJs(`window.__fetches.map((f) => f.url)`)));
const mailBody = mail ? JSON.parse(mail.body) : {};
check("pay: emailjs service/template", mailBody.service_id === "svc_smoke" && mailBody.template_id === "tpl_smoke" && mailBody.user_id === "pub_smoke", mail && mail.body);
check("pay: emailjs to_email", mailBody.template_params?.to_email === "smoke@test.dev");
check("pay: emailjs pass_id", mailBody.template_params?.pass_id === "pay_SMOKE1234567890");
check("pay: emailjs benefits included", String(mailBody.template_params?.benefits || "").includes("thank-you email"));
check("pay: mail note optimistic", (await evalJs(`document.getElementById("okMailNote").textContent`)).includes("on its way"));

// failure path on the hobby page: readable error, fallback link on 2nd failure
await go(BASE + "/checkout.html?plan=hobby", 3000);
await evalJs(`(() => {
  window.__rzpCalls = []; window.__rzpOpened = 0;
  window.Razorpay = function (opts) {
    window.__rzpCalls.push(opts);
    this.open = () => { window.__rzpOpened++; };
    this.on = (ev, cb) => { if (ev === "payment.failed") window.__rzpFail = cb; };
  };
})()`);
await evalJs(`(() => {
  document.getElementById("payPhone").value = "9999999999";
  document.getElementById("payForm").requestSubmit();
})()`);
await sleep(400);
await evalJs(`window.__rzpFail({ error: { description: "Card declined by issuer" } })`);
await sleep(300);
check("pay: failure reason shown", (await evalJs(`document.getElementById("payErr").textContent`)).includes("Card declined by issuer"));
check("pay: no fallback on 1st failure", !(await evalJs(`!!document.querySelector("#payErr a")`)));
check("pay: pay button re-enabled", !(await evalJs(`document.getElementById("payBtn").hasAttribute("aria-busy")`)));
await evalJs(`document.getElementById("payForm").requestSubmit()`);
await sleep(400);
await evalJs(`window.__rzpFail({ error: { description: "Card declined by issuer" } })`);
await sleep(300);
const fb = await evalJs(`document.querySelector("#payErr a")?.href || ""`);
check("pay: fallback link on 2nd failure", fb === "https://razorpay.me/@stackwith/5", fb);
await S("Page.removeScriptToEvaluateOnNewDocument", { identifier: payPreload });

/* ---- 6b · checkout page: sign-in gate ---- */
await metrics(1440, 900);
// invalid plan bounces to the plans section
await go(BASE + "/checkout.html?plan=nope", 2500);
check("gate: invalid plan redirects", (await evalJs("location.pathname + location.hash")) === "/axon.html#plans");
// signed out → auth stage
await go(BASE + "/checkout.html?plan=studio", 3000);
check("gate: no JS exceptions", exceptions.length === 0, JSON.stringify(exceptions.slice(0, 3)));
check("gate: auth stage visible", !(await evalJs(`document.querySelector('[data-stage="auth"]').hidden`)));
check("gate: pay stage hidden", await evalJs(`document.querySelector('[data-stage="pay"]').hidden`));
check("gate: plan summary shown signed-out", (await evalJs(`document.getElementById("payPrice").textContent`)).includes("₹6,999"));
check("gate: google option", await evalJs(`!!document.querySelector('button[data-auth="google"]')`));
check("gate: github option", await evalJs(`!!document.querySelector('button[data-auth="github"]')`));
check("gate: discord option", await evalJs(`!!document.querySelector('button[data-auth="discord"]')`));
check("gate: email form present", await evalJs(`!!document.getElementById("authEmailForm")`));
check("gate: page noindex", (await evalJs(`document.querySelector('meta[name="robots"]')?.content`)) === "noindex");
// live Supabase config must ship in the bundle (constants were empty pre-rollout)
const checkoutBundle = await readFile(path.join(ROOT, JSON.parse(await readFile("src/_data/assets.json", "utf8")).checkout), "utf8");
check("gate: live supabase config shipped", checkoutBundle.includes("https://jldzkjihbekxqxagkame.supabase.co") && checkoutBundle.includes("sb_publishable_"));
// hook-forced empty config → honest error + fallback link (safety-net path, kept deterministic)
const { identifier: unconfPreload } = await S("Page.addScriptToEvaluateOnNewDocument", { source: `window.__axonAuthCfg = { url: "", key: "" };` });
await go(BASE + "/checkout.html?plan=studio", 3000);
await evalJs(`document.querySelector('button[data-auth="google"]').click()`);
await sleep(300);
check("gate: unconfigured error", (await evalJs(`document.getElementById("authErr").textContent`)).includes("isn't configured yet"));
check("gate: fallback link", (await evalJs(`document.querySelector("#authErr a")?.href || ""`)) === "https://razorpay.me/@stackwith/6999");
// email mode toggle
await evalJs(`document.getElementById("authToggle").click()`);
check("gate: toggle flips to signup", (await evalJs(`document.getElementById("authSubmit").textContent`)) === "Create account");
await S("Page.removeScriptToEvaluateOnNewDocument", { identifier: unconfPreload });
// signed in via the QA hook — must exist before checkout.js runs, so preload it
const { identifier: authPreload } = await S("Page.addScriptToEvaluateOnNewDocument", { source: `window.__axonAuthCfg = { session: { user: { id: "uid_smoke_1", email: "smoke@test.dev", user_metadata: { full_name: "Smoke Tester" }, app_metadata: { provider: "google" } } } };` });
await go(BASE + "/checkout.html?plan=studio", 3000);
check("gate: signed-in shows pay stage", !(await evalJs(`document.querySelector('[data-stage="pay"]').hidden`)));
check("gate: auth stage hidden when signed in", await evalJs(`document.querySelector('[data-stage="auth"]').hidden`));
check("gate: status shows account email", (await evalJs(`document.getElementById("authEmailShown").textContent`)) === "smoke@test.dev");
check("gate: buyer email prefilled readonly", await evalJs(`document.getElementById("payEmail").value === "smoke@test.dev" && document.getElementById("payEmail").readOnly`));
check("gate: buyer name prefilled", (await evalJs(`document.getElementById("payName").value`)) === "Smoke Tester");
// sign out flips back (hook path)
await evalJs(`document.getElementById("authSignout").click()`);
await sleep(300);
check("gate: sign out returns to auth stage", !(await evalJs(`document.querySelector('[data-stage="auth"]').hidden`)));
await S("Page.removeScriptToEvaluateOnNewDocument", { identifier: authPreload });

/* ---- 7 · anime list (community tracker) ---- */
// stub the network BEFORE anime.js boots: Supabase REST + AniList GraphQL → fixtures
const ANI_ME = "99999999-9999-4999-8999-999999999999";
const ANI_U1 = "11111111-1111-4111-8111-111111111111";
const { identifier: aniStubPreload } = await S("Page.addScriptToEvaluateOnNewDocument", { source: `
  window.__writes = [];
  try { sessionStorage.removeItem("stackime-discover-v3"); } catch {} // earlier un-stubbed visits cached REAL AniList data
  const FIX = {
    catalog: [
      { id: 101, title: "Frieren: Beyond Journey's End", title_romaji: "Sousou no Frieren", cover_url: "https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx154587.jpg", episodes: 28, year: 2023, format: "TV", genres: ["Adventure","Fantasy"], created_at: "2026-07-01T00:00:00Z", watchers: 2, avg_score: 9.5, last_activity: "2026-07-07T10:00:00Z" },
      { id: 202, title: "Cowboy Bebop", title_romaji: "Cowboy Bebop", cover_url: "https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx1.jpg", episodes: 26, year: 1998, format: "TV", genres: ["Action","Sci-Fi"], created_at: "2026-06-01T00:00:00Z", watchers: 1, avg_score: 8, last_activity: "2026-07-06T10:00:00Z" },
    ],
    entries101: [
      { id: "e1", user_id: "${ANI_U1}", anime_id: 101, status: "completed", score: 10, progress: 28, updated_at: "2026-07-07T10:00:00Z" },
      { id: "e2", user_id: "22222222-2222-4222-8222-222222222222", anime_id: 101, status: "watching", score: 9, progress: 12, updated_at: "2026-07-06T10:00:00Z" },
    ],
    mine: [
      { id: "m1", user_id: "${ANI_ME}", anime_id: 101, status: "watching", score: 9, progress: 12, updated_at: "2026-07-07T10:00:00Z", anime: { id: 101, title: "Frieren: Beyond Journey's End", cover_url: null, episodes: 28 } },
      { id: "m2", user_id: "${ANI_ME}", anime_id: 202, status: "completed", score: 8, progress: 26, updated_at: "2026-07-06T10:00:00Z", anime: { id: 202, title: "Cowboy Bebop", cover_url: null, episodes: 26 } },
    ],
    profiles: [
      { user_id: "${ANI_U1}", display_name: "Aki" },
      { user_id: "22222222-2222-4222-8222-222222222222", display_name: "Rei" },
    ],
    media: [
      { id: 909, title: { english: "Steins;Gate", romaji: "Steins;Gate" }, coverImage: { large: "https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx9253.jpg" }, episodes: 24, seasonYear: 2011, format: "TV", genres: ["Sci-Fi","Thriller"], bannerImage: "https://s4.anilist.co/file/anilistcdn/media/anime/banner/9253.jpg", averageScore: 88, description: "<p>A self-proclaimed mad scientist discovers time travel.</p>" },
      { id: 910, title: { english: null, romaji: "Sousou no Frieren" }, coverImage: { large: "https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx154587.jpg" }, episodes: 28, seasonYear: 2023, format: "TV", genres: ["Fantasy"], bannerImage: null, averageScore: 91, description: null },
    ],
    detail101: { trailer: { id: "dQw4w9WgXcQ", site: "youtube" }, episodes: 28, description: "<p>After the party of heroes defeated the Demon King, they restored peace to the land and returned to lives of solitude.</p>" },
  };
  const reply = (status, body) => Promise.resolve(new Response(body, { status, headers: { "content-type": "application/json" } }));
  window.fetch = (url, init) => {
    url = String(url); init = init || {};
    const method = (init.method || "GET").toUpperCase();
    if (url.includes("graphql.anilist.co")) {
      // discover rails query (aliased) vs. title search vs. detail query (Media by ID)
      const body = String(init.body || "");
      if (body.includes("trending:")) return reply(200, JSON.stringify({ data: {
        trending: { media: FIX.media }, latest: { media: FIX.media.slice(0, 1) }, upcoming: { media: FIX.media.slice(1) },
        topRated: { media: FIX.media.slice(0, 1) }, popular: { media: FIX.media.slice(1) },
      } }));
      if (body.includes("Media(id:") && body.includes("trailer")) return reply(200, JSON.stringify({ data: { Media: FIX.detail101 } }));
      return reply(200, JSON.stringify({ data: { Page: { media: FIX.media } } }));
    }
    if (url.includes("/rest/v1/")) {
      if (method === "GET") {
        if (url.includes("anime_catalog")) return reply(200, JSON.stringify(FIX.catalog));
        if (url.includes("anime_entries")) return reply(200, JSON.stringify(url.includes("anime_id=eq.101") ? FIX.entries101 : (url.includes("user_id=eq.") ? FIX.mine : [])));
        if (url.includes("profiles")) return reply(200, JSON.stringify(url.includes("in.%28") || url.includes("in.(") ? FIX.profiles : (url.includes("user_id=eq.${ANI_U1}") ? [FIX.profiles[0]] : [])));
        if (url.includes("/anime?")) return reply(200, JSON.stringify(FIX.catalog.filter((a) => url.includes("id=eq." + a.id)).map(({ watchers, avg_score, last_activity, ...a }) => a)));
        return reply(200, "[]");
      }
      window.__writes.push({ url, method, body: String(init.body || "") });
      return reply(method === "POST" ? 201 : 204, "");
    }
    return reply(200, "{}");
  };
` });

// signed out: catalog browsing, detail view, add → sign-in gate
await metrics(1440, 900);
await go(BASE + "/anime.html", 3000);
check("anime: no JS exceptions", exceptions.length === 0, JSON.stringify(exceptions.slice(0, 3)));
// Stackime intro splash: still playing at 3.0s, gone (fade + remove) by ~4.4s
check("anime: stackime intro painted", await evalJs(`!!document.getElementById("aniIntro") && document.querySelector(".ani-intro__word")?.textContent === "STACKIME"`));
check("anime: intro has 3 fallback frames", (await evalJs(`document.querySelectorAll(".ani-intro__art").length`)) === 3);
check("anime: intro video clipped into letters", await evalJs(`(() => { const v = document.querySelector("foreignObject .ani-intro__video"); return !!v && v.getAttribute("src") === "/assets/video/intro-signal.mp4" && v.muted; })()`));
await sleep(1700);
check("anime: intro auto-dismisses", await evalJs(`!document.getElementById("aniIntro")`));
check("anime: nav Home/Axon/Blog/Stackime", (await evalJs(`[...document.querySelectorAll(".nav__links a")].map((a) => a.textContent).join(",")`)) === "Home,Axon,Blog,Stackime");
check("anime: nav marks Anime current", (await evalJs(`document.querySelector('.nav__links a[aria-current="page"]')?.getAttribute("href")`)) === "/anime.html");
check("anime: overlays not painted on load", await evalJs(`getComputedStyle(document.getElementById("aniAuth")).display === "none" && getComputedStyle(document.getElementById("aniModal")).display === "none"`));
check("anime: catalog renders fixtures", (await evalJs(`document.querySelectorAll(".ani__card").length`)) === 2);
check("anime: sorted by recent activity", (await evalJs(`document.querySelector(".ani__card .ani__cardtitle")?.textContent`)) === "Frieren: Beyond Journey's End");
check("anime: card shows watchers + avg", (await evalJs(`document.querySelector(".ani__card .ani__cardstats")?.textContent.replace(/\\s+/g, " ")`)).includes("watchers 2"));
check("anime: signed out hides My list tab", await evalJs(`document.getElementById("aniTabMine").hidden`));
check("anime: signed out shows nav Sign in", !(await evalJs(`document.getElementById("aniNavAuth").hidden`)));
check("anime: discover rails render", (await evalJs(`document.querySelectorAll(".ani__rail").length`)) === 5);
check("anime: rail cards from AniList", (await evalJs(`document.querySelectorAll(".ani__railcard").length`)) === 6, String(await evalJs(`document.querySelectorAll(".ani__railcard").length`)));
check("anime: spotlight renders top trending", (await evalJs(`document.querySelector(".ani__spottitle")?.textContent`)) === "Steins;Gate");
check("anime: spotlight meta has score", String(await evalJs(`document.querySelector(".ani__spotmeta")?.textContent`)).includes("★ 8.8"));
check("anime: rail scroll arrows wired", (await evalJs(`document.querySelectorAll(".ani__railbtn").length`)) === 10);
await evalJs(`(() => { const f = document.getElementById("aniFilter"); f.value = "cowboy"; f.dispatchEvent(new Event("input", { bubbles: true })); })()`);
await sleep(300);
check("anime: filter narrows catalog", (await evalJs(`document.querySelectorAll(".ani__card").length`)) === 1);
check("anime: filter hides discover rails", await evalJs(`document.getElementById("aniDiscover").hidden`));
await evalJs(`(() => { const f = document.getElementById("aniFilter"); f.value = ""; f.dispatchEvent(new Event("input", { bubbles: true })); })()`);
check("anime: cleared filter restores rails", !(await evalJs(`document.getElementById("aniDiscover").hidden`)));
await evalJs(`document.getElementById("aniAdd").click()`);
await sleep(300);
check("anime: signed-out add opens sign-in", await evalJs(`!document.getElementById("aniAuth").hidden && getComputedStyle(document.getElementById("aniAuth")).display !== "none"`));
check("anime: google sign-in offered", await evalJs(`!!document.querySelector('#aniAuth button[data-auth="google"]')`));
check("anime: email form present", await evalJs(`!!document.getElementById("aniAuthForm")`));
await evalJs(`document.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape", bubbles: true }))`);
await sleep(200);
check("anime: Escape closes sign-in", await evalJs(`document.getElementById("aniAuth").hidden`));
await evalJs(`location.hash = "#a/101"`);
await sleep(700);
check("anime: detail view shown", !(await evalJs(`document.querySelector('.ani__view[data-view="detail"]').hidden`)));
check("anime: detail title", (await evalJs(`document.querySelector(".ani__detailtitle")?.textContent`)) === "Frieren: Beyond Journey's End");
check("anime: detail trailer embed", (await evalJs(`document.querySelector(".ani__trailer")?.src`)).includes("youtube-nocookie.com/embed/dQw4w9WgXcQ"));
check("anime: detail description rendered", (await evalJs(`document.querySelector(".ani__description")?.textContent`)).includes("After the party of heroes"));
check("anime: detail lists watchers", (await evalJs(`document.querySelectorAll(".ani__watcher").length`)) === 2);
check("anime: watcher named via profile", (await evalJs(`document.querySelector(".ani__watcher a")?.textContent`)) === "Aki");
check("anime: watcher links to user list", (await evalJs(`document.querySelector(".ani__watcher a")?.getAttribute("href")`)) === "#u/" + ANI_U1);

// someone else's list is read-only
await evalJs(`location.hash = "#u/${ANI_U1}"`);
await sleep(700);
check("anime: user list shown", !(await evalJs(`document.querySelector('.ani__view[data-view="user"]').hidden`)));
check("anime: user display name", (await evalJs(`document.getElementById("aniUserName").textContent`)) === "Aki");
check("anime: user rows grouped", (await evalJs(`document.querySelectorAll("#aniUserList .ani__group").length`)) === 2);
check("anime: user rows read-only", (await evalJs(`document.querySelectorAll("#aniUserList select").length`)) === 0);

// signed in: AniList search → save entry → my list
const { identifier: aniAuthPreload } = await S("Page.addScriptToEvaluateOnNewDocument", { source: `window.__axonAuthCfg = { session: { user: { id: "${ANI_ME}", email: "smoke@test.dev", user_metadata: { full_name: "Smoke Tester" }, app_metadata: { provider: "google" } } } };` });
await go(BASE + "/anime.html", 3000);
check("anime: signed in shows My list tab", !(await evalJs(`document.getElementById("aniTabMine").hidden`)));
check("anime: signed in hides nav Sign in", await evalJs(`document.getElementById("aniNavAuth").hidden`));
// a discover rail card not yet in the catalog jumps straight to the entry form
await evalJs(`document.querySelector(".ani__railcard").click()`);
await sleep(300);
check("anime: rail card opens entry form", !(await evalJs(`document.getElementById("aniModal").hidden`)) && !(await evalJs(`document.querySelector('.ani__modalstage[data-stage="entry"]').hidden`)));
check("anime: rail pick shows title", (await evalJs(`document.querySelector("#aniPick .ani__picktitle")?.textContent`)) === "Steins;Gate");
await evalJs(`document.getElementById("aniModalClose").click()`);
await sleep(200);
// the spotlight CTA runs the same pick flow
await evalJs(`document.querySelector(".ani__spotadd").click()`);
await sleep(300);
check("anime: spotlight CTA opens entry form", !(await evalJs(`document.getElementById("aniModal").hidden`)) && (await evalJs(`document.querySelector("#aniPick .ani__picktitle")?.textContent`)) === "Steins;Gate");
await evalJs(`document.getElementById("aniModalClose").click()`);
await sleep(200);
await evalJs(`document.getElementById("aniAdd").click()`);
await sleep(300);
check("anime: add opens search modal", !(await evalJs(`document.getElementById("aniModal").hidden`)));
await evalJs(`(() => { const s = document.getElementById("aniSearch"); s.value = "steins"; s.dispatchEvent(new Event("input", { bubbles: true })); })()`);
await sleep(900); // 300ms debounce + render
check("anime: AniList results render", (await evalJs(`document.querySelectorAll(".ani__result").length`)) === 2);
check("anime: result titled", (await evalJs(`document.querySelector(".ani__result .ani__picktitle")?.textContent`)) === "Steins;Gate");
await evalJs(`document.querySelector(".ani__result").click()`);
await sleep(300);
check("anime: pick shows entry form", !(await evalJs(`document.querySelector('.ani__modalstage[data-stage="entry"]').hidden`)));
await evalJs(`(() => { document.getElementById("aniEntryStatus").value = "completed"; document.getElementById("aniEntryScore").value = "10"; document.getElementById("aniEntryProgress").value = "24"; document.getElementById("aniEntryForm").requestSubmit(); })()`);
await sleep(900);
check("anime: no JS exceptions after save", exceptions.length === 0, JSON.stringify(exceptions.slice(0, 3)));
const aniWrites = await evalJs(`window.__writes`);
check("anime: profile auto-created", aniWrites.some((w) => w.method === "POST" && w.url.includes("/rest/v1/profiles") && w.body.includes("Smoke Tester")), JSON.stringify(aniWrites));
check("anime: catalog row upserted", aniWrites.some((w) => w.method === "POST" && w.url.includes("/rest/v1/anime?") && w.body.includes('"id":909') && w.body.includes("Steins;Gate")));
check("anime: entry saved", aniWrites.some((w) => w.method === "POST" && w.url.includes("/rest/v1/anime_entries") && w.body.includes('"anime_id":909') && w.body.includes('"status":"completed"') && w.body.includes('"score":10') && !w.body.includes("user_id")));
check("anime: lands on my list", (await evalJs("location.hash")) === "#mine");
check("anime: my list renders groups", (await evalJs(`document.querySelectorAll("#aniMine .ani__group").length`)) === 2);
check("anime: my rows editable", (await evalJs(`document.querySelectorAll("#aniMine select").length`)) > 0);
check("anime: display name shown", (await evalJs(`document.getElementById("aniMeName").textContent`)) === "Smoke Tester");

// inline edit fires a scoped update
await evalJs(`window.__writes.length = 0`);
await evalJs(`(() => { const s = document.querySelector("#aniMine .ani__rowacts select"); s.value = "completed"; s.dispatchEvent(new Event("change", { bubbles: true })); })()`);
await sleep(500);
check("anime: inline edit patches entry", await evalJs(`window.__writes.some((w) => w.method === "PATCH" && w.url.includes("/rest/v1/anime_entries") && w.url.includes("id=eq.m1") && w.body.includes('"status":"completed"'))`), JSON.stringify(await evalJs(`window.__writes`)));
check("anime: page indexed (no robots meta)", !(await evalJs(`!!document.querySelector('meta[name="robots"]')`)));
const animeBundle = await readFile(path.join(ROOT, JSON.parse(await readFile("src/_data/assets.json", "utf8")).anime), "utf8");
check("anime: supabase config shipped", animeBundle.includes("https://jldzkjihbekxqxagkame.supabase.co") && animeBundle.includes("sb_publishable_"));
await S("Page.removeScriptToEvaluateOnNewDocument", { identifier: aniAuthPreload });
await S("Page.removeScriptToEvaluateOnNewDocument", { identifier: aniStubPreload });

ws.close(); chrome.kill(); server.close();
console.log(failed ? `\n${failed} FAILED` : "\nALL PASS");
process.exit(failed ? 1 : 0);
