import React from 'react';

// One graduation is 1 mL. The stone travels above the surface first,
// then the rising waterline tracks the submerged fraction of the sample.
export default function MeasuringCylinder({ initial = 25, volume = 15, depth = 100, sample = 0 }) {
  const submerged = Math.max(0, (depth - 40) / 60);
  const level = initial + volume * submerged;
  const line = 264 - level * 3.1;
  const height = volume * 4.8;
  const bottom = depth < 40 ? 60 + (264 - initial * 3.1 - 60) * depth / 40
    : line + submerged * (height + 7);
  const face = ['#eda95e', '#6fcdac', '#a695f5'][sample];
  const rock = [
    'M3 30L18 9L46 1L69 19L78 62L61 89L35 99L8 79Z',
    'M1 48L23 7L48 1L71 26L78 54L52 98L15 84Z',
    'M2 23L35 0L68 11L78 43L70 84L41 99L13 85L1 56Z'
  ][sample];
  return (
    <svg viewBox="0 0 380 300" className="cylinder-art" aria-hidden="true">
      <ellipse cx="149" cy="278" rx="119" ry="9" fill="#0b0926" opacity=".5" />
      <path d="M73 77V256Q73 265 81 265H196Q204 265 204 256V77"
        fill="#7587e2" fillOpacity=".16" stroke="#d7e4ff" strokeWidth="2" />
      <path d="M85 87V253M193 88V251" stroke="#fff" strokeOpacity=".18" strokeWidth="8" />
      <ellipse cx="139" cy="77" rx="70" ry="7" fill="none" stroke="#c9deff" strokeWidth="2" />
      <path d={'M74 ' + line + 'q65 6 129 0V257q0 7-8 7H82q-8 0-8-7Z'} fill="#3fd6ff" opacity=".42" />
      <ellipse cx="138" cy={line} rx="64" ry="4" fill="#75f3ff" opacity=".75" />
      <path d={'M138 0V' + (bottom - height + 10)} fill="none" stroke="#dbd4b8" strokeWidth="2" />
      <g transform={'translate(98 ' + (bottom - height) + ') scale(1 ' + height / 100 + ')'}>
        <path d={rock} fill={face} />
        <path d="M8 31L31 13L52 22L27 57Z" fill="white" opacity=".35" />
        <path d="M13 70L27 57L55 22L68 61L42 91Z" fill="#150f4c" opacity=".26" />
        <path d="M42 91L68 61L51 49Z" fill="#150f4c" opacity=".48" />
        <circle cx="40" cy="13" r="5" fill="#392c45" />
      </g>
      <rect x="77" y={line} width="123" height={264-line} fill="#45d7fa" opacity=".22" />
      <path d="M57 274L80 265H198L220 274V278H57Z" fill="#c2c6ff" />
      {Array.from({ length: 61 }, (_, v) => (
        <g key={v} transform={'translate(0 ' + (264-v*3.1) + ')'}>
          <path d={'M74 0h' + (v%10 === 0 ? 22 : v%5 === 0 ? 15 : 7)} stroke="#effbff" />
          {v%10 === 0 && <text x="63" y="5" textAnchor="end" fill="#dce9ff" fontSize="14">{v}</text>}
        </g>
      ))}
      <path d={'M75 ' + (264-initial*3.1) + 'H225'} stroke="#f6ecff" strokeDasharray="4 4" />
      <path d={'M182 ' + line + 'H233'} stroke="#96fff7" strokeWidth="2" />
      <g transform={'translate(233 ' + line + ')'}>
        <rect y="-19" width="135" height="38" rx="9" fill="#0e123b" stroke="#96fff7" />
        <text x="67" textAnchor="middle" y="7" fill="#96fff7" fontSize="20" fontWeight="700">
          {Math.round(level*10)/10} mL
        </text>
      </g>
      <text x="301" y="54" textAnchor="middle" fontSize="17" fill="#eee6ff">{initial} mL ↓</text>
    </svg>
  );
}
