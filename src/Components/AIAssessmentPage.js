import Walkthrough from './Walkthrough';
import React from "react";
import Header from "./Header";
import Footer from "./Footer";
import BubbleContainer from "./BubbleContainer";
import { getLocalizedPath } from "../i18n";
import { useTranslation } from "../i18n/translations";
import assessmentModes from "../i18n/assessmentModes.json";
import journeys from "../i18n/journeys.json";
import "./AIAssessmentPage.css";

// Pillar page consolidating the AI-assessment blog cluster
// (Posts 20, 36, 37, 39, 40, 43) into a single landing page.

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

const AIAssessmentPage = ({ language = "en" }) => {
  const locale = language === "ja" ? "jp" : language;
  const { t } = useTranslation(locale);
  const feedback = pupilFeedback[locale] || pupilFeedback.en;
  const guide = journeys[locale] || journeys.en;
  const tLab = examples[locale];
  const path = route => getLocalizedPath(route, locale);
  return (
    <main className="container-fluid text-center p-0">
      <Header language={locale} />

      {/* Hero: dark band */}
      <section id="main-content" className="aia-hero">
        <div className="aia-hero-pattern"></div>
        <div className="aia-hero-card">
          <div className="aia-award-chips">
            <span className="aia-chip">🏆 BETT 2025 Kids&rsquo; Judge Award</span>
            <span className="aia-chip">⭐ Featured in Tech &amp; Learning’s Best of BETT 2026</span>
          </div>
          <h1 className="aia-title">
            {t('aiAssessment.title').split(' | ')[0]}
          </h1>
          <p className="aia-subtitle">
            {grading[locale].intro}
          </p>
          <p className="aia-byline">
            <a href="https://www.linkedin.com/in/drmarisafrench/" target="_blank" rel="noopener noreferrer">
              Dr Marisa French
            </a>
          </p>
          <div className="aia-hero-ctas">
            <a href={getLocalizedPath("/practical-skills-assessment/", language) + "#compare-attempts"} className="aia-btn aia-btn-primary">
              {guide.assessment}
            </a>
            <a href={getLocalizedPath("/ai-grading/", locale)} className="aia-btn aia-btn-secondary">
              {launch[locale].audit}
            </a>
          </div>
        </div>
      </section>

      <section className="aia-band aia-band--tint" id="how-it-works">
        <div className="aia-inner">
          <div className="aia-row">
            <div className="aia-row-text">
              <h2>{guide.compare}</h2>
              <p className="aia-answer">{assessmentModes[locale].method}</p>
              <p>{tLab.attempts[0].pupil} · {tLab.attempts[0].action}</p>
              <p>{tLab.attempts[1].pupil} · {tLab.attempts[1].action}</p>
              <p><strong>{tLab.reflect}</strong></p>
              <blockquote>{tLab.attempts[1].question}</blockquote>
              <a href={path('/practical-skills-assessment/') + '#compare-attempts'}>{guide.assessment} →</a>
            </div>
            <div className="aia-row-text"><MarkExample language={locale} /></div>
          </div>
        </div>
      </section>

      <section className="aia-band aia-band--white">
        <div className="aia-inner">
          <div className="aia-row">
            <Walkthrough route="/ai-assessment" language={locale} compact />
            <div className="aia-row-text">
              <h2>{launch[locale].audit}</h2>
              <p>{grading[locale].clip}</p>
              <p><a href={path('/blog/pearson-webinar-vr-assessment-ai-age/')}>{grading[locale].pearson} →</a></p>
              <p><a href="https://plc.pearson.com/en-GB/news-and-insights/assessment-evolved-redefining-formative-assessment-in-a-generative-ai-era">{grading[locale].report} ↗</a></p>
              <p className="aia-answer">{grading[locale].steps[1][1]}</p>
              <p>{grading[locale].steps[2][1]}</p>
              <p><a href="https://ofqual.blog.gov.uk/2026/01/14/using-ai-in-marking-why-technical-capability-fairness-and-transparency-all-matter/">{grading[locale].ofqual} ↗</a></p>
              <a className="aia-btn aia-btn-primary" href={path('/ai-grading/')}>{launch[locale].audit} →</a>
            </div>
          </div>
        </div>
      </section>

      {/* Band: bubble gradient. WhimsyCat safety */}
      <BubbleContainer speed={12}>
        <div className="aia-inner">
          <div className="aia-safety-card">
            <div className="aia-row reverse">
              <div className="aia-row-text">
                <h2>{feedback.question}</h2>
                <p className="aia-answer">
                  {feedback.answer}
                </p>
                <p>
                  {feedback.example}{" "}
                  <a href={getLocalizedPath("/practical-skills-assessment/", locale)}>
                    {guide.assessment}
                  </a>
                </p>
                <p>
                  <a href={"/blog/dfe-ai-safety-standards-tutor-checklist/"}>
                    {feedback.safety}
                  </a>
                </p>
              </div>
              <div className="aia-row-image">
                <img
                  src="/images/whimsycat-observing.jpg"
                  alt="WhimsyCat"
                  loading="lazy"
                />
              </div>
            </div>
          </div>
        </div>
      </BubbleContainer>

      <section className="aia-band aia-band--tint">
        <div className="aia-inner">
          <h2>{assessmentModes[locale].modes}</h2>
          <p className="aia-answer">{feedback.detail}</p>
          <p><strong>{assessmentModes[locale].exam}</strong> · {assessmentModes[locale].examText}</p>
          <div className="aia-hero-ctas">
            <a className="aia-btn aia-btn-primary" href={path('/school-trial/') + '?from=ai-assessment'}>{guide.trial}</a>
            <a className="aia-btn aia-btn-light" href={path('/experiment-builder/')}>{guide.builder}</a>
          </div>
        </div>
      </section>
      <Footer language={locale} />
    </main>
  );
};

export default AIAssessmentPage;
