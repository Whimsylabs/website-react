import React, { useEffect, useRef } from "react";
import "./SubjectLab.css";
import "./PhysicsPage.css";
import journeys from "../i18n/journeys.json";
import studentCopy from "../i18n/students.json";
import Header from "./Header";
import Footer from "./Footer";
import withTranslation from "./withTranslation";
import { getLocalizedPath } from "../i18n";
import Wave from "./labWave";
import initSubjectLab from "./subjectLab";
import classroom from "../i18n/subjectLabs/classroom";
import physics from "../i18n/subjectLabs/physics";

const PhysicsPage = ({ t, currentLang }) => {
  const language = currentLang === "ja" ? "jp" : currentLang;
  const labels = classroom[language] || classroom.en;
  const extra = physics[language] || physics.en;
  const pageRef = useRef(null);

  // Progressive enhancement only, the page is complete without this running.
  useEffect(() => initSubjectLab(pageRef.current), []);

  const featured = [
    { key: "circuits", shot: "/images/Sandbox.jpg", hue: "#d97706", soft: "rgba(217, 119, 6, 0.14)" },
    { key: "mechanics", shot: "/images/handGrabbingSmall.png", hue: "#0e8fc7", soft: "rgba(20, 183, 255, 0.14)" },
    { key: "waves", shot: "/images/Challenges.jpg", hue: "#c2107a", soft: "rgba(224, 27, 132, 0.12)" },
    { key: "optics", shot: "/images/finalLab.png", hue: "#6d4ae0", soft: "rgba(109, 74, 224, 0.13)" },
  ];

  // Hoist geometry, shared with subjectLab.js
  const CX = 60;
  const R = 30;
  const GEAR_Y = 58;
  const TOP = GEAR_Y + R;

  return (
    <main className="lab-page lab-page--physics" ref={pageRef}>
      <Header language={language} />

      <div className="lab-body" data-lab-body>
        {/* The hoist hangs down the right margin, outside the text column */}
        <div className="lab-rail" data-lab-hoist-rail aria-hidden="true">
          <div className="lab-rail-sticky">
            <div className="lab-instrument">
              <svg viewBox="0 0 120 640" focusable="false">
                {/* Mount */}
                <line x1="16" y1="12" x2="104" y2="12" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
                <line x1={CX} y1="12" x2={CX} y2={GEAR_Y - R} stroke="currentColor" strokeWidth="4" />

                <g data-hoist-chain />

                {/* Gear */}
                <g transform={`translate(${CX},${GEAR_Y})`}>
                  <g data-hoist-gear>
                    {Array.from({ length: 18 }, (_, i) => (
                      <rect key={i} x="-3.2" y={-(R + 7)} width="6.4" height="8" fill="currentColor" transform={`rotate(${i * 20})`} />
                    ))}
                    <circle r={R} fill="none" stroke="currentColor" strokeWidth="5" />
                    {Array.from({ length: 8 }, (_, i) => (
                      <line key={i} x1="0" y1="0" x2="0" y2={-R} stroke="currentColor" strokeWidth="4.5" strokeLinecap="round" transform={`rotate(${i * 45})`} />
                    ))}
                    <circle r="6.5" fill="none" stroke="currentColor" strokeWidth="4.5" />
                  </g>
                </g>

                {/* Load, origin is the top of the wire, so it swings as a pendulum */}
                <g data-hoist-load transform={`translate(${CX},${TOP + 26})`}>
                  <line x1="0" y1="0" x2="0" y2="15" stroke="currentColor" strokeWidth="4" />
                  <rect x="-23" y="11" width="46" height="9" rx="2" fill="currentColor" />
                  <rect x="-18" y="20" width="36" height="38" rx="3" fill="none" stroke="currentColor" strokeWidth="4" />
                  {[1, 2, 3].map((i) => (
                    <line key={i} x1="-18" y1={20 + i * 9.5} x2="18" y2={20 + i * 9.5} stroke="currentColor" strokeWidth="2.5" opacity="0.45" />
                  ))}
                </g>
              </svg>
              <div className="lab-readout" data-lab-readout data-unit={extra.unit}>0.00 {extra.unit}</div>
            </div>
          </div>
        </div>

        {/* ================= Hero ================= */}
        <section id="main-content" className="lab-hero lab-band lab-band--dark lab-band--tex" data-lab-band="dark">
          <div className="container">
            <div className="lab-hero-grid">
              <div>
                <span className="lab-eyebrow">{extra.subject}</span>
                <h1 className="lab-hero-title">{t("physics.hero.title")}</h1>
                <p className="lab-hero-sub">{extra.subtitle}</p>
                <div className="lab-hero-cta">
                  <a href={getLocalizedPath("/school-trial/", language) + "?from=physics"} className="lab-btn">
                    {(journeys[language] || journeys.en).trial}
                  </a>
                  <a href={getLocalizedPath("/students/circuits/", language)} className="lab-btn-ghost">
                    {extra.action}
                  </a>
                </div>
              </div>
              <div className="lab-hero-art" aria-hidden="true">
                <figure className="lab-shot">
                  <img src="/images/handGrabbingSmall.png" alt="" loading="eager" />
                </figure>
              </div>
            </div>
          </div>
        </section>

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
                    <span className="mockup-badge">{labels.example}</span>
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

        {/* ---- Chain divider: grab a gold link and pull ---- */}
        <div className="container">
          <div className="lab-chain" data-lab-chain>
            <svg viewBox="0 0 620 170" preserveAspectRatio="none" focusable="false" aria-hidden="true">
              <circle cx="12" cy="30" r="5" fill="currentColor" />
              <circle cx="608" cy="30" r="5" fill="currentColor" />
              <path data-chain-curve fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" d="M12,30 L608,30" />
              <g data-chain-links />
              <g data-chain-handles />
            </svg>
            <p className="lab-chain-hint">{extra.chainHint}</p>
          </div>
        </div>

        {/* ---- Experiments ---- */}
        <section className="lab-band lab-band--tint lab-band--pad" data-lab-band="light" data-lab-section>
          <div className="container">
            <div className="animate-on-scroll lab-head-center">
              <span className="lab-eyebrow">{labels.library}</span>
              <h2 id="experiments" className="section-title">{t("physics.experiments.title")}</h2>
              <p className="section-text">{t("physics.experiments.subtitle")}</p>
            </div>

            <div data-lab-tabs>
              <div className="lab-tablist" role="tablist" aria-label={t("physics.experiments.title")}>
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
                    {t(`physics.experiments.${f.key}.title`)}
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
                      <span className="mockup-title">{t(`physics.experiments.${f.key}.title`)}</span>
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

        {/* ---- The engine: physics' equivalent of chemistry's safety section ---- */}
        <section className="lab-band lab-band--dark lab-band--tex" data-lab-band="dark" data-lab-section>
          <div className="lab-wave lab-wave--ground" aria-hidden="true">
            <svg viewBox="0 0 1200 60" preserveAspectRatio="none">
              <path d="M0,0 C220,58 420,4 620,30 C820,56 1010,14 1200,44 L1200,0 Z" fill="currentColor" />
            </svg>
          </div>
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
                      style={{
                        "--hz": ["#fbbf24", "#38bdf8", "#f472b6", "#7fe3b0"][i],
                        "--hz-soft": [
                          "rgba(251, 191, 36, 0.12)",
                          "rgba(56, 189, 248, 0.12)",
                          "rgba(244, 114, 182, 0.12)",
                          "rgba(127, 227, 176, 0.12)",
                        ][i],
                      }}
                    >
                      <b>{h.name}</b>
                      <span>{h.note}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="section-visual animate-on-scroll">
                <figure className="lab-figure">
                  <img src="/images/handGrabbingSmall.png" alt={extra.labImageAlt} loading="lazy" />
                  <figcaption>{extra.featureNote}</figcaption>
                </figure>
              </div>
            </div>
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
                        const score = [91, 74, 86, 80, 95][index];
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
                {["GCSE", "A-Level", "KS3", "KS4", "AP Physics 1", "AP Physics 2", "IB", "NGSS"].map((tag) => (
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
                  <a className="lab-link" href={getLocalizedPath("/blog/virtual-physics-lab-simulations-teach/", language)}>
                    {extra.guideLink}
                  </a>
                </li>
                <li>
                  <a className="lab-link" href={getLocalizedPath("/blog/why-traditional-virtual-labs-fail-physics-engine/", language)}>
                    {extra.engineLink}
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
                <a className="lab-cross-item" href={getLocalizedPath("/biology/", language)}>
                  <svg viewBox="0 0 54 170" aria-hidden="true" focusable="false">
                    <path d="M14,4 C40,40 14,80 40,120 C50,138 44,158 34,166" fill="none" stroke="currentColor" strokeWidth="7" strokeLinecap="round" />
                  </svg>
                  {extra.crossBiology}
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* ================= CTA ================= */}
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
                <a href={getLocalizedPath("/school-trial/", language) + "?from=physics"} className="lab-btn">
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

export default withTranslation(PhysicsPage);
