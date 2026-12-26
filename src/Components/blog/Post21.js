import { labFigure } from '../../i18n/labFigure';
import React from "react";

export const title = "Royal Society Partnership Grants for schools in 2027";
export const date = "2026-01-30";
export const slug = "royal-society-partnership-grants-vr-science-labs";
export const description = "The Royal Society reopens Partnership Grants in February 2027. Plan a pupil-led science investigation, find a STEM partner and check what the grant can cover.";
export const keywords = "Royal Society Partnership Grants, STEM, Royal Society Partnership Grants for schools in 2027";

export const content = (
  <>
    <p>The 2026 round closed on 30 November. The Royal Society will reopen applications in February 2027. It expects submission windows ending in late April, early July and late November. Check the first-stage deadline before choosing a round.</p>
    <p><a href="https://royalsociety.org/grants/partnership-grants/">Royal Society timetable</a></p>
    <h2>Which question could your pupils answer?</h2>
    <p>How does the position of a solar panel affect its output around our school? Pupils could test a circuit on screen, then collect readings at different sites. Ask a local engineer which variables to control. Repeat the measurements over a term and discuss how strong the evidence is.</p>
    <div style={{ maxWidth: '700px', margin: '2rem auto' }}>
      <iframe
        src="https://www.youtube-nocookie.com/embed/fQdEVO7fmsI"
        title="WhimsyLabs classroom demonstration" loading="lazy"
        style={{ width: '100%', aspectRatio: '16 / 9', border: 0, borderRadius: '8px' }}
        allowFullScreen
      />
    </div>
    {labFigure('lamps', 'en')}

    <h2>Plan the partnership before the purchase</h2>
    <p>A UK school or college working with pupils aged 5–18 starts the application. Agree a new investigation with an eligible practising STEM professional. Allow one to six terms. The pupils should carry out the research themselves.</p>
    <p>Up to £3,000 is available, mainly for essential project equipment. Routine departmental costs and purchases from the STEM partner are excluded. The partner cannot profit from the project. Check any proposed VR kit or licence with the Royal Society before putting it in the budget.</p>
    <ul>
      <li><a href="https://royalsociety.org/grants/partnership-grants/eligibility/">Eligibility and costs</a></li>
      <li><a href="/grants/royal-society/">See our school planning guide</a></li>
    </ul>
  </>
);
