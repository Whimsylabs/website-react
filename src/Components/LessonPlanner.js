import React, { useRef, useState } from 'react';
import { freeLabs } from '../data/freeLabs';
import lessons from '../i18n/lessonPlans.json';
import students from '../i18n/students.json';
import directory from '../i18n/freeLabs.json';
import './LessonPlanner.css';

export function LessonFacts({ lab, language }) {
  const t = lessons[language];
  return <div className="lesson-facts">
    <span>{lab.level}</span><span>≈ {lab.minutes} {t.min}</span>
  </div>;
}

export function FreeLabQuestions({ language }) {
  const t = lessons[language];
  return <section className="lesson-faq">
    {[[t.free, t.faq], [t.help, t.need], [t.answer, t.notes]].map(([question, answer]) =>
      <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}
    <a href="https://www.gov.uk/government/publications/national-curriculum-in-england-science-programmes-of-study/national-curriculum-in-england-science-programmes-of-study">{t.curriculum} ↗</a>
  </section>;
}

function Worksheet({ lab, language }) {
  const t = lessons[language];
  const copy = students[language];
  const { task, extension, answer } = copy.challenges[lab.id] || {
    task: t.kidneyTask, extension: t.kidneyExtra, answer: t.kidneyAnswer,
  };
  const [share, setShare] = useState('');
  const panel = useRef(null);
  const key = useRef(null);
  const link = 'https://whimsylabs.ai' + lab.href;
  function print(answers) {
    const open = key.current.open;
    panel.current.classList.add('lesson-selected');
    key.current.open = answers;
    try { window.print(); } finally {
      key.current.open = open;
      panel.current.classList.remove('lesson-selected');
    }
  }
  async function copyLink() {
    try { await navigator.clipboard.writeText(link); setShare(t.copied); }
    catch { setShare(link); }
  }
  return <article id={lab.id} ref={panel} className="lesson-sheet">
    <div>
      <a href={lab.href}>{directory[language].open} ↗</a>
      <h2>{lab.heading}</h2>
      <LessonFacts lab={lab} language={language} />
      <strong>{lab.skill}</strong>
      <p>{task}</p>
      {extension && <p><strong>{t.discuss}</strong> · {extension}</p>}
      <div className="lesson-paper">{[t.predict,t.evidence,t.explain].map(q => <p key={q}>{q}</p>)}{link}</div>
      <details ref={key}><summary>{copy.answer}</summary><p>{answer}</p></details>
      {lab.id !== 'kidney' && <a href={lab.href.split('#')[0] + '#teacher-notes'}>{copy.notes} →</a>}
    </div>
    <aside>
      {lab.image && <img src={lab.image} alt="" loading="lazy" />}
      <button type="button" onClick={() => print(false)}>{t.print}</button>
      <button type="button" onClick={() => print(true)}>{t.key}</button>
      <button type="button" onClick={copyLink}>{t.share}</button>
      <span role="status">{share}</span>
    </aside>
  </article>;
}

export default function LessonPlanner({ language }) {
  const labs = freeLabs(language);
  const t = lessons[language];
  return <div className="launch-width lesson-plans">
    <nav aria-label={t.plan}>{labs.map(lab => <a key={lab.id} href={'#' + lab.id}>{lab.heading}</a>)}</nav>
    {labs.map(lab => <Worksheet key={lab.id} lab={lab} language={language} />)}
    <FreeLabQuestions language={language} />
  </div>;
}
