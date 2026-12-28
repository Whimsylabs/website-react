import React, { useState } from 'react';
import grading from '../i18n/grading.json';
import lab from '../i18n/launch.json';
import copy from '../i18n/assessmentReview.json';

export function FlameTest({ language }) {
  const [revealed, setRevealed] = useState(false);
  const t = copy[language];
  return <div className="aia-bench">
    <svg viewBox="0 0 480 300" aria-hidden="true">
      <defs>
        <radialGradient id="aia-glow">
          <stop stopColor="#f39eff" stopOpacity=".68" />
          <stop offset="1" stopColor="#9f66ff" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="aia-fire" x2="0" y2="1">
          <stop stopColor="#ffaaff" /><stop offset=".6" stopColor="#b491ff" /><stop offset="1" stopColor="#51d7ff" />
        </linearGradient>
      </defs>
      <ellipse cx="225" cy="275" rx="192" ry="15" fill="#110d42" />
      <circle cx="143" cy="108" r="137" fill="url(#aia-glow)" />
      <g fill="#95cef6" stroke="#171244" strokeWidth="5" strokeLinejoin="round">
        <path d="M156 238h40c36 0 12 37 55 37h179" fill="none" stroke="#ffbf69" strokeWidth="13"/>
        <path d="M126 155h34v92l44 15v12H82v-12l44-15Z" />
        <path d="M119 197h48v32h-48z" fill="#6862c4" />
        <circle cx="143" cy="213" r="7" fill="#211a65" />
        <path d="M139 165v23" stroke="white" />
      </g>
      <g className="aia-fire">
        <path d="M143 157C74 143 117 77 119 61Q122 90 133 89Q158 59 145 7C193 67 213 139 143 157Z" fill="url(#aia-fire)" />
        <path d="M143 157Q111 141 149 85Q174 144 143 157" fill="#fff2ff" />
      </g>
      <g strokeLinecap="round" fill="none">
        <path d="M152 101L351 40" stroke="white" strokeWidth="4"/>
        <circle cx="142" cy="104" r="10" stroke="white" strokeWidth="4" />
        <path d="M268 65L380 31" stroke="#ffcd78" strokeWidth="19"/>
        <path d="M72 73l-17-9m18 44-23 5m39-73-6-14" stroke="#ffcd78" strokeWidth="6" />
      </g>
    </svg>
    <div className="aia-slip">
      <strong>{t.sample}</strong>
      <div>{t.colour}</div>
      <div aria-live="polite">{revealed ? t.ion + ' · K⁺' : '?'}</div>
    </div>
    <button className="aia-pill" type="button" aria-expanded={revealed} onClick={() => setRevealed(!revealed)}>
      {revealed ? grading[language].reset : t.inspect}
    </button>
  </div>;
}

export function AuditDemo({ language }) {
  const t = copy[language];
  const g = grading[language];
  const [score, setScore] = useState(62);
  const [reason, setReason] = useState(t.credit);
  const [state, setState] = useState('draft');
  const approved = state !== 'draft';

  function reset() {
    setScore(62);
    setReason(t.credit);
    setState('draft');
  }

  return <div className="aia-audit">
    <strong>{lab[language].preview} · {t.category}</strong>
    <p>{t.colour} → {t.ion} (K⁺)</p>
    <div className="aia-values">
      <span>{g.result}<b>62</b></span>
      <span>{g.score}<b>{score}</b></span>
    </div>
    {!approved && <>
      <input type="range" min="0" max="100" aria-label={g.score} value={score}
        onChange={e => setScore(Number(e.target.value))} />
      <label>{t.reason}
        <textarea rows="2" maxLength={240} value={reason} onChange={e => setReason(e.target.value)} />
      </label>
    </>}
    <div role="status">
      {approved && <div className="aia-log">
        <strong>{t.log} · {state === 'private' ? t.private : t.visible}</strong>
        <p>{g.result} 62 → {g.decision} {score}</p>
        <p>{reason}</p>
      </div>}
    </div>
    <div className="aia-actions">
      {state === 'draft' && <button type="button" className="aia-pill" disabled={!reason.trim()}
        onClick={() => setState('private')}>{t.approve}</button>}
      {state === 'private' && <button type="button" className="aia-pill"
        onClick={() => setState('shared')}>{t.release}</button>}
      <button type="button" className="aia-reset" onClick={reset}>{g.reset} ↺</button>
    </div>
    <small>{t.note}</small>
  </div>;
}
