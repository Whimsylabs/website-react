import scopeCopy from '../i18n/virtualMicroscope.json';
import React, { useEffect, useRef } from "react";
import SubjectMedia from './miniLabs/SubjectMedia';
import "./SubjectLab.css";
import "./BiologyPage.css";
import journeys from "../i18n/journeys.json";
import studentCopy from "../i18n/students.json";
import Kidney from "./miniLabs/Kidney";
import kidney from "../i18n/kidney.json";
import Header from "./Header";
import Footer from "./Footer";
import withTranslation from "./withTranslation";
import simulations from '../i18n/simulators.json';
import { getLocalizedPath } from "../i18n";
import Wave from "./labWave";
import initSubjectLab from "./subjectLab";
import classroom from "../i18n/subjectLabs/classroom";
import biology from "../i18n/subjectLabs/biology";

const BiologyPage = ({ t, currentLang }) => {
  const language = currentLang === "ja" ? "jp" : currentLang;
  const labels = classroom[language] || classroom.en;
  const extra = biology[language] || biology.en;
  const pageRef = useRef(null);

  // Progressive enhancement only, the page is complete without this running.
  useEffect(() => initSubjectLab(pageRef.current), []);

  const featured = [
    { key: "microscopy", shot: "/labs/microscopy/preview.webp", hue: "#047857", soft: "rgba(14, 159, 110, 0.14)" },
    { key: "dissection", shot: "/labs/kidney/open.webp", hue: "#c2107a", soft: "rgba(224, 27, 132, 0.12)" },
    { key: "dna", shot: "/images/Sandbox.jpg", hue: "#6d4ae0", soft: "rgba(109, 74, 224, 0.13)" },
    { key: "photosynthesis", shot: "/images/potato.jpg", hue: "#b45309", soft: "rgba(245, 158, 11, 0.16)" },
  ];

  // One hue per ethics card, indexed against ethicsPoints
  const ETHICS_HUES = ["#0e9f6e", "#14b7ff", "#6d4ae0", "#f59e0b"];

  // Resting helix, rendered server-side so the strand exists without JS
  const H0 = 900;
  const strandPath = (offset) => {
    const pts = [];
    for (let y = -10; y <= H0 + 10; y += 6) {
      const tt = (y / 168) * Math.PI * 2 + offset;
      pts.push(`${(60 + Math.sin(tt) * 26).toFixed(2)},${y}`);
    }
    return `M${pts.join(" L")}`;
  };

  return (
    <main className="lab-page lab-page--biology" ref={pageRef}>
      <Header language={language} />

      {/* The strand spans everything between header and footer */}
      <div className="lab-body" data-lab-body>
        <div className="lab-rail lab-rail--left" data-lab-strand-rail aria-hidden="true">
          <div className="lab-rail-sticky">
            <div className="lab-instrument">
              <svg className="lab-strand" viewBox={`0 0 120 ${H0}`} data-lab-strand focusable="false">
                <g data-strand-rungs />
                <path data-strand-a d={strandPath(0)} fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" />
                <path data-strand-b d={strandPath(Math.PI)} fill="none" stroke="var(--lab-accent)" strokeWidth="3.5" strokeLinecap="round" />
                <g data-strand-marks />
              </svg>
              <div className="lab-readout" data-lab-readout data-unit={extra.unit}>0.0 {extra.unit}</div>
            </div>
          </div>
        </div>

        {/* ================= Hero ================= */}
        <section id="main-content" className="lab-hero lab-band lab-band--dark lab-band--tex" data-lab-band="dark">
          <Wave flip />
          <div className="container">
            <div className="lab-hero-grid">
              <div>
                <span className="lab-eyebrow">{extra.subject}</span>
                <h1 className="lab-hero-title">{t("biology.hero.title")}</h1>
                <p className="lab-hero-sub">{extra.subtitle}</p>
                <div className="lab-hero-cta">
                  <a href={getLocalizedPath("/school-trial/", language) + "?from=biology"} className="lab-btn">
                    {(journeys[language] || journeys.en).trial}
                  </a>
                  <a href={getLocalizedPath("/virtual-microscope/", language)} className="lab-btn-ghost">{scopeCopy[language].action}</a>
                  <a href="#kidney" className="lab-btn-ghost">
                    {kidney[language].open} ↓
                  </a>
                </div>
              </div>
              <div className="lab-hero-art" aria-hidden="true">
                <img loading="lazy" className="lab-kidney" src="/labs/kidney/open.webp" alt="" width="640" height="564" />
              </div>
            </div>
          </div>
        </section>

        <SubjectMedia subject="biology" language={language} />

        <Kidney language={language} />
        <p className="lab-container"><a className="lab-link" href={getLocalizedPath("/students/virtual-kidney-dissection/", language)}>{simulations[language].quiz} →</a></p>

        {/* ---- Overview ---- */}
        <section className="lab-band lab-band--light" data-lab-band="light" data-lab-section>
          <div className="container">
            <div className="section-grid">
              <div className="section-content animate-on-scroll">
                <span className="lab-eyebrow">{labels.overview}</span>
                <h2 className="section-title">{extra.introTitle}</h2>
                <p className="section-text">{extra.introText}</p>
                <a className="lab-link" href={getLocalizedPath("/experiment-builder/", language)}>{labels.builderLink}</a>
              </div>
              <div className="section-visual animate-on-scroll">
                <div className="mockup-container">
                  <div className="mockup-header">
                    <span className="mockup-title">{extra.readingsTitle}</span>
                  </div>
                  <div className="mockup-content">
                    {extra.readings.map(([label, value]) => (
                      <div className="actual-row" key={label}>
                        <span className="actual-property">{label}</span>
                        <span className="actual-value">{value}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>


        {/* ---- Experiments ---- */}
        <section className="lab-band lab-band--tint lab-band--pad" data-lab-band="light" data-lab-section>
          <div className="container">
            <div className="animate-on-scroll lab-head-center">
              <span className="lab-eyebrow">{labels.library}</span>
              <h2 className="section-title">{t("biology.experiments.title")}</h2>
              <p className="section-text">{t("biology.experiments.subtitle")}</p>
            </div>

            <div data-lab-tabs>
              <div className="lab-tablist" role="tablist" aria-label={t("biology.experiments.title")}>
                {featured.map((f, i) => (
                  <button
                    key={f.key}
                    className="lab-tab"
                    role="tab"
                    type="button"
                    id={`lab-tab-${f.key}`}
                    aria-controls={`lab-panel-${f.key}`}
                    aria-selected={i === 0 ? "true" : "false"}
                    style={{ "--tab-hue": f.hue, "--tab-soft": f.soft }}
                  >
                    {t(`biology.experiments.${f.key}.title`)}
                  </button>
                ))}
              </div>

              {featured.map((f, i) => (
                <div
                  key={f.key}
                  className="lab-panel"
                  role="tabpanel"
                  id={`lab-panel-${f.key}`}
                  aria-labelledby={`lab-tab-${f.key}`}
                  hidden={i !== 0}
                  style={{ "--tab-hue": f.hue, "--tab-soft": f.soft }}
                >
                  <div className="mockup-container">
                    <div className="mockup-header">
                      <span className="mockup-title">{t(`biology.experiments.${f.key}.title`)}</span>
                      <span className="mockup-badge">{labels.activity}</span>
                    </div>
                    <div className="mockup-content">
                      <div className="lab-panel-grid">
                        <div>
                          <p className="section-text">{extra.details[f.key].what}</p>
                          <ul className="lab-tags" style={{ listStyle: "none", padding: 0 }}>
                            {extra.details[f.key].skills.map((skill) => (
                              <li className="lab-tag" key={skill}>{skill}</li>
                            ))}
                          </ul>
                        </div>
                        <figure className="lab-shot">
                          <img
                            src={f.shot}
                            alt=""
                            loading="lazy"
                          />
                          <figcaption>{labels.capture}</figcaption>
                        </figure>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="animate-on-scroll">
              <h3 className="lab-faq-q" style={{ marginTop: "34px" }}>{labels.moreTitle}</h3>
              <ul className="lab-more">
                {extra.more.map((m) => (
                  <li key={m.name} style={{ flexWrap: "wrap" }}><b>{m.name}</b> {m.note}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* ---- Ethics, encapsulated: bilayer above and below, so the section
                 is literally held inside a membrane ---- */}
        <section className="lab-band lab-cell" data-lab-band="light" data-lab-section>
          <div className="lab-membrane lab-membrane--top" data-lab-membrane aria-hidden="true">
            <canvas></canvas>
          </div>
          <div className="lab-cell-inner">
          <div className="container">
            <div className="section-grid">
              <div className="section-content animate-on-scroll">
                <span className="lab-eyebrow">{extra.topic}</span>
                <h2 className="section-title">{extra.featureTitle}</h2>
                <p className="section-text">{extra.featureText}</p>
                <div className="lab-hazards">
                  {extra.points.map((h, i) => (
                    <div
                      className="lab-hazard lab-hazard--hue"
                      key={h.name}
                      style={{ "--hz": ETHICS_HUES[i % ETHICS_HUES.length] }}
                    >
                      <b>{h.name}</b>
                      <span>{h.note}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="section-visual animate-on-scroll">
                <figure className="lab-figure">
                  <img src="/labs/kidney/open.webp" alt={kidney[language].title} loading="lazy" />
                  <figcaption>{extra.featureNote}</figcaption>
                </figure>
              </div>
            </div>
          </div>
          </div>
          <div className="lab-membrane lab-membrane--bottom" data-lab-membrane aria-hidden="true">
            <canvas></canvas>
          </div>
        </section>


        {/* ---- Assessment ---- */}
        <section className="lab-band lab-band--light" data-lab-band="light" data-lab-section>
          <div className="container">
            <div className="section-grid reverse">
              <div className="section-visual animate-on-scroll">
                <div className="mockup-container">
                  <div className="mockup-header">
                    <span className="mockup-title">{extra.scoresTitle}</span>
                    <span className="mockup-badge">{labels.exampleScores}</span>
                  </div>
                  <div className="mockup-content">
                    <div className="skills-section">
                      {extra.scores.map((name, index) => {
                        const score = [86, 94, 78, 88, 93][index];
                        return (
                          <div className="skill-row" key={name}>
                            <span className="skill-name">{name}</span>
                            <div className="skill-bar-container">
                              <div className="skill-bar-bg">
                                <div className="skill-bar-fill" style={{ width: `${score}%` }}></div>
                              </div>
                            </div>
                            <span className="skill-score">{score}</span>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </div>
              <div className="section-content animate-on-scroll">
                <span className="lab-eyebrow">{labels.assessment}</span>
                <h2 className="section-title">{extra.assessmentTitle}</h2>
                <p className="section-text">{extra.assessment1}</p>
                <p className="section-text">{extra.assessment2}</p>
                <a className="lab-link" href={getLocalizedPath("/practical-skills-assessment/", language)}>{labels.assessmentLink}</a>
              </div>
            </div>
          </div>
        </section>

        <section className="lab-band lab-band--tint lab-band--pad" data-lab-band="light" data-lab-section>
          <div className="container">
            <div className="animate-on-scroll">
              <span className="lab-eyebrow">{labels.benefits}</span>
              <h2 className="section-title">{extra.lessonTitle}</h2>
              <p className="section-text">{extra.lessonText}</p>
              <ol className="lab-statband" style={{ listStyle: "none" }}>
                {extra.steps.map((step, index) => (
                  <li key={step}>
                    <span className="lab-stat-n" aria-hidden="true">{index + 1}</span>
                    <span className="lab-stat-l">{step}</span>
                  </li>
                ))}
              </ol>
              <a className="lab-link" href={getLocalizedPath("/experiment-builder/", language)}>{labels.builderLink}</a>
            </div>
          </div>
        </section>

        {/* ---- Curriculum ---- */}
        <section className="lab-band lab-band--light lab-band--pad" data-lab-band="light" data-lab-section>
          <div className="container">
            <div className="animate-on-scroll">
              <span className="lab-eyebrow">{labels.curriculum}</span>
              <h2 className="section-title">{labels.curriculumTitle}</h2>
              <p className="section-text">{labels.curriculumText}</p>
              <div className="lab-tags">
                {["GCSE", "A-Level", "KS3", "KS4", "AP Biology", "IB", "NGSS"].map((tag) => (
                  <span className="lab-tag" key={tag}>{tag}</span>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ---- FAQ, native disclosures, so the tail of the page keeps an
             interaction without any JS ---- */}
        <section className="lab-band lab-band--tint lab-band--pad" data-lab-band="light" data-lab-section>
          <div className="container">
            <div className="animate-on-scroll">
              <span className="lab-eyebrow">{labels.faq}</span>
              <h2 className="section-title">{extra.faqTitle}</h2>
              <div className="lab-faq">
                {extra.faqs.map((item, index) => (
                  <details className="lab-faq-item" key={index} open={index === 0}>
                    <summary>
                      <h3 className="lab-faq-q">{item.q}</h3>
                    </summary>
                    <p className="lab-faq-a">{item.a}</p>
                  </details>
                ))}
              </div>
            </div>
          </div>
        </section>


        {/* ---- Read next ---- */}
        <section className="lab-band lab-band--light lab-band--pad" data-lab-band="light" data-lab-section>
          <div className="container">
            <div className="animate-on-scroll">
              <span className="lab-eyebrow">{labels.next}</span>
              <h2 className="section-title">{extra.guideTitle}</h2>
              <p className="section-text">{extra.guideText}</p>
              <ul className="lab-links">
                <li>
                  <a className="lab-link" href={getLocalizedPath("/students/microscopy/", language)}>
                    {(studentCopy[language] || studentCopy.en).challenges.microscopy.heading} →
                  </a>
                </li>
                <li>
                  <a className="lab-link" href={getLocalizedPath("/blog/virtual-biology-lab-dissections-microscopy/", language)}>
                    {extra.guideLink}
                  </a>
                </li>
                <li>
                  <a className="lab-link" href={getLocalizedPath("/blog/virtual-kidney-dissection-send-engagement/", language)}>
                    {extra.caseLink}
                  </a>
                </li>
              </ul>

              <h3 className="lab-faq-q" style={{ marginTop: "30px" }}>{extra.crossTitle}</h3>
              <div className="lab-cross">
                <a className="lab-cross-item" href={getLocalizedPath("/chemistry/", language)}>
                  <svg viewBox="0 -0.5 54 170" aria-hidden="true" focusable="false">
                    <rect x="11" y="6" width="32" height="141" fill="currentColor" />
                    <circle cx="27" cy="147" r="16" fill="currentColor" />
                  </svg>
                  {extra.crossChemistry}
                </a>
                <a className="lab-cross-item" href={getLocalizedPath("/physics/", language)}>
                  <svg viewBox="0 0 54 170" aria-hidden="true" focusable="false">
                    <line x1="27" y1="0" x2="27" y2="96" stroke="currentColor" strokeWidth="7" />
                    <circle cx="27" cy="128" r="34" fill="currentColor" />
                  </svg>
                  {extra.crossPhysics}
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* ================= CTA ================= */}
        {/* Tiled like the hero, so the page ends where it began */}
        <section
          className="lab-band lab-band--dark lab-band--tiled lab-band--tex"
          data-lab-band="dark"
          style={{ padding: "90px 0" }}
        >
          <Wave />
          <div className="container">
            <div className="animate-on-scroll">
              <span className="lab-eyebrow">{labels.start}</span>
              <h2 className="section-title">{labels.ctaTitle}</h2>
              <p className="section-text">{labels.ctaText}</p>
              <div className="lab-hero-cta" style={{ marginTop: "24px" }}>
                <a href={getLocalizedPath("/school-trial/", language) + "?from=biology"} className="lab-btn">
                  {(journeys[language] || journeys.en).trial}
                </a>
                <a className="lab-btn-ghost" href={getLocalizedPath("/students/", language)}>{(studentCopy[language] || studentCopy.en).students} →</a>
              </div>
            </div>
          </div>
        </section>
      </div>

      <Footer language={language} />
    </main>
  );
};

export default withTranslation(BiologyPage);
