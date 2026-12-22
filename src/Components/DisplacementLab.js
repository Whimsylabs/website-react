import React, { useState } from 'react';
import MeasuringCylinder from './MeasuringCylinder';

const samples = [
  { start: 25, volume: 15 },
  { start: 30, volume: 10 },
  { start: 20, volume: 25 }
];

export default function DisplacementLab({ copy, onComplete }) {
  const [index, setIndex] = useState(0);
  const [depth, setDepth] = useState(0);
  const [extra, setExtra] = useState(false);
  const [answer, setAnswer] = useState(null);
  const [records, setRecords] = useState({});
  const sample = samples[index];
  const initial = sample.start + (extra ? 5 : 0);
  const final = initial + sample.volume;
  const solved = answer === sample.volume;
  const answers = [initial === sample.volume ? initial - 5 : initial, final, sample.volume].sort((a,b) => a-b);

  function checkAnswer(value) {
    setAnswer(value);
    if (value === sample.volume) {
      setRecords({ ...records, [index]: { initial, final } });
      onComplete();
    }
  }

  function choose(i) {
    setIndex(i);
    setAnswer(null);
    setDepth(0);
    setExtra(false);
  }

  return (
    <div className="displacement">
      <div className="stone-options">
        {samples.map((_, i) => (
          <button key={i} aria-pressed={index === i} onClick={() => choose(i)} type="button">
            {['A','B','C'][i]} {records[i] ? '✓' : ''}
          </button>
        ))}
        <button type="button" aria-pressed={extra} onClick={() => {
          setExtra(!extra);
          setAnswer(null);
        }}>+5 mL</button>
      </div>
      <MeasuringCylinder initial={initial} depth={depth} volume={sample.volume} sample={index} />
      <label className="stone-depth">
        {copy.lower}
        <input type="range" min="0" max="100" step="4" value={depth}
          onChange={e => { setDepth(+e.target.value); setAnswer(null); }} />
      </label>
      {depth < 100 ? (
        <button type="button" className="stone-action" onClick={() => setDepth(100)}>{copy.lower} ↓</button>
      ) : (
        <fieldset className="stone-answers">
          <legend>{copy.reading} · {initial} → {final} mL<br />{copy.question}</legend>
          {answers.map(value => (
            <button key={value} type="button" aria-pressed={answer === value} disabled={solved}
              onClick={() => checkAnswer(value)}>{value} cm³</button>
          ))}
        </fieldset>
      )}
      <div role="status">
        {answer !== null && <p className="stone-feedback">{solved ? copy.correct : copy.hint}</p>}
      </div>
      {solved && <button type="button" className="stone-action" onClick={() => choose((index + 1) % 3)}>{copy.next} ↻</button>}
      <ol className="stone-results" type="A">
        {samples.map(({ volume }, i) => (
          <li key={i}>{records[i]
            ? records[i].final + ' − ' + records[i].initial + ' = ' + volume + ' cm³'
            : '…'}</li>
        ))}
      </ol>
      {Object.keys(records).length === samples.length && <p>{copy.extension}</p>}
    </div>
  );
}
