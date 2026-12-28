import Walkthrough from './Walkthrough';
import React from "react";
import Header from "./Header";
import Footer from "./Footer";
import BettDoodles from './BettDoodles';
import Liquid from './Liquid';
import { AuditDemo, FlameTest } from './AssessmentDemo';
import feature from '../i18n/featureLab.json';
import review from '../i18n/assessmentReview.json';
import './Features.css';
import { getLocalizedPath } from "../i18n";
import { useTranslation } from "../i18n/translations";
import assessmentModes from "../i18n/assessmentModes.json";
import journeys from "../i18n/journeys.json";
import "./AIAssessmentPage.css";

import launch from '../i18n/launch.json';
import grading from '../i18n/grading.json';
import examples from '../i18n/lessonExamples.json';
import { MarkExample } from './LessonExample';

const pupilFeedback = {
  en: {
    question: "Can pupils chat with WhimsyCat?",
    answer: "WhimsyCat has no open-ended pupil chat. It uses the actions and readings from a practical to give each pupil personalised feedback and ask a question about their method.",
    example: "For example, one pupil corrected a setting on a viscometer. WhimsyCat picked up that correction in the feedback. It also used the pupil’s pH readings to ask how they would check the probe was ready to use.",
    safety: "Read our guide to the DfE’s AI safety standards for schools",
    detail: "WhimsyCat can offer a hint when a pupil gets stuck. Afterwards, a reflection question invites them to explain a decision from their own experiment."
  },
  es: {
    question: "¿Puede el alumnado chatear con WhimsyCat?",
    answer: "WhimsyCat no ofrece un chat abierto al alumnado. A partir de las acciones y mediciones de cada estudiante, ofrece comentarios personalizados y plantea una pregunta sobre el método empleado.",
    example: "En una práctica, un estudiante corrigió un ajuste del viscosímetro. WhimsyCat destacó la corrección y, a partir de las lecturas de pH, le preguntó cómo comprobaría que la sonda estaba lista.",
    safety: "Consulta nuestra guía sobre las normas de seguridad de la IA del Ministerio de Educación de Inglaterra",
    detail: "WhimsyCat puede dar una pista si alguien se atasca. Al terminar, una pregunta invita a cada estudiante a explicar una decisión que tomó durante su experimento."
  },
  fr: {
    question: "Les élèves peuvent-ils discuter avec WhimsyCat ?",
    answer: "WhimsyCat ne propose pas de conversation libre aux élèves. Il s’appuie sur les gestes et les mesures de chaque élève pour lui donner un retour personnalisé et l’interroger sur sa méthode.",
    example: "Lors d’un TP, un élève a corrigé le réglage d’un viscosimètre. WhimsyCat a relevé cette correction. À partir des mesures de pH de l’élève, il lui a aussi demandé comment il vérifierait que la sonde était prête.",
    safety: "Consulter notre guide des normes de sécurité de l’IA du ministère de l’Éducation anglais",
    detail: "WhimsyCat peut donner un indice à un élève qui bloque. Après le TP, une question l’invite à expliquer une décision prise pendant son expérience."
  },
  de: {
    question: "Können Schülerinnen und Schüler mit WhimsyCat chatten?",
    answer: "WhimsyCat bietet keinen offenen Chat. Anhand der Arbeitsschritte und Messwerte gibt WhimsyCat jeder Schülerin und jedem Schüler eine persönliche Rückmeldung und stellt eine Frage zum eigenen Vorgehen.",
    example: "In einem Versuch wurde die Einstellung am Viskosimeter korrigiert. WhimsyCat hob diese Korrektur hervor und fragte anhand der gemessenen pH-Werte, wie sich prüfen ließe, ob die Sonde einsatzbereit ist.",
    safety: "Unser Leitfaden zu den KI-Sicherheitsstandards des englischen Bildungsministeriums",
    detail: "Wer nicht weiterkommt, kann von WhimsyCat einen Hinweis bekommen. Im Anschluss regt eine Frage dazu an, eine Entscheidung aus dem eigenen Versuch zu erklären."
  },
  jp: {
    question: "生徒はWhimsyCatと自由にチャットできますか？",
    answer: "WhimsyCatには、生徒が自由に対話するチャット機能はありません。実験中の操作や測定値をもとに、一人ひとりにフィードバックを返し、自分の実験方法を振り返る質問をします。",
    example: "ある生徒は、実験の途中で粘度計の設定ミスに気づき、修正しました。WhimsyCatはその点を評価し、さらに生徒のpH測定値をもとに、プローブの準備が整ったことをどう確認するか尋ねました。",
    safety: "英国教育省の学校向けAI安全基準についての解説を読む",
    detail: "生徒が行き詰まると、WhimsyCatがヒントを出すことがあります。実験後には、自分が下した判断の理由を考えるための質問が届きます。"
  }
};


const { reviewChapters } = require('../data/walkthroughs');

export default function AIAssessmentPage({ language = 'en' }) {
  const locale = language === 'ja' ? 'jp' : language;
  const { t } = useTranslation(locale);
  const [paused, setPaused] = React.useState(false);
  const feedback = pupilFeedback[locale];
  const guide = journeys[locale];
  const modes = assessmentModes[locale];
  const g = grading[locale];
  const offer = launch[locale];
  const lab = examples[locale];
  const copy = review[locale];
  const path = route => getLocalizedPath(route, locale);

  return <>
    <Header language={locale} />
    <main id="main-content" className="ft aia" data-paused={paused}>
      <section className="ft-hero">
        <BettDoodles />
        <div className="ft-wrap ft-split aia-top">
          <div>
            <h1><span className="ft-eyebrow">{t('aiAssessment.title').split(' | ')[0]}</span>{copy.hook}</h1>
            <p>{copy.intro}</p>
            <div className="aia-actions">
              <a className="aia-pill" href="#how-it-works">{offer.preview} ↓</a>
              <a href="#walkthrough">{copy.watch} ▶</a>
            </div>
          </div>
          <FlameTest language={locale} />
        </div>
        <button type="button" className="aia-motion" onClick={() => setPaused(!paused)}>
          {paused ? '▷ ' + feature[locale].resume : 'Ⅱ ' + feature[locale].pause}
        </button>
      </section>

      <Liquid section="dashboard">
        <section className="ft-wrap ft-section ft-split" id="how-it-works">
          <div>
            <span className="ft-eyebrow">{copy.sample}</span>
            <h2>{g.steps[2][0]}</h2>
            <p>{g.intro}</p>
            <p>{copy.scope} {g.steps[2][1]}</p>
            <a href="https://edu.rsc.org/experiments/testing-salts-for-anions-and-cations/464.article">{copy.flames} ↗</a>
          </div>
          <AuditDemo language={locale} />
        </section>
        <section className="ft-wrap ft-section aia-film">
          <Walkthrough route="/ai-assessment" language={locale} compact chapters={reviewChapters(locale)} />
          <div>
            <h2>{offer.audit}</h2>
            <p>{g.clip}</p>
            <p>{g.steps[1][1]}</p>
            <p>{g.steps[3][1]}</p>
            <a href={path('/ai-grading/')}>{g.question} →</a>
          </div>
        </section>
      </Liquid>

      <Liquid section="builder">
        <section className="ft-wrap ft-section ft-split">
          <div>
            <span className="ft-eyebrow">{guide.compare}</span>
            <h2>{copy.why}</h2>
            <p>{copy.method}</p>
            <p>{modes.method}</p>
            <blockquote>{lab.attempts[1].question}</blockquote>
            <a href={path('/practical-skills-assessment/') + '#compare-attempts'}>{guide.assessment} →</a>
          </div>
          <div className="aia-compare"><MarkExample language={locale} /></div>
        </section>
      </Liquid>

      <Liquid section="practice">
        <section className="ft-wrap ft-section aia-film">
          <Walkthrough route="/educators" language={locale} compact id="assignment" />
          <div>
            <h2>{modes.modes}</h2>
            <p>{modes.variation}</p>
            <p><strong>{modes.exam}</strong> · {modes.examText}</p>
            <a href={path('/experiment-builder/')}>{guide.builder} →</a>
          </div>
        </section>
        <section className="ft-wrap ft-section ft-split">
          <div>
            <h2>{feedback.question}</h2>
            <p>{feedback.answer}</p>
            <p>{feedback.example}</p>
            <a href="/blog/dfe-ai-safety-standards-tutor-checklist/">{feedback.safety} →</a>
          </div>
          <img className="aia-cat" src="/images/whimsycat-observing.jpg" alt="WhimsyCat" loading="lazy" />
        </section>
      </Liquid>

      <Liquid section="tour">
        <section className="ft-wrap ft-section ft-split">
          <div>
            <h2>{copy.sources}</h2>
            <p>{copy.guide}</p>
            <p><a href="https://educationhub.blog.gov.uk/2025/06/artificial-intelligence-in-schools-everything-you-need-to-know/">Department for Education ↗</a>
              {' · '}<a href="https://educationendowmentfoundation.org.uk/education-evidence/teaching-learning-toolkit/feedback">EEF · Feedback ↗</a></p>
            <details><summary>{g.question}</summary><p>{g.answer}</p>
              <a href="https://le.ac.uk/policies/regulations/senate-regulations/senate-regulation-7">{g.source} ↗</a>
            </details>
            <details><summary>{g.custom}</summary><p>{g.note}</p></details>
          </div>
          <div className="aia-reading">
            <a href={path('/blog/pearson-webinar-vr-assessment-ai-age/')}>{g.pearson} →</a>
            <a href="https://plc.pearson.com/en-GB/news-and-insights/assessment-evolved-redefining-formative-assessment-in-a-generative-ai-era">{g.report} ↗</a>
            <a href="https://ofqual.blog.gov.uk/2026/01/14/using-ai-in-marking-why-technical-capability-fairness-and-transparency-all-matter/">{g.ofqual} ↗</a>
            <a href={path('/data-security/')}>{t('dataSecurity.title').split('|')[0]} →</a>
          </div>
        </section>
      </Liquid>
      <Liquid section="access">
        <section className="ft-wrap ft-section ft-split">
          <div><h2>{guide.trialHeading}</h2><p>{guide.trialIntro}</p></div>
          <div className="aia-actions">
            <a className="aia-pill" href={path('/school-trial/') + '?from=ai-assessment'}>{guide.trial} →</a>
            <a href={path('/school-pricing/')}>{offer.early} →</a>
          </div>
        </section>
      </Liquid>
    </main>
    <Footer language={locale} />
  </>;
}
