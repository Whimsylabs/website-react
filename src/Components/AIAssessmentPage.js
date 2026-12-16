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

// Numbered citation superscript, links to the references list
const Cite = ({ n }) => (
  <sup className="aia-cite">
    <a href={`#aia-ref-${n}`} aria-label={`Citation ${n}`}>[{n}]</a>
  </sup>
);

// Session log row for the "under the hood" mockup
const LogRow = ({ time, cat, catClass, text, flag }) => (
  <div className={`aia-log-row ${flag ? "flagged" : ""}`}>
    <span className="aia-log-time">{time}</span>
    <span className={`aia-log-cat ${catClass}`}>{cat}</span>
    <span className="aia-log-text">{text}</span>
  </div>
);

const pupilFeedback = {
  en: {
    question: "Can pupils chat with WhimsyCat?",
    answer: "WhimsyCat has no open-ended pupil chat. It uses the actions and readings from a practical to give each pupil personalised feedback and ask a question about their method.",
    example: "For example, one pupil corrected a setting on a viscometer. WhimsyCat picked up that correction in the feedback. It also used the pupil’s pH readings to ask how they would check the probe was ready to use.",
    safety: "Read our guide to the DfE’s AI safety standards for schools",
    guide: "Guide.",
    detail: "WhimsyCat can offer a hint when a pupil gets stuck. Afterwards, a reflection question invites them to explain a decision from their own experiment."
  },
  es: {
    question: "¿Puede el alumnado chatear con WhimsyCat?",
    answer: "WhimsyCat no ofrece un chat abierto al alumnado. A partir de las acciones y mediciones de cada estudiante, ofrece comentarios personalizados y plantea una pregunta sobre el método empleado.",
    example: "En una práctica, un estudiante corrigió un ajuste del viscosímetro. WhimsyCat destacó la corrección y, a partir de las lecturas de pH, le preguntó cómo comprobaría que la sonda estaba lista.",
    safety: "Consulta nuestra guía sobre las normas de seguridad de la IA del Ministerio de Educación de Inglaterra",
    guide: "Orientación.",
    detail: "WhimsyCat puede dar una pista si alguien se atasca. Al terminar, una pregunta invita a cada estudiante a explicar una decisión que tomó durante su experimento."
  },
  fr: {
    question: "Les élèves peuvent-ils discuter avec WhimsyCat ?",
    answer: "WhimsyCat ne propose pas de conversation libre aux élèves. Il s’appuie sur les gestes et les mesures de chaque élève pour lui donner un retour personnalisé et l’interroger sur sa méthode.",
    example: "Lors d’un TP, un élève a corrigé le réglage d’un viscosimètre. WhimsyCat a relevé cette correction. À partir des mesures de pH de l’élève, il lui a aussi demandé comment il vérifierait que la sonde était prête.",
    safety: "Consulter notre guide des normes de sécurité de l’IA du ministère de l’Éducation anglais",
    guide: "Accompagnement.",
    detail: "WhimsyCat peut donner un indice à un élève qui bloque. Après le TP, une question l’invite à expliquer une décision prise pendant son expérience."
  },
  de: {
    question: "Können Schülerinnen und Schüler mit WhimsyCat chatten?",
    answer: "WhimsyCat bietet keinen offenen Chat. Anhand der Arbeitsschritte und Messwerte gibt WhimsyCat jeder Schülerin und jedem Schüler eine persönliche Rückmeldung und stellt eine Frage zum eigenen Vorgehen.",
    example: "In einem Versuch wurde die Einstellung am Viskosimeter korrigiert. WhimsyCat hob diese Korrektur hervor und fragte anhand der gemessenen pH-Werte, wie sich prüfen ließe, ob die Sonde einsatzbereit ist.",
    safety: "Unser Leitfaden zu den KI-Sicherheitsstandards des englischen Bildungsministeriums",
    guide: "Unterstützung.",
    detail: "Wer nicht weiterkommt, kann von WhimsyCat einen Hinweis bekommen. Im Anschluss regt eine Frage dazu an, eine Entscheidung aus dem eigenen Versuch zu erklären."
  },
  jp: {
    question: "生徒はWhimsyCatと自由にチャットできますか？",
    answer: "WhimsyCatには、生徒が自由に対話するチャット機能はありません。実験中の操作や測定値をもとに、一人ひとりにフィードバックを返し、自分の実験方法を振り返る質問をします。",
    example: "ある生徒は、実験の途中で粘度計の設定ミスに気づき、修正しました。WhimsyCatはその点を評価し、さらに生徒のpH測定値をもとに、プローブの準備が整ったことをどう確認するか尋ねました。",
    safety: "英国教育省の学校向けAI安全基準についての解説を読む",
    guide: "学習支援。",
    detail: "生徒が行き詰まると、WhimsyCatがヒントを出すことがあります。実験後には、自分が下した判断の理由を考えるための質問が届きます。"
  }
};

const AIAssessmentPage = ({ language = "en" }) => {
  const locale = language === "ja" ? "jp" : language;
  const { t } = useTranslation(locale);
  const feedback = pupilFeedback[locale] || pupilFeedback.en;
  const guide = journeys[locale] || journeys.en;
  return (
    <main className="container-fluid text-center p-0">
      <Header currentLang={language} />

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
            {assessmentModes[locale].method}
          </p>
          <p className="aia-byline">
            Written by{" "}
            <a href="https://www.linkedin.com/in/drmarisafrench/" target="_blank" rel="noopener noreferrer">
              Dr Marisa French
            </a>
          </p>
          <div className="aia-hero-ctas">
            <a href={getLocalizedPath("/practical-skills-assessment/", language) + "#compare-attempts"} className="aia-btn aia-btn-primary">
              {guide.assessment}
            </a>
            <a href={getLocalizedPath("/features/", language)} className="aia-btn aia-btn-secondary">
              Explore Features
            </a>
          </div>
        </div>
      </section>

      {/* Stats: lavender tint band */}
      <section className="aia-stats" aria-label="The assessment problem in three numbers">
        <div className="aia-stat">
          <span className="aia-stat-value">94%</span>
          <span className="aia-stat-label">
            of UK undergraduates use generative AI to help with assessed work<Cite n={4} />
          </span>
        </div>
        <div className="aia-stat">
          <span className="aia-stat-value">40%</span>
          <span className="aia-stat-label">
            how often AI and human graders agree exactly when marking the same essay<Cite n={2} />
          </span>
        </div>
        <div className="aia-stat">
          <span className="aia-stat-value">82%</span>
          <span className="aia-stat-label">
            of educators worry about students using generative AI on assignments<Cite n={3} />
          </span>
        </div>
      </section>

      {/* Band: white. The problem, side by side */}
      <section className="aia-band aia-band--white" aria-label="Why detection fails and what to do instead">
        <div className="aia-inner">
          <div className="aia-duo">
            <div className="aia-duo-card">
              <h2>Why Doesn&rsquo;t AI Detection Work?</h2>
              <p className="aia-answer">
                <strong>Direct answer:</strong> AI detectors can&rsquo;t
                reliably tell human writing from machine writing, and their
                mistakes land on real students. Reported false-positive rates
                run between 5% and 20%<Cite n={1} />, and a study presented at
                the 2024 American Educational Research Association conference
                found AI and human graders reach exact agreement only about
                40% of the time<Cite n={2} />.
              </p>
              <p>
                Detection also turns the classroom adversarial. Students are
                treated as cheats until proven innocent, and the tools flag
                non-native English speakers and neurodivergent students most
                often. In Pearson&rsquo;s 2025 formative-assessment research,
                82% of educators said they were concerned about students using
                generative AI on assignments<Cite n={3} />. Two years of
                detection tools haven&rsquo;t shifted that number, because
                catching AI text doesn&rsquo;t bring back the learning the
                assignment was meant to produce. The fix isn&rsquo;t better
                policing. It&rsquo;s setting work AI can&rsquo;t do.
              </p>
            </div>
            <div className="aia-duo-card">
              <h2>What Is Process-Based Assessment?</h2>
              <p className="aia-answer">
                Process-based assessment gives credit for how a pupil
                works. A written answer can describe careful technique. The
                replay shows whether the pupil used it.
              </p>
              <p>
                A correct molarity at the end of a titration tells you very
                little on its own. The student may have reasoned carefully,
                copied a neighbour, or guessed. The process tells you what the
                number hides: did they clear the air bubble from the burette,
                slow to dropwise near the endpoint, and repeat the anomalous
                reading? Pearson&rsquo;s research found educators rank essays
                and multiple-choice questions as the formats most vulnerable
                to AI misuse, and simulations as the least<Cite n={3} />.
                Compare the report with what the pupil actually did.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Band: soft tint. How grading works */}
      <section className="aia-band aia-band--tint" aria-label="How WhimsyLabs grades the process">
        <div className="aia-inner">
          <div className="aia-row">
            <div className="aia-row-text">
              <h2>How Does WhimsyLabs Grade the Process?</h2>
              <p className="aia-answer">
                A pupil can write “I added the solution drop by drop”.
                The replay gives you a way to check that claim. You can see
                their equipment choices, how they handled the burette and
                when they stopped adding liquid.
              </p>
              <p>
                Those actions contribute to the suggested mark. One reflection
                question draws on the pupil’s own attempt. A generic answer
                may describe the right method and still miss what happened
                at their bench.
              </p>
              <p>
                Review the evidence and decide which steps deserve credit.
                You can also use a replay to choose what to demonstrate in
                the next lesson.
              </p>
            </div>
            <div className="aia-row-image">
              <img
                src="/images/grading dashboard.jpg"
                alt="WhimsyLabs AI grading breakdown scoring experimental procedure, data collection, lab safety, and scientific communication for a student"
                loading="lazy"
              />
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
                  <a href={getLocalizedPath("/blog/dfe-ai-safety-standards-tutor-checklist/", language)}>
                    {feedback.safety}
                  </a><Cite n={6} />
                </p>
              </div>
              <div className="aia-row-image">
                <img
                  src="/images/whimsycat-observing.jpg"
                  alt="WhimsyCat, the WhimsyLabs AI tutor, observing a student's virtual experiment without a chat window"
                  loading="lazy"
                />
              </div>
            </div>
          </div>
        </div>
      </BubbleContainer>

      {/* Band: dark. Under the hood */}
      <section className="aia-band aia-band--dark" id="how-it-works" aria-label="How action-based grading works">
        <div className="aia-inner">
          <h2>Under the Hood: How Action-Based Grading Actually Works</h2>
          <p className="aia-answer aia-answer-dark">
            WhimsyLabs uses the equipment a pupil chose and the
            steps they took to suggest marks. You can replay a particular
            decision, check the feedback and decide on the final mark.
          </p>
          <div className="aia-pipeline-grid">
            <ol className="aia-pipeline-list">
              <li>
                <strong>Capture.</strong> The session records actions such
                as choosing a pipette, transferring a liquid and adding an indicator.
              </li>
              <li>
                <strong>Follow the method.</strong> Check the order of those
                actions alongside the readings. Did the pupil pause to check
                the colour before adding another drop?
              </li>
              <li>
                <strong>Assess.</strong> Equipment choice and technique make
                up a substantial part of the suggested mark. One reflection
                question asks the pupil to explain a decision from their own attempt.
              </li>
              <li>
                <strong>{feedback.guide}</strong> {feedback.detail}
              </li>
              <li>
                <strong>Replay.</strong> Watch the last few drops of the
                titration. Use the replay to check a suggested mark or show
                the pupil where to slow down next time.
              </li>
            </ol>
            <div className="aia-log-mockup" aria-hidden="true">
              <div className="aia-log-header">
                <span className="aia-log-title">Lab Session Log</span>
                <span className="aia-log-badge">Example</span>
              </div>
              <div className="aia-log-body">
                <LogRow time="00:12" cat="Safety" catClass="cat-safety" text="Put on safety goggles" />
                <LogRow time="02:34" cat="Equipment" catClass="cat-equipment" text="Picked up 250mL conical flask" />
                <LogRow time="03:18" cat="Transfer" catClass="cat-transfer" text="Pipetted 25.00mL HCl into flask" />
                <LogRow time="05:02" cat="Reagent" catClass="cat-reagent" text="Added 3 drops phenolphthalein" />
                <LogRow time="09:47" cat="Safety" catClass="cat-safety" text="Bench spillage cleaned promptly" flag />
                <LogRow time="14:21" cat="Reaction" catClass="cat-reaction" text="Neutralisation endpoint detected" />
              </div>
              <div className="aia-log-footer">
                <span className="aia-log-score">Safety score: 96/100</span>
                <span className="aia-log-replay">▶ Replay available</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Band: white. Student AI use + authorities */}
      <section className="aia-band aia-band--white" aria-label="Student AI use and what the authorities say">
        <div className="aia-inner">
          <div className="aia-section">
            <h2>Do Students Really Use AI That Much?</h2>
            <p className="aia-answer">
              <strong>Direct answer:</strong> Yes. The Higher Education Policy
              Institute&rsquo;s 2026 Student Generative AI Survey found 94% of
              UK undergraduates use generative AI to help with assessed work,
              and 12% put AI-generated text straight into their
              submissions<Cite n={4} />.
            </p>
            <p>
              That figure isn&rsquo;t evidence of mass cheating. It&rsquo;s
              evidence that grading things AI produces effortlessly no longer
              measures learning. While the mark rewards the final document,
              using AI to make it is the rational move. Grade the process
              instead and the incentives flip: students can still use AI to
              revise, but the skills being marked (technique, observation,
              adapting when a practical goes wrong) have to be shown
              first-hand.
            </p>
          </div>

          <div className="aia-authorities">
            <h2>What Do the OECD and DfE Say?</h2>
            <p className="aia-answer">
              Ask two questions when you review a tool. Can you see
              how a pupil reached an answer? Can you choose when to switch
              guidance off?
            </p>
            <ul className="aia-authority-list">
              <li>
                The{" "}
                <a
                  href="https://www.oecd.org/en/publications/oecd-digital-education-outlook-2026_062a7394-en.html"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  OECD Digital Education Outlook 2026
                </a>{" "}
                concludes that assessment focused only on final outputs is
                becoming inadequate, and urges educators to look at how
                students engage with learning. It also warns about cognitive
                offloading, citing studies where AI-assisted students
                completed tasks 48% more successfully but performed 17% worse
                once the AI was taken away<Cite n={5} />.
              </li>
              <li>
                The{" "}
                <a
                  href="https://www.gov.uk/government/publications/generative-ai-product-safety-standards/generative-ai-product-safety-standards"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  DfE&rsquo;s generative AI product safety standards
                </a>{" "}
                address harmful content, dependence and the risks of
                outsourcing thinking to a tool<Cite n={6} />. WhimsyCat responds
                to pupils’ actions during practice. There is no pupil chat box.
                In exam mode pupils work without coaching.
              </li>
              <li>
                <a
                  href="https://plc.pearson.com/en-GB/news-and-insights/assessment-evolved-redefining-formative-assessment-in-a-generative-ai-era"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Pearson&rsquo;s Assessment Evolved report
                </a>{" "}
                recommends using AI as a force multiplier for formative
                assessment while educators keep control<Cite n={3} />, and
                the{" "}
                <a
                  href="https://www.hepi.ac.uk/reports/student-generative-ai-survey-2026/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  HEPI 2026 survey
                </a>{" "}
                concludes institutions must make sure AI enhances learning
                rather than diminishing it<Cite n={4} />.
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Band: tint. Go deeper + references */}
      <section className="aia-band aia-band--tint" aria-label="Further reading and references">
        <div className="aia-inner">
          <div className="aia-deeper">
            <h2>Go Deeper: The Research Behind This Page</h2>
            <ul className="aia-deeper-list">
              <li>
                <a href={getLocalizedPath("/blog/ai-assessment-crisis-solution/", language)}>
                  AI Detection Doesn&rsquo;t Work. Process-Based Assessment Does.
                </a>{" "}
                Why detection tools fail, and what Pearson&rsquo;s 82% figure
                really tells us about assessment design.
              </li>
              <li>
                <a href={getLocalizedPath("/blog/ai-text-grading-fails-process-assessment-works/", language)}>
                  When AI Misreads &ldquo;At Least One&rdquo;: Why Text-Based Grading Fails
                </a>{" "}
                How semantic ambiguity breaks AI essay grading, and why
                physical actions have no synonyms.
              </li>
              <li>
                <a href={getLocalizedPath("/blog/process-based-lab-assessment-future/", language)}>
                  Grading the Process, Not the Answer: The Future of Lab Assessment
                </a>{" "}
                How Arizona State&rsquo;s Dreamscape Learn grades reasoning
                pathways, and what process data reveals about learning.
              </li>
              <li>
                <a href={getLocalizedPath("/blog/oecd-process-oriented-assessment-validation/", language)}>
                  OECD Says Grade the Process, Not the Product
                </a>{" "}
                What the OECD Digital Education Outlook 2026 recommends, and
                what it means for science teachers.
              </li>
              <li>
                <a href={getLocalizedPath("/blog/student-ai-use-assessment-crisis-solution/", language)}>
                  94% of Students Use AI for Assessed Work. Here&rsquo;s Why That&rsquo;s Not the Problem.
                </a>{" "}
                The HEPI 2026 survey findings, and why assessment, not
                students, must change.
              </li>
              <li>
                <a href={getLocalizedPath("/blog/dfe-ai-safety-standards-tutor-checklist/", language)}>
                  A teacher’s checklist for AI in the science classroom
                </a>{" "}
                How a tutor uses lab observations to guide pupils without
                an open-ended chat.
              </li>
            </ul>
          </div>

          <div className="aia-references" id="aia-references">
            <h2>References</h2>
            <ol className="aia-reference-list">
              <li id="aia-ref-1">
                CT Mirror (2026).{" "}
                <a href="https://ctmirror.org/2026/03/05/my-school-is-grading-me-with-ai-it-got-my-grade-wrong/" target="_blank" rel="noopener noreferrer">
                  My school is grading me with AI. It got my grade wrong.
                </a>
              </li>
              <li id="aia-ref-2">
                The Hechinger Report.{" "}
                <a href="https://hechingerreport.org/proof-points-ai-essay-grading/" target="_blank" rel="noopener noreferrer">
                  Proof Points: AI essay grading
                </a>
              </li>
              <li id="aia-ref-3">
                Pearson (2025).{" "}
                <a href="https://plc.pearson.com/en-GB/news-and-insights/assessment-evolved-redefining-formative-assessment-in-a-generative-ai-era" target="_blank" rel="noopener noreferrer">
                  Assessment Evolved: Redefining Formative Assessment in a Generative AI Era
                </a>
              </li>
              <li id="aia-ref-4">
                Higher Education Policy Institute (2026).{" "}
                <a href="https://www.hepi.ac.uk/reports/student-generative-ai-survey-2026/" target="_blank" rel="noopener noreferrer">
                  Student Generative AI Survey 2026
                </a>
              </li>
              <li id="aia-ref-5">
                OECD (2026).{" "}
                <a href="https://www.oecd.org/en/publications/oecd-digital-education-outlook-2026_062a7394-en.html" target="_blank" rel="noopener noreferrer">
                  OECD Digital Education Outlook 2026
                </a>
              </li>
              <li id="aia-ref-6">
                Department for Education (2026).{" "}
                <a href="https://www.gov.uk/government/publications/generative-ai-product-safety-standards/generative-ai-product-safety-standards" target="_blank" rel="noopener noreferrer">
                  Generative AI Product Safety Standards
                </a>
              </li>
            </ol>
          </div>
        </div>
      </section>

      {/* Band: dark. Final CTA */}
      <section className="aia-cta">
        <h2>{guide.trialHeading}</h2>
        <p>
          {guide.trialIntro}
        </p>
        <div className="aia-hero-ctas">
          <a href={getLocalizedPath("/school-trial/", language) + '?from=ai-assessment'} className="aia-btn aia-btn-light">
            {guide.trial}
          </a>
          <a href={getLocalizedPath("/features/", language)} className="aia-btn aia-btn-outline">
            See All Features
          </a>
        </div>
      </section>

      <Footer language={language} />
    </main>
  );
};

export default AIAssessmentPage;
