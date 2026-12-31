import React, { useState } from 'react';
import Liquid from './Liquid';
import MeasuringCylinder from './MeasuringCylinder';
import LampPreview from './miniLabs/LampPreview';
import { Choice, Quote } from './AudienceParts';
import students from '../i18n/students.json';
import launch from '../i18n/launch.json';
import './LessonExample.css';

// The same three stones as the free water displacement lab.
const stones = [15, 10, 25];
const practicals = [
  ['water-displacement', '/labs/subjects/displacement.webp'],
  ['circuits', '/labs/circuits/preview.webp'],
  ['microscopy', '/labs/microscopy/preview.webp'],
];

// Two activities from the free labs, with nothing scored. WhimsyCat only
// describes what the pupil has just done.
export function PrimaryPlay({ language, t, url }) {
  const words = students[language].challenges['water-displacement'];
  const [lamps, setLamps] = useState(false);
  const [depth, setDepth] = useState(0);
  const [stone, setStone] = useState(0);
  const sunk = depth >= 100;
  const hint = lamps ? t.play.lampHint
    : sunk ? t.play.done.replace('{n}', stones[stone])
    : depth > 0 ? t.play.moving : t.play.start;
  return (
    <div className="aud-bench aud-play">
      <div className="ft-whisper">
        <img src="/images/Cat_only2.svg" alt="WhimsyCat" />
        <span role="status">{hint}</span>
      </div>
      <div className="ft-buttons" role="group" aria-label={t.play.label}>
        <button type="button" aria-pressed={!lamps} onClick={() => setLamps(false)}>{t.play.stone}</button>
        <button type="button" aria-pressed={lamps} onClick={() => setLamps(true)}>{t.play.lamps}</button>
      </div>
      {/* Both activities share one space, so swapping them never moves the page. */}
      <div className="aud-stage">
        <div className={'aud-stone' + (lamps ? ' off' : '')}>
          <MeasuringCylinder initial={25} volume={stones[stone]} depth={depth} sample={stone} />
          <label>
            {words.lower}
            <input type="range" min="0" max="100" step="4" value={depth} onChange={e => setDepth(+e.target.value)} />
          </label>
          <button type="button" className="aud-again" disabled={!sunk}
            onClick={() => { setStone((stone + 1) % stones.length); setDepth(0); }}>
            {words.next} ↻
          </button>
        </div>
        <div className={lamps ? '' : 'off'}><LampPreview language={language} /></div>
      </div>
      <p className="aud-note">
        {t.play.note}{' '}
        <a href={url('/students/' + (lamps ? 'circuits' : 'water-displacement') + '/')}>{t.play.open} →</a>
      </p>
    </div>
  );
}

export function PrimaryBody({ language, t, url }) {
  const labs = students[language].challenges;
  return <>
    <Liquid section="builder">
      <section className="ft-wrap ft-section" id="first-practicals">
        <h2>{t.practicalsTitle}</h2>
        <p className="aud-lead">{t.practicalsLead}</p>
        <div className="ft-subjects">
          {practicals.map(([key, image]) => (
            <a key={key} href={url('/students/' + key + '/')}>
              <img src={image} alt={labs[key].heading} loading="lazy" />
              <h3>{labs[key].heading} ↗</h3>
              <p>{labs[key].teaser}</p>
            </a>
          ))}
        </div>
        <a href={url('/free-labs/')}>{launch[language].free} →</a>
      </section>
    </Liquid>
    <Liquid section="practice">
      <section className="ft-wrap ft-section ft-split" id="no-marks">
        <div>
          <h2>{t.freeTitle}</h2>
          <p>{t.freeLead}</p>
          <p className="aud-aside">{t.catNote}</p>
        </div>
        <div>
          <h3>{t.whatIf}</h3>
          <Choice label={t.whatIf} options={t.choices} cat />
        </div>
      </section>
    </Liquid>
    <Liquid section="tour">
      <Quote language={language} audience="primary" t={t} url={url}>
        <a href={url('/school-pricing/')}>{t.pricesLink} →</a>
      </Quote>
    </Liquid>
  </>;
}
