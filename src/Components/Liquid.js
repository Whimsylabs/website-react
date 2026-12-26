import React, { useEffect, useRef } from 'react';
import { bubbleImages } from './BubbleContainer';
import './Liquid.css';

// The curves extend beyond both edges so the surface can drift sideways.
const surfaces = {
  dashboard: 'M-100 42 C140 -34 198 110 421 56 S690 4 815 56 S1050 78 1100 30',
  builder: 'M-100 55 Q80 108 240 53 T505 37 C740 134 745 -42 1100 52',
  practice: 'M-100 36 C86 115 170 -21 315 38 S490 94 661 41 S957 98 1100 42',
  tour: 'M-100 68 C220 -56 340 139 588 54 S810 69 1100 45',
  access: 'M-100 33 C180 1 115 112 374 57 S655 9 765 52 S997 82 1100 22',
};

// Each bubble's origin is a point on the foreground curve. Both move in
// the same coordinate system, so resizing and sloshing need no new samples.
const stops = [.08, .14, .24, .36, .48, .61, .72, .83, .9, .94];

function Surface({ wave }) {
  const surface = useRef(null);
  const edge = useRef(null);

  useEffect(() => {
    const host = surface.current;
    const path = edge.current;
    if (!path.getTotalLength) return;
    let placed = false;
    function activate(visible) {
      if (visible && !placed) {
        const length = path.getTotalLength();
        const points = stops.map(stop => path.getPointAtLength(length * stop));
        host.querySelectorAll('.ft-fizz').forEach((bubble, i) => {
          bubble.style.left = points[i].x / 10 + '%';
          bubble.style.top = points[i].y + '%';
        });
        placed = true;
      }
      host.classList.toggle('ft-visible', visible);
    }
    if (!window.IntersectionObserver) {
      activate(true);
      return;
    }
    const observer = new IntersectionObserver(([entry]) => activate(entry.isIntersecting));
    observer.observe(host);
    return () => observer.disconnect();
  }, [wave]);

  return <div ref={surface} className="ft-surface">
    <svg className="ft-back" viewBox="0 0 1000 100" preserveAspectRatio="none">
      <path d={wave + ' V110 H-100 Z'} fill="var(--surface)" opacity=".52" />
      <path d={wave} fill="none" stroke="currentColor" opacity=".45" />
    </svg>
    <div className="ft-front">
      <svg viewBox="0 0 1000 100" preserveAspectRatio="none">
        <path d={wave + ' V110 H-100 Z'} fill="var(--surface)" />
        <path d={wave} fill="none" stroke="currentColor" strokeWidth="10" opacity=".22" />
        <path ref={edge} d={wave} fill="none" stroke="currentColor" strokeWidth="2" />
        <path d={wave} fill="none" stroke="white" strokeWidth="1.5" strokeDasharray="40 110 14 85" />
      </svg>
      {stops.map((stop, i) => (
        <span key={stop} className="ft-fizz" style={{
          '--art': `url(${bubbleImages[i % bubbleImages.length]})`,
          '--phase': -(i * 2.37 + .5) + 's',
          '--period': (5 + i % 4 * .65) + 's',
        }} />
      ))}
    </div>
  </div>;
}

export default function Liquid({ section, children }) {
  const wave = surfaces[section];
  return <div className={`ft-liquid ft-liquid-${section} ${['dashboard', 'practice', 'access'].includes(section) ? 'ft-paper' : 'ft-ink'}`}>
    <div className="ft-depth" aria-hidden="true">
      <Surface wave={wave} />
    </div>
    {children}
  </div>;
}
