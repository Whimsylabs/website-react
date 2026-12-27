import React from 'react';

export default function BettDoodles() {
  return <svg className="ft-doodles" aria-hidden="true" width="100%" height="100%">
    <defs>
      {/* The Bett stand restores the linework in this low-opacity watermark. */}
      <filter id="ft-ink-contrast">
        <feComponentTransfer><feFuncA type="linear" slope="13" /></feComponentTransfer>
      </filter>
      <mask id="ft-drawing" maskUnits="userSpaceOnUse" x="0" y="0" width="548.5" height="360" style={{ maskType: 'alpha' }}>
        <image href="/images/Transbackground.png" width="548.5" height="360" filter="url(#ft-ink-contrast)" />
      </mask>
      <linearGradient id="ft-doodle-ink" x2="50%" y2="50%" spreadMethod="repeat">
        <stop stopColor="#3e91e0" />
        <stop offset="33.33%" stopColor="#8551d3" />
        <stop offset="66.67%" stopColor="#ef63aa" />
        <stop offset="100%" stopColor="#3e91e0" />
      </linearGradient>
      <pattern id="ft-wall" width="548.5" height="360" patternUnits="userSpaceOnUse">
        <rect width="548.5" height="360" fill="url(#ft-doodle-ink)" mask="url(#ft-drawing)" />
      </pattern>
    </defs>
    <rect width="100%" height="100%" fill="url(#ft-wall)" />
  </svg>;
}
