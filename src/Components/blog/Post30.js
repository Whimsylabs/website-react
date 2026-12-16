import React from "react";
import { getLocalizedPath, getCurrentLanguage } from '../../i18n';

const language = getCurrentLanguage();

export const title = "How to Budget for a School Science Lab Trial";
export const date = "2026-02-14";
export const slug = "premium-science-education-accessible-grants";
export const description = "Build a budget for one practical, compare school funding with project grants and decide what evidence would justify a virtual lab licence for your pupils.";
export const keywords = "science education funding, school grants, accessible education technology, premium edtech, WhimsyLabs grants, educational equity";

export const content = (
  <>
    <figure className="blog-image">
      <img
        src="/images/kids_judge_bett.png"
        alt="Students from diverse schools using WhimsyLabs virtual science lab"
        style={{ width: '100%', maxWidth: '700px', margin: '0 auto 1.5rem', display: 'block', borderRadius: '8px' }}
      />
      <figcaption style={{ textAlign: 'center', fontStyle: 'italic', color: '#666', marginBottom: '1.5rem' }}>
        Premium science education technology, accessible through grant funding
      </figcaption>
    </figure>

    <p>Your department wants more pupils to practise titration before their first session at the bench. Would another set of burettes, a lunchtime practice group or a virtual rehearsal make the biggest difference? Start with the pupils who currently miss out. See <a href="https://www.nfer.ac.uk/publications/science-education-2019/" target="_blank" rel="noopener noreferrer">the NFER report</a> for background on science education.</p>

    <h2>Cost a lesson first</h2>

    <p>Invite one teacher to run a trial with a class. Count the pupils who can use a suitable computer at home and reserve places at school for anyone who needs one. Note the time a technician spends preparing the room and the time the teacher spends reviewing work. Ask colleagues whether they could repeat the lesson next term (<a href="https://doi.org/10.1007/s10956-020-09862-4" target="_blank" rel="noopener noreferrer">research on teaching technology</a>).</p>

    <p>Request a written quote for the cohort. WhimsyLabs packages include desktop and classroom VR. Desktop homework is available now. If you need headsets, price purchase, cleaning and storage separately. Include staff time, renewals and any support costs.</p>

    <h2>Check which budget fits</h2>

    <p>A school-wide licence is a question for the school budget holder. A project grant may have narrower rules. Describe the investigation, identify essential equipment and check each proposed cost before applying.</p>

    <p>For example, <a href={getLocalizedPath("/blog/royal-society-partnership-grants-vr-science-labs", language)}>Royal Society Partnership Grants for schools in 2027</a> support investigations with a STEM professional. The school cannot use this grant to buy items from its STEM partner. Check the scheme conditions before including software or naming a partner.</p>

    <h2>What would justify a licence?</h2>

    <p>Set a test the department can observe. Use the same acid sample for two practice runs. Ask pupils to slow down at the endpoint and explain why they stopped. In WhimsyLabs, look at the replay together and compare the suggested mark against your own rubric.</p>

    <p>In the next physical lesson, can pupils control the tap and recognise the colour change independently? Use <a href="https://doi.org/10.1103/PhysRevSTPER.6.020108" target="_blank" rel="noopener noreferrer">research on simulations</a> as background, then report what actually happened in your class. Record who needed help and what the teacher would change.</p>

    <h2>Agree a decision date</h2>

    <p>Ask your data protection lead to check the service before pupils take part. Agree how to review the evidence and who decides whether to renew. If the grant ends after one year, what would it cost to run the lesson again?</p>

    <p>Use the <a href={getLocalizedPath("/grants", language)}>school funding guide</a> to check application dates and exclusions. Ask the funder to confirm any uncertain costs in writing.</p>

    <div className="references-section">
      <h3>References</h3>
      <ul className="references-list">
        <li key="ref-1">
          Finkelstein, N. D., Adams, W. K., Keller, C. J., Kohl, P. B., Perkins, K. K., Podolefsky, N. S., & Reid, S. (2010). When learning about the real world is better done virtually: A study of substituting computer simulations for laboratory equipment.
          <em> Physical Review Special Topics - Physics Education Research</em>, 6(1), 020108.
          <a href="https://doi.org/10.1103/PhysRevSTPER.6.020108" target="_blank" rel="noopener noreferrer"> https://doi.org/10.1103/PhysRevSTPER.6.020108</a>
        </li>
        <li key="ref-2">
          National Foundation for Educational Research. (2019). Science Education in Schools.
          <a href="https://www.nfer.ac.uk/publications/science-education-2019/" target="_blank" rel="noopener noreferrer"> https://www.nfer.ac.uk/publications/science-education-2019/</a>
        </li>
        <li key="ref-3">
          Srisawasdi, N., & Panjaburee, P. (2020). Implementation of Game-transformed Inquiry-based Learning to Promote the Understanding of and Motivation to Learn Chemistry.
          <em> Journal of Science Education and Technology</em>, 29, 152-164.
          <a href="https://doi.org/10.1007/s10956-020-09862-4" target="_blank" rel="noopener noreferrer"> https://doi.org/10.1007/s10956-020-09862-4</a>
        </li>
      </ul>
    </div>

    <h2>Further Reading</h2>
    <ul>
      <li><a href={getLocalizedPath("/blog/royal-society-partnership-grants-vr-science-labs", language)}>Royal Society Partnership Grants for schools in 2027</a></li>
      <li><a href={getLocalizedPath("/blog/virtual-labs-vs-physical-labs-cost-benefit-analysis", language)}>Virtual Labs vs Physical Labs: The Real Cost Comparison</a></li>
      <li><a href={getLocalizedPath("/blog/whimsycat-ai-tutor-transforming-science-education", language)}>Meet WhimsyCat: The AI Tutor That Actually Understands Science</a></li>
      <li><a href={getLocalizedPath("/blog/edtech-vendor-security-questions-powerschool", language)}>10 Questions to Ask EdTech Vendors About Data Security</a></li>
    </ul>
  </>
);

export default { title, date, slug, description, keywords, content };
