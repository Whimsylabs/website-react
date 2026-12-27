import React, { useState } from 'react';
import { guides, initial, measure } from './circuitModel';
import students from '../../i18n/students.json';
import './LampPreview.css';

function Lamp({ x, y, name, volts, removed }) {
  return (
    <g transform={'translate(' + x + ' ' + y + ')'}>
      <circle r="22" fill="#231953" />
      {removed ? <circle r="21" stroke="#c6c1e3" strokeWidth="2" strokeDasharray="5 6" fill="none" /> :
        <>
          <circle r="20" stroke="#cbc5ef" strokeWidth="2" fill={volts ? '#ffde78' : '#40366e'}
            style={{ filter: 'drop-shadow(0 0 ' + (volts * 4) + 'px #ffcf5d)' }} />
          <path d="M-14-14L14 14M14-14L-14 14" stroke={volts ? '#4a301c' : '#c6c1e3'} strokeWidth="3" />
        </>}
      <text y="40" fill="white" fontSize="14" textAnchor="middle">{name} {removed ? '–' : volts + ' V'}</text>
    </g>
  );
}

export default function LampPreview({ language }) {
  const words = students[language].challenges.circuits;
  const [parallel, setParallel] = useState(false);
  const [removed, setRemoved] = useState(false);
  const {a, b} = measure({ ...initial(), wires: parallel ? guides.parallel : guides.series, removed });
  return (
    <div className="lamp-preview">
      <div className="lesson-choice">
        <button type="button" aria-pressed={!parallel} onClick={() => setParallel(false)}>{words.series}</button>
        <button type="button" aria-pressed={parallel} onClick={() => setParallel(true)}>{words.parallel}</button>
      </div>
      <LampDiagram {...{ parallel, removed, a, b }} />
      <div className="lesson-choice">
        <button type="button" onClick={() => setRemoved(!removed)}>{removed ? words.reconnect : words.disconnect}</button>
      </div>
      <p role="status">{removed ? (b ? words.lit : words.dark) : words.connected} B · {b} V</p>
    </div>
  );
}

export function LampDiagram({ parallel, removed, a, b, volts = 3 }) {
  return (
      <svg viewBox="0 0 320 208" aria-hidden="true">
        <g fill="none" stroke="#b5deff" strokeWidth="3">
          <path d="M153 30H36V153H284V30H167M153 13V47M167 21V39" />
          {parallel && <path d="M36 77H284" />}
        </g>
        <text x="192" y="21" fill="white" fontSize="14">{volts} V</text>
        <Lamp x={parallel ? 160 : 102} y={parallel ? 77 : 153} name="A" volts={a} removed={removed} />
        <Lamp x={parallel ? 160 : 218} y={153} name="B" volts={b} />
      </svg>
  );
}
