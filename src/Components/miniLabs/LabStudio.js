import scopeCopy from '../../i18n/virtualMicroscope.json';
import chemistrySim from '../../i18n/chemistrySimulator.json';
import React, { useCallback, useState } from 'react';
import StudentSticker from '../StudentSticker';
import { getLocalizedPath } from '../../i18n';
import { trackAudienceEvent } from '../../utils/audienceEvents';
import './LabStudio.css';

const activities = {
  circuits: {
    subject: '/physics/', duration: '0:10', tour: 'titration',
    load: () => import(/* webpackChunkName: "circuits" */ './Circuits'),
  },
  titration: {
    subject: '/chemistry/', duration: '0:10',
    load: () => import(/* webpackChunkName: "titration" */ './Endpoint'),
  },
  microscopy: {
    subject: '/biology/', duration: '0:08',
    load: () => import(/* webpackChunkName: "microscopy" */ './Microscope'),
  },
};
const scenes = [
  {},
  { path: '/experiment-builder/', image: '/images/custom.jpg' },
  { path: '/practical-skills-assessment/', image: '/images/grading%20dashboard3.jpg' },
];

function Gallery({ words, language, activity, media }) {
  const [index, select] = useState(0);
  const [watch, setWatch] = useState(false);
  const { path = activity.subject, image } = scenes[index];
  return (
    <figure className="wl-gallery">
      <div className="wl-views" role="group" aria-label={words.full}>
        {words.views.map((label, i) => (
          <button type="button" key={label} aria-pressed={index === i}
            onClick={() => { if (index !== i) { select(i); setWatch(false); } }}>
            {label}
          </button>
        ))}
      </div>
      {image ? (
        <a className="wl-shot" href={image} target="_blank" rel="noreferrer">
          <img src={image} alt={words.alts[index - 1]} />
          <span aria-hidden="true">↗</span>
        </a>
      ) : watch ? (
        <video controls autoPlay playsInline muted poster={media + 'tour.webp'} aria-label={words.tour}
          width="960" height="540" src={media + 'tour.mp4'} />
      ) : (
        <button type="button" className="wl-movie" onClick={() => setWatch(true)}>
          <img width="720" height="405" src={media + 'tour.webp'} alt="" role="presentation" />
          <span>▶ {words.tour} · {activity.duration}</span>
        </button>
      )}
      <figcaption aria-live="polite">
        {words.captions[index]}{' '}
        <a href={getLocalizedPath(path, language)}>{words.features[index]} →</a>
      </figcaption>
    </figure>
  );
}

function FullLab({ copy, words, language, trial, activity, media }) {
  const [context, builder, join, replay, end] = words.guidance;
  return (
    <section className="student-width wl-tour" aria-labelledby="wl-tour-title" id="full-lab">
      <nav className="wl-nav">
        <a href={getLocalizedPath('/students/', language)}>← {copy.back}</a>
        <a href={getLocalizedPath('/features/', language)}>{words.allFeatures} →</a>
      </nav>
      <div className="wl-intro">
        <div>
          <strong className="student-kicker">{words.full}</strong>
          <h1 id="wl-tour-title">{words.headline}</h1>
          <p>{words.lead}</p>
          <p>
            {context}<a href={getLocalizedPath('/experiment-builder/', language)}>{builder}</a>
            {join}<a href={getLocalizedPath('/practical-skills-assessment/', language)}>{replay}</a>{end}
          </p>
          <div className="wl-invite">
            <a href="#mini-lab">{words.try} ↓</a>
            <a href={trial}>{words.teacher} →</a>
          </div>
        </div>
        <Gallery words={words} language={language} activity={activity} media={media} />
      </div>
    </section>
  );
}

export default function LabStudio({ copy, words, language, challenge }) {
  const activity = activities[challenge];
  const media = '/labs/' + challenge + '/';
  const [Bench, setBench] = useState(null);
  const [loading, setLoading] = useState(false);
  const [failed, setFailed] = useState(false);
  const [earned, setEarned] = useState(false);
  const [result, setResult] = useState('');
  const trial = getLocalizedPath('/school-trial/', language) + '?from=students';

  const fail = useCallback(() => {
    setFailed(true);
    setBench(null);
    setResult('');
  }, []);

  async function enable() {
    setLoading(true);
    setFailed(false);
    setResult('');
    try {
      const background = new Image();
      background.src = media + 'bench.webp';
      const [module] = await Promise.all([
        activity.load(),
        background.decode(),
      ]);
      setBench(() => module.default);
    } catch {
      fail();
    } finally {
      setLoading(false);
    }
  }

  function finish(outcome) {
    setResult(outcome);
    if (outcome !== 'success' || earned) return;
    setEarned(true);
    trackAudienceEvent('student_challenge_complete', challenge);
  }

  return (
    <>
      <FullLab words={words} language={language} trial={trial} copy={copy} activity={activity}
        media={activity.tour ? '/labs/' + activity.tour + '/' : media} />
      <section className="student-hero wl-studio" id="mini-lab" aria-labelledby="wl-title">
        <div className="student-width">
          <div className="wl-grid">
            <div className="wl-title">
              <strong className="student-kicker">{words.tag}</strong>
              <h2 id="wl-title">{words.title}</h2>
              <p className="wl-scope">{words.scope} <a href="#full-lab">{words.full} ↑</a></p>
              <p>{words.goal}</p>
            </div>
            <div className="wl-seat">
              {Bench ? (
                <Bench copy={words} language={language} retry={copy.retry} onResult={finish} onFailure={fail} />
              ) : (
                <div className={'wl-window wl-cover wl-cover-' + challenge}>
                  <img loading="lazy" src={media + 'preview.webp'} width="960" height="720" alt={words.preview} />
                  <button type="button" onClick={enable} disabled={loading}>
                    <svg viewBox="0 0 24 24" width="23" height="23" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
                      <path d="M12 1 22 6.5v11L12 23 2 17.5v-11zM2 6.5 12 12l10-5.5M12 12v11" />
                    </svg>
                    {loading ? words.loading : words.enable}
                  </button>
                </div>
              )}
              {failed && (
                <p role="alert">{words.error} <a href="#full-lab">{words.tour} ↑</a> · <a href="#teacher-notes">{copy.notes} ↓</a></p>
              )}
              {Bench && result && (
                <div className="wl-next">
                  <strong>{words.next}</strong>
                  <p>{words.repeat}</p>
                  <div className="wl-invite">
                    <a href="#teacher-note">{words.student} ↓</a>
                    <a href={trial}>{words.teacher} →</a>
                  </div>
                </div>
              )}
              {earned && <StudentSticker copy={copy} challenge={challenge} />}
            </div>
            <div className="wl-method" id="wl-method">
              <ol>
                <li>{words.first}</li>
                <li>{words.second}</li>
                <li>{words.third}</li>
              </ol>
              <details>
                <summary>{words.keys}</summary>
                <p>{words.keysDetail}</p>
              </details>
              <details>
                <summary>{words.why}</summary>
                <p>{words.explain}</p>
              </details>
              <div className="wl-invite">
                {!(Bench && result) && <a href="#teacher-note">{words.student} ↓</a>}
                {challenge === 'microscopy' && <a href={getLocalizedPath('/virtual-microscope/', language)}>{scopeCopy[language].action} →</a>}
                {challenge === 'titration' && <a href={getLocalizedPath('/chemistry-simulator/', language)}>{chemistrySim[language].action} →</a>}
                <a href="#teacher-notes">{copy.notes} ↓</a>
              </div>
              {Bench && <button type="button" className="wl-exit" onClick={() => setBench(null)}>{words.exit}</button>}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
