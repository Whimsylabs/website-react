import { labFigure } from '../../i18n/labFigure';
import React from "react";

export const title = "What should a school ask about AI chatbots?";
export const date = "2026-07-16";
export const slug = "ai-chatbot-lawsuits-2026-schools";
export const description =
  "A practical supplier demo for school leaders. Compare open chat, written answers and lab guidance, then check who can act if a pupil needs help.";
export const keywords = [
  "school AI chatbots",
  "AI companion lawsuits",
  "pupil support",
  "WhimsyCat",
  "science teaching"
];

export const content = (
  <div>
    <p>
      A parent asks whether the new science software lets their child talk to an AI. The answer
      “It uses AI” tells them very little. Can a pupil start a conversation? Write an answer?
      Get a hint when they change a piece of equipment? Those are three different experiences.
    </p>
    <p>
      In January 2026 the <a href="https://www.kentucky.gov/Pages/Activity-stream.aspx?n=AttorneyGeneral&prId=1857">Kentucky Attorney General announced a lawsuit against Character.AI</a>.
      The complaint concerns a companion chatbot. Its allegations are a reason to ask suppliers precise questions,
      and do not establish how a particular classroom tool behaves.
    </p>

    <h2>Ask for the pupil’s screen</h2>
    <p>
      Take one ordinary lesson and ask the supplier to show every place where a pupil can enter words.
      Start at sign-in and continue until the pupil submits the activity. Include anything pupils can access
      from home. Get the supplier to explain who or what responds to each entry.
    </p>
    <ul>
      <li><strong>Open chat.</strong> Can pupils begin a conversation on a topic of their choice? What context carries over between sessions?</li>
      <li><strong>Written assessment.</strong> Who sees a submitted answer? When can a teacher review it?</li>
      <li><strong>Hints.</strong> Which action triggers the hint? Can a teacher check the evidence that prompted it?</li>
    </ul>

    {labFigure('quiz', 'en')}

    <h2>Try a mistake with two possible explanations</h2>
    <p>
      A pupil changes a measuring instrument twice. Perhaps they are unsure which one to use.
      Perhaps they are comparing the precision of two instruments. Ask how the tool responds and
      what it can actually show you about the pupil’s reasoning.
    </p>
    <p>
      WhimsyLabs has no open pupil chat. WhimsyCat guides pupils in response to their lab actions.
      In an assessment, a pupil can write a reflection about a step they took. A teacher can
      <a href="/practical-skills-assessment/"> replay the attempt</a> and ask what the pupil intended.
      The sequence of actions alone cannot tell you whether someone is upset, curious or distracted.
    </p>

    <h2>Follow a concern beyond the screen</h2>
    <p>
      Ask the supplier to walk through an invented example. A pupil asks for help in an answer submitted
      after school. Where does it appear? Is anyone notified? If so, who receives the notification, and when?
      If nobody sees it until the next lesson, what other route can the pupil use to reach a person?
    </p>
    <p>
      Check the answers with the school’s safeguarding lead. Do not rely on an automatic alert or treat
      a tool with no chat window as a substitute for staff supervision. The
      {" "}<a href="https://www.gov.uk/government/publications/generative-ai-product-safety-standards/generative-ai-product-safety-standards">DfE’s product safety standards</a> are a useful starting point for a review in England.
    </p>

    <h2>Give families a concrete answer</h2>
    <p>
      Write down what pupils can enter, what the tool responds to, who reviews their work and how they can ask for help.
      For a WhimsyLabs lesson, a teacher might say “You can try a different method in the lab.
      WhimsyCat can give a hint based on what you do. I can review your practical and written reflection.
      If you need help, please tell me directly.”
    </p>
    <p>
      Before a wider rollout, take one of the school’s own practicals through this process.
      Use the <a href="/blog/dfe-ai-safety-standards-tutor-checklist/">teacher’s checklist for AI in the science classroom</a>
      {" "}and compare the demonstration with the supplier’s <a href="/data-security/">written data handling information</a>.
    </p>
  </div>
);
