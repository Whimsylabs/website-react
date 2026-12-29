import plans from "../i18n/schoolPlans.json";
import React from "react";
import Header from "./Header";
import Footer from "./Footer";
import journeys from '../i18n/journeys.json';
import VirtualLabWorksheet from "./VirtualLabWorksheet";
import { getLocalizedPath } from "../i18n";
import en from "../i18n/buyerGuide/en.json";
import es from "../i18n/buyerGuide/es.json";
import fr from "../i18n/buyerGuide/fr.json";
import de from "../i18n/buyerGuide/de.json";
import ja from "../i18n/buyerGuide/ja.json";
import "./ChooseVirtualLabPage.css";

const languages = { en, es, fr, de, jp: ja };
const readingPaths = [
  "/ai-assessment/", "/send/", "/data-security/", "/grants/",
  "/blog/how-to-choose-virtual-lab-software-school/",
  "/blog/virtual-lab-software-guide-2026/",
  "/blog/why-traditional-virtual-labs-fail-physics-engine/",
  "/blog/purpose-built-ai-education-difference/",
  "/blog/virtual-labs-vs-physical-labs-cost-benefit-analysis/",
];

export default function ChooseVirtualLabPage({ language = "en" }) {
  const locale = language === "ja" ? "jp" : language;
  const copy = languages[locale] || en;
  const guide = journeys[locale];
  const local = path => getLocalizedPath(path, locale);

  return (
    <div className="cvl-guide">
      <Header language={locale} />
      <main id="main-content" className="cvl-main">
        <header className="cvl-hero">
          <div className="cvl-wrap cvl-hero-inner">
            <div className="cvl-intro">
              <p className="cvl-audience">{copy.audience}</p>
              <h1>{copy.title}</h1>
              <p className="cvl-lede">{copy.intro}</p>
              <div className="cvl-actions">
                <a className="cvl-button" href={local("/students/titration/")}>{guide.titrate} <span aria-hidden="true">→</span></a>
                <a className="cvl-text-link" href={local("/practical-skills-assessment/") + "#compare-attempts"}>{copy.seeTest}</a>
              </div>
            </div>
            <figure className="cvl-photo">
              <img src="/images/whimsycat-observing.jpg" alt={copy.photo} width="829" height="469" />
              <figcaption>{copy.caption}</figcaption>
            </figure>
          </div>
        </header>

        <div className="cvl-wrap cvl-body">
          <section id="bench-test" className="cvl-test" aria-labelledby="cvl-test-title">
            <div className="cvl-test-intro">
              <h2 id="cvl-test-title">{copy.testTitle}</h2>
              <p>{copy.testIntro}</p>
            </div>
            <ol className="cvl-steps">
              {copy.steps.map(([title, text], i) => (
                <li key={title}>
                  <span className="cvl-step-no" aria-hidden="true">{i + 1}</span>
                  <div><h3>{title}</h3><p>{text}</p></div>
                </li>
              ))}
            </ol>
            <div className="cvl-vendors">
              <a href={local("/experiment-builder/")}>{guide.builder} →</a>
              <a href={local("/practical-skills-assessment/")}>{guide.assessment} →</a>
            </div>
            <details className="cvl-reading">
              <summary>{copy.formatQuestion}</summary>
              <p>{copy.formatAdvice}</p>
            </details>
          </section>

          <details className="cvl-reading">
            <summary>{copy.sheet}</summary>
            <VirtualLabWorksheet copy={copy} />
          </details>

          <section className="cvl-fit" aria-labelledby="cvl-fit-title">
            <img src="/images/cat_beaker.png" alt="" width="75" height="75" loading="lazy" />
            <div>
              <h2 id="cvl-fit-title">{copy.fitTitle}</h2>
              <p>{copy.fitBody}</p>
              <div className="cvl-actions">
                <a className="cvl-button" href={local("/school-trial/") + '?from=choose-virtual-lab'}>{copy.trial} <span aria-hidden="true">→</span></a>
                <a className="cvl-text-link" href="/images/grading%20dashboard3.jpg">{copy.capture}</a>
              </div>
              <p>{plans[locale].custom} <a className="cvl-text-link" href={local("/school-pricing/") + "#full-conversion"}>{plans[locale].conversion} →</a></p>
              <p><a className="cvl-text-link" href={local("/school-pricing/")}>{guide.counter} →</a></p>
            </div>
          </section>
          <details className="cvl-reading">
            <summary>{copy.more}</summary>
            <ul>{readingPaths.map((path, i) => <li key={path}><a href={local(path)}>{copy.links[i]}</a></li>)}</ul>
          </details>
        </div>
      </main>
      <Footer language={locale} />
    </div>
  );
}
