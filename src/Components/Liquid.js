import React from 'react';
import './Liquid.css';

// The curves extend beyond both edges so the surface can drift sideways.
const surfaces = {
  lagoon: 'M-100 42 C140 -34 198 110 421 56 S690 4 815 56 S1050 78 1100 30',
  berry: 'M-100 55 Q80 108 240 53 T505 37 C740 134 745 -42 1100 52',
  cobalt: 'M-100 36 C86 115 170 -21 315 38 S490 94 661 41 S957 98 1100 42',
  reef: 'M-100 68 C220 -56 340 139 588 54 S810 69 1100 45',
  violet: 'M-100 33 C180 1 115 112 374 57 S655 9 765 52 S997 82 1100 22',
};

export default function Liquid({ colour, children }) {
  const wave = surfaces[colour];
  return <div className={`ft-liquid ft-liquid-${colour}`}>
    <div className="ft-depth" aria-hidden="true">
      <div className="ft-surface">
        <svg viewBox="0 0 1000 100" preserveAspectRatio="none">
          <path d={wave + ' V110 H-100 Z'} fill="var(--surface)" />
          <path d={wave} fill="none" stroke="currentColor" strokeWidth="10" opacity=".22" />
          <path d={wave} fill="none" stroke="currentColor" strokeWidth="2" />
          <path d={wave} fill="none" stroke="white" strokeWidth="1.5" strokeDasharray="40 110 14 85" />
        </svg>
        <svg viewBox="0 0 1000 100" preserveAspectRatio="none">
          <path d={wave + ' V110 H-100 Z'} fill="var(--surface)" opacity=".52" />
          <path d={wave} fill="none" stroke="currentColor" opacity=".45" />
        </svg>
      </div>
      {[6, 9, 14, 29, 32, 55, 73, 75, 89, 94, 97].map((x, i) =>
        <i key={x} style={{ left: x + '%', top: (35 + i * 37 % 110) + 'px',
          width: (7 + i * 13 % 26) + 'px', animationDelay: -i * 1.7 + 's' }} />
      )}
    </div>
    {children}
  </div>;
}
