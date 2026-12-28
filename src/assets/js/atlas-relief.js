import { OrthographicCamera, Scene, WebGLRenderer } from "three";
import { makeInstrument } from "./stack-instrument.js";
import { createTraveler } from "./atlas-traveler.js";
import { makeHorizon } from "./atlas-horizon.js";

const clamp = (n, min, max) => Math.min(max, Math.max(min, n));

export function mountAtlasRelief(canvas, { onReady, onUnavailable, onAim, onActivate, onToggle, previews } = {}) {
  const workshop = canvas.dataset.view !== "eclipse";
  let renderer;
  try {
    renderer = new WebGLRenderer({
      canvas, alpha: workshop, antialias: true, powerPreference: "low-power"
    });
  } catch (error) {
    onUnavailable?.(error);
    return null;
  }
  const compact = matchMedia("(max-width: 700px)").matches;
  const scene = new Scene();
  const camera = new OrthographicCamera(-1, 1, 1, -1, .1, 20);
  camera.position.z = 8;
  const lifetime = new AbortController();
  const events = { signal: lifetime.signal };
  let disposed = false, lost = false, visible = true, paused = false, expanded = false;
  let triangles = 0, frames = 0, animation = 0, lastDraw = 0, elapsed = 0;
  let press = null, hoverX = 0, hoverY = 0, pan = 0, turnTarget = 0;
  let angle = 0, tilt = 0, spread = 0, selectedPart = -1, travel = 0, targetTravel = 0;
  let eclipse = 0, eclipsed = 0, kick = 0, cameraMode = false;
  const emphasis = [0, 0, 0, 0];
  let ready = false, width = 0, height = 0, pixelRatio = 1, redrawPending = false;

  let route = 0, routeX = 0, routeY = 0;
  const traveler = workshop ? null : createTraveler(renderer, lifetime.signal, () => {
    if (paused && visible && !disposed && !lost && (route === 0 || route >= 4)) draw();
  });
  window.addEventListener("pointermove", event => {
    if (route < 4 || event.pointerType !== "mouse" || paused) return;
    routeX = (event.clientX / innerWidth - .5) * 2;
    routeY = (event.clientY / innerHeight - .5) * 2;
  }, events);
  const horizon = (workshop ? makeInstrument : makeHorizon)(scene, compact, () => {
    ready = true;
    draw();
    sync();
  }, () => { if (!disposed) onUnavailable?.(new Error("Horizon textures unavailable")); }, previews);
  let shaderFailed = false;
  renderer.debug.onShaderError = (gl, program, vertex, fragment) => {
    console.error("Atlas horizon", gl.getProgramInfoLog(program), gl.getShaderInfoLog(vertex), gl.getShaderInfoLog(fragment));
    shaderFailed = true;
  };
  function draw() {
    if (disposed || lost || !ready || !width || !height) return;
    const flight = route > 4 ? 0 : Math.max(spread, Math.min(1,travel*1.47));
    horizon.pose({ route, aspect: width / height, angle, tilt, pan, spread: flight, travel: route > 4 ? 0 : travel, emphasis, clock: elapsed, pixelRatio, height: canvas.height, eclipse, kick, cameraMode });
    if (horizon.draw) triangles = horizon.draw(renderer, scene, camera);
    else {
      renderer.render(scene, camera);
      triangles = renderer.info.render.triangles;
    }
    if (traveler && !cameraMode) traveler.draw({
      aspect: width/height, time: elapsed, drag: pan, pitch: tilt*16, focus: Math.max(...emphasis),
      night: eclipse, phase: route, journey: flight, paused
    });
    redrawPending = false;
    if (shaderFailed) { onUnavailable?.(new Error("Horizon shader failed")); return; }
    if (cursor && !press && !paused && (workshop ? expanded : aiming >= 0)) aimAt(pick(cursor));
    frames++;
    if (frames === 1 && renderer.info.render.triangles > 0) onReady?.();
  }

  function resize() {
    if (disposed || lost) return;
    const box = canvas.getBoundingClientRect();
    const w = Math.round(box.width), h = Math.round(box.height);
    if (!w || !h) return;
    const ratio = Math.min(workshop ? Math.max(1.45, devicePixelRatio) : devicePixelRatio || 1, 2, Math.sqrt((w <= 700 ? 1150000 : 2120000) / (w * h)));
    if (width === w && height === h && ratio === pixelRatio) return;
    aimAt(null);
    width = w; height = h; pixelRatio = ratio;
    camera.right = w / h;
    camera.left = -camera.right;
    camera.updateProjectionMatrix();
    renderer.setPixelRatio(ratio);
    renderer.setSize(w, h, false);
    draw();
  }

  function tick(now) {
    animation = 0;
    if (disposed || lost || paused || !visible || document.hidden) return;
    const moving = press || kick > .025 || Math.abs(spread - Number(expanded)) > .001 ||
      eclipse !== Number(eclipsed) || emphasis.some((v,i)=>Math.abs(v-Number(i===selectedPart))>.01);
    if (now - lastDraw >= 1000 / (moving ? 60 : 40) - 1) {
      const dt = clamp((now - lastDraw) / 1000, 0, .085);
      lastDraw = now;
      elapsed += dt;
      const response = 1 - Math.exp(-dt * 6.5);
      pan += ((route > 4 ? routeX : hoverX) - pan) * response;
      const delta = turnTarget + pan * .10 - angle;
      angle += delta * response;
      const drive = Math.min(1, Math.max(0, Math.abs(delta) - .031) * 2.8);
      kick += (drive - kick) * (1 - Math.exp(-dt * (drive > kick ? 14 : 3.2)));
      eclipse += clamp(eclipsed - eclipse, -dt / 2.3, dt / 2.3);
      tilt += ((route > 4 ? routeY : hoverY) * (workshop ? .097 : .059) - tilt) * response;
      const remaining = Number(expanded) - spread;
      spread += workshop ? remaining * (1 - Math.exp(-dt * 4.6)) : clamp(remaining, -dt / 3.1, dt / 3.8);
      travel += (targetTravel - travel) * (1-Math.exp(-dt*18));
      emphasis.forEach((value, i) => { emphasis[i] += ((i === selectedPart ? 1 : 0) - value) * response; });
      draw();
    }
    if (!disposed) animation = requestAnimationFrame(tick);
  }
  function sync() {
    cancelAnimationFrame(animation);
    animation = 0;
    lastDraw = performance.now();
    if (ready && visible && !document.hidden && !paused && !lost && !disposed) animation = requestAnimationFrame(tick);
  }
  function staticInput() {
    if (!paused || lost || disposed) return;
    eclipse = Number(eclipsed);
    kick = 0;
    angle = turnTarget;
    spread = expanded ? 1 : 0;
    tilt = 0;
    emphasis.forEach((_, i) => { emphasis[i] = i === selectedPart ? 1 : 0; });
    if (visible) draw();
    else redrawPending = true;
  }
  let aiming = -1, cursor, aimX, aimY;
  function aimAt(target) {
    if (!target && aiming === -1) return;
    if (workshop && target && target.index === aiming && target.x === aimX && target.y === aimY) return;
    aimX = target?.x; aimY = target?.y;
    const oldIndex = aiming;
    aiming = target?.index ?? -1;
    horizon.highlight?.(aiming);
    if (workshop && paused && oldIndex !== aiming && visible) draw();
    canvas.toggleAttribute("data-pointing", aiming >= 0);
    onAim(target);
  }
  function pick(event) {
    const rect = canvas.getBoundingClientRect();
    const x = event.clientX - rect.left, y = event.clientY - rect.top;
    if (cameraMode) return null;
    if (workshop) {
      if (!expanded) return null;
      const index = horizon.pick(x / width * 2 - 1, 1 - y / height * 2, camera);
      return index == null ? null : { index, x, y, radius: 0 };
    }
    const slack = event.pointerType === "touch" ? 23 : 16;
    let nearest = Infinity;
    let hit;
    for (const moon of horizon.targets(width, height)) {
      if (!moon.visible) continue;
      const d = Math.hypot(moon.x - x, moon.y - y);
      if (d < Math.max(slack, moon.radius + 5) && d < nearest) {
        nearest = d;
        hit = moon;
      }
    }
    return hit;
  }
  function overObject(event) {
    const rect = canvas.getBoundingClientRect();
    if (workshop) {
      const x = event.clientX - rect.left, y = event.clientY - rect.top;
      return Math.hypot(x - width / 2, y - height / 2) < Math.min(width,height) * .40;
    }
    const { x, y, z } = horizon.globe;
    return Math.hypot(event.clientX - rect.left - width*x,
      event.clientY - rect.top - height*(1-y)) <= z*height;
  }
  function release(event) {
    if (!press || event.pointerId !== press.id) return;
    const tap = !press.engaged && event.type === "pointerup"
      && Math.hypot(event.clientX - press.x, event.clientY - press.y) <= 7;
    cursor = null;
    const target = press.target;
    if (canvas.hasPointerCapture(press.id)) canvas.releasePointerCapture(press.id);
    press = null;
    delete canvas.dataset.turning;
    if (tap && target) {
      aimAt(null);
      onActivate(target, event);
    } else if (tap && !cameraMode && overObject(event)) onToggle();
    else if (tap && !workshop && !paused && !cameraMode && !expanded && spread < .05) {
      const rect = canvas.getBoundingClientRect();
      const y = 1 - (event.clientY - rect.top) / rect.height;
      if (y > .40) {
        horizon.castStar((event.clientX - rect.left) / rect.width, y, elapsed);
      } else staticInput();
    } else staticInput();
  }
  function wake(event, pressed) {
    if (workshop || paused || spread > .08) return;
    const rect = canvas.getBoundingClientRect();
    const y = 1 - (event.clientY - rect.top) / rect.height;
    if (y < .29) horizon.touchWater((event.clientX - rect.left) / rect.width, y, elapsed, pressed);
  }
  canvas.addEventListener("pointerdown", event => {
    if (!event.isPrimary || event.button !== 0 || lost || !ready) return;
    wake(event, true);
    press = { id: event.pointerId, x: event.clientX, y: event.clientY, start: turnTarget, engaged: false, target: pick(event) };
  }, events);
  canvas.addEventListener("pointermove", event => {
    if (!event.isPrimary) return;
    wake(event, false);
    if (press && event.pointerId === press.id) {
      const dx = event.clientX - press.x, dy = event.clientY - press.y;
      if (!press.engaged && Math.abs(dx) > 5 && Math.abs(dx) > Math.abs(dy)) {
        press.engaged = true;
        aimAt(null);
        canvas.setPointerCapture(press.id);
        canvas.dataset.turning = "";
      }
      if (press.engaged) {
        turnTarget = press.start + dx / Math.max(220, width * .56) * 4;
        staticInput();
      }
    } else if (event.pointerType === "mouse") {
      cursor = event;
      if (!workshop || paused) aimAt(pick(event));
      if (!workshop) canvas.toggleAttribute("data-planet", overObject(event));
      const rect = canvas.getBoundingClientRect();
      hoverX = clamp((event.clientX - rect.left) / width * 2 - 1, -1, 1);
      hoverY = clamp((event.clientY - rect.top) / height * 2 - 1, -1, 1);
    }
  }, events);
  canvas.addEventListener("pointerleave", event => {
    cursor = null;
    delete canvas.dataset.planet;
    hoverX = hoverY = 0;
    aimAt(null);
    if (press && !press.engaged) release(event);
  }, events);
  for (const name of ["pointerup", "pointercancel", "lostpointercapture"]) canvas.addEventListener(name, release, events);
  canvas.addEventListener("webglcontextlost", event => {
    event.preventDefault();
    lost = true;
    sync();
    onUnavailable?.(new Error("The horizon's graphics context was lost."));
  }, events);
  document.addEventListener("visibilitychange", sync, events);
  const sizing = new ResizeObserver(resize);
  sizing.observe(canvas);
  const observer = new IntersectionObserver(entries => {
    visible = entries[entries.length - 1].isIntersecting;
    if (visible && redrawPending && paused) draw();
    sync();
  });
  observer.observe(canvas);
  resize();
  sync();
  return {
    setPaused(value) {
      if (value) aimAt(null);
      paused = Boolean(value);
      sync();
    },
    setCameraMode(active) { cameraMode = active; aimAt(null); if (paused) draw(); },
    capture() { draw(); return canvas; },
    setEclipse(value, immediate = false) {
      eclipsed = value;
      if (immediate) eclipse = Number(value);
      staticInput();
    },
    setExpanded(value) {
      aimAt(null);
      expanded = Boolean(value);
      staticInput();
    },
    setTravel(value, destination = 0) {
      if (!Number.isFinite(value)) return;
      if (Math.abs(destination-route) > .7 || paused) travel = value;
      targetTravel = clamp(value, 0, 1);
      route = destination;
      if (route > .33) aimAt(null);
      if (paused && visible) draw();
    },
    setPreview(index) {
      aimAt(null);
      if (!Number.isInteger(index) || index < -1 || index >= emphasis.length || selectedPart === index) return;
      selectedPart = index;
      staticInput();
    },
    skyEffect(key) {
      if (workshop || paused || cameraMode || expanded || spread > .05) return;
      if (key === "s") horizon.castStar(.18, .853, elapsed);
      if (key === "w") horizon.touchWater(.45, .175, elapsed, true);
    },
    turn(direction) {
      turnTarget += Math.sign(direction) * Math.PI / 9;
      staticInput();
    },
    renderStill() {
      const state = [angle, tilt, spread, travel, elapsed, pan, eclipse, kick];
      const previous = emphasis.slice();
      angle = tilt = spread = travel = elapsed = pan = eclipse = kick = 0;
      emphasis.fill(0);
      draw();
      [angle, tilt, spread, travel, elapsed, pan, eclipse, kick] = state;
      emphasis.splice(0, emphasis.length, ...previous);
      return canvas;
    },
    stats: () => ({
      frames, angle, spread, travel, route, explorer:!!traveler?.ready, eclipse, kick, meteor: elapsed - horizon.lastStar?.() < 1.18, fragments: horizon.fragments, iceCount: horizon.iceCount, selectedPart, expanded, paused, visible, width: canvas.width, height: canvas.height,
      triangles, parts: workshop ? 4 : 0, moons: workshop ? 0 : 4,
      targets: horizon.targets?.(width, height) || [], focus: Math.max(...emphasis), center: [horizon.globe.x, 1 - horizon.globe.y]
    }),
    dispose() {
      if (disposed) return;
      aimAt(null);
      disposed = true;
      sync();
      lifetime.abort();
      sizing.disconnect();
      observer.disconnect();
      scene.traverse(object => {
        object.geometry?.dispose();
        object.material?.dispose();
      });
      traveler?.dispose();
      horizon.dispose();
      renderer.dispose();
      if (!lost) renderer.forceContextLoss();
    }
  };
}
