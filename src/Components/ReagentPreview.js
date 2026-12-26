import React, { useState } from 'react';
import { trackAudienceEvent } from '../utils/audienceEvents';
import lessons from '../i18n/lessonExamples.json';
import messages from '../i18n/reagentPreview.json';
import './ReagentPreview.css';

const samples = [
  { concentration: '1 mmol/L', tone: 'dark' },
  { concentration: '100 µmol/L', tone: 'light' },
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
            <svg viewBox="0 0 420 190" role="img" aria-label={copy[sample.tone]}>
              <defs>
                <linearGradient id="solution" x2="0" y2="1">
                  <stop stopColor={selected ? '#edc1fe' : '#992cc5'} />
                  <stop offset="1" stopColor={selected ? '#c184e8' : '#4d046b'} />
                </linearGradient>
              </defs>
              <ellipse cx="104" cy="166" rx="82" ry="9" fill="#c4b6ea" />
              <path d="M38 26H29L42 44V154Q42 165 55 165H156Q169 165 169 154V26H38Z"
                fill="#f6faff" stroke="#53378e" strokeWidth="3" strokeLinejoin="round" />
              <path d="M46 69Q105 76 165 69V154Q165 161 156 161H55Q46 161 46 154Z" fill="url(#solution)" />
              <path d="M54 51V145" stroke="white" strokeOpacity=".6" strokeWidth="7" />
              {[48,68,88,108,128,148].map(y => <path key={y} d={'M143 ' + y + 'h25'} stroke="#9bb7f6" strokeWidth="3" />)}
              <text x="208" y="76" fontWeight="700" fontSize="32" fill="#352260">KMnO₄</text>
              <text x="208" y="116" fontSize="25" fill="#583685">{sample.concentration}</text>
            </svg>
          </div>
          <figcaption>{lessons[language].example} · <span aria-live="polite">{copy[sample.tone]} ({sample.concentration})</span></figcaption>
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
        </details>
      </div>
    </section>
  );
}
