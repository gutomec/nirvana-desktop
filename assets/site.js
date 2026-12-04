// The page's behaviour: the download buttons point at the visitor's system and
// at the newest release, and, for people who have not asked their system for
// less motion, the page moves. Every continuous loop sleeps off screen, with
// the tab hidden and while the page is paused; smoothing depends on time, not
// on frames; each animated property has one writer.
(() => {
  "use strict";
  const { release, events, text } = JSON.parse(document.getElementById("release").textContent);
  const root = document.documentElement;
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const fine = matchMedia("(hover: hover) and (pointer: fine)").matches;
  const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));
  /** Moves `current` toward `target`, covering 1 - e^(-dt/tau) of the way: the same on 60 Hz and 120 Hz screens. */
  const smooth = (current, target, dt, tau) => current + (target - current) * (1 - Math.exp(-dt / tau));
  let still = false;

  /* ---------- Downloads ---------- */
  const mb = n => `${Math.round(n / 1048576)} MB`;
  const fill = (s, v) => s.replace(/\{(\w+)\}/g, (_, k) => v[k] ?? "");
  const META = { mac: "metaMac", win: "metaWin", linux: "metaLinux" };
  const ua = navigator.userAgent || "";
  const platform = (navigator.userAgentData && navigator.userAgentData.platform) || navigator.platform || "";
  const phone = /Android|iPhone|iPad|iPod/i.test(ua) || (/Mac/i.test(platform) && navigator.maxTouchPoints > 1);
  const os = phone ? null : /Win/i.test(platform) ? "win" : /Mac/i.test(platform) ? "mac" : /Linux|X11/i.test(platform) ? "linux" : null;

  function apply(r) {
    for (const key of Object.keys(META)) {
      const link = document.querySelector(`[data-dl="${key}"]`);
      if (!link) continue;
      link.href = r[key].url;
      link.textContent = fill(text.button, { ext: r[key].name.slice(r[key].name.lastIndexOf(".")), size: mb(r[key].size) });
    }
    for (const v of document.querySelectorAll(".v")) v.textContent = r.version;
    const meta = document.getElementById("get-meta");
    if (!os) {
      meta.textContent = fill(text.metaAny, { version: r.version });
      return;
    }
    for (const id of ["get", "get-again"]) {
      const button = document.getElementById(id);
      button.href = r[os].url;
      button.textContent = text[os];
    }
    meta.textContent = fill(text[META[os]], { version: r.version, size: mb(r[os].size) });
    document.getElementById(`get-${os}`).classList.add("is-yours");
  }

  apply(release);

  // The same files build.ts picks: the Apple silicon disk image, the Windows installer, the AppImage.
  fetch("https://api.github.com/repos/gutomec/nirvana-desktop/releases/latest", { headers: { accept: "application/vnd.github+json" } })
    .then(response => (response.ok ? response.json() : null))
    .then(latest => {
      if (!latest || !Array.isArray(latest.assets)) return;
      const pick = pattern => {
        const asset = latest.assets.find(a => pattern.test(a.name));
        return asset && { url: asset.browser_download_url, size: asset.size, name: asset.name };
      };
      const newer = { version: String(latest.tag_name).replace(/^v/, ""), mac: pick(/-arm64\.dmg$/), win: pick(/Setup.*\.exe$/), linux: pick(/\.AppImage$/) };
      if (newer.mac && newer.win && newer.linux && newer.version !== release.version) apply(newer);
    })
    .catch(() => {});

  // Chromium browsers can tell an Intel Mac apart; the app needs Apple silicon.
  if (os === "mac" && navigator.userAgentData && navigator.userAgentData.getHighEntropyValues) {
    navigator.userAgentData
      .getHighEntropyValues(["architecture"])
      .then(v => {
        if (v.architecture === "x86") document.getElementById("get-intel").hidden = false;
      })
      .catch(() => {});
  }

  /* ---------- A loop that runs only while needed ---------- */
  /** Calls tick(dt, seconds) each frame while it returns true; wake() starts it again. */
  function loop(tick) {
    let running = false;
    let last = 0;
    const step = now => {
      const dt = Math.min(0.1, (now - last) / 1000);
      last = now;
      if (!document.hidden && tick(dt, now / 1000)) requestAnimationFrame(step);
      else running = false;
    };
    return {
      wake() {
        if (running) return;
        running = true;
        last = performance.now();
        requestAnimationFrame(step);
      },
    };
  }
  /** Keeps `flag.on` true while the element is on screen, and calls back when it changes. */
  function watch(element, flag, changed, margin = "120px") {
    new IntersectionObserver(([entry]) => {
      flag.on = entry.isIntersecting;
      changed && changed();
    }, { rootMargin: margin }).observe(element);
  }

  /* ---------- The engine's ring: drawn even without motion, as one still frame ---------- */
  const core = document.getElementById("core");
  const coreView = { on: false };
  let coreLoop = null;
  if (core) {
    const canvas = core.querySelector("canvas");
    const ctx = canvas.getContext("2d");
    const ring = core.querySelector(".core-ring");
    const tilt = 1.05;
    const low = (navigator.hardwareConcurrency || 8) <= 4 || (navigator.connection && navigator.connection.saveData);
    const hex = c => [parseInt(c.slice(1, 3), 16), parseInt(c.slice(3, 5), 16), parseInt(c.slice(5, 7), 16)];
    let W = 0, H = 0, cx = 0, cy = 0, Ro = 0, r = 0, R = 0, kx = 0, ky = 0;
    let dots = [];
    let paths = [];
    const flashes = [];

    function build(count) {
      const U = count === "low" ? 60 : count === "mid" ? 74 : 96;
      const V = count === "low" ? 15 : count === "mid" ? 18 : 22;
      let seed = 7;
      const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
      dots = [];
      for (let i = 0; i < U; i++) for (let j = 0; j < V; j++) dots.push({ u: ((i + rand() * 0.6) / U) * Math.PI * 2, v: ((j + rand() * 0.6) / V) * Math.PI * 2 });
    }

    function measure() {
      const box = core.getBoundingClientRect();
      W = box.width;
      H = box.height;
      const scale = Math.max(0.5, Math.min(devicePixelRatio || 1, 2, Math.sqrt(4e6 / Math.max(1, W * H))));
      canvas.width = Math.round(W * scale);
      canvas.height = Math.round(H * scale);
      ctx.setTransform(scale, 0, 0, scale, 0, 0);
      const rb = ring.getBoundingClientRect();
      cx = rb.left - box.left + rb.width / 2;
      cy = rb.top - box.top + rb.height / 2;
      Ro = Math.min(rb.width * 0.46, rb.height * 0.55);
      r = Ro * 0.26;
      R = Ro - r;
      kx = Ro * 0.94;
      ky = (Ro * Math.cos(tilt) + r * Math.sin(tilt)) * 0.94;
      build(low ? "low" : W < 760 ? "mid" : "full");
      paths = [];
      // Each wire leaves the side of its label that faces the ring and meets the rim at its own point,
      // fanned across the arc on that side; on phones the labels sit above and below the ring.
      const label = (li, out, i, n) => {
        const b = li.getBoundingClientRect();
        const left = b.left - box.left, right = b.right - box.left, top = b.top - box.top, bottom = b.bottom - box.top;
        const share = (i + 0.5) / n - 0.5;
        let ax, ay, theta;
        if (right <= rb.left - box.left + 4) { ax = right; ay = (top + bottom) / 2; theta = Math.PI - share * 1.1; }
        else if (left >= rb.right - box.left - 4) { ax = left; ay = (top + bottom) / 2; theta = share * 1.0; }
        else {
          // Above or below the ring: one thread per label, side by side along the group's edge, in order.
          const g = li.parentElement.getBoundingClientRect();
          ax = g.left - box.left + (i + 0.5) / n * g.width;
          if (bottom <= cy) { ay = g.bottom - box.top; theta = -Math.PI / 2 + share * 1.3; }
          else { ay = g.top - box.top; theta = Math.PI / 2 - share * 1.3; }
        }
        theta = Math.atan2(Math.sin(theta), Math.cos(theta));
        const bx = cx + Math.cos(theta) * kx;
        const by = cy + Math.sin(theta) * ky;
        const across = Math.abs(bx - ax) > Math.abs(by - ay);
        const c1 = across ? { x: ax + (bx - ax) * 0.55, y: ay } : { x: ax, y: ay + (by - ay) * 0.55 };
        const c2 = { x: bx + Math.cos(theta) * Ro * 0.35, y: by + Math.sin(theta) * Ro * 0.22 };
        const colour = hex(getComputedStyle(li).getPropertyValue("--c").trim() || "#b3a9ff");
        // Points run from the label into the ring, or out of it to the label.
        paths.push(out ? { out, theta, colour, p: [{ x: bx, y: by }, c2, c1, { x: ax, y: ay }], last: [] } : { out, theta, colour, p: [{ x: ax, y: ay }, c1, c2, { x: bx, y: by }], last: [] });
      };
      const ins = core.querySelectorAll(".core-in li");
      const outs = core.querySelectorAll(".core-out li");
      ins.forEach((li, i) => label(li, false, i, ins.length));
      outs.forEach((li, i) => label(li, true, i, outs.length));
    }

    const at = (p, t) => {
      const m = 1 - t;
      return {
        x: m * m * m * p[0].x + 3 * m * m * t * p[1].x + 3 * m * t * t * p[2].x + t * t * t * p[3].x,
        y: m * m * m * p[0].y + 3 * m * m * t * p[1].y + 3 * m * t * t * p[2].y + t * t * t * p[3].y,
      };
    };

    function draw(time) {
      ctx.clearRect(0, 0, W, H);
      // The wires and what travels on them.
      for (const path of paths) {
        const [c0, c1, c2, c3] = path.p;
        const [cr, cg, cb] = path.colour;
        ctx.strokeStyle = `rgba(${cr},${cg},${cb},.26)`;
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.moveTo(c0.x, c0.y);
        ctx.bezierCurveTo(c1.x, c1.y, c2.x, c2.y, c3.x, c3.y);
        ctx.stroke();
        for (let k = 0; k < 3; k++) {
          const phase = (time * 0.24 + k / 3 + path.theta * 0.1) % 1;
          const previous = path.last[k];
          path.last[k] = phase;
          if (previous !== undefined && phase < previous) flashes.push({ theta: path.theta, colour: path.colour, born: time });
          const q = at(path.p, phase);
          ctx.fillStyle = `rgba(${cr},${cg},${cb},.16)`;
          ctx.beginPath();
          ctx.arc(q.x, q.y, 6, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = `rgba(${cr},${cg},${cb},.95)`;
          ctx.beginPath();
          ctx.arc(q.x, q.y, 2.2, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      while (flashes.length && time - flashes[0].born > 1.2) flashes.shift();
      // The ring: a torus turned toward the viewer, each point lit by its depth and by what just arrived.
      const spin = time * 0.16;
      const t = tilt + Math.sin(time * 0.4) * 0.05;
      const ct = Math.cos(t), st = Math.sin(t), f = Ro * 5;
      const buckets = Array.from({ length: 8 }, () => []);
      const lit = [];
      for (const d of dots) {
        const u = d.u + spin;
        const ring = R + r * Math.cos(d.v);
        const x0 = ring * Math.cos(u), y0 = ring * Math.sin(u), z0 = r * Math.sin(d.v);
        const y1 = y0 * ct - z0 * st, z1 = y0 * st + z0 * ct;
        const s = f / (f + z1);
        const sx = cx + x0 * s, sy = cy + y1 * s;
        const near = 1 - (z1 / Ro + 1) / 2;
        let boost = 0, colour = null;
        if (flashes.length) {
          const ex = (sx - cx) / kx, ey = (sy - cy) / ky;
          const phi = Math.atan2(ey, ex);
          const rim = Math.exp(-((1 - Math.hypot(ex, ey)) ** 2) / 0.06);
          for (const fl of flashes) {
            const age = time - fl.born;
            let gap = Math.abs(phi - fl.theta);
            if (gap > Math.PI) gap = Math.PI * 2 - gap;
            const front = gap - age * 1.6;
            const b = (1 - age / 1.2) * rim * Math.exp(-(front * front) / 0.035);
            if (b > boost) { boost = b; colour = fl.colour; }
          }
        }
        if (boost > 0.08) lit.push([sx, sy, near, boost, colour]);
        else buckets[Math.min(7, Math.floor(near * 8))].push(sx, sy);
      }
      buckets.forEach((list, i) => {
        const near = (i + 0.5) / 8;
        ctx.fillStyle = `rgba(179,169,255,${(0.16 + near * 0.72).toFixed(2)})`;
        const size = 0.9 + near * 1.5;
        for (let k = 0; k < list.length; k += 2) ctx.fillRect(list[k], list[k + 1], size, size);
      });
      for (const [sx, sy, near, boost, [cr, cg, cb]] of lit) {
        ctx.fillStyle = `rgba(${cr},${cg},${cb},${Math.min(1, 0.35 + boost).toFixed(2)})`;
        const size = 1.2 + near * 1.5 + boost * 1.6;
        ctx.fillRect(sx, sy, size, size);
      }
      // Bristles where each wire meets the ring.
      for (const path of paths) {
        const [cr, cg, cb] = path.colour;
        const end = path.out ? path.p[0] : path.p[3];
        ctx.strokeStyle = `rgba(${cr},${cg},${cb},.55)`;
        ctx.lineWidth = 1;
        ctx.beginPath();
        for (let k = 0; k < 7; k++) {
          const a = path.theta + (k - 3) * 0.07;
          const len = Ro * (0.05 + 0.07 * (0.5 + 0.5 * Math.sin(time * 3 + k * 1.7 + path.theta * 5)));
          ctx.moveTo(end.x + Math.cos(a) * 2, end.y + Math.sin(a) * 2);
          ctx.lineTo(end.x + Math.cos(a) * (2 + len), end.y + Math.sin(a) * (2 + len));
        }
        ctx.stroke();
      }
    }

    const still1 = () => draw(2.6);
    new ResizeObserver(() => {
      measure();
      if (reduce || still || !coreView.on) still1();
    }).observe(core);
    document.fonts && document.fonts.ready.then(() => {
      measure();
      still1();
    });
    if (!reduce) {
      let clock = 0;
      coreLoop = loop(dt => {
        if (still || !coreView.on) return false;
        clock += dt;
        draw(clock + 2.6);
        return true;
      });
      watch(core, coreView, () => coreView.on && coreLoop.wake(), "80px");
    }
  }

  if (reduce) return;
  root.classList.add("motion");

  /* ---------- Reveals, once each ---------- */
  const seen = new IntersectionObserver(
    entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add("in");
        seen.unobserve(entry.target);
      }
    },
    { rootMargin: "0px 0px -10% 0px", threshold: 0.15 },
  );
  document.querySelectorAll("[data-reveal]").forEach(el => seen.observe(el));
  const route = document.getElementById("route");
  new IntersectionObserver(
    ([entry], observer) => {
      if (!entry.isIntersecting) return;
      route.classList.add("in");
      observer.disconnect();
    },
    { threshold: 0.35 },
  ).observe(route);

  /* ---------- Scroll: reading progress, the nav, the lit track ---------- */
  const nav = document.querySelector(".nav");
  const bar = nav.querySelector(".progress");
  const wrap = document.querySelector(".steps-wrap");
  const track = wrap.querySelector(".track");
  const trackFill = wrap.querySelector(".track-fill");
  const steps = [...wrap.querySelectorAll(".step")];
  let maxScroll = 1, vh = innerHeight, wrapTop = 0, dotY = [];
  let lastY = scrollY, ticking = false;

  // Geometry is read here, on load and on resize, never while scrolling.
  function measurePage() {
    maxScroll = Math.max(1, root.scrollHeight - innerHeight);
    vh = innerHeight;
    wrapTop = wrap.getBoundingClientRect().top + scrollY;
    dotY = steps.map(step => step.offsetTop + 15);
    track.style.setProperty("--t0", `${dotY[0]}px`);
    track.style.setProperty("--len", `${dotY[dotY.length - 1] - dotY[0]}px`);
    frame();
  }
  function frame() {
    ticking = false;
    const y = scrollY;
    bar.style.scale = `${clamp(y / maxScroll, 0, 1)} 1`;
    if (y > lastY + 6 && y > 480 && !nav.contains(document.activeElement)) nav.classList.add("away");
    else if (y < lastY - 6 || y < 80) nav.classList.remove("away");
    lastY = y;
    const mark = y + vh * 0.62 - wrapTop;
    const span = dotY[dotY.length - 1] - dotY[0];
    trackFill.style.scale = `1 ${span > 0 ? clamp((mark - dotY[0]) / span, 0, 1) : 0}`;
    steps.forEach((step, i) => step.classList.toggle("lit", mark >= dotY[i]));
  }
  addEventListener("scroll", () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(frame);
  }, { passive: true });
  nav.addEventListener("focusin", () => nav.classList.remove("away"));
  new ResizeObserver(measurePage).observe(document.body);
  document.fonts && document.fonts.ready.then(measurePage);
  addEventListener("load", measurePage);

  /* ---------- The run's log, replayed over the hero ---------- */
  const hero = document.getElementById("window");
  const heroView = { on: true };
  const list = document.getElementById("events");
  const state = document.getElementById("events-state");
  let next = 0;
  function row([time, colour, what, detail]) {
    const li = document.createElement("li");
    li.className = "new";
    const stamp = document.createElement("time");
    stamp.textContent = time;
    const chip = document.createElement("span");
    chip.className = `chip chip-${colour}`;
    chip.textContent = what;
    li.append(stamp, chip);
    if (detail) {
      const more = document.createElement("span");
      more.className = "what";
      more.textContent = detail;
      li.append(more);
    }
    return li;
  }
  function setState(i) {
    const waiting = events[i] && events[i][2] === "Waiting for you";
    const done = i === events.length - 1;
    state.className = `chip ${done ? "chip-green" : "chip-amber"}`;
    state.textContent = done ? "delivered" : "waiting for you";
    state.style.opacity = waiting || done ? "1" : "0";
  }
  function replay() {
    if (still || !heroView.on || document.hidden) return setTimeout(replay, 700);
    if (next === 0) list.replaceChildren();
    list.prepend(row(events[next]));
    while (list.children.length > 4) list.lastElementChild.remove();
    setState(next);
    const pause = next === events.length - 1 ? 3600 : events[next][2] === "Waiting for you" ? 2200 : 1250;
    next = (next + 1) % events.length;
    setTimeout(replay, pause);
  }
  if (list && state) {
    state.style.opacity = "0";
    setTimeout(replay, 1900);
  }

  /* ---------- Pointer: the window's tilt, the mascot's gaze, the magnets, the light ---------- */
  const art = document.getElementById("closing-art");
  const mascot = art && art.querySelector(".closing-mascot");
  const closingView = { on: false };
  if (mascot) {
    mascot.addEventListener("click", () => {
      mascot.classList.remove("jump");
      void mascot.offsetWidth;
      mascot.classList.add("jump");
    });
    mascot.addEventListener("animationend", event => event.animationName === "jump" && mascot.classList.remove("jump"));
  }
  if (fine) {
    let px = innerWidth / 2, py = innerHeight / 2;
    const tilt = { x: 0, y: 0 };
    let gaze = 0;
    const pointer = loop(dt => {
      let busy = false;
      if (heroView.on) {
        const tx = ((py / innerHeight) - 0.5) * -5;
        const ty = ((px / innerWidth) - 0.5) * 7;
        tilt.x = smooth(tilt.x, still ? 0 : tx, dt, 0.16);
        tilt.y = smooth(tilt.y, still ? 0 : ty, dt, 0.16);
        hero.style.transform = `perspective(1800px) rotateX(${tilt.x.toFixed(3)}deg) rotateY(${tilt.y.toFixed(3)}deg)`;
        busy = Math.abs(tilt.x - tx) > 0.01 || Math.abs(tilt.y - ty) > 0.01;
      }
      if (closingView.on && art) {
        const box = art.getBoundingClientRect();
        const target = still ? 0 : clamp(((px - (box.left + box.width / 2)) / innerWidth) * 40, -12, 12);
        gaze = smooth(gaze, target, dt, 0.2);
        art.style.rotate = `${gaze.toFixed(2)}deg`;
        busy = busy || Math.abs(gaze - target) > 0.02;
      }
      return busy;
    });
    addEventListener("pointermove", event => {
      px = event.clientX;
      py = event.clientY;
      pointer.wake();
    }, { passive: true });
    watch(hero, heroView);
    if (art) watch(art, closingView);

    for (const button of document.querySelectorAll(".magnet")) {
      button.addEventListener("pointermove", event => {
        const b = button.getBoundingClientRect();
        const dx = clamp((event.clientX - (b.left + b.width / 2)) * 0.25, -8, 8);
        const dy = clamp((event.clientY - (b.top + b.height / 2)) * 0.35, -6, 6);
        button.style.translate = `${dx.toFixed(1)}px ${dy.toFixed(1)}px`;
      });
      button.addEventListener("pointerleave", () => (button.style.translate = "0 0"));
    }
    for (const panel of document.querySelectorAll(".glow, .os")) {
      panel.addEventListener("pointermove", event => {
        const b = panel.getBoundingClientRect();
        panel.style.setProperty("--mx", `${event.clientX - b.left}px`);
        panel.style.setProperty("--my", `${event.clientY - b.top}px`);
      });
    }
  } else {
    watch(hero, heroView);
  }

  /* ---------- Pause ---------- */
  const pause = document.getElementById("pause");
  pause.addEventListener("click", () => {
    still = !still;
    root.classList.toggle("still", still);
    pause.firstElementChild.textContent = still ? pause.dataset.play : pause.dataset.pause;
    if (!still && coreLoop && coreView.on) coreLoop.wake();
  });
  document.addEventListener("visibilitychange", () => !document.hidden && coreLoop && coreView.on && coreLoop.wake());
})();
