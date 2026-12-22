import React, { useEffect, useRef, useState } from 'react';
import lessons from '../i18n/lessonExamples.json';
import builder from '../i18n/builder.json';
import journeys from '../i18n/journeys.json';
import { getLocalizedPath } from '../i18n';
import './DropReplay.css';

// Two illustrative endings. The first pupil checks each drop. The second
// closes the tap after a burst, then mixes. Both report the same final titre.
function EndpointFlask({ time, burst }) {
  const drops = burst ? [1.55, 1.7, 1.85, 2, 2.15, 2.3, 2.45, 2.6] : [.25, 1.8, 3.35];
  const mixing = burst ? [3.15] : [.82, 2.37, 3.92];
  const start = mixing.find(s => time >= s && time < s + 1);
  const swirl = start ? Math.sin((time - start) * 4 * Math.PI) * Math.sin((time - start) * Math.PI) : 0;
  const added = drops.filter(d => time > d + .5).length;
  const last = drops[added-1];
  const flash = last ? Math.max(0, 1 - (time - last - .5) * 1.4) : 0;
  const final = burst ? time > 3.1 : time > 3.88;
  const tint = final ? (burst ? '#fd379b' : '#ffcbea') : '#a6e6f8';
  const id = burst ? 'burst' : 'single';
  return (
    <svg viewBox="0 0 184 235" aria-hidden="true">
      <defs>
        <linearGradient id={id + '-glass'}>
          <stop stopColor="#78bffa" stopOpacity=".4" />
          <stop offset=".18" stopColor="#f0ffff" stopOpacity=".21" />
          <stop offset=".57" stopColor="#7c94fd" stopOpacity=".06" />
          <stop offset="1" stopColor="#9cdfff" stopOpacity=".5" />
        </linearGradient>
        <linearGradient id={id + '-liquid'} x2="0" y2="1">
          <stop stopColor={tint} />
          <stop offset="1" stopColor={tint} stopOpacity=".68" />
        </linearGradient>
        <clipPath id={id + '-mask'}><path d="M78 101h28v40l38 65q5 10-7 10H47q-12 0-7-10l38-65Z" /></clipPath>
      </defs>
      <ellipse cx="92" cy="220" rx="78" ry="9" fill="#100c31" opacity=".8" />
      <g stroke="#b8dafe" strokeWidth="2" strokeLinejoin="round">
        <path d="M81 -2v54l8 12v16l6-2V64l8-12V-2" fill={'url(#' + id + '-glass)'} />
        <path d="M84 -3v54l8 12 8-12V-3" fill="#7fe9fa" fillOpacity=".48" stroke="none" />
        <path d="M81 9h12M81 15h7M81 21h12M81 27h7M81 33h12" />
        <rect x="72" y="41" width="40" height="11" rx="5" fill="#eaf9ff" />
        <rect x="104" y="34" width="9" height="25" rx="3" fill="#d7b3ff" stroke="#bea2ff"
          transform={'rotate(' + (drops.some(d => time >= d && time < d + .18) ? 90 : 0) + ' 108 46)'} />
      </g>
      {drops.map(d => {
        const t = (time - d) * 2;
        return t >= 0 && t < 1 && <ellipse key={d} cx="92" cy={83 + 91*t*t} rx="3" ry="5" fill="#95f8ff" />;
      })}
      <g transform={'rotate(' + (swirl * 5) + ' 92 121)'}>
        <path d="M74 103v37l-38 65q-7 15 10 15h92q17 0 10-15l-38-65v-37" fill={'url(#' + id + '-glass)'} stroke="#c1dcff" strokeWidth="2.5" />
        <ellipse cx="92" cy="103" rx="22" ry="4" fill="#232054" stroke="#e3f4ff" strokeWidth="3" />
        <g clipPath={'url(#' + id + '-mask)'}>
          <g transform={'rotate(' + (-swirl * 13) + ' 92 173)'}>
            <rect x="20" y="174" width="144" height="60" fill={'url(#' + id + '-liquid)'} />
            <ellipse cx="92" cy="174" rx="40" ry="5" fill={tint} />
            <ellipse cx="92" cy="184" rx={8 + (1-flash)*24} ry="10" fill="#fc4cbe" opacity={flash * .7} />
          </g>
        </g>
        <path d="M80 115v24M69 155l-26 46" stroke="#fff" strokeWidth="4" strokeLinecap="round" opacity=".68" />
        <path d="M115 159h-9m15 11h-9m16 11h-9m16 11h-9" stroke="#2d2b68" strokeWidth="2" />
      </g>
    </svg>
  );
}

export default function DropReplay({ language }) {
  const t = lessons[language];
  const guide = journeys[language];
  const [time, setTime] = useState(5);
  const [playing, setPlaying] = useState(false);
  const resume = useRef(0);
  useEffect(() => {
    if (!playing) return;
    let id;
    let start;
    function tick(now) {
      if (start === undefined) start = now - resume.current * 1000;
      const elapsed = Math.min(5, (now - start) / 1000);
      setTime(elapsed);
      if (elapsed < 5) id = requestAnimationFrame(tick);
      else setPlaying(false);
    }
    id = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(id);
  }, [playing]);

  return (
    <div className="drop-replay">
      <div className="drop-label"><b>{t.example}</b><span>0:0{Math.floor(time)} / 0:05</span></div>
      <div className="drop-pair">
        {t.attempts.map(({ pupil }, i) => (
          <div key={pupil}>
            <EndpointFlask burst={i === 1} time={time} />
            <strong>{pupil}</strong>
            <span>{time === 5 ? t.reading : '…'}</span>
          </div>
        ))}
      </div>
      <div className="drop-controls">
        <button type="button" aria-label={(playing ? guide.pauseVideo : builder[language].replay) + ' · ' + t.compare}
          onClick={() => {
            resume.current = time === 5 ? 0 : time;
            setTime(resume.current);
            setPlaying(!playing);
          }}>
          {playing ? 'Ⅱ' : '▶'}
        </button>
        <input aria-label={t.compare} aria-valuetext={time.toFixed(1) + ' s'} type="range" min="0" max="5" step=".05" value={time}
          onChange={e => { setPlaying(false); setTime(+e.target.value); }} />
      </div>
      <a href={getLocalizedPath('/practical-skills-assessment/', language) + '#compare-attempts'}>
        {guide.compare} →
      </a>
    </div>
  );
}
