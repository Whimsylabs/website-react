import React, { useEffect, useRef } from 'react';

// Build a small density map. Where two drops meet their densities add,
// making the surface bulge, join and pinch off as they pass one another.
function draw(surface, field, seconds, scroll) {
  const { width, height, data } = surface;
  const unit = Math.min(width, height);
  field.fill(0);
  function drop(cx, cy, radius) {
    const reach = radius * 2;
    const left = Math.max(0, Math.floor(cx - reach));
    const right = Math.min(width, Math.ceil(cx + reach));
    const top = Math.max(0, Math.floor(cy - reach));
    const bottom = Math.min(height, Math.ceil(cy + reach));
    const scale = 1 / (reach * reach);
    for (let y = top; y < bottom; y++) {
      const row = 1 - (cy - y) ** 2 * scale;
      for (let x = left; x < right; x++) {
        const f = row - (cx - x) ** 2 * scale;
        if (f > 0) field[y * width + x] += f * f * f;
      }
    }
  }

  // A warm pool at either end, then rising and falling trails of wax.
  for (const side of [0, 1]) {
    const x = width * side;
    const phase = seconds * .19 + side * 4;
    drop(x, height * (.16 + .13 * Math.sin(phase)), unit * .2);
    drop(x, height * (.91 + .1 * Math.cos(phase)), unit * .23);
    for (let i = 0; i < 9; i++) {
      const travel = seconds * (.012 + .002 * (i % 4)) + scroll * .07;
      const progress = (travel + i * .382 + side * .19) % 1;
      const y = (i % 3 ? 1 - progress : progress) * (height + unit * .6) - unit * .3;
      const dx = .09 + .105 * Math.sin(phase + i * 2.7);
      drop(x + (side ? -1 : 1) * unit * dx, y, unit * (.035 + (i % 4) * .026));
    }
  }
  // Keep the centre quieter behind the text. Use the slope of the field
  // to light the liquid rim without a second canvas or blur filter.
  for (let y = 0; y < height; y++) {
    const hue = .5 + .5 * Math.sin(y / height * 5 + seconds * .08);
    for (let x = 0; x < width; x++) {
      const i = y * width + x;
      const f = field[i];
      if (f < .01) { data[i * 4 + 3] = 0; continue; }
      const right = x / width;
      const warm = right * (1 - hue) + (1 - right) * hue;
      const body = Math.min(1, Math.max(0, (f - .39) * 17));
      const light = Math.max(0, f - (field[i - width] ?? f)) * 18;
      const edge = Math.max(0, 1 - Math.abs(f - .46) * 7);
      const shine = edge * (24 + 95 * light);
      const fade = Math.min(1, Math.min(x, width - x) / (unit * .26));
      data[4*i] = 53 + 179 * warm + shine;
      data[4*i+1] = 66 + 90 * (1 - warm) + shine;
      data[4*i+2] = 255 - 42 * warm + shine;
      data[4*i+3] = (Math.min(.35, f) * 155 + body * 110 + edge * 30) * (1 - .77 * fade);
    }
  }
}

export default function LavaLamp({ paused }) {
  const canvas = useRef(null);
  const time = useRef(0);
  const scroll = useRef(0);
  useEffect(() => {
    const el = canvas.current;
    if (!window.IntersectionObserver) return;
    const ctx = el.getContext('2d');
    if (!ctx) return;
    const quiet = window.matchMedia('(prefers-reduced-motion: reduce)');
    let visible = false;
    let surface, field, frame, last;
    function paint(now) {
      const moving = !paused && !quiet.matches;
      if (moving) frame = requestAnimationFrame(paint);
      if (last !== undefined && now - last < 50) return;
      if (last !== undefined) time.current += Math.min(.1, (now - last) / 1000);
      last = now;
      if (moving) scroll.current = window.scrollY / window.innerHeight;
      draw(surface, field, time.current, scroll.current);
      ctx.putImageData(surface, 0, 0);
    }
    function refresh() {
      cancelAnimationFrame(frame);
      last = undefined;
      if (!visible || document.hidden) return;
      const scale = Math.min(1, 500 / Math.max(el.clientWidth, el.clientHeight));
      el.width = Math.max(1, Math.round(el.clientWidth * scale));
      el.height = Math.max(1, Math.round(el.clientHeight * scale));
      surface = ctx.createImageData(el.width, el.height);
      field = new Float32Array(el.width * el.height);
      paint(performance.now());
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      refresh();
    });
    observer.observe(el);
    window.addEventListener('resize', refresh);
    document.addEventListener('visibilitychange', refresh);
    quiet.addEventListener?.('change', refresh);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener('resize', refresh);
      document.removeEventListener('visibilitychange', refresh);
      quiet.removeEventListener?.('change', refresh);
    };
  }, [paused]);
  return <canvas ref={canvas} className="ft-lava" aria-hidden="true" />;
}
