import { labFigure } from '../../i18n/labFigure';
import React from "react";

export const title = "Assessing Practical Science When Students Use AI";
export const date = "2026-06-01";
export const slug = "student-ai-use-assessment-crisis-solution";
export const description = "The HEPI 2026 survey asked UK undergraduates about AI use. See how a replay and a follow-up question can help teachers assess practical technique.";
export const keywords = [
  "AI in education",
  "student AI use",
  "assessment crisis",
  "process-based assessment",
  "practical skills assessment",
  "virtual lab assessment",
  "HEPI AI survey 2026",
  "AI detection failures"
];

export const content = (
  <div>
    <p>In HEPI’s 2026 survey, 94% of UK undergraduates surveyed reported using generative AI to help with assessed work (<a
        href="https://www.hepi.ac.uk/reports/student-generative-ai-survey-2026/"
        target="_blank"
        rel="noopener noreferrer"
      >
        HEPI, 2026
      </a>). The figure covers many different ways of using AI.</p>

    <h2>What Does the HEPI Survey Actually Show?</h2>

    <p>
      The HEPI report, conducted by Savanta in December 2025 with 1,054 full-time UK undergraduates, reveals a more nuanced picture than the headline suggests. Yes, 94% use AI to help with assessed work. But "help" covers a broad spectrum: summarising dense readings, generating draft outlines, explaining difficult concepts, and checking grammar. Only 12% report directly including AI-generated text in their submissions, up from 8% the previous year.
    </p>

    <p>
      The qualitative responses are particularly revealing. One student explained that "AI tools allowed me to quickly summarise dense readings and generate drafts or outlines for assignments, saving hours of tedious work and letting me focus on critical analysis and deeper understanding." Another admitted simply: "I'm not using my brain at all." The HEPI authors note the striking contrast: "There is a difference between a student who is utilising AI to advance their learning and a student who is outsourcing their learning to AI."
    </p>

    <p>
      This distinction matters. The first student is using AI as cognitive scaffolding, freeing up mental resources for higher-order thinking. The second is experiencing what the OECD calls "cognitive offloading," letting AI do the thinking and missing out on the struggle necessary for genuine learning. Both behaviours register as "AI use," but their educational implications are opposite.
    </p>

    <h2>Why Detection Cannot Solve This Problem</h2>

    <p>
      The instinctive response to rising AI use is to improve detection. If students are using AI inappropriately, catch them. But this approach has failed, is failing, and will continue to fail for reasons that are now well documented.
    </p>

    <p>
      Independent analyses have found that AI detection tools produce false positive rates between 5% and 20%, meaning genuine student work is routinely flagged as machine-generated (
      <a
        href="https://nmllplaw.com/blog/when-ai-gets-you-accused-what-to-do-if-your-school-says-you-used-chatgpt/"
        target="_blank"
        rel="noopener noreferrer"
      >
        Nesenoff &amp; Miltenberg, 2025
      </a>
      ). The consequences are not abstract. In 2024, the Australian Catholic University falsely accused approximately 1,500 students based on Turnitin's AI detector. Students lost graduate nursing positions. Transcripts were marked "results withheld" for months. Some were forced to hand over their entire internet browsing history to prove their innocence.
    </p>

    <p>
      These tools are particularly unreliable for non-native English speakers and neurodivergent students, whose writing patterns can naturally differ from what algorithms expect "human writing" to look like. A Yale School of Management student sued in 2025 alleging wrongful suspension after GPTZero flagged their exam, citing discrimination against non-native English speakers. The detection arms race is not just ineffective; it actively harms the students it claims to protect.
    </p>

    <p>
      Even when detection works, it addresses only the symptom. A student who successfully evades detection has still learned nothing from the assignment. A student who is caught has been punished, but the underlying incentive structure remains unchanged. As long as we assess outputs that AI can produce, we incentivise students to use AI to produce them. Detection treats the behaviour as a moral failure when it is actually a rational response to misaligned incentives.
    </p>

    {labFigure('record', 'en')}

    <h2>The Real Problem: Assessing Outputs That No Longer Require Human Thinking</h2>

    <p>
      The traditional essay, the lab report, the problem set, these assessment formats evolved when producing them required sustained cognitive effort. If you wanted a well-structured argument about photosynthesis, you had to understand photosynthesis. If you wanted a coherent analysis of titration results, you had to perform the titration and think through the data. The output served as reasonable evidence of the process.
    </p>

    <p>
      That correlation has shattered. A student can now prompt an AI to generate a sophisticated essay, complete with citations, in under a minute. They can request a lab report with plausible observations, appropriate error analysis, and well-reasoned conclusions without touching any equipment. The output looks correct because AI can synthesise what correct outputs look like. But the student has developed none of the skills the assignment was designed to teach.
    </p>

    <p>
      This is not a new problem. Students have always found ways to shortcut assessments: copying from previous years, dividing work among study groups, purchasing essays online. AI has simply democratised the shortcut, making it accessible to everyone rather than just those with resources or connections. The scale has changed, but the underlying issue, that we assess outputs detached from process, has existed for decades.
    </p>

    <h2>What counts as evidence of technique?</h2>

    <p>A report can describe a perfect titration. To see how a student judged the endpoint, examine what happened in the final few drops. Discuss how to assess the work behind an answer (<a
        href="https://www.oecd.org/en/publications/oecd-digital-education-outlook-2026_062a7394-en.html"
        target="_blank"
        rel="noopener noreferrer"
      >
        OECD, 2026
      </a>).</p>
    <h2>How Virtual Labs Make Process Assessment Possible</h2>

    <p>In WhimsyLabs a lecturer can replay the practical, check equipment choices and compare the sequence of actions with the marking criteria.</p>

    <p>Two students report the same titre. One swirled after each drop. The other closed the tap before mixing. Ask each student what they observed and which action they would repeat.</p>

    <p>One reflection question draws on the student’s own actions. Review the suggested mark alongside their explanation. The lecturer makes the final judgement.</p>
    {labFigure('replay', 'en')}

    <h2>The Assessment Crisis Is Also an Opportunity</h2>

    <p>
      The HEPI survey reveals something that should concern every educator: nearly two-thirds of students (65%) say assessment has changed significantly in response to AI, and many articulate anxiety about false accusations of misconduct. Students are living in a surveillance environment where their authentic work might be flagged as fraudulent, while AI-assisted work might pass undetected. The incentives are perverse.
    </p>

    <p>
      But the same survey shows a path forward. Students overwhelmingly see AI skills as essential, with 68% believing these capabilities are necessary to thrive in today's world. They are not trying to cheat. They are trying to develop skills they correctly perceive as important. The problem is that current assessment structures force them to choose between developing AI literacy and demonstrating subject knowledge, when both should be possible simultaneously.
    </p>

    <p>
      Process-oriented assessment resolves this tension. When we assess how students think rather than what they produce, AI becomes a tool rather than a threat. Students can use AI to summarise readings, generate draft outlines, or check their reasoning, while still being assessed on the cognitive work that matters: forming hypotheses, interpreting data, adapting to unexpected results, and developing physical laboratory skills that no AI can replicate.
    </p>

    <h2>What This Means for Science Education</h2>

    <p>A replay shows activity in the simulation. It cannot prove authorship or exclude outside help. Where physical technique is the objective, observe the student at the bench too.</p>

    <p>
      The HEPI authors conclude that "institutions have a crucial role in ensuring AI enhances learning rather than diminishing it." They recommend structured AI induction, curriculum changes to teach AI skills explicitly, and clear assessment-specific guidance. These are all important. But the most fundamental change required is rethinking what we assess in the first place.
    </p>

    <p>
      After the next class, compare a few reports with the practical records. Which decisions would you have missed if you had read the reports alone?
    </p>

    <>
      <h2>Related Articles</h2>
      <ul>
        <li>
          <a href="/blog/oecd-process-oriented-assessment-validation/">
            OECD Says Grade the Process, Not the Product: What This Means for Science Education
          </a>
        </li>
        <li>
          <a href="/blog/ai-text-grading-fails-process-assessment-works/">
            Why AI Text Grading Fails and Process Assessment Works
          </a>
        </li>
        <li>
          <a href="/blog/process-based-lab-assessment-future/">
            Grading the Process, Not the Answer: The Future of Lab Assessment
          </a>
        </li>
        <li>
          <a href="/blog/ai-assessment-crisis-solution/">
            AI and the Assessment Crisis: A Practical Solution
          </a>
        </li>
      </ul>
    </>

    <div className="references-section">
      <h3>References</h3>
      <ul className="references-list">
        <li key="ref-1">
          Higher Education Policy Institute (HEPI). (2026). Student Generative AI Survey 2026. HEPI Report 199.{" "}
          <a href="https://www.hepi.ac.uk/reports/student-generative-ai-survey-2026/" target="_blank" rel="noopener noreferrer">
            https://www.hepi.ac.uk/reports/student-generative-ai-survey-2026/
          </a>
        </li>
        <li key="ref-2">
          Nesenoff &amp; Miltenberg LLP. (2025). When AI Gets You Accused: What to Do if Your School Says You Used ChatGPT.{" "}
          <a href="https://nmllplaw.com/blog/when-ai-gets-you-accused-what-to-do-if-your-school-says-you-used-chatgpt/" target="_blank" rel="noopener noreferrer">
            https://nmllplaw.com/blog/when-ai-gets-you-accused-what-to-do-if-your-school-says-you-used-chatgpt/
          </a>
        </li>
        <li key="ref-3">
          OECD. (2026). OECD Digital Education Outlook 2026: Exploring Effective Uses of Generative AI in Education. OECD Publishing.{" "}
          <a href="https://www.oecd.org/en/publications/oecd-digital-education-outlook-2026_062a7394-en.html" target="_blank" rel="noopener noreferrer">
            https://www.oecd.org/en/publications/oecd-digital-education-outlook-2026_062a7394-en.html
          </a>
        </li>
      </ul>
    </div>
  </div>
);
