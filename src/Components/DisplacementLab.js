import React, { useState } from 'react';

// The scale holds 60 mL and the sample is fully submerged for the second reading.
const samples = [
  { start: 25, volume: 15, answers: [15, 25, 40] },
  { start: 30, volume: 10, answers: [40, 10, 30] },
  { start: 20, volume: 25, answers: [45, 20, 25] }
];

export default function DisplacementLab({ copy, onComplete }) {
  const [index, setIndex] = useState(0);
  const [submerged, setSubmerged] = useState(false);
  const [answer, setAnswer] = useState(null);
  const sample = samples[index];
  const level = sample.start + (submerged ? sample.volume : 0);
  const solved = answer === sample.volume;

  function checkAnswer(value) {
    setAnswer(value);
    if (value === sample.volume) onComplete();
  }

  function next() {
    setSubmerged(false);
    setAnswer(null);
    setIndex((index + 1) % samples.length);
  }

  return (
    <div className="displacement">
      <div className="stone-bench">
        <div className="stone-cylinder" aria-hidden="true">
          <div className="stone-liquid" style={{ height: (level / 60 * 100) + '%' }} />
          <div className={'stone-sample' + (submerged ? ' is-lowered' : '')} />
          {[10, 20, 30, 40, 50].map(mark => (
            <span className="stone-mark" key={mark} style={{ bottom: (mark / 60 * 100) + '%' }}>{mark}</span>
          ))}
        </div>
        <div className="stone-reading">
          <span>{copy.reading}</span>
          <strong aria-live="polite">{level} mL</strong>
          {submerged && <small>{sample.start} → {level} mL</small>}
        </div>
      </div>
      {!submerged && <button type="button" className="stone-action" onClick={() => setSubmerged(true)}>{copy.lower} ↓</button>}
      {submerged && (
        <fieldset className="stone-answers">
          <legend>{copy.question}</legend>
          {sample.answers.map(value => (
            <button key={value} type="button" aria-pressed={answer === value} disabled={solved}
              onClick={() => checkAnswer(value)}>{value} mL</button>
          ))}
        </fieldset>
      )}
      <div role="status">{answer !== null && <p className="stone-feedback">{solved ? copy.correct : copy.hint}</p>}</div>
      {solved && <button type="button" className="stone-action" onClick={next}>{copy.next} ↻</button>}
    </div>
  );
}
