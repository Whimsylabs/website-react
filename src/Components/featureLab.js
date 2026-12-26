// The original breakable beaker, scoped to the feature page bench.
const clamp = (n, lo, hi) => Math.max(lo, Math.min(hi, n));

function readVar(node, name, fallback) {
  const v = getComputedStyle(node).getPropertyValue(name).trim();
  return v || fallback;
}

/* ------------------------------------------------------------------------ */
/* 1. The droppable beaker                                                   */
/* ------------------------------------------------------------------------ */

export default function mountBench(root, report) {
  const cleanups = [];
  const host = root.querySelector("[data-feat-drop]");
  if (!host) return;

  const cv = host.querySelector("canvas");

  if (!cv) return;
  const ctx = cv.getContext("2d");
  if (!ctx) return;
  const dpr = Math.min(2, window.devicePixelRatio || 1);

  host.classList.add("is-live");

  let W = 0;
  let H = 0;
  let benchY = 0;

  // Beaker body: tapered glass, drawn about its centre
  const BK = { hw: 36, hwBot: 30, hh: 45, rim: 42 };

  const beaker = { x: 0, y: 0, vx: 0, vy: 0, tilt: 0, held: false, alive: true, scale: 1 };
  const burner = { x: 0 }; // a spirit burner on the bench; park the beaker over it
  let shards = [];
  let drops = [];
  let wisps = [];
  let boils = [];
  let flash = null;
  let heat = 0;
  let broken = 0;
  let exploded = 0;
  let respawn = 0;
  let t = 0;

  const build = () => {
    const fraction = W ? beaker.x / W : .38;
    W = host.clientWidth;
    H = host.clientHeight;
    if (!W || !H) return;
    cv.width = W * dpr;
    cv.height = H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    benchY = H - 30;
    burner.x = Math.round(W * 0.76);
    if (!beaker.held && beaker.alive) {
      beaker.x = clamp(W * fraction, BK.rim, W - BK.rim);
      beaker.y = benchY - BK.hh;
      beaker.vx = 0;
      beaker.vy = 0;
    }
  };

  const glassPath = () => {
    ctx.beginPath();
    ctx.moveTo(-BK.hw, -BK.hh);
    ctx.lineTo(-BK.hwBot - 1, BK.hh - 11);
    ctx.quadraticCurveTo(-BK.hwBot, BK.hh, -BK.hwBot + 11, BK.hh);
    ctx.lineTo(BK.hwBot - 11, BK.hh);
    ctx.quadraticCurveTo(BK.hwBot, BK.hh, BK.hwBot + 1, BK.hh - 11);
    ctx.lineTo(BK.hw, -BK.hh);
  };

  const burst = (shardCount, dropCount, power, colors) => {
    for (let i = 0; i < shardCount; i += 1) {
      shards.push({
        x: beaker.x + (Math.random() - 0.5) * 50,
        y: benchY - 6 - Math.random() * 40,
        vx: (Math.random() - 0.5) * 7 * power,
        vy: -(1 + Math.random() * 5) * power,
        rot: Math.random() * 6.28,
        vr: (Math.random() - 0.5) * 0.4,
        s: 5 + Math.random() * 9,
        life: 1,
      });
    }
    for (let i = 0; i < dropCount; i += 1) {
      drops.push({
        x: beaker.x + (Math.random() - 0.5) * 40,
        y: benchY - 8 - Math.random() * 30,
        vx: (Math.random() - 0.5) * 6 * power,
        vy: -(2 + Math.random() * 4.5) * power,
        r: 2 + Math.random() * 3.5,
        life: 1,
        color: colors[i % colors.length],
      });
    }
  };

  const shatter = () => {
    beaker.alive = false;
    respawn = 150;
    broken += 1;
    heat = 0;
    boils = [];
    wisps = [];
    burst(13, 12, 1, [readVar(host, "--lab-accent", "#0e8fc7")]);
    report(broken, exploded, false);
  };

  const explode = () => {
    beaker.alive = false;
    respawn = 175;
    exploded += 1;
    heat = 0;
    boils = [];
    wisps = [];
    flash = { x: beaker.x, y: benchY - 44, r: 12, a: 0.9 };
    burst(20, 18, 1.7, ["#e01b84", "#f59e0b", "#ffd77a"]);
    report(broken, exploded, true);
  };

  /* Pointer, grab anywhere on the beaker, throw with real velocity */
  let lastPX = null;
  let lastPY = null;

  const toLocal = (e) => {
    const r = host.getBoundingClientRect();
    return [e.clientX - r.left, e.clientY - r.top];
  };

  const down = (e) => {
    if (!beaker.alive) return;
    const [px, py] = toLocal(e);
    if (Math.abs(px - beaker.x) > 55 || Math.abs(py - beaker.y) > 62) return;
    beaker.held = true;
    host.classList.add("is-grabbing");
    host.setPointerCapture && host.setPointerCapture(e.pointerId);
    lastPX = px;
    lastPY = py;
  };

  const move = (e) => {
    if (!beaker.held) return;
    const [px, py] = toLocal(e);
    beaker.vx = beaker.vx * 0.5 + (px - lastPX) * 0.5;
    beaker.vy = beaker.vy * 0.5 + (py - lastPY) * 0.5;
    beaker.x = clamp(px, BK.rim, W - BK.rim);
    beaker.y = Math.min(py, benchY - BK.hh);
    lastPX = px;
    lastPY = py;
  };

  const up = () => {
    if (!beaker.held) return;
    beaker.held = false;
    host.classList.remove("is-grabbing");
  };

  host.addEventListener("pointerdown", down);
  host.addEventListener("pointermove", move);
  host.addEventListener("pointerup", up);
  host.addEventListener("pointercancel", up);
  window.addEventListener("resize", build);
  cleanups.push(() => {
    host.removeEventListener("pointerdown", down);
    host.removeEventListener("pointermove", move);
    host.removeEventListener("pointerup", up);
    host.removeEventListener("pointercancel", up);
    window.removeEventListener("resize", build);
    // A re-init under reduced motion must get the static fallback back
    host.classList.remove("is-live", "is-grabbing");
  });

  const step = () => {
    t += 1;

    if (beaker.alive && !beaker.held) {
      beaker.vy += 0.55;
      beaker.x += beaker.vx;
      beaker.y += beaker.vy;
      beaker.tilt = clamp(beaker.tilt + beaker.vx * 0.004, -0.3, 0.3);

      if (beaker.x < BK.rim) { beaker.x = BK.rim; beaker.vx *= -0.5; }
      if (beaker.x > W - BK.rim) { beaker.x = W - BK.rim; beaker.vx *= -0.5; }

      if (beaker.y + BK.hh >= benchY) {
        if (beaker.vy > 9) {
          shatter();
        } else {
          beaker.y = benchY - BK.hh;
          beaker.vy = 0;
          beaker.vx *= 0.55;
          beaker.tilt *= 0.8;
        }
      }
    }

    if (beaker.held) beaker.tilt = clamp(beaker.vx * 0.02, -0.35, 0.35);

    // Heat: the beaker cooks whenever it sits (or is held) over the flame
    const overFlame =
      beaker.alive &&
      Math.abs(beaker.x - burner.x) < 34 &&
      beaker.y + BK.hh > benchY - 64;
    if (overFlame) heat = Math.min(1, heat + 0.0062);
    else heat = Math.max(0, heat - 0.004);
    if (heat >= 1 && beaker.alive) explode();

    // Rolling boil, scaling with heat
    if (beaker.alive && heat > 0.15 && Math.random() < heat * 0.5) {
      boils.push({
        dx: (Math.random() - 0.5) * BK.hw * 1.5,
        dy: BK.hh - 4,
        r: 1 + Math.random() * (1.5 + heat * 2),
        vy: -(0.4 + Math.random() * 0.8 + heat),
      });
    }
    boils = boils.filter((b) => {
      b.dy += b.vy;
      return b.dy > 10 - heat * 4;
    });

    // Steam once it is properly cooking
    if (beaker.alive && heat > 0.45 && Math.random() < heat * 0.3) {
      wisps.push({
        x: beaker.x + (Math.random() - 0.5) * BK.hw * 1.6,
        y: beaker.y - BK.hh - 4,
        r: 2.5 + Math.random() * 4,
        vy: -(0.5 + Math.random() * 0.7),
        life: 1,
      });
    }
    wisps = wisps.filter((w) => {
      w.y += w.vy;
      w.r += 0.09;
      w.life -= 0.016;
      return w.life > 0;
    });

    if (flash) {
      flash.r += 7;
      flash.a *= 0.86;
      if (flash.a < 0.02) flash = null;
    }

    shards = shards.filter((s) => {
      s.vy += 0.4;
      s.x += s.vx;
      s.y += s.vy;
      s.rot += s.vr;
      if (s.y > benchY - 2) { s.y = benchY - 2; s.vy *= -0.3; s.vx *= 0.8; }
      s.life -= 0.011;
      return s.life > 0;
    });

    drops = drops.filter((d) => {
      d.vy += 0.45;
      d.x += d.vx;
      d.y += d.vy;
      if (d.y > benchY - 2) { d.y = benchY - 2; d.vy *= -0.25; d.vx *= 0.7; }
      d.life -= 0.014;
      return d.life > 0;
    });

    if (!beaker.alive) {
      respawn -= 1;
      if (respawn <= 0) {
        beaker.alive = true;
        beaker.scale = 0;
        beaker.x = W / 2;
        beaker.y = benchY - BK.hh;
        beaker.vx = 0;
        beaker.vy = 0;
        beaker.tilt = 0;
      }
    }

    if (beaker.alive && beaker.scale < 1) beaker.scale = Math.min(1, beaker.scale + 0.06);
  };

  const draw = () => {
    if (!W || !H) return;
    const ink = readVar(host, "--lab-ink", "#1f1968");
    const accent = readVar(host, "--lab-accent", "#0e8fc7");

    ctx.clearRect(0, 0, W, H);

    // Bench
    ctx.strokeStyle = ink;
    ctx.lineWidth = 3.5;
    ctx.beginPath();
    ctx.moveTo(10, benchY);
    ctx.lineTo(W - 10, benchY);
    ctx.stroke();

    // Spirit burner: dish on the bench, flame always lit and flickering
    ctx.fillStyle = ink;
    ctx.beginPath();
    ctx.roundRect
      ? ctx.roundRect(burner.x - 15, benchY - 9, 30, 9, 3)
      : ctx.rect(burner.x - 15, benchY - 9, 30, 9);
    ctx.fill();
    const flick = Math.sin(t * 0.31) * 3 + Math.sin(t * 0.13 + 2) * 2;
    const fh = 30 + flick + heat * 10;
    ctx.globalAlpha = 0.88;
    ctx.fillStyle = "#f59e0b";
    ctx.beginPath();
    ctx.moveTo(burner.x - 9, benchY - 9);
    ctx.quadraticCurveTo(burner.x - 10, benchY - 9 - fh * 0.55, burner.x + flick * 0.4, benchY - 9 - fh);
    ctx.quadraticCurveTo(burner.x + 10, benchY - 9 - fh * 0.55, burner.x + 9, benchY - 9);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = "#ffd77a";
    ctx.beginPath();
    ctx.moveTo(burner.x - 4.5, benchY - 9);
    ctx.quadraticCurveTo(burner.x - 5, benchY - 9 - fh * 0.32, burner.x + flick * 0.3, benchY - 9 - fh * 0.55);
    ctx.quadraticCurveTo(burner.x + 5, benchY - 9 - fh * 0.32, burner.x + 4.5, benchY - 9);
    ctx.closePath();
    ctx.fill();
    ctx.globalAlpha = 1;

    // Steam
    wisps.forEach((w) => {
      ctx.globalAlpha = w.life * 0.28;
      ctx.fillStyle = "#64748b";
      ctx.beginPath();
      ctx.arc(w.x, w.y, w.r, 0, Math.PI * 2);
      ctx.fill();
    });
    ctx.globalAlpha = 1;

    // Shards, glass reads as pale ink outlines
    shards.forEach((s) => {
      ctx.save();
      ctx.translate(s.x, s.y);
      ctx.rotate(s.rot);
      ctx.globalAlpha = s.life * 0.85;
      ctx.strokeStyle = ink;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(0, -s.s * 0.6);
      ctx.lineTo(s.s * 0.5, s.s * 0.4);
      ctx.lineTo(-s.s * 0.5, s.s * 0.3);
      ctx.closePath();
      ctx.stroke();
      ctx.restore();
    });

    // Spilled liquid
    drops.forEach((d) => {
      ctx.globalAlpha = d.life * 0.7;
      ctx.fillStyle = d.color || accent;
      ctx.beginPath();
      ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
      ctx.fill();
    });
    ctx.globalAlpha = 1;

    // The explosion's flash ring
    if (flash) {
      ctx.globalAlpha = flash.a;
      ctx.strokeStyle = "#e01b84";
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.arc(flash.x, flash.y, flash.r, 0, Math.PI * 2);
      ctx.stroke();
      ctx.fillStyle = "#ffffff";
      ctx.globalAlpha = flash.a * 0.55;
      ctx.beginPath();
      ctx.arc(flash.x, flash.y, flash.r * 0.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.globalAlpha = 1;
    }

    if (!beaker.alive) return;

    ctx.save();
    // The closer to boiling over, the harder it rattles
    const shake = heat > 0.3 ? (Math.random() - 0.5) * heat * 3.4 : 0;
    ctx.translate(beaker.x + shake, beaker.y + shake * 0.4);
    ctx.rotate(beaker.tilt);
    ctx.scale(beaker.scale, beaker.scale);

    // Liquid, clipped inside the glass, with a lazy slosh. Its colour runs
    // house-cyan to house-magenta as the compound overheats.
    ctx.save();
    glassPath();
    ctx.closePath();
    ctx.clip();
    const slosh = Math.sin(t * 0.06) * (2.5 + heat * 4) - beaker.tilt * 26;
    const hot = clamp(heat * 1.15, 0, 1);
    ctx.fillStyle = `rgb(${Math.round(14 + (224 - 14) * hot)}, ${Math.round(143 + (27 - 143) * hot)}, ${Math.round(199 + (132 - 199) * hot)})`;
    ctx.globalAlpha = 0.8;
    ctx.beginPath();
    ctx.moveTo(-BK.hw - 6, 8 + slosh);
    ctx.quadraticCurveTo(0, 8 - slosh, BK.hw + 6, 8 + slosh);
    ctx.lineTo(BK.hw + 6, BK.hh + 2);
    ctx.lineTo(-BK.hw - 6, BK.hh + 2);
    ctx.closePath();
    ctx.fill();

    // The boil, rising through the liquid
    ctx.fillStyle = "#ffffff";
    boils.forEach((b) => {
      ctx.globalAlpha = 0.55;
      ctx.beginPath();
      ctx.arc(b.dx, b.dy, b.r, 0, Math.PI * 2);
      ctx.fill();
    });
    ctx.globalAlpha = 1;
    ctx.restore();

    // Glass
    ctx.strokeStyle = ink;
    ctx.lineWidth = 4;
    ctx.lineJoin = "round";
    glassPath();
    ctx.stroke();

    // Rim
    ctx.lineCap = "round";
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(-BK.rim, -BK.hh);
    ctx.lineTo(BK.rim, -BK.hh);
    ctx.stroke();

    ctx.restore();
  };

  build();
  const play = event => {
    if (beaker.held) return;
    beaker.alive = true;
    beaker.scale = 1;
    beaker.vx = beaker.vy = beaker.tilt = heat = 0;
    const burn = event.detail === 'burn';
    beaker.x = burn ? burner.x : W * .38;
    beaker.y = burn ? benchY - BK.hh : BK.hh;
  };
  root.addEventListener('experiment', play);
  let frame;
  const tick = () => {
    step();
    draw();
    frame = requestAnimationFrame(tick);
  };
  const observer = new IntersectionObserver(([entry]) => {
    cancelAnimationFrame(frame);
    if (entry.isIntersecting) tick();
  });
  observer.observe(host);
  return () => {
    observer.disconnect();
    cancelAnimationFrame(frame);
    root.removeEventListener('experiment', play);
    cleanups.forEach(fn => fn());
  };
}
