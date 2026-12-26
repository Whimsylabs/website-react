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
    <h2>What would convince you that a pupil understood the endpoint?</h2>
    <p>Imagine reading a beautifully written explanation of why the indicator changed colour. You might be wondering how much help the writer had from generative AI. Even if you knew exactly who wrote every word, you would still have a question about technique. Could the pupil recognise the moment to close the tap?</p>
    <p>That distinction changes the task. Pause at the first hint of colour. Ask the pupil to predict what will happen when they swirl the flask, then let them try it. If the colour disappears, ask what they would do next and why. Now you have a prediction, an observation and a decision you can discuss together.</p>
    <p>In <a href="https://doi.org/10.3389/feduc.2024.1499495">workshops with university teaching staff</a>, Alkouk and Khlaif explored ways of redesigning assessment in response to generative AI. Their study gives teachers ideas to try. It leaves open how well any particular school simulation measures practical skill. A record of clicks alone cannot tell us who was at the keyboard or what they understood.</p>
    <h2>A five-minute activity for your next lesson</h2>
    <p>Show the class the two identical results first. Ask everyone to write down one thing they can infer and one thing they still need to know. Then reveal how each pupil used the burette. Ask the class to write a single sentence of feedback for each pupil, citing the action that prompted it.</p>
    <p>Now change the evidence. Suppose the record stops just before the second titration. Does that mean the pupil failed to repeat the measurement? Leave the decision open and ask for the second reading. A gap in the record is a useful starting point for a conversation.</p>
    <h2>How would you mark the second attempt?</h2>
    <p>Before opening a pupil’s work, write down the skill you want to assess. Here are three questions to use for this titration. They are examples for a departmental discussion, separate from any exam board’s mark scheme.</p>
    <ul>
      <li><strong>Control of the burette.</strong> Look at the last few additions. Did the pupil slow down as the change in colour lasted longer? If all you have is a final volume, leave this question open.</li>
      <li><strong>Judgement.</strong> A pupil crosses out the first result. Ask what they saw that made them reject it. A good explanation might earn credit for evaluating evidence even when that first attempt showed poor control.</li>
      <li><strong>Repeatability.</strong> Ask for the initial and final burette readings for each run. Calculate each titre and compare the results the pupil kept. Two pupils agreeing with one another tells you very little about either pupil’s ability to repeat the measurement.</li>
    </ul>
    <figure className="blog-image">
      <img src="/images/grading dashboard3.jpg" alt="Illustration of a 3D replay of a virtual practical" loading="lazy"
        style={{ width: '100%', maxWidth: '700px', margin: '0 auto', display: 'block', borderRadius: '8px' }} />
      <figcaption>Where would you pause this replay to ask the pupil to explain their next move? This illustration comes from the original webinar announcement.</figcaption>
    </figure>
    <h2>A feedback sentence worth testing</h2>
    <p>“You spotted that the colour had gone too far and started again. On your next attempt, tell me when you’ll switch to single drops and show me what you’re watching for.” Give the pupil another go while the comment is still fresh. Watch for the change they predicted and ask them to explain any surprise.</p>
    <p>Also give everyone time to practise with the controls before marking. If a pupil struggles with the mouse, try asking them to direct a partner. Record which decisions they made independently. To assess how steadily they handle a real glass burette, watch them at a physical bench.</p>
    <figure className="blog-image">
      <img
        src="/images/grading dashboard2.jpg"
        alt="Teacher dashboard showing a practical assessment"
        style={{ width: '100%', maxWidth: '700px', margin: '0 auto 1.5rem', display: 'block', borderRadius: '8px' }}
      />
      <figcaption>Check the proposal against the recorded actions and answers. Save a private draft and decide when to release it.</figcaption>
    </figure>
    <h2>What can a teacher check today?</h2>
    <p>WhimsyLabs suggests a grade for the teacher to review. In supported practicals, AI can score written answers alongside checks on recorded lab actions. Teachers can accept the suggestion, change individual marks or override the final grade before releasing it to the pupil.</p>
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
