import React, { useState } from 'react';
import grading from '../i18n/grading.json';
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
  const g = grading[language];
  const [pupil, setPupil] = useState(0);
  const [marks, setMarks] = useState([null, null]);
  const [checked, setChecked] = useState([false, false]);
  const active = t.attempts[pupil];

  function review() {
    setChecked(checked.map((value, i) => i === pupil ? !value : value));
    if (!checked[pupil]) trackAudienceEvent('lesson_teacher_reveal', pupil ? 'run_b' : 'run_a');
  }

  return (
    <section className="lesson-example lesson-attempts" aria-label={t.compare}>
      <strong className="lesson-sample">{t.example}</strong>
      <h3>{t.compare}</h3>
      <p>{t.prompt}</p>
      <div className="endpoint-compare">
        {t.attempts.map((run, i) => (
          <button type="button" key={run.pupil} aria-pressed={pupil === i} onClick={() => {
            setPupil(i);
            trackAudienceEvent('lesson_run_selected', i ? 'run_b' : 'run_a');
          }}>
            <strong>{run.pupil}</strong>
            <span className="endpoint-bench">
              <i /><i /><i />
              <Flask fill={i === 0 ? '#ffd8e6' : '#d7358e'} />
            </span>
            <b>{t.reading}</b>
            <span>{run.observation}</span>
          </button>
        ))}
      </div>
      <div aria-live="polite">
        <strong>{active.pupil} · {t.mark}</strong>
        <ol><li>{active.equipment}</li><li>{active.action}</li></ol>
      </div>
      <strong>{g.score} · {active.pupil}</strong>
      <Choice label={g.score} selected={marks[pupil]} options={['0 / 2', '1 / 2', '2 / 2']} onChange={score => {
        setMarks(marks.map((old, i) => pupil === i ? score : old));
        setChecked(checked.map((old, i) => pupil === i ? false : old));
      }} />
      <button type="button" className="mark-check" disabled={marks[pupil] === null}
        onClick={review}>{checked[pupil] ? g.reset : g.save} ↗</button>
      <div aria-live="polite">
        {checked[pupil] && (
          <div className="mark-decision">
            <b>{g.result} · {active.score}/2</b>
            <p>{active.feedback}</p>
            <strong>{g.decision} · {marks[pupil]}/2</strong>
            <p>{t.reflect} · {active.question}</p>
          </div>
        )}
      </div>
    </section>
  );
}
