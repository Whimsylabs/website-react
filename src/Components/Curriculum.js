import React, { useState } from 'react';
import { copy, hero, levels, routes } from '../data/curriculum';
import { subjectFilm } from '../data/subjectFilms';
import directory from '../i18n/freeLabs.json';
import journeys from '../i18n/journeys.json';
import { getLocalizedPath } from '../i18n';
import Header from './Header';
import Footer from './Footer';
import BubbleContainer from './BubbleContainer';
import PageHead from './PageHead';
import './SchoolGuidePage.css';
import './Curriculum.css';

const activities = {
  chemistry: ['titration', '/chemistry-simulator/'],
  biology: ['microscopy', '/virtual-microscope/'],
  physics: ['circuits', '/physics-simulator/'],
  density: ['water-displacement', '/students/water-displacement/'],
};

// Each prompt has a fixed answer key. Only the number formatting changes by locale.
const questions = {
  gcse: [
    ['biology', '8461', ['14×','40×','100×'], 1],
    ['chemistry', '8462', ['22.50 mL','23.70 mL','24.90 mL'], 0],
    ['density', '8463', ['0.33 g/cm³','1.13 g/cm³','3 g/cm³'], 2],
  ],
  alevel: [
    ['chemistry', '7405', ['0.100 M','0.125 M','0.0800 M'], 2],
    ['biology', '7402', ['15%','18%','12%'], 0],
    ['physics', '7408', ['0.20 Ω','5 Ω','0.45 Ω'], 1],
  ],
  ib: [
    ['physics', 'DP', ['3 A','0.30 A','30 A'], 1],
    ['chemistry', 'DP', ['12.5 mL','25 mL','50 mL'], 0],
    ['biology', 'DP', ['8 mm²','2 mm²','1 mm²'], 2],
  ],
  ap: [
    ['chemistry', 'AP Chemistry · 8', ['pH 4','pH 7','pH 10'], 1],
    ['biology', 'AP Biology · 2', ['× ½','× 2','× 4'], 0],
    ['physics', 'AP Physics 2 · 11', ['0.15 A','0.30 A','0.60 A'], 2],
  ],
};

function source(course, subject, code) {
  if (course === 'ap') return 'https://apcentral.collegeboard.org/courses/ap-' + (subject === 'physics' ? 'physics-2' : subject);
  if (course === 'ib') return 'https://www.ibo.org/programmes/diploma-programme/curriculum/sciences/' + subject + '/';
  const level = course === 'gcse' ? 'gcse' : 'a-level';
  return 'https://www.aqa.org.uk/subjects/' + subject + '/' + level + '/' + subject + '-' + code + '/specification/practical-assessment';
}

export function CourseLinks({ language, course }) {
  return <nav className="course-links" aria-label={copy[language].nav}>
    <strong>{copy[language].nav}</strong>
    {Object.entries(routes).map(([key, route]) =>
      <a key={key} aria-current={course === key ? 'page' : undefined}
        href={getLocalizedPath(route + '/', language)}>{levels[key]}</a>)}
  </nav>;
}

function Activity({ course, language, index }) {
  const t = copy[language];
  const labels = directory[language];
  const [name, code, options, correct] = questions[course][index];
  const [question, answer] = t[course].questions[index];
  const [choice, setChoice] = useState(null);
  const [sheet, url] = activities[name];
  const subject = name === 'density' ? 'physics' : name;
  const path = route => getLocalizedPath(route, language);
  const format = value => ['es','de','fr'].includes(language) ? value.replace('.', ',') : value;
  const label = course === 'ap' ? code : (course === 'ib' ? 'IB ' : 'AQA ') + labels[subject] + ' · ' + code;
  return <article className="course-task" id={subject}>
    <a href={path(url)} className="course-preview" aria-label={labels.open + ' · ' + label}>
      <img src={name === 'density' ? '/labs/subjects/displacement.webp' : '/labs/' + sheet + '/preview.webp'} alt="" loading="lazy" />
      <span>{labels.open} ↗</span>
    </a>
    <div>
      <h3>{label}</h3>
      <p id={subject+'-prompt'}>{question}</p>
      <div className="course-options" role="group" aria-labelledby={subject+'-prompt'}>
        {options.map((value, i) => <button key={value} aria-pressed={choice === i} onClick={() => setChoice(i)}>
          {format(value)}
        </button>)}
      </div>
      <div role="status">{choice !== null && (choice === correct ? t.yes + ' · ' + format(options[correct]) : t.no)}</div>
      <details><summary>{t.reveal}</summary><p><strong>{format(options[correct])}</strong> · {answer}</p></details>
      <div className="course-actions">
        <a href={path('/free-virtual-labs/') + '#' + sheet}>{t.worksheet} →</a>
        <a href={source(course, subject, code)}>{t.source} ↗</a>
      </div>
    </div>
  </article>;
}

export function CourseQuestions({ language, course }) {
  return <section className="course-tasks" id="practice">
    <h2>{copy[language].try}</h2>
    <div className="course-actions">
      {questions[course].map(([name]) => {
        const key = name === 'density' ? 'physics' : name;
        return <a key={key} href={'#'+key}>{directory[language][key]} ↓</a>;
      })}
    </div>
    {questions[course].map(([name],i) => <Activity key={name} language={language} course={course} index={i} />)}
    <CourseLinks language={language} course={course} />
  </section>;
}

function Curriculum({ course, language = 'en' }) {
  const t = copy[language][course];
  const film = subjectFilm(hero[routes[course]],language);
  const ap = course === 'ap';
  return <>
    <PageHead><title>{t.title}</title><meta name="description" content={t.description} /></PageHead>
    <Header language={language}/>
    <main className="school-guide" id="main-content">
      <BubbleContainer>
        <div className="school-spread school-hero">
          <div>
            <a href={getLocalizedPath('/free-labs/',language)}>← {directory[language].heading}</a>
            <h1>{t.heading}</h1><p>{t.description}</p>
            <a className="school-action" href="#practice">{copy[language].try} ↓</a>
          </div>
          <figure className="school-shot">
            <video id="lab-film" controls playsInline preload="none" poster={film.path+'.webp'}
              src={film.path+'.mp4'} aria-label={film.item.title} aria-describedby="film-caption" />
            <figcaption id="film-caption">{film.item.caption}</figcaption>
          </figure>
        </div>
      </BubbleContainer>
      <aside className="course-note"><p>{t.limit} {ap && <a href="https://apcentral.collegeboard.org/media/pdf/ap-chemistry-course-and-exam-description-effective-fall-2024.pdf#page=13">College Board ↗</a>}</p></aside>
      <CourseQuestions course={course} language={language}/>
      <div className="course-end">
        <a className="school-action" href={getLocalizedPath('/school-trial/',language)}>{journeys[language].trial} →</a>
      </div>
    </main>
    <Footer language={language}/>
  </>;
}

export const ALevelScience = props => <Curriculum {...props} course="alevel" />;
export const IBScience = props => <Curriculum {...props} course="ib" />;
export const APScience = props => <Curriculum {...props} course="ap" />;
