import React, { useState } from 'react';
import labs from '../i18n/freeLabs.json';
import microscope from '../i18n/microscopyStudio.json';
import scope from '../i18n/virtualMicroscope.json';
import words from '../i18n/homeActivities.json';
import { copy as courseCopy } from '../data/curriculum';
import physicsSim from '../i18n/simulators.json';
import chemistrySim from '../i18n/chemistrySimulator.json';
import LampPreview from './miniLabs/LampPreview';
import { getLocalizedPath } from '../i18n';
import students from '../i18n/students.json';
import launch from '../i18n/launch.json';
import kidney from '../i18n/kidney.json';
import './HomePractical.css';

const prompts = {
  en: ['Virtual physics lab', 'Can you keep one lamp glowing?', 'Disconnect lamp A. Switch from series to parallel with A still out. What changed for lamp B?', 'Explore physics simulations', 'Explain the circuit', 'Virtual chemistry lab', 'Two clear flasks. Which pupil overshot?', 'Check the calculation', 'Explore chemistry experiments', 'Virtual kidney dissection'],
  es: ['Laboratorio virtual de física', '¿Puedes mantener encendida una bombilla?', 'Desconecta A. Pasa de serie a paralelo sin volver a conectar A. ¿Qué cambia en B?', 'Simulaciones de física', 'Explicación del circuito', 'Laboratorio virtual de química', 'Dos matraces incoloros. ¿Quién se pasó?', 'Comprobar el cálculo', 'Experimentos de química', 'Disección virtual de un riñón'],
  fr: ['Laboratoire virtuel de physique', 'Une lampe peut-elle rester allumée ?', 'Débranchez A. Passez du montage en série au montage en dérivation sans rebrancher A. Que se passe-t-il pour B ?', 'Simulations de physique', 'Explication du circuit', 'Laboratoire virtuel de chimie', 'Deux solutions incolores. Qui a dépassé le point de virage ?', 'Vérifier le calcul', 'Expériences de chimie', 'Dissection virtuelle du rein'],
  de: ['Virtuelles Physiklabor', 'Kann eine Lampe weiterleuchten?', 'Klemme A ab. Wechsle zur Parallelschaltung, ohne A anzuschließen. Was ändert sich für B?', 'Physiksimulationen', 'Schaltung erklären', 'Virtuelles Chemielabor', 'Zwei farblose Lösungen. Wer hat zu viel Säure zugegeben?', 'Rechnung prüfen', 'Chemieversuche', 'Virtuelle Nierensektion'],
  jp: ['バーチャル物理実験室', '片方の電球だけを光らせるには？', '電球Aを外したまま、直列から並列に切り替えます。Bはどうなりますか。', '物理シミュレーション', '回路の解説', 'バーチャル化学実験室', 'どちらも無色。酸を入れすぎたのはどちら？', '計算を確認', '化学実験を見る', '腎臓のバーチャル解剖']
};

function ExtraAcid({ language }) {
  const [answer, choose] = useState(null);
  const t = courseCopy[language];
  const decimal = n => n.toFixed(2).replace('.', ['fr','es','de'].includes(language) ? ',' : '.');
  return <div className="home-dose">
    <div role="group" aria-labelledby="home-acid">
      {[0.35, 0.65, 1.65].map(value =>
        <button key={value} type="button" aria-pressed={answer === value} onClick={() => choose(value)}>
          {decimal(value)} mL
        </button>)}
    </div>
    <span aria-live="polite">{answer !== null && (answer === 0.65
      ? t.yes + ' · ' + decimal(25) + ' − ' + decimal(24.35) + ' = ' + decimal(answer) + ' mL'
      : t.no)}</span>
  </div>;
}

function SlidePreview({ language }) {
  const [split, setSplit] = useState(50);
  const lab = microscope[language];
  return <div className="home-eye">
    <div className="home-view">
      {['onion', 'potato'].map((name, i) =>
        <img key={name} loading="lazy" draggable="false" src={'/labs/microscopy/' + name + '-mid.webp'} alt=""
          style={{ clipPath: i ? 'inset(0 0 0 ' + split + '%)' : undefined }} />)}
      <span aria-hidden="true" style={{ left: split + '%' }}>↔</span>
      <input aria-label={scope[language].divider} type="range" min="0" max="100" value={split}
        onChange={e => setSplit(Number(e.target.value))} />
    </div>
    <div className="home-slide-key">{lab.samples.map(name => <span key={name}>{name}</span>)}</div>
    <small>{scope[language].divider}</small>
  </div>;
}

export default function HomePractical({ language = 'en' }) {
  const [physics, question, tryIt, physicsLink, explain, chemistry, title, check, chemistryLink, biology] = prompts[language];
  const { circuits, titration } = students[language].challenges;
  const path = route => getLocalizedPath(route, language);
  return (
    <section className="home-investigate" id="try-a-lab" aria-labelledby="home-lab-title">
      <h2 className="home-lab-title" id="home-lab-title">{words[language].title}</h2>
      <fieldset className="home-lab-picker" aria-labelledby="home-lab-title">
      <div className="home-lab-options">
        {['physics', 'chemistry', 'biology'].map(subject =>
          <label key={subject}>
            <input type="radio" name="home-subject" id={'lab-' + subject} defaultChecked={subject === 'physics'} />
            <span>{labs[language][subject]}</span>
          </label>)}
      </div>
      <div className="investigate-pair electric">
        <div>
          <a className="subject" href={path('/physics/')}>{physics} ↗</a>
          <h3 id="home-circuit">{question}</h3>
          <p>{tryIt}</p>
          <details>
            <summary>{explain}</summary>
            <p>{circuits.answer}</p>
            <a href="https://assets.openstax.org/oscms-prodcms/media/documents/STUDENT_-_AP_Physics_Lab_Manual_Full.pdf#page=100">OpenStax · AP Physics Lab Manual (PDF)</a>
          </details>
          <nav aria-label={physics}>
            <a href={path('/physics-simulator/')}>{physicsSim[language].heading} →</a>
            <a href={path('/students/circuits/')}>{circuits.heading} →</a>
            <a href={path('/physics/') + '#experiments'}>{physicsLink} →</a>
          </nav>
        </div>
        <LampPreview language={language} />
      </div>
      <div className="investigate-pair acid">
        <a href={path('/students/titration/')} aria-label={titration.heading}>
          <img src="/labs/titration/preview.webp" width="960" height="720" loading="lazy" alt="" />
        </a>
        <div>
          <a className="subject" href={path('/chemistry/')}>{chemistry} ↗</a>
          <h3 id="home-acid">{title}</h3>
          <p>{titration.task}</p>
          <ExtraAcid language={language} />
          <details>
            <summary>{check}</summary>
            <p>{titration.answer}</p>
            <a href="https://edu.rsc.org/infographics/all-you-need-to-teach-titration-effectively/4020326.article">Royal Society of Chemistry · Titration</a>
          </details>
          <nav aria-label={chemistry}>
            <a href={path('/chemistry-simulator/')}>{chemistrySim[language].action} →</a>
            <a href={path('/students/titration/')}>{titration.heading} →</a>
            <a href={path('/chemistry/')}>{chemistryLink} →</a>
          </nav>
        </div>
      </div>
      <div className="investigate-pair cells">
        <div>
          <a className="subject" href={path('/biology/')}>{microscope[language].biology} ↗</a>
          <h3>{words[language].cells}</h3>
          <p>{words[language].hint}</p>
          <details>
            <summary>{scope[language].how}</summary>
            <p>{scope[language].shapes}</p>
            <a href="https://www.open.edu/openlearncreate/mod/oucontent/view.php?id=161612&section=5.6">Open University · {microscope[language].samples[0]} ↗</a>
          </details>
          <nav aria-label={labs[language].biology}>
            <a href={path('/virtual-microscope/')}>{scope[language].action} →</a>
            <a href={path('/students/microscopy/') + '#mini-lab'}>{microscope[language].try} →</a>
            <a href={path('/students/virtual-kidney-dissection/')}>{kidney[language].title} · {physicsSim[language].quiz} →</a>
          </nav>
        </div>
        <SlidePreview language={language} />
      </div>
      </fieldset>
      <div className="investigate-more">
        <a href={path('/biology/') + '#kidney'} title={kidney[language].title}>{biology} →</a>
        <a href={path('/free-virtual-labs/')}>{launch[language].free} →</a>
      </div>
    </section>
  );
}
