import React, { useRef, useState } from 'react';
import { Helmet } from 'react-helmet-async';
import Header from './Header';
import Footer from './Footer';
import DisplacementLab from './DisplacementLab';
import StudentSticker from './StudentSticker';
import LabStudio from './miniLabs/LabStudio';
import { studioWords } from '../i18n/studioWords';
import copyByLanguage from '../i18n/students.json';
import { getLocalizedPath } from '../i18n';
import { trackAudienceEvent } from '../utils/audienceEvents';
import './StudentsPage.css';
import './StudentExperiments.css';

const labs = {
  circuits: LabStudio,
  'water-displacement': DisplacementLab,
  titration: LabStudio,
  microscopy: LabStudio,
};
const awardSource = 'https://cdnc.heyzine.com/files/uploaded/12465c54b9fc17e795d56d4877f603f0f9ce62be-4.pdf#page=8';

function ChallengeList({ copy, language, current }) {
  return (
    <nav className="student-challenge-list" aria-label={copy.subject}>
      {Object.keys(labs).filter(id => id !== current).map(id => {
        const lab = copy.challenges[id];
        return (
          <a className={'student-link student-link-' + id} href={getLocalizedPath('/students/' + id + '/', language)} key={id}>
            <div className="student-preview" aria-hidden="true">
              {labs[id] === LabStudio && <img src={'/labs/' + id + '/preview.webp'} loading="lazy" width="960" height="720" alt="" role="presentation" />}
              {id === 'water-displacement' && (
                <div className="stone-cylinder">
                  <div className="stone-liquid" style={{ height: '56%' }} />
                  <div className="stone-sample" />
                  {[20, 40, 60, 80].map(level => <span className="stone-mark" key={level} style={{ bottom: level + '%' }} />)}
                </div>
              )}
            </div>
            <div className="student-link-copy">
              <h2>{lab.heading}</h2>
              <p>{lab.teaser}</p>
              <span>{copy.start} →</span>
            </div>
          </a>
        );
      })}
    </nav>
  );
}

function Hub({ copy, language }) {
  return (
    <section className="student-hero">
      <div className="student-width">
        <div className="student-hub-intro">
          <div>
            <strong className="student-kicker">{copy.subject}</strong>
            <h1>{copy.heading}</h1>
            <p>{copy.intro}</p>
          </div>
          <div className="student-mascot" aria-hidden="true">
            <img src="/images/cat_beaker.png" width="210" height="210" alt="" role="presentation" />
          </div>
        </div>
        <ChallengeList copy={copy} language={language} />
        <a className="student-award" href={awardSource}>{copy.award} ↗</a>
      </div>
    </section>
  );
}

function Challenge({ copy, language, challenge }) {
  const [earned, setEarned] = useState(false);
  const lab = copy.challenges[challenge];
  const Lab = labs[challenge];
  if (Lab === LabStudio) {
    return <Lab copy={copy} language={language} challenge={challenge} words={studioWords(challenge, language)} />;
  }

  function complete() {
    if (!earned) {
      setEarned(true);
      trackAudienceEvent('student_challenge_complete', challenge);
    }
  }

  return (
    <section className="student-hero">
      <div className="student-width student-play">
        <div className="student-intro">
          <a href={getLocalizedPath('/students/', language)}>← {copy.back}</a>
          <h1>{lab.heading}</h1>
          <p>{lab.instruction}</p>
          <details>
            <summary>{copy.learning}</summary>
            <p>{lab.concept}</p>
          </details>
          <a href="#teacher-notes">{copy.forTeachers} ↓</a>
        </div>
        <section className="student-activity" aria-label={lab.heading}>
          <Lab copy={lab} retry={copy.retry} language={language} onComplete={complete} />
          {earned && <StudentSticker copy={copy} challenge={challenge} />}
        </section>
      </div>
    </section>
  );
}

function TeacherNotes({ lab, copy }) {
  const notes = useRef(null);
  function printActivity() {
    const wasOpen = notes.current.open;
    notes.current.open = true;
    window.print();
    notes.current.open = wasOpen;
  }

  return (
    <section className="student-notes" id="teacher-notes">
      <h2>{copy.notes}</h2>
      <strong>{lab.heading}</strong>
      <p>{lab.task}</p>
      {lab.extension && <p>{lab.extension}</p>}
      <details ref={notes}>
        <summary>{copy.answer}</summary>
        <p>{lab.answer}</p>
      </details>
      <button className="student-print" type="button" onClick={printActivity}>{copy.print}</button>
    </section>
  );
}

function Share({ copy, language, challenge }) {
  const [status, setStatus] = useState('');
  const noteRef = useRef(null);
  const trialPath = getLocalizedPath('/school-trial/', language) + '?from=students';
  const studio = studioWords(challenge, language);
  const challengePath = challenge ? '/students/' + challenge + '/' + (studio ? '' : '#teacher-notes') : '/students/';
  const note = [
    studio ? studio.note : copy.message,
    'https://whimsylabs.ai' + getLocalizedPath(challengePath, language),
    'https://whimsylabs.ai' + trialPath,
  ].join('\n');

  async function copyNote() {
    try {
      await navigator.clipboard.writeText(noteRef.current.value);
      setStatus(copy.copied);
      trackAudienceEvent('student_teacher_note_copied', language);
    } catch {
      noteRef.current.focus();
      noteRef.current.select();
      setStatus(copy.manual);
    }
  }

  return (
    <section className="student-width student-share" id="teacher-note">
      <div className="student-message">
        <h2>{copy.share}</h2>
        {!studio && <p>{copy.fullLab}</p>}
        <p>{studio ? studio.edit : copy.steps}</p>
        <textarea aria-label={copy.share} ref={noteRef} defaultValue={note} rows="6" onChange={() => setStatus('')} />
        <button type="button" className="student-primary" onClick={copyNote}>{copy.copy}</button>
        <span role="status" className="student-status">{status}</span>
      </div>
      <div className="student-teacher">
        {challenge && <TeacherNotes lab={copy.challenges[challenge]} copy={copy} />}
        <aside>
          <h2>{copy.forTeachers}</h2>
          <p>{copy.teacherText}</p>
          <a href={trialPath}>{copy.teacher} →</a>
        </aside>
      </div>
    </section>
  );
}

export default function StudentsPage({ language: requestedLanguage = 'en', challenge }) {
  const language = requestedLanguage === 'ja' ? 'jp' : requestedLanguage;
  const copy = copyByLanguage[language] || copyByLanguage.en;
  const page = challenge ? copy.challenges[challenge] : copy;
  return (
    <>
      <Helmet><title>{page.title}</title><meta name="description" content={page.description} /></Helmet>
      <Header language={language} />
      <main id="main-content" className="student-page">
        {challenge ? (
          <Challenge key={challenge} copy={copy} language={language} challenge={challenge} />
        ) : <Hub copy={copy} language={language} />}
        <Share key={language + '-' + challenge} copy={copy} language={language} challenge={challenge} />
        {challenge && (
          <section className="student-width student-more">
            <h2>{copy.nextLab}</h2>
            <ChallengeList copy={copy} language={language} current={challenge} />
          </section>
        )}
      </main>
      <Footer language={language} />
    </>
  );
}

export const WaterDisplacementPage = props => <StudentsPage {...props} challenge="water-displacement" />;
export const CircuitsChallengePage = props => <StudentsPage {...props} challenge="circuits" />;
export const TitrationChallengePage = props => <StudentsPage {...props} challenge="titration" />;
export const MicroscopyChallengePage = props => <StudentsPage {...props} challenge="microscopy" />;
