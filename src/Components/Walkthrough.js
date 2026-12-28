import React, { useRef, useState } from 'react';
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

export default function Walkthrough({ route, language, compact = false, heading, children, chapters, id }) {
  const film = walkthrough(route, language);
  const video = useRef(null);
  const [chapter, setChapter] = useState(-1);
  function jump(start) {
    const player = video.current;
    player.currentTime = start;
    // A browser can decline playback. Native controls stay available.
    player.play()?.catch(() => {});
  }
  const player = (
    <figure className="lab-film" id={compact ? (id || film.id) : undefined}>
      <video ref={video} onTimeUpdate={chapters ? e => {
        const time = e.currentTarget.currentTime;
        setChapter(chapters.filter(part => time >= part.start).length - 1);
      } : undefined} controls playsInline preload="none" width={chapters ? 1280 : 1248} height={chapters ? 720 : 702}
        aria-label={film.title} poster={film.poster} src={film.src}>
        <track kind="captions" default srcLang={language === 'jp' ? 'ja' : language}
          label={film.title} src={film.captions} />
        <a href={film.src}>{film.title}</a>
      </video>
      {chapters && <div className="aia-chapters">
        {chapters.map(({ start, label }, i) => <button type="button" key={start}
          aria-current={chapter === i ? 'true' : undefined} onClick={() => jump(start)}>
          <span>▶ 0:{String(Math.round(start)).padStart(2, '0')}</span>{label}
        </button>)}
      </div>}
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
