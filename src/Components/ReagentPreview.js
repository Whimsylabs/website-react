import React, { useState } from 'react';
import { trackAudienceEvent } from '../utils/audienceEvents';
import messages from '../i18n/reagentPreview.json';
import './ReagentPreview.css';

const samples = [
  { file: 'reagent-1-mmol', concentration: '1 mmol/L', tone: 'dark' },
  { file: 'reagent-100-umol', concentration: '100 µmol/L', tone: 'light' },
];

export default function ReagentPreview({ language, source = 'experiment-builder' }) {
  const [selected, setSelected] = useState(0);
  const copy = messages[language];
  const sample = samples[selected];
  return (
    <section className="reagent-preview" id="reagent-editor">
      <div className="reagent-layout">
        <div>
          <h2>{copy.title}</h2>
          <p>{copy.intro}</p>
        </div>
        <figure>
          <div className="reagent-screen">
            <img src={'/images/' + sample.file + '.png'} alt={copy[sample.tone]} width="1280" height="900" loading="lazy" />
          </div>
          <figcaption>{copy.caption} · <span aria-live="polite">{copy[sample.tone]} ({sample.concentration})</span></figcaption>
          <div className="lesson-choice" role="group" aria-label={copy.compare}>
            {samples.map(({ concentration }, index) => (
              <button type="button" key={concentration} aria-pressed={selected === index} onClick={() => {
                if (selected !== index) trackAudienceEvent('reagent_example_changed', source);
                setSelected(index);
              }}>
                {concentration}
              </button>
            ))}
          </div>
        </figure>
        <details>
          <summary>{copy.sources}</summary>
          <p>{copy.pubchem}</p>
          <img src="/images/reagent-pubchem.png" width="892" height="652" alt={copy.lookup} loading="lazy" />
        </details>
      </div>
    </section>
  );
}
