import { labFigure } from '../../i18n/labFigure';
import React from "react";
import { getLocalizedPath, getCurrentLanguage } from '../../i18n';

const language = getCurrentLanguage();

export const title = "UK school AI funding and the £49m figure";
export const date = "2026-02-15";
export const slug = "uk-government-ai-education-funding-2026";
export const description = "The £49m figure combines separate investments in school connectivity and AI development. Check what these programmes mean for your science department.";
export const keywords = [
  "UK AI education funding 2026",
  "government EdTech investment",
  "AI in schools UK",
  "TechFirst programme",
  "AI marking tools",
  "education technology grants"
];

export const content = (
  <div>
    <p>The £49m figure combines different announcements. It does not describe a single pot schools can apply to for AI subscriptions.</p>
    <h2>Connectivity and development</h2>
    <p>The government announced £45m for school connectivity. An earlier initiative set aside £3m for education data and £1m to help developers use it.</p>
    <ul>
      <li><a href="https://www.gov.uk/government/news/no-child-left-behind-in-plans-to-narrow-the-digital-divide-in-education">Department for Education · £45m</a></li>
      <li><a href="https://www.gov.uk/government/speeches/minister-morgans-geis-speech">Department for Education · £3m + £1m</a></li>
    </ul>
    <p><a href="https://www.gov.uk/government/publications/skills-england-annual-skills-report-and-sectoral-skills-needs-assessments-2026/skills-england-annual-skills-report-2026">TechFirst</a> supports digital skills. Before budgeting for software, ask your school’s budget lead which activity is eligible, who can apply and how to approve the supplier.</p>
    <h2>A check for science departments</h2>
    <p>For a titration, compare the time needed to review pupils’ techniques with your usual approach and with a replay. Ask teachers whether the evidence changes their feedback. Cost both approaches for the same number of pupils.</p>
    <p><a href="/grants/">School funding guide</a></p>

    {labFigure('replay', 'en')}

    <h2>Related Articles</h2>
    <ul>
      <li>
        <a href={getLocalizedPath("/blog/ai-assessment-crisis-solution", language)}>
          AI Assessment: How Technology Is Addressing the Marking Crisis
        </a>
      </li>
      <li>
        <a href={getLocalizedPath("/blog/ai-science-tutor-classroom-what-works", language)}>
          AI Science Tutors in the Classroom: What Actually Works?
        </a>
      </li>
      <li>
        <a href={getLocalizedPath("/blog/premium-science-education-accessible-grants", language)}>
          How to Budget for a School Science Lab Trial
        </a>
      </li>
    </ul>
  </div>
);
