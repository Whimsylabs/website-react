import React from "react";

export const title = "Practical assessment in the age of AI | Pearson webinar";
export const description = "Dr Marisa French spoke at Pearson’s Immersive Practitioners’ Community webinar on 26 February 2026 about assessing practical science in VR.";
export const keywords = [
  "Pearson webinar",
  "VR assessment",
  "immersive learning",
  "AI-resistant assessment",
  "process-driven assessment",
  "science education",
  "virtual labs"
];

export const content = (
  <>
    <p>{description}</p>
    <h2>Two pupils report the same titre. Did they use the same technique?</h2>
    <p>One pupil slowed to a drop at a time as the colour began to change. The other overshot the endpoint, spotted the mistake and repeated the titration. Both handed in 24.6 ml. Which pupil would you ask about precision? Which would you ask about the decision to start again?</p>
    <p>That is the question behind our presentation on process-based assessment. Pearson brought research on generative AI and assessment to the discussion. We explored what a teacher can learn from the sequence of decisions at a virtual lab bench. The titration here is a classroom example. <a href="https://plc.pearson.com/en-GB/news-and-insights/assessment-evolved-redefining-formative-assessment-in-a-generative-ai-era">Pearson’s research on formative assessment and AI ↗</a></p>
    <h2>A five-minute activity for your next lesson</h2>
    <p>Show the class the two identical results first. Ask everyone to write down one thing they can infer and one thing they still need to know. Then reveal how each pupil used the burette. Ask the class to write a single sentence of feedback for each pupil, citing the action that prompted it.</p>
    <p>Now change the evidence. Suppose the record stops just before the second titration. Does that mean the pupil failed to repeat the measurement? Leave the decision open and ask for the second reading. A gap in the record is a useful starting point for a conversation.</p>
    <figure className="blog-image">
      <img
        src="/images/grading dashboard2.jpg"
        alt="Teacher dashboard showing a practical assessment"
        style={{ width: '100%', maxWidth: '700px', margin: '0 auto 1.5rem', display: 'block', borderRadius: '8px' }}
      />
      <figcaption>Check the proposal against the recorded actions and answers. Save a private draft and decide when to release it.</figcaption>
    </figure>
    <h2>What can a teacher check today?</h2>
    <p>In supported exam practicals, the lab’s marking rules propose scores from recorded evidence. AI can draft feedback. The teacher checks the evidence, changes marks or comments and decides what pupils see.</p>
    <p><a href="/ai-grading/">How teachers review practical marks →</a></p>
    <h2>Is this dual marking or double marking?</h2>
    <p>Double marking usually involves two markers assessing the same work. WhimsyLabs uses automated marking with teacher review. The teacher can see the proposal, inspect the evidence and make the final decision.</p>
    <p><a href="https://le.ac.uk/policies/regulations/senate-regulations/senate-regulation-7">University of Leicester marking guidance</a></p>
    <p><a href="https://ofqual.blog.gov.uk/2026/01/14/using-ai-in-marking-why-technical-capability-fairness-and-transparency-all-matter/">Why Ofqual calls for human judgement in high-stakes marking ↗</a></p>
    <div className="references-section">
      <h3>References</h3>
      <ul className="references-list">
        <li key="ref-1">
          Alkouk, W.A., & Khlaif, Z.N. (2024). AI-resistant assessments in higher education: practical insights from faculty training workshops.
          <em> Frontiers in Education</em>, 9, 1499495.
          <a href="https://doi.org/10.3389/feduc.2024.1499495" target="_blank" rel="noopener noreferrer"> https://doi.org/10.3389/feduc.2024.1499495</a>
        </li>
        <li key="ref-2">
          Pearson (2025). Assessment Evolved: Redefining Formative Assessment in a Generative AI Era.
          <a href="https://plc.pearson.com/en-GB/news-and-insights/assessment-evolved-redefining-formative-assessment-in-a-generative-ai-era" target="_blank" rel="noopener noreferrer"> Pearson Insights</a>
        </li>
      </ul>
    </div>
  </>
);
