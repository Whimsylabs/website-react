import React, { useState } from 'react';
import { getLocalizedPath } from '../i18n';
import grading from '../i18n/grading.json';
import lessons from '../i18n/lessonExamples.json';
import launch from '../i18n/launch.json';
import journeys from '../i18n/journeys.json';
import slugs from '../i18n/blogPostSlugs.json';
import FeatureTrial from './FeatureTrial';

export function Evidence({ language, copy }) {
  const [active, setActive] = useState(0);
  const views = [
    [copy.analytics, copy.stats, 'teachdash.jpg', copy.dashboardAlt],
    [copy.replay, copy.actions, 'grading%20dashboard3.jpg', copy.replayAlt],
    [copy.audit, copy.auditText, 'grading%20dashboard.jpg', copy.gradeAlt]
  ];
  return (
    <section className="ft-wrap ft-section ft-evidence" id="evidence">
      <div className="ft-eyebrow">{copy.dash}</div>
      <h2>{copy.needs}</h2>
      <div className="ft-split">
        <div>
          {views.map(([title, text], i) =>
            <div key={title} className={'ft-step' + (active === i ? ' selected' : '')}>
              <h3><button type="button" aria-pressed={active === i} onClick={() => setActive(i)}>
                <span>0{i + 1}</span> {title}
              </button></h3>
              <p>{text}</p>
            </div>)}
        </div>
        <div className="ft-screen" aria-live="polite">
          <a href={'/images/' + views[active][2]} target="_blank" rel="noopener noreferrer">
            <img key={active} src={'/images/' + views[active][2]} alt={views[active][3]} loading="lazy" />
          </a>
          <div className="ft-buttons">
            {views.map(([title,, file], i) => <button key={file} type="button" onClick={() => setActive(i)}
              aria-pressed={active === i} aria-label={title + ' · ' + (i+1)}>
              <img src={'/images/' + file} alt="" loading="lazy" />
            </button>)}
          </div>
          <a href={getLocalizedPath('/ai-grading/', language)}>{launch[language].audit} →</a>
        </div>
      </div>
      <aside className="ft-source">{copy.dfe}{' '}
        <a href="https://assets.publishing.service.gov.uk/media/6a06cc70ee62840dba48a2ff/Module_4_transcript.pdf#page=9">DfE · Safe and effective use of AI, 4, p. 9 ↗</a>
      </aside>
    </section>
  );
}

export function Decision({ language, pupil }) {
  const example = lessons[language];
  const active = example.attempts[pupil];
  const g = grading[language];
  const [scores, setScores] = useState({});
  const [approved, setApproved] = useState({});
  const score = scores[pupil] ?? active.score;
  return (
    <div className="ft-mark">
      <p>{active.action}</p>
      <b>{g.result} · {active.score}/2</b>
      <div className="ft-buttons" role="group" aria-label={g.score}>
        {[0, 1, 2].map(n => <button key={n} type="button" aria-pressed={n === score} onClick={() => {
          setScores({ ...scores, [pupil]: n });
          setApproved({ ...approved, [pupil]: false });
        }}>{n}/2</button>)}
        <button type="button" onClick={() => setApproved({ ...approved, [pupil]: true })}>{g.steps[3][0]}</button>
      </div>
      <div role="status">{approved[pupil] && '✓ ' + g.decision + ' · ' + score + '/2'}</div>
    </div>
  );
}

export function HandsOn({ language, copy, t }) {
  return (
    <section className="ft-wrap ft-section ft-split ft-hands" id="sandbox">
      <div>
        <div className="ft-eyebrow">{copy.time}</div>
        <h2>{copy.repeat}</h2>
        <p>{copy.sandbox}</p>
        <a href={getLocalizedPath('/students/titration/',language)}>{journeys[language].titrate} →</a>
        <aside className="ft-source">{copy.rsc}{' '}
          <a href="https://www.rsc.org/news/science-teaching-survey-2025-news-article">Royal Society of Chemistry · Science Teaching Survey 2025 ↗</a>
        </aside>
      </div>
      <FeatureTrial language={language} copy={t} />
    </section>
  );
}

export function LabLife({ language, copy }) {
  const [skin, setSkin] = useState(false);
  return (
    <section className="ft-life">
      <div className="ft-wrap ft-split ft-section">
        <div>
          <div className="ft-eyebrow">{copy.devices}</div>
          <h2>{copy.hands}</h2>
          <p>{copy.physical}</p>
          <img src="/images/handGrabbingSmall.png" alt={copy.handsAlt} loading="lazy" />
          <p>{copy.mobile}</p>
        </div>
        <div className="ft-shop">
          <button type="button" aria-label={copy.skinsAlt} aria-pressed={skin} onClick={() => setSkin(!skin)}>
            <img src="/images/basicskins.jpg" alt={copy.skinsAlt} loading="lazy" />
            <span aria-hidden="true">⇄</span>
          </button>
          <h3>{copy.shop}</h3>
          <p>{copy.rewards}</p>
          <a href={getLocalizedPath('/blog/' + slugs.post14 + '/', language)}>{copy.shop} →</a>
        </div>
      </div>
    </section>
  );
}
