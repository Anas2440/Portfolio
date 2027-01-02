export function mountStoryMotion(root: HTMLDivElement, intro: boolean) {
  const $ = <T extends HTMLElement = HTMLElement>(id: string) => root.querySelector<T>(`#${id}`)!;
  const q = (selector: string) => root.querySelector<HTMLElement>(selector)!;
  const qa = (selector: string) => Array.from(root.querySelectorAll<HTMLElement>(selector));
  const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
  const smooth = (v: number) => { v = clamp(v); return v * v * (3 - 2 * v); };
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const events = new AbortController();
  const visibleMotion = new Set<Element>();
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (entry.target.id === "contact") {
        entry.target.classList.toggle("in-view", entry.isIntersecting);
        continue;
      }
      if (entry.isIntersecting)
        visibleMotion.add(entry.target);
      else
        visibleMotion.delete(entry.target);
    }
    wake();
  });
  function wake() {
    if (!raf && !staticMode && !document.hidden && (openingActive || visibleMotion.size))
      raf = requestAnimationFrame(tick);
  }
  let scrollFrame = 0;
  let staticMode = reduced.matches;
  let raf = 0;
  let start = performance.now();
  let openingActive = !staticMode;
  let introTimer = 0;
  let last = 0;
  let mx = 0.5;
  let px = 0.5;
  let scrollPending = false;
  const opening = $("opening");
  const film = $<HTMLCanvasElement>("filmCanvas");
  const introText = $("introText");
  const introImages = [$<HTMLImageElement>("roomImage"), $<HTMLImageElement>("signalImage"), $<HTMLImageElement>("courtImage"), $<HTMLImageElement>("portrait")];
  const introWords = ["Scan the room once.", "Keep the signal alive.", "Find the moment.", "ANAS PAREKH."];
  const hero = q(".story-hero");
  const lens = $<HTMLCanvasElement>("heroLens");
  const scenes = qa(".scene");
  const bridge = $("bridgeText");
  const bridgeWords = bridge.querySelectorAll(".read-word");
  let roomMode = 0;
  let roomChanged = 0;
  let signalConnected = true;
  let rally: {
    running: boolean;
    attempt: number;
    phase: string;
    start: number;
    duration: number;
    target: number;
    results: number[];
    lastError: number | null;
  } = { running: false, attempt: 0, phase: "idle", start: 0, duration: 0, target: 0.76, results: [], lastError: null };
  function size(canvas: HTMLCanvasElement) { const r = canvas.getBoundingClientRect(); const d = Math.min(devicePixelRatio || 1, 1.5); const w = Math.max(1, Math.round(r.width * d)); const h = Math.max(1, Math.round(r.height * d)); if (canvas.width !== w || canvas.height !== h) {
    canvas.width = w;
    canvas.height = h;
  } return [w, h, canvas.getContext("2d")!] as const; }
  function crop(img: HTMLImageElement, w: number, h: number, zoom = 1, pos = 0.55) { const s = Math.max(w / img.naturalWidth, h / img.naturalHeight) * zoom; const sw = w / s; const sh = h / s; return [(img.naturalWidth - sw) * pos, (img.naturalHeight - sh) * 0.48, sw, sh] as const; }
  function path(c: CanvasRenderingContext2D, pts: number[][], close = false) { c.beginPath(); pts.forEach((p, i) => i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1])); if (close)
    c.closePath(); }
  function drawImage(c: CanvasRenderingContext2D, img: HTMLImageElement, w: number, h: number, z: number, pos: number) { if (img.complete && img.naturalWidth)
    c.drawImage(img, ...crop(img, w, h, z, pos), 0, 0, w, h); }
  function finishOpening() {
    if (!openingActive)
      return;
    openingActive = false;
    try {
      sessionStorage.setItem("anas-story-intro", "yes");
    }
    catch { /* Browser storage may be unavailable. */ }
    opening.classList.add("done");
    const restoreFocus = opening.contains(document.activeElement);
    opening.inert = true;
    root.querySelectorAll<HTMLElement>(":scope > :not(.opening)").forEach(element => { element.inert = false; });
    if (restoreFocus)
      q(".logo").focus({ preventScroll: true });
    clearTimeout(introTimer);
    introTimer = setTimeout(() => { opening.hidden = true; }, 560);
  }
  function drawFilm(t: number) {
    const [w, h, c] = size(film);
    const elapsed = t - start;
    const total = 3800;
    const seq = [780, 780, 780, 1460];
    let idx = 0;
    let local = elapsed;
    while (idx < 3 && local > seq[idx]) {
      local -= seq[idx];
      idx++;
    }
    const p = clamp(local / seq[idx]);
    const img = introImages[idx];
    c.fillStyle = "#08090c";
    c.fillRect(0, 0, w, h);
    if (img.complete && img.naturalWidth) {
      const sw = smooth(p / 0.24);
      const fade = idx === 3 ? 1 : smooth((1 - p) / 0.17);
      c.save();
      c.globalAlpha = Math.max(0.15, fade);
      drawImage(c, img, w, h, 1.05 + 0.12 * (1 - p), idx === 3 ? 0.61 : 0.58);
      c.restore();
      const bars = w < 600 ? 11 : 20;
      for (let i = 0; i < bars; i++) {
        const x = i * w / bars;
        const xx = (1 - sw) * Math.sin(i * 1.5) * w * 0.16;
        c.save();
        c.beginPath();
        c.rect(x + xx, 0, w / bars + 1, h);
        c.clip();
        c.globalAlpha = (1 - sw) * 0.82;
        drawImage(c, img, w, h, 1.12, 0.59);
        c.restore();
      }
    }
    const grad = c.createLinearGradient(0, h * 0.35, 0, h);
    grad.addColorStop(0, "#08090c00");
    grad.addColorStop(1, "#08090cd9");
    c.fillStyle = grad;
    c.fillRect(0, 0, w, h);
    const beam = w * (-0.1 + 1.2 * smooth(p));
    const g = c.createLinearGradient(beam - w * 0.1, 0, beam + w * 0.1, h * 0.12);
    g.addColorStop(0, "rgba(44,70,255,0)");
    g.addColorStop(0.48, "rgba(102,149,255,.14)");
    g.addColorStop(0.5, "rgba(210,226,255,.6)");
    g.addColorStop(0.54, "rgba(72,117,255,.09)");
    g.addColorStop(1, "rgba(44,70,255,0)");
    c.save();
    c.globalCompositeOperation = "screen";
    c.fillStyle = g;
    c.fillRect(0, 0, w, h);
    c.restore();
    if (introText.textContent !== introWords[idx])
      introText.textContent = introWords[idx];
    introText.style.opacity = String(smooth(p / 0.18) * (idx === 3 ? 1 : smooth((1 - p) / 0.12)));
    introText.style.transform = "translateY(" + ((1 - smooth(p / 0.35)) * 40) + "px)";
    introText.style.clipPath = "inset(" + ((1 - smooth(p / 0.3)) * 80) + "% 0 0 0)";
    if (elapsed >= total)
      finishOpening();
  }
  function heroMotion(t: number) { const [w, h, c] = size(lens); c.clearRect(0, 0, w, h); if (staticMode)
    return; px += (mx - px) * 0.065; const a = t * 0.001; const x = w * (0.08 + 0.13 * Math.sin(a * 0.55) + (px - 0.5) * 0.2); const g = c.createLinearGradient(x - w * 0.12, 0, x + w * 0.22, h * 0.16); g.addColorStop(0, "rgba(43,67,255,0)"); g.addColorStop(0.45, "rgba(108,153,255,.025)"); g.addColorStop(0.5, "rgba(164,194,255,.32)"); g.addColorStop(0.52, "rgba(38,84,255,.16)"); g.addColorStop(1, "rgba(43,67,255,0)"); c.globalCompositeOperation = "screen"; c.fillStyle = g; c.fillRect(0, 0, w, h); c.globalCompositeOperation = "source-over"; const img = $<HTMLImageElement>("portrait"); if (img.complete && img.naturalWidth) {
    c.save();
    c.beginPath();
    c.moveTo(x, 0);
    c.lineTo(x + w * 0.046, 0);
    c.lineTo(x - w * 0.08, h);
    c.lineTo(x - w * 0.125, h);
    c.closePath();
    c.clip();
    c.globalAlpha = 0.35;
    drawImage(c, img, w, h, 1.1, 0.6);
    c.restore();
  } }
  function sceneMotion(s: HTMLElement, t: number) {
    const cEl = s.querySelector("canvas")!;
    const [w, h, c] = size(cEl);
    const a = staticMode ? 1.8 : t * 0.001;
    const r = s.getBoundingClientRect();
    const progress = clamp((innerHeight - r.top) / (innerHeight + r.height));
    c.clearRect(0, 0, w, h);
    if (s.dataset.canvas === "room") {
      const top = h * 0.15;
      const bottom = h * 0.75;
      const left = w * 0.52;
      const right = w * 0.93;
      const scan = left + (right - left) * ((a * 0.15 + progress * 0.45) % 1);
      c.lineWidth = 1.1;
      const pts = [[left, bottom], [right, bottom], [right - w * 0.04, top], [left + w * 0.06, top]];
      c.strokeStyle = "rgba(170,200,255,.42)";
      path(c, pts, true);
      c.stroke();
      for (let i = 1; i < 8; i++) {
        const x = left + (right - left) * i / 8;
        path(c, [[x, bottom], [x + (w * 0.06 - w * 0.1 * i / 8), top]]);
        c.stroke();
      }
      for (let i = 1; i < 5; i++) {
        const y = top + (bottom - top) * i / 5;
        path(c, [[left + w * 0.06 * (1 - i / 5), y], [right - w * 0.04 * (1 - i / 5), y]]);
        c.stroke();
      }
      c.save();
      c.shadowColor = "#95baff";
      c.shadowBlur = 18;
      c.strokeStyle = "#b9cfff";
      c.lineWidth = 2;
      path(c, [[scan, bottom], [scan + w * 0.02, top]]);
      c.stroke();
      c.restore();
    }
    else if (s.dataset.canvas === "signal") {
      c.beginPath();
      for (let i = 0; i <= 130; i++) {
        const u = i / 130;
        const x = w * (0.53 + u * 0.42);
        let p = (u * 3 - a * 0.63) % 1;
        if (p < 0)
          p += 1;
        const y = h * 0.24 + h * 0.055 * (Math.sin(u * 14 + a) * 0.2 - 1.7 * Math.exp(-Math.pow((p - 0.38) * 28, 2)) + 0.6 * Math.exp(-Math.pow((p - 0.46) * 21, 2)));
        if (i)
          c.lineTo(x, y);
        else
          c.moveTo(x, y);
      }
      c.strokeStyle = "rgba(177,207,255,.9)";
      c.lineWidth = 2;
      c.shadowBlur = 12;
      c.shadowColor = "#729cff";
      c.stroke();
      c.shadowBlur = 0;
    }
    else {
      const u = (a * 0.22) % 1;
      const x = w * (0.22 + 0.57 * u);
      const y = h * (0.55 - 0.26 * Math.sin(Math.PI * u));
      c.strokeStyle = "#c7d6ff70";
      c.lineWidth = 2;
      c.setLineDash([6, 8]);
      c.beginPath();
      for (let i = 0; i <= 40; i++) {
        const q = i / 40;
        const xx = w * (0.22 + 0.57 * q);
        const yy = h * (0.55 - 0.26 * Math.sin(Math.PI * q));
        if (i)
          c.lineTo(xx, yy);
        else
          c.moveTo(xx, yy);
      }
      c.stroke();
      c.setLineDash([]);
      c.fillStyle = "#f8c55c";
      c.shadowColor = "#f8c55c";
      c.shadowBlur = 15;
      c.beginPath();
      c.arc(x, y, Math.max(4, w * 0.004), 0, Math.PI * 2);
      c.fill();
      c.shadowBlur = 0;
    }
  }
  function labBG(el: HTMLCanvasElement) { const [w, h, c] = size(el); c.fillStyle = "#10192d"; c.fillRect(0, 0, w, h); c.lineWidth = 0.7; c.strokeStyle = "#a4baff19"; for (let x = 0; x < w; x += 24) {
    path(c, [[x, 0], [x, h]]);
    c.stroke();
  } for (let y = 0; y < h; y += 24) {
    path(c, [[0, y], [w, y]]);
    c.stroke();
  } return [w, h, c] as const; }
  function drawRoom(t: number) {
    const [w, h, c] = labBG($<HTMLCanvasElement>("roomLabCanvas"));
    const a = staticMode ? 1.5 : t * 0.001;
    const pad = w * 0.09;
    const x0 = pad;
    const x1 = w - pad;
    const y0 = h * 0.16;
    const y1 = h * 0.84;
    const progress = roomMode === 0 ? clamp(((t - roomChanged) / 1700) % 1) : 1;
    c.strokeStyle = "#a2baff";
    c.lineWidth = 2;
    c.strokeRect(x0, y0, x1 - x0, y1 - y0);
    c.fillStyle = "#213a60";
    c.fillRect(x0 + 6, y0 + 6, (x1 - x0) * 0.43, (y1 - y0) * 0.25);
    c.strokeStyle = "#89a8ee";
    c.strokeRect(x0 + 6, y0 + 6, (x1 - x0) * 0.43, (y1 - y0) * 0.25);
    for (let i = 0; i < 12; i++)
      for (let j = 0; j < 7; j++) {
        const px = x0 + i * (x1 - x0) / 11;
        const py = y0 + j * (y1 - y0) / 6;
        if (roomMode !== 0 || i / 11 <= progress) {
          c.fillStyle = "#8db3ff90";
          c.fillRect(px, py, 2, 2);
        }
      }
    if (roomMode === 0) {
      const sx = x0 + (x1 - x0) * progress;
      c.strokeStyle = "#bbd1ff";
      c.shadowColor = "#80aaff";
      c.shadowBlur = 15;
      path(c, [[sx, y0], [sx, y1]]);
      c.stroke();
      c.shadowBlur = 0;
    }
    if (roomMode === 2) {
      const cw = (x1 - x0) * 0.24;
      const ch = (y1 - y0) * 0.52;
      const cx = x1 - cw - 14 + Math.sin(a * 0.8) * 4;
      const cy = y1 - ch - 7;
      c.fillStyle = "#82a6ff40";
      c.fillRect(cx, cy, cw, ch);
      c.strokeStyle = "#bcd3ff";
      c.lineWidth = 2;
      c.strokeRect(cx, cy, cw, ch);
      c.fillStyle = "#e2ebff";
      c.font = "12px sans-serif";
      c.fillText("Chair footprint", cx - 8, cy - 8);
    }
    c.fillStyle = "#b9caff";
    c.font = "11px sans-serif";
    c.fillText(roomMode === 0 ? "Capture geometry" : roomMode === 1 ? "Geometry saved" : "Saved room reopened", x0, Math.max(12, y0 - 7));
  }
  function setRoom(mode: number) { roomMode = mode; roomChanged = performance.now(); [$("scanBtn"), $("saveBtn"), $("placeBtn")].forEach((b, i) => b.setAttribute("aria-pressed", String(i === mode))); $("roomStatus").textContent = ["Capture the room geometry. This is a visual study, not the actual iOS app.", "Geometry saved in this simulated session. No camera access or personal data.", "Reopen the saved layout and see the proposed chair footprint. Actual collision detection is still a development problem."][mode]; drawRoom(performance.now()); }
  function wave(u: number) { const p = u - Math.floor(u); return -1.6 * Math.exp(-Math.pow((p - 0.39) * 25, 2)) + 0.5 * Math.exp(-Math.pow((p - 0.47) * 18, 2)) + 0.14 * Math.sin(6.283 * p); }
  function drawSignal(t: number) { const [w, h, c] = labBG($<HTMLCanvasElement>("signalLabCanvas")); const a = staticMode ? 1.3 : t * 0.001; c.fillStyle = "#d9e4ff"; c.font = "14px sans-serif"; c.fillText(signalConnected ? "CONNECTED" : "SIGNAL UNAVAILABLE", 12, 22); c.fillStyle = signalConnected ? "#a7edce" : "#f4b58b"; c.beginPath(); c.arc(w - 18, 17, 4, 0, 7); c.fill(); c.strokeStyle = signalConnected ? "#c3d6ff" : "#657796"; c.lineWidth = 2; c.beginPath(); for (let i = 0; i <= 180; i++) {
    const u = i / 180;
    const x = 12 + u * (w - 24);
    const y = h * 0.57 + (signalConnected ? wave(u * 5 - a * 1.15) * h * 0.22 : 0);
    if (i)
      c.lineTo(x, y);
    else
      c.moveTo(x, y);
  } c.stroke(); if (signalConnected) {
    c.fillStyle = "#e0e9ff";
    c.font = "11px sans-serif";
    c.fillText("Simulated live samples", 12, h - 12);
  }
  else {
    c.fillStyle = "#e0c3ac";
    c.font = "11px sans-serif";
    c.fillText("No new samples \u00B7 hide stale reading", 12, h - 12);
  } }
  function setSignal(v: boolean) { signalConnected = v; $("signalStatus").textContent = v ? "Connected \u00B7 Simulated samples arriving." : "Disconnected \u00B7 No new samples. The interface must not present an old reading as live."; $<HTMLButtonElement>("dropBtn").disabled = !v; $<HTMLButtonElement>("reconnectBtn").disabled = v; drawSignal(performance.now()); }
  function rallyRound(t: number) { rally.attempt++; rally.phase = "travel"; rally.start = t; rally.duration = [2050, 1720, 1450][rally.attempt - 1]; rally.target = [0.78, 0.74, 0.83][rally.attempt - 1]; rally.lastError = null; $("markRally").setAttribute("aria-disabled", "false"); $("rallyStatus").textContent = "Rally " + rally.attempt + " of 3 \u00B7 Mark the ball at the impact line."; }
  function startRally() { if (staticMode) {
    $("rallyStatus").textContent = "Animation is reduced. Enable animation in the footer to play the timing game.";
    return;
  } rally = { running: true, attempt: 0, phase: "travel", start: 0, duration: 0, target: 0.76, results: [], lastError: null }; $<HTMLButtonElement>("beginRally").disabled = true; rallyRound(performance.now()); $<HTMLButtonElement>("markRally").focus({ preventScroll: true }); }
  function recordRally(t: number, missed = false) { if (!rally.running || rally.phase !== "travel")
    return; const err = missed ? rally.duration : Math.abs(t - rally.start - rally.duration * rally.target); const score = missed ? 0 : Math.round(clamp(1 - err / 500) * 100); rally.results.push(score); rally.lastError = missed ? null : Math.round(err); rally.phase = "result"; rally.start = t; $("markRally").setAttribute("aria-disabled", "true"); $("rallyStatus").textContent = missed ? "Missed the impact." : (score + " / 100 \u00B7 " + Math.round(err) + " ms from the impact."); if (rally.attempt === 3) {
    rally.running = false;
    const avg = Math.round(rally.results.reduce((a, b) => a + b, 0) / 3);
    $("rallyStatus").textContent += "  Final score: " + avg + " / 100.";
    $<HTMLButtonElement>("beginRally").disabled = false;
    $<HTMLButtonElement>("beginRally").textContent = "Play again";
  } }
  function drawRally(t: number) {
    const [w, h, c] = labBG($<HTMLCanvasElement>("rallyCanvas"));
    let progress = 0;
    if (rally.running && rally.phase === "travel") {
      progress = clamp((t - rally.start) / rally.duration);
      if (progress >= 1)
        recordRally(t, true);
    }
    else if (rally.running && rally.phase === "result") {
      progress = rally.target;
      if (t - rally.start > 1000)
        rallyRound(t);
    }
    else
      progress = staticMode ? 0.35 : ((t * 0.00032) % 1);
    const left = w * 0.07;
    const right = w * 0.93;
    const base = h * 0.72;
    const arc = h * 0.43;
    const target = left + (right - left) * rally.target;
    const x = left + (right - left) * progress;
    const y = base - Math.sin(progress * Math.PI) * arc;
    c.strokeStyle = "#8da7e0";
    c.lineWidth = 1;
    c.strokeRect(left, h * 0.16, right - left, h * 0.7);
    path(c, [[w * 0.5, h * 0.16], [w * 0.5, h * 0.86]]);
    c.stroke();
    c.setLineDash([5, 7]);
    c.strokeStyle = "#98b5ff90";
    c.beginPath();
    for (let i = 0; i <= 60; i++) {
      const u = i / 60;
      const xx = left + (right - left) * u;
      const yy = base - Math.sin(u * Math.PI) * arc;
      if (i)
        c.lineTo(xx, yy);
      else
        c.moveTo(xx, yy);
    }
    c.stroke();
    c.setLineDash([]);
    c.strokeStyle = "#dce8ff";
    c.lineWidth = 2;
    path(c, [[target, h * 0.14], [target, h * 0.86]]);
    c.stroke();
    c.fillStyle = "#dce8ff";
    c.font = "12px sans-serif";
    c.fillText("IMPACT", Math.min(w - 60, target - 22), 13);
    c.fillStyle = "#ffd66e";
    c.shadowColor = "#fdc651";
    c.shadowBlur = 13;
    c.beginPath();
    c.arc(x, y, Math.max(5, w * 0.013), 0, 7);
    c.fill();
    c.shadowBlur = 0;
  }
  function scrollUpdate() {
    scrollPending = false;
    const y = window.scrollY;
    const max = Math.max(1, document.documentElement.scrollHeight - innerHeight);
    $("header").classList.toggle("scrolled", y > 30);
    if (staticMode) {
      bridgeWords.forEach(word => word.classList.add("lit"));
      return;
    }

    const heroHeight = hero.offsetHeight;
    const bridgeBounds = bridge.getBoundingClientRect();
    const sceneBounds = scenes.map(scene => scene.getBoundingClientRect());
    const lit = Math.ceil(clamp((innerHeight - bridgeBounds.top) / Math.max(100, bridgeBounds.height + 100)) * bridgeWords.length);
    root.style.setProperty("--scroll", clamp(y / max).toFixed(4));
    hero.style.setProperty("--p", clamp(y / Math.max(1, heroHeight)).toFixed(3));
    scenes.forEach((scene, index) => {
      const { top, height } = sceneBounds[index];
      if (top > innerHeight || top + height < 0) return;
      scene.style.setProperty("--p", clamp((innerHeight - top) / (innerHeight + height)).toFixed(3));
      scene.style.setProperty("--reveal", smooth((innerHeight - top) / Math.max(1, height * 0.6)).toFixed(3));
    });
    bridgeWords.forEach((word, index) => word.classList.toggle("lit", index < lit));
  }
  function scheduleScroll() { if (scrollPending)
    return; scrollPending = true; scrollFrame = requestAnimationFrame(scrollUpdate); }
  function tape(t: number) { for (let i = 1; i <= 2; i++) {
    const el = $("tape" + i);
    if (!visibleMotion.has(el))
      continue;
    const w = (el.firstElementChild as HTMLElement).offsetWidth;
    if (!w)
      continue;
    const delta = (t * (i === 1 ? 0.047 : 0.034) + window.scrollY * 0.17) % w;
    el.style.transform = "translateX(" + (i === 1 ? -delta : delta - w) + "px)";
  } }
  function drawAll(t: number, force = false) { if (force || visibleMotion.has(lens))
    heroMotion(t); scenes.forEach(s => { if (force || visibleMotion.has(s))
    sceneMotion(s, t); }); if (force || visibleMotion.has($<HTMLCanvasElement>("roomLabCanvas")))
    drawRoom(t); if (force || visibleMotion.has($<HTMLCanvasElement>("signalLabCanvas")))
    drawSignal(t); if (force || visibleMotion.has($<HTMLCanvasElement>("rallyCanvas")))
    drawRally(t); if (!staticMode)
    tape(t); }
  function tick(t = performance.now()) {
    raf = 0;
    if (document.hidden) return;
    if (openingActive) {
      drawFilm(t);
    } else if (!staticMode && t - last > 27) {
      drawAll(t);
      last = t;
    }
    wake();
  }
  function setMotion(v: boolean) { staticMode = v; document.documentElement.classList.toggle("story-static", v); $("replay").toggleAttribute("disabled", v); $("motion").textContent = v ? "Enable animation" : "Reduce motion"; $("motion").setAttribute("aria-pressed", String(v)); if (v) {
    finishOpening();
    if (raf)
      cancelAnimationFrame(raf);
    raf = 0;
    if (rally.running) {
      rally.running = false;
      $<HTMLButtonElement>("beginRally").disabled = false;
      $("markRally").setAttribute("aria-disabled", "true");
      $("rallyStatus").textContent = "Animation reduced. Enable animation to play.";
    }
    drawAll(performance.now(), true);
  }
  else if (!raf)
    raf = requestAnimationFrame(tick); scrollUpdate(); }
  $("skipIntro").addEventListener("click", finishOpening, { signal: events.signal });
  $<HTMLButtonElement>("replay").addEventListener("click", () => { if (staticMode)
    return; window.scrollTo({ top: 0, behavior: "instant" }); clearTimeout(introTimer); showOpening(); openingActive = true; start = performance.now(); if (!raf)
    raf = requestAnimationFrame(tick); }, { signal: events.signal });
  $("motion").addEventListener("click", () => setMotion(!staticMode), { signal: events.signal });
  reduced.addEventListener("change", () => setMotion(reduced.matches), { signal: events.signal });
  $("scanBtn").addEventListener("click", () => setRoom(0), { signal: events.signal });
  $("saveBtn").addEventListener("click", () => setRoom(1), { signal: events.signal });
  $("placeBtn").addEventListener("click", () => setRoom(2), { signal: events.signal });
  $<HTMLButtonElement>("dropBtn").addEventListener("click", () => setSignal(false), { signal: events.signal });
  $<HTMLButtonElement>("reconnectBtn").addEventListener("click", () => setSignal(true), { signal: events.signal });
  $<HTMLButtonElement>("beginRally").addEventListener("click", startRally, { signal: events.signal });
  $<HTMLButtonElement>("markRally").addEventListener("click", () => recordRally(performance.now()), { signal: events.signal });
  window.addEventListener("keydown", e => { if (e.key === "Escape")
    finishOpening(); if (e.code === "Space" && rally.running && rally.phase === "travel" && document.activeElement === $<HTMLButtonElement>("markRally")) {
    e.preventDefault();
    recordRally(performance.now());
  } }, { signal: events.signal });
  window.addEventListener("pointermove", e => { mx = e.clientX / innerWidth; }, { passive: true, signal: events.signal });
  window.addEventListener("scroll", scheduleScroll, { passive: true, signal: events.signal });
  window.addEventListener("resize", () => {
    scheduleScroll();
    if (staticMode)
      drawAll(performance.now(), true);
  }, { signal: events.signal });
  window.addEventListener("hashchange", finishOpening, { signal: events.signal });
  document.addEventListener("visibilitychange", wake, { signal: events.signal });
  function showOpening() {
    opening.hidden = false;
    opening.inert = false;
    opening.classList.remove("done");
    root.querySelectorAll<HTMLElement>(":scope > :not(.opening)").forEach(element => { element.inert = true; });
    $("skipIntro").focus({ preventScroll: true });
  }
  let seen = false;
  try {
    seen = sessionStorage.getItem("anas-story-intro") === "yes";
  }
  catch { /* Browser storage may be unavailable. */ }
  openingActive = intro && !seen && !staticMode && (!location.hash || location.hash === "#home");
  if (openingActive)
    showOpening();
  [lens, ...scenes, $("roomLabCanvas"), $("signalLabCanvas"), $("rallyCanvas"), $("tape1"), $("tape2"), $("contact")].forEach(element => observer.observe(element));
  setSignal(true);
  setRoom(0);
  scrollUpdate();
  drawAll(performance.now(), true);
  if (staticMode)
    setMotion(true);
  else
    wake();
  return () => {
    events.abort();
    observer.disconnect();
    cancelAnimationFrame(raf);
    cancelAnimationFrame(scrollFrame);
    clearTimeout(introTimer);
    document.documentElement.classList.remove("story-static");
  };
}
