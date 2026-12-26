import React from "react";

export const title = "School AI chatbot bans and virtual lab feedback";
export const description =
  "Can pupils chat with WhimsyCat? See how it responds to lab actions, what teachers can replay and what to check when a school restricts AI chatbots.";
export const keywords = [
  "school AI chatbot bans",
  "AI tutor without chat",
  "WhimsyCat",
  "NYC school AI policy",
  "UK chatbot consultation",
  "virtual lab feedback"
];

export const content = (
  <>
    <p>
      “Can my child talk to the cat?”
    </p>
    <p>
      It’s a fair question when a science department sends home a picture of a blue cat and calls it an AI tutor. <strong>WhimsyCat has never offered pupils a chat interface.</strong> A pupil can change a setting, take a measurement or repeat a step. WhimsyCat uses those actions to offer a hint when the pupil gets stuck. There’s nowhere to start a conversation with it.
    </p>

    <img
      src="/images/whimsycat-observing.jpg"
      alt="WhimsyCat looking out from a shelf above the virtual lab bench and burette"
    />

    <h2>What exactly has the school restricted?</h2>
    <p>
      On 8 December 2026 the <a href="https://www.gov.uk/government/consultations/ai-chatbots-closing-gaps-and-updating-the-online-safety-acts-illegal-content-duties">UK government opened a consultation</a> on extending the Online Safety Act’s duties around illegal content to more generative AI services. That proposal concerns what providers must do. It leaves a teacher with a separate question about which tools their school permits.
    </p>
    <p>
      <a href="https://www.nyc.gov/mayors-office/news/2026/09/mayor-mamdani-and-chancellor-samuels-put-students-first-with-nat">New York City’s announcement for 2026–27</a> illustrates why the wording matters. The city prohibited companion chatbots across all grades in its public schools. It also announced a one-year pause on pupil-facing generative AI from 2-K through grade 8, with specified exceptions. The second restriction reaches beyond chat windows.
    </p>
    <p>
      So if a supplier says “there’s no chat”, you’ve learnt something useful about pupil input. You still need to ask how the software produces what pupils see. A tool can generate feedback without ever asking a child to type a prompt. Check that use against your school’s policy before assigning it.
    </p>

    <h2>What prompted this piece of feedback?</h2>
    <p>
      Take the <a href="/practical-skills-assessment/#sample-feedback">example from a WhimsyLabs practical</a>. A pupil was measuring how thick a liquid was. They changed the spindle on a viscometer, then noticed the instrument was still set for the previous spindle. They corrected the setting. The reading settled close to its earlier value.
    </p>
    <p>
      A teacher looking at the final number might have missed the most interesting bit of science in that lesson. The pupil had spotted a mismatch between the equipment and the setting used to interpret its readings. WhimsyCat picked out that correction in its feedback. It also drew on the pupil’s pH readings to ask how they would prepare the probe before recording a value.
    </p>
    <p>
      That last part is worth showing a parent. The pupil gets a question about their own work. Answering a reflection question is part of the assignment. It doesn’t open a messaging thread.
    </p>

    <h2><a href="/ai-grading/">How can I audit an AI mark?</a></h2>
    <p>Check the relevant step, compare the score with your rubric and record a correction before approval.</p>

    <h2>A five-minute check for your next supplier demo</h2>
    <p>
      If you’re looking through <a href="/features/">our features</a> or comparing suppliers, ask whoever gives the demo to sign in as a pupil. Give them a small mistake to make and watch what happens next.
    </p>
    <ol>
      <li><strong>Repeat the step correctly.</strong> What changes in the feedback? Can you point to the action that accounts for the difference?</li>
      <li><strong>Try to change the subject.</strong> Where could a pupil type or speak freely to the tutor? Try again from the feedback screen.</li>
      <li><strong>Switch to the teacher’s view.</strong> Can you replay the decision and disagree with a suggested mark? Ask what is recorded and who can see it.</li>
      <li><strong>Run the task without hints.</strong> Find out which features still use AI when coaching is off.</li>
    </ol>
    <p>
      In WhimsyLabs, <a href="/practical-skills-assessment/#assignment-modes">exam mode</a> switches off live coaching. Teachers can still review the method and suggested marks. If your policy covers automated assessment, include that in your review too.
    </p>
    <p>
      To try the check with your science lead, start with <a href="/ai-assessment/">how WhimsyCat assesses practical work</a> and bring <a href="/data-security/">the data security information</a> to the same meeting. Pick one piece of feedback and see whether you can both find the moment that explains it.
    </p>
  </>
);