import { labFigure } from '../../i18n/labFigure';
import React from "react";

export const title = "What the 2026 SEND White Paper Means for Science Teaching";
export const date = "2026-06-15";
export const slug = "send-white-paper-2026-science-practicals";
export const description =
  "What England’s proposed SEND reforms could mean in science lessons. Check a pupil’s access to practical work and discuss the result with your SENCO.";
export const keywords = [
  "SEND White Paper 2026",
  "Individual Support Plan",
  "SEND science practicals",
  "Ofsted inclusion framework 2026",
  "accessible science labs SEND",
  "evidencing SEND progress",
  "inclusive science education",
  "virtual labs SEND"
];

export const content = (
  <div>
    <p>
      England’s <a href="https://www.gov.uk/government/publications/every-child-achieving-and-thriving">schools White Paper</a> and accompanying <a href="https://www.gov.uk/government/consultations/send-reform-putting-children-and-young-people-first/send-reform-putting-children-and-young-people-first-html-version">SEND consultation</a> proposed individual support plans and changes to education, health and care plans. The proposals describe future arrangements. Follow current guidance and the pupil’s existing plan when organising support.</p>

    <h2>What can science teachers do now?</h2>
    <p>Before a practical, ask which steps the pupil wants to take independently. Agree an adjustment with the pupil and SENCO. Afterwards, ask what made a difference. The <a href="https://commonslibrary.parliament.uk/research-briefings/cbp-10550/">House of Commons Library briefing</a> gives background to the proposals.</p>

    <h2>Why Is Practical Science So Hard to Make Inclusive?</h2>

    <p>
      Every subject faces inclusion challenges, but practical science carries a distinctive set. A standard lab is full of benches at fixed heights, open flames, hot plates, glassware, scalpels, and reagents, used under time pressure in a noisy, busy room. A pupil who uses a wheelchair, a pupil with a hand tremor, a pupil whose anxiety rises around fire, or a pupil who is overwhelmed by sensory load can all find themselves excluded from the very activity that defines the subject. The usual adjustment is to let them observe while a partner or the teacher does the experiment, which quietly removes them from the learning.
    </p>

    <p>
      This sits on top of a broader decline in hands-on science. The Royal Society and EngineeringUK Science Education Tracker found that regular practical work for GCSE pupils fell from 44% in 2016 to 26% in 2023, with video demonstrations increasingly standing in for experiments pupils once carried out themselves (
      <a
        href="https://royalsociety.org/news/2024/04/science-education-tracker-2023/"
        target="_blank"
        rel="noopener noreferrer"
      >
        Royal Society, 2024
      </a>
      ). When demonstrations replace doing, the pupils who lose the most are those who were already least able to take part. A reform that promises genuine access to every pupil runs directly against this trend.
    </p>

    <h2>Which adjustments helped?</h2>
    <p>Did the pupil take the measurement? Which adjustment helped them do it? What would they like to try next? These are questions for a departmental discussion.</p>
    <p><a href="https://www.gov.uk/government/publications/school-inspection-toolkit-operating-guide-and-information/inspection-information-for-state-funded-schools-for-use-from-september-2026">Ofsted’s guidance for state-funded schools in England</a> explains how inspectors consider inclusion. Schools can use existing evidence. A separate record for every pupil in every practical is not prescribed.</p>

    <h2>Try a rehearsal before the bench session</h2>
    <p>In a virtual titration a pupil can repeat the last few drops before working with physical equipment. Try the controls with that pupil and ask about the pace, visuals and support they need. Check separately how they manage the apparatus in the school lab.</p>

    {labFigure('drops', 'en')}

    <h2>Use the replay in a conversation</h2>
    <p>Look together at when the pupil slowed down or changed equipment. Let them explain the decision. A replay gives a SENCO and teacher one example to discuss alongside the pupil’s own account and classroom observations.</p>

    <h2>Check funding with school leaders</h2>
    <p>For a pilot in England, agree a specific barrier, a change to provision and a way to review participation. Check the <a href="/grants/inclusive-mainstream-fund/">Inclusive Mainstream Fund conditions</a> before budgeting for software. A product’s accessibility features alone do not establish eligibility.</p>

    <>

    <h2>Related Articles</h2>
      <ul>
        <li>
          <a href="/blog/virtual-kidney-dissection-send-engagement/">
            Virtual Kidney Dissection: How Virtual Labs Boost SEND Engagement
          </a>
        </li>
        <li>
          <a href="/blog/premium-science-education-accessible-grants/">
            How to Budget for a School Science Lab Trial
          </a>
        </li>
        <li>
          <a href="/blog/virtual-biology-lab-dissections-microscopy/">
            The Virtual Biology Lab: Dissections and Microscopy Without the Barriers
          </a>
        </li>
        <li>
          <a href="/blog/how-to-choose-virtual-lab-software-school/">
            How to Choose Virtual Lab Software for Your School
          </a>
        </li>
      </ul>
    </>

    <div className="references-section">
      <h3>References</h3>
      <ul className="references-list">
        <li key="ref-1">
          Department for Education. (2026). Every Child Achieving and Thriving (Schools White Paper). GOV.UK.{" "}
          <a href="https://www.gov.uk/government/publications/every-child-achieving-and-thriving" target="_blank" rel="noopener noreferrer">
            https://www.gov.uk/government/publications/every-child-achieving-and-thriving
          </a>
        </li>
        <li key="ref-2">
          House of Commons Library. (2026). The Schools White Paper 2026: SEND Reform.{" "}
          <a href="https://commonslibrary.parliament.uk/research-briefings/cbp-10550/" target="_blank" rel="noopener noreferrer">
            https://commonslibrary.parliament.uk/research-briefings/cbp-10550/
          </a>
        </li>
        <li key="ref-3">
          Ofsted. (2026). What you need to know about the September 2026 updates to education inspections.{" "}
          <a href="https://educationinspection.blog.gov.uk/2026/06/12/what-you-need-to-know-about-the-september-2026-updates-to-education-inspections/" target="_blank" rel="noopener noreferrer">
            https://educationinspection.blog.gov.uk/2026/06/12/what-you-need-to-know-about-the-september-2026-updates-to-education-inspections/
          </a>
        </li>
        <li key="ref-4">
          Royal Society &amp; EngineeringUK. (2024). Science Education Tracker 2023.{" "}
          <a href="https://royalsociety.org/news/2024/04/science-education-tracker-2023/" target="_blank" rel="noopener noreferrer">
            https://royalsociety.org/news/2024/04/science-education-tracker-2023/
          </a>
        </li>
      </ul>
    </div>
  </div>
);
