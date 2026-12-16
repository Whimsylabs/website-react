import React, { useState } from 'react';
import copy from '../i18n/lessonExamples.json';
import { trackAudienceEvent } from '../utils/audienceEvents';
import './LessonExample.css';
import HomeModel from './miniLabs/HomeModel';

function Choice({ label, options, selected, onChange }) {
  return (
    <div className="lesson-choice" role="group" aria-label={label}>
      {options.map((option, index) => (
        <button key={option} type="button" aria-pressed={index === selected} onClick={() => onChange(index)}>
          {option}
        </button>
      ))}
    </div>
  );
}

function Flask({ fill, diluted = false }) {
  return (
    <svg viewBox="0 0 128 132" width="112" height="116" aria-hidden="true">
      <path d="M47 10h34v37l38 64q6 13-9 13H18q-15 0-9-13l38-64Z" fill="#fff" />
      <path d={diluted ? 'M42 64q12-5 22 0t22 0l27 48q3 6-5 6H20q-8 0-5-6Z' :
        'M33 79q14-5 31 0t31 0l18 33q3 6-5 6H20q-8 0-5-6Z'} fill={fill} />
      <g fill="none" stroke="#1f1968" strokeWidth="4" strokeLinejoin="round" strokeLinecap="round">
        <path d="M47 10v37L9 111q-6 13 9 13h92q15 0 9-13L81 47V10M41 10h46" />
        <path d="M76 67h13m-7 12h14m-6 12h13m-7 12h14" strokeWidth="2" />
      </g>
    </svg>
  );
}

// Ideal 1:1 strong acid/base example. Added water changes volume, not amount of acid.
export function FlaskExample({ language }) {
  const t = copy[language];
  const [water, setWater] = useState(0);
  return (
    <div className="lesson-example">
      <strong>{t.flask}</strong>
      <Choice label={t.flask} options={[t.dry, t.add]} selected={water} onChange={index => {
        if (index === water) return;
        setWater(index);
        trackAudienceEvent('lesson_water_choice', index ? 'water_added' : 'dry_flask');
      }} />
      <div className="lesson-flask">
        <HomeModel kind="flask" diluted={water > 0}>
          <Flask diluted={water > 0} fill={water ? '#95cef6' : '#5984f2'} />
        </HomeModel>
        <dl aria-live="polite" aria-atomic="true">
          <div><dt>{t.acid}</dt><dd>25 mL</dd></div>
          <div><dt>{t.total}</dt><dd>{25 + water * 10} mL</dd></div>
          <div><dt>{t.titre}</dt><dd>25 mL</dd></div>
        </dl>
      </div>
      <p>{t.explanation}</p>
    </div>
  );
}

export function MarkExample({ language }) {
  const t = copy[language];
  const [pupil, setPupil] = useState(0);
  return (
    <section className="lesson-example lesson-attempts" aria-labelledby="attempts-title">
      <strong className="lesson-sample">{t.example}</strong>
      <h3 id="attempts-title">{t.compare}</h3>
      <p>{t.prompt}</p>
      <Choice label={t.compare} options={t.attempts.map(run => run.pupil)} selected={pupil} onChange={index => {
        if (index === pupil) return;
        setPupil(index);
        trackAudienceEvent('lesson_run_selected', index ? 'run_b' : 'run_a');
      }} />
      <details className="lesson-teacher" onToggle={event => {
        if (event.currentTarget.open) trackAudienceEvent('lesson_teacher_reveal', pupil ? 'run_b' : 'run_a');
      }}>
        <summary>{t.teacher}</summary>
        <div aria-live="polite">
          {t.attempts.map((run, index) => (
            <div className="lesson-run" key={run.pupil} data-selected={pupil === index}>
              <strong>{run.pupil} · {t.mark} · {run.score}/2</strong>
              <p>{run.feedback}</p>
              <strong>{t.reflect}</strong>
              <p>{run.question}</p>
            </div>
          ))}
        </div>
      </details>
      <div aria-live="polite">
        {t.attempts.map((run, index) => (
          <div className="lesson-run" key={run.pupil} data-selected={pupil === index}>
            <div className="lesson-reading">
              <Flask fill={index === 0 ? '#ffd8e6' : '#d7358e'} />
              <div>
                <strong>{run.pupil} · {t.reading}</strong>
                <p>{run.observation}</p>
              </div>
            </div>
            <ol>
              <li>{run.equipment}</li>
              <li>{run.action}</li>
            </ol>
          </div>
        ))}
      </div>
    </section>
  );
}
