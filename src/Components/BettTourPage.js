import React, { useEffect, useRef, useState } from "react";
import BettMeetings from "./BettMeetings";
import launch from '../i18n/launch.json';
import Header from "./Header";
import Footer from "./Footer";
import blogPostSlugs from "../i18n/blogPostSlugs.json";
import copy from "../i18n/bettTour.json";
import { getLocalizedPath } from "../i18n";
import "./BettTourPage.css";

const links = ["/students/titration/", "/experiment-builder/", "/practical-skills-assessment/"];
const email = "mailto:inquiries@whimsylabs.ai";

function Booth({ mode, t, onExit }) {
  const modal = useRef(null);
  const frame = useRef(null);
  useEffect(() => {
    const dialog = modal.current;
    const receive = event => {
      if (event.origin === window.location.origin && event.source === frame.current.contentWindow &&
          event.data === "bett-guide") dialog.close();
    };
    window.addEventListener("message", receive);
    dialog.showModal();
    return () => window.removeEventListener("message", receive);
  }, []);

  return (
    <dialog className="sm72-modal" ref={modal} onClose={onExit} aria-label={t.title}>
      <button type="button" onClick={() => modal.current.close()}>{t.close} ×</button>
      <iframe title={t.title} ref={frame} src={"/bett-stand/visit.html?" + mode} />
    </dialog>
  );
}

export default function BettTourPage({ language = "en" }) {
  const [mode, open] = useState(null);
  const t = copy[language] || copy.en;
  const local = path => getLocalizedPath(path, language);
  const enquire = (event, id) => {
    event.preventDefault();
    open(id);
  };

  return (
    <>
      <Header language={language} />
      <main id="main-content" className="sm72">
        <div className="sm72-intro">
          <div>
            <p className="sm72-when">{t.when} · ExCeL London</p>
            <h1>WhimsyLabs <span>Bett 2027</span></h1>
            <button className="sm72-map" onClick={() => open("map")}>{t.map} ↗</button>
            <p>{t.intro}</p>
            <div className="sm72-actions">
              <button className="sm72-link" onClick={() => open("tour")}>{t.tour} →</button>
              <a href="#meet">{t.meet.title}</a>
              <a href={local("/free-virtual-labs/")}>{launch[language].free} →</a>
              <a href="#demos">{t.guide} ↓</a>
            </div>
          </div>
          <button className="sm72-preview" onClick={() => open("tour")} aria-label={t.tour}>
            <img src="/bett-stand/stand.webp" width="760" height="486" alt={t.alt} />
          </button>
        </div>
        <BettMeetings t={t.meet} language={language} />
        <div className="sm72-outreach">
          <section id="schools">
            <h2>{t.school}</h2>
            <p>{t.paid}</p>
            <p><a href={local("/school-pricing/") + "#early-bird"}>{launch[language].early} · {launch[language].start} →</a></p>
            <a className="sm72-link" href={email + "?subject=Bett%20SM72%20Founding%20Schools"}
               onClick={e => enquire(e, "schools")}>{t.schoolCTA} →</a>
          </section>
          <section id="safe">
            <h2>{t.pilot}</h2>
            <p>{t.free}</p>
            <div className="sm72-actions">
              <a className="sm72-link" href={email + "?subject=Bett%20SM72%20SafeLab%20pilot"}
                 onClick={e => enquire(e, "safe")}>{t.pilotCTA} →</a>
              <img width="138" height="71" src="/bett-stand/funded.png" alt="Funded by Ufi VocTech Trust" />
            </div>
          </section>
        </div>
        <div id="demos" className="sm72-stops">
          {t.stops.map(([title, detail, action], i) => (
            <section key={links[i]}>
              <h2><span>0{i+1}</span> {title}</h2>
              <p>{detail}</p>
              <a href={local(links[i])}>{action} →</a>
            </section>
          ))}
        </div>
        <div className="sm72-end">
          <a href={email}>{t.email}</a>
          <a href={local("/blog/" + blogPostSlugs.post59 + "/")}>{t.visitGuide} →</a>
          <a href={local("/bett-2026/")}>{t.archive} →</a>
        </div>
        {mode && <Booth mode={mode} t={{title: t.meta.title, close: t.close}} onExit={() => open(null)} />}
      </main>
      <Footer language={language} />
    </>
  );
}
