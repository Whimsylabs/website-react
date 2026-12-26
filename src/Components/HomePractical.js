import React from 'react';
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

export default function HomePractical({ language = 'en' }) {
  const [physics, question, tryIt, physicsLink, explain, chemistry, title, check, chemistryLink, biology] = prompts[language];
  const { circuits, titration } = students[language].challenges;
  const path = route => getLocalizedPath(route, language);
  return (
    <section className="home-investigate" aria-labelledby="home-circuit">
      <div className="investigate-pair">
        <div>
          <a className="subject" href={path('/physics/')}>{physics} ↗</a>
          <h2 id="home-circuit">{question}</h2>
          <p>{tryIt}</p>
          <details>
            <summary>{explain}</summary>
            <p>{circuits.answer}</p>
            <a href="https://assets.openstax.org/oscms-prodcms/media/documents/STUDENT_-_AP_Physics_Lab_Manual_Full.pdf#page=100">OpenStax · AP Physics Lab Manual (PDF)</a>
          </details>
          <nav aria-label={physics}>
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
          <h2>{title}</h2>
          <p>{titration.task}</p>
          <details>
            <summary>{check}</summary>
            <p>{titration.answer}</p>
            <a href="https://edu.rsc.org/infographics/all-you-need-to-teach-titration-effectively/4020326.article">Royal Society of Chemistry · Titration</a>
          </details>
          <nav aria-label={chemistry}>
            <a href={path('/students/titration/')}>{titration.heading} →</a>
            <a href={path('/chemistry/')}>{chemistryLink} →</a>
          </nav>
        </div>
      </div>
      <div className="investigate-more">
        <a href={path('/biology/') + '#kidney'} title={kidney[language].title}>{biology} →</a>
        <a href={path('/free-virtual-labs/')}>{launch[language].free} →</a>
      </div>
    </section>
  );
}
