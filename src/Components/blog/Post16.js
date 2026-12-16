import React from "react";
import { getLocalizedPath, getCurrentLanguage } from '../../i18n';

export const title = "What a Physics Engine Changes in a Virtual Lab";
export const date = "2026-01-12";
export const slug = "why-traditional-virtual-labs-fail-physics-engine";
export const description = "Two pupils record the same titre. Compare the steps they took, replay the colour change and decide what to ask each pupil next in a virtual lab.";
export const keywords = [
  "virtual lab limitations",
  "physics engine simulation",
  "emergent data vs canned data",
  "high-fidelity synthetic lab",
  "STEM skill gap",
  "active learning technology"
];

const RelatedArticles = () => {
  const language = getCurrentLanguage();
  return (
    <>
      <h2>Related Articles</h2>
      <ul>
        <li>
          <a href={getLocalizedPath("/blog/physicality-in-virtual-labs", language)}>
            The Importance of Physicality in Virtual Labs: A Step Beyond
            Traditional Simulations
          </a>
        </li>
        <li>
          <a href={getLocalizedPath("/blog/science-real-time-physics-simulations-virtual-labs", language)}>
            The Science Behind Real-Time Physics Simulations in Virtual Labs
          </a>
        </li>
        <li>
          <a href={getLocalizedPath("/blog/sandbox-learning-revolution-stem-education", language)}>
            The Sandbox Learning Revolution: Why Freedom to Fail is Essential for
            STEM Education
          </a>
        </li>
      </ul>
    </>
  );
};

export const content = (
  <div>
    <figure className="blog-image">
      <img
        src="/images/whimsylabssquare.jpg"
        alt="WhimsyLabs virtual laboratory showing a microscope, pH meter, pipette pump, scale with kidney, and beaker being heated over a Bunsen burner while WhimsyCat observes from above"
        style={{ width: '100%', maxWidth: '600px', margin: '0 auto 1.5rem', display: 'block', borderRadius: '8px' }}
      />
      <figcaption style={{ textAlign: 'center', fontStyle: 'italic', color: '#666', marginBottom: '1.5rem' }}>
        WhimsyLabs' physics-driven virtual laboratory environment
      </figcaption>
    </figure>

    <p>Two pupils report 24.8 mL in a titration. One flask is pale pink, the other a much deeper shade. Before you award a mark, which part of each attempt would you want to see again?</p>

    <h2>Decide where pupils need control</h2>

    <p>A short demonstration can show the class what a burette looks like and how to read its scale. To practise judgement, pupils need to decide when to slow the flow and when to stop. Think about which decisions you want them to make during rehearsal and which skills you will observe at the bench (<a
        href="https://pubs.acs.org/doi/10.1021/acs.jchemed.2c00710"
        target="_blank"
        rel="noopener noreferrer"
      >
        Accettone et al., 2023
      </a>).</p>

    <p>In the WhimsyLabs sandbox, a pupil can try another method. The simulation responds to their actions. Ask them to predict the effect of leaving the tap open as the indicator starts to change. Let them test it, then compare what they saw with their prediction.</p>

    <h2>Try the same sample twice</h2>

    <p>For the first comparison keep the acid sample and the alkali concentration fixed. In one run, add several drops together near the endpoint. In the next, add one drop at a time and swirl between drops. Replay the moment the colour changed. What did each pupil have time to notice? Discussing a specific action gives the class a concrete point for feedback (<a
        href="https://link.springer.com/article/10.3758/s13423-012-0333-8"
        target="_blank"
        rel="noopener noreferrer"
      >
        Sigrist et al., 2013
      </a>).</p>

    <p>Once pupils can explain that difference, use the teacher controls to vary a sample concentration. Ask which comparisons are still fair when pupils have different starting conditions.</p>

    <h2>Ask a question the replay can help answer</h2>

    <p>“You closed the tap before swirling. How could you tell whether the previous drop was enough?” A useful answer names the observation, suggests a change and explains what evidence would support it.</p>

    <p>A generic explanation of titration leaves part of that question unanswered. The record gives the teacher evidence to discuss alongside the pupil’s account. It cannot establish who wrote an answer or rule out outside help.</p>

    <h2>Bring the question back to the bench</h2>

    <p>Let pupils choose one change for their next run. A second attempt makes a mistake worth discussing (<a
        href="https://www.tandfonline.com/doi/abs/10.1080/23735082.2015.1002195"
        target="_blank"
        rel="noopener noreferrer"
      >
        Kapur, 2015
      </a>). In the physical lab, check whether pupils can now control the tap, swirl the flask and recognise the endpoint independently.</p>
    <RelatedArticles />

    <div className="references-section">
      <h3>References</h3>
      <ul className="references-list">
        <li key="ref-1">
          Accettone, S. L., DeFrancesco, C., King, C. A., & Lariviere, M. K.
          (2023). Laboratory Skills Assignments as a Teaching Tool to Develop
          Undergraduate Chemistry Students' Conceptual Understanding of
          Practical Laboratory Skills.{" "}
          <em>Journal of Chemical Education, 100</em>
          (3), 1138-1148.
        </li>
        <li key="ref-2">
          Holmes, N. G., Wieman, C. E., & Bonn, D. A. (2015). Teaching critical
          thinking.{" "}
          <em>Proceedings of the National Academy of Sciences, 112</em>
          (36), 11199–11204.
        </li>
        <li key="ref-3">
          Kapur, M. (2015). Learning from productive failure.{" "}
          <em>Learning: Research and Practice, 1</em>(1), 51-65.
        </li>
        <li key="ref-4">
          Sigrist, R., Rauter, G., Riener, R., & Wolf, P. (2013). Augmented
          visual, auditory, haptic, and multimodal feedback in motor learning: A
          review. <em>Psychonomic Bulletin & Review, 20</em>, 21-53.
        </li>
      </ul>
    </div>
  </div>
);
