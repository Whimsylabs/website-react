import React from 'react';
import { BubbleStrip } from './BubbleContainer';
import './Liquid.css';

// The curves extend beyond both edges so the surface can drift sideways.
const surfaces = {
  dashboard: 'M-100 42 C140 -34 198 110 421 56 S690 4 815 56 S1050 78 1100 30',
  builder: 'M-100 55 Q80 108 240 53 T505 37 C740 134 745 -42 1100 52',
  practice: 'M-100 36 C86 115 170 -21 315 38 S490 94 661 41 S957 98 1100 42',
  tour: 'M-100 68 C220 -56 340 139 588 54 S810 69 1100 45',
  access: 'M-100 33 C180 1 115 112 374 57 S655 9 765 52 S997 82 1100 22',
};

export default function Liquid({ section, children }) {
  const wave = surfaces[section];
  return <div className={`ft-liquid ft-liquid-${section} ${['dashboard', 'practice', 'access'].includes(section) ? 'ft-paper' : 'ft-ink'}`}>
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
      <BubbleStrip />
    </div>
    {children}
  </div>;
}
