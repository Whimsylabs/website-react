import React from 'react';
import './Walkthrough.css';

const { walkthrough } = require('../data/walkthroughs.js');

function Transcript({ film }) {
  return (
    <details>
      <summary>{film.summary}</summary>
      <ol>{film.steps.map(step => <li key={step}>{step}</li>)}</ol>
    </details>
  );
}

export default function Walkthrough({ route, language, compact = false, heading, children }) {
  const film = walkthrough(route, language);
  const player = (
    <figure className="lab-film" id={compact ? film.id : undefined}>
      <video controls playsInline preload="none" width="1248" height="702"
        aria-label={film.title} poster={film.poster} src={film.src}>
        <track kind="captions" default srcLang={language === 'jp' ? 'ja' : language}
          label={film.title} src={film.captions} />
        <a href={film.src}>{film.title}</a>
      </video>
      <figcaption>
        {compact && <strong>{film.title}</strong>}
        {film.runtime} · {film.note}
      </figcaption>
      {compact && <Transcript film={film} />}
    </figure>
  );
  if (compact) return player;
  return (
    <section className="lab-walkthrough" id={film.id}>
      <div>
        <h2>{heading || film.title}</h2>
        <p>{film.description}</p>
        {children}
        <Transcript film={film} />
      </div>
      {player}
    </section>
  );
}
