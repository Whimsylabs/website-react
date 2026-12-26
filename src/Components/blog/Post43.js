import { labFigure } from '../../i18n/labFigure';
import React from "react";

export const title = "A teacher’s checklist for AI in the science classroom";
export const date = "2026-06-27";
export const slug = "dfe-ai-safety-standards-tutor-checklist";
export const description =
  "Try a practical twice and check what the AI sees, what feedback pupils get, how written reflections work and when a teacher needs to step in.";
export const keywords = [
  "DfE AI product safety standards",
  "AI in science teaching",
  "school AI checklist",
  "practical assessment",
  "WhimsyCat"
];

export const content = (
  <div>
    <p>
      Give a supplier a burette and a few minutes. Ask them to stop a virtual titration at the first lasting pale pink.
      Then ask them to run it again and overshoot. Which part of the feedback changes? Can you see the step that prompted it?
    </p>
    <p>
      Those two attempts give a science department something concrete to discuss with its safeguarding lead and IT team.
      Use the <a href="https://www.gov.uk/government/publications/generative-ai-product-safety-standards/generative-ai-product-safety-standards">Department for Education’s AI product safety standards</a> alongside your school’s own review.
      This checklist helps you gather evidence for that conversation. A demonstration alone cannot establish compliance.
    </p>

    {labFigure('pink', 'en')}

    <h2>1. What can a pupil actually enter?</h2>
    <p>
      Ask for the pupil view, including the end of the assignment. Look for chat, answer fields, uploads, voice input and
      anything a pupil can share. Ask which information affects the next hint and which goes to the teacher for assessment.
    </p>
    <p>
      In WhimsyLabs, pupils have no open chat box. WhimsyCat gives guidance in response to actions in the lab.
      A pupil can still write an answer to an assessment question. One reflection question relates to what they did
      during that attempt. Ask to see a sample answer and follow it through to the teacher’s view.
    </p>

    <h2>2. Does the hint leave any science for the pupil?</h2>
    <p>
      Start with the overshoot. Pause before the feedback appears and ask colleagues what they would say.
      Would a hint draw attention to the colour change? Would it give away the next titre?
      Ask a pupil what they would change on their next run and why.
    </p>
    <p>
      Repeat the practical in exam mode. In WhimsyLabs this is assessment only. Check which support is available
      in each mode before deciding which one suits the lesson.
    </p>

    <h2>3. Can I check the judgement?</h2>
    <p>
      Put the two results side by side. Ask the supplier to show how equipment choice, technique and measurements
      affected the mark. In WhimsyLabs, <a href="/practical-skills-assessment/">the replay</a> lets you revisit the
      action behind a judgement. If the pupil used a sound alternative method, find out how you would review or
      challenge the result.
    </p>
    <p>
      Ask what happens if the software gets it wrong. Who can correct the record, who is told, and what will
      the pupil see afterwards? Keep any unanswered questions with the name of the person following them up.
    </p>

    <h2>4. Where would a concern go?</h2>
    <p>
      Try a fictional scenario with the supplier. Suppose a pupil uses a written reflection to ask for help with
      something outside the lesson. Who can read the answer, and when? Is anyone alerted? What if it happens
      during homework? Ask the supplier to distinguish what the system does from what a member of staff must do.
    </p>
    <p>
      Do not assume a pause, a repeated mistake or a change of equipment reveals how a pupil feels.
      Make sure pupils know how to reach a trusted adult directly and agree who will follow the school’s
      safeguarding procedure. Use invented examples and keep real pupil records out of the demonstration.
    </p>

    <h2>5. What happens to the record?</h2>
    <ul>
      <li>Which actions, readings, written answers and identifiers are stored?</li>
      <li>Which providers receive each field, and for what purpose?</li>
      <li>Who can open a replay, export it or ask for a correction?</li>
      <li>When do records expire, including after a trial ends?</li>
    </ul>
    <p>
      Start with the supplier’s written terms. For WhimsyLabs, take the
      {" "}<a href="/data-security/">school data security information</a> to your data protection lead
      and record what still needs a written answer.
    </p>

    <h2>6. Would we use it with this class?</h2>
    <p>
      Pick one practical from the curriculum library. If you want to change the task, try the
      {" "}<a href="/experiment-builder/">lab editor</a> yourself. AI drafting is optional.
      Decide which choices you want pupils to make and which evidence you will check afterwards.
    </p>
    <p>
      A useful pilot question is “Can pupils explain why they slowed down near the endpoint?”
      Try the <a href="/students/titration/">free endpoint challenge</a> as a starter, then
      <a href="/school-trial/?from=blog"> plan a class trial</a> if you want to inspect the full replay and assessment.
      Keep a note of what you observed, what the supplier confirmed in writing and what is still unresolved.
    </p>
  </div>
);
