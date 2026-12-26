import { labFigure } from '../../i18n/labFigure';
import React from "react";

export const title = "IB Sciences: Simulation and the Scientific Investigation";
export const date = "2026-07-28";
export const slug = "ib-diploma-science-practicals-virtual-labs";
export const description =
  "The IB explicitly allows simulation and modelling in the Scientific Investigation. Here is how to use that well, and where it still needs a real bench.";
export const keywords = [
  "IB Diploma science",
  "scientific investigation IA",
  "IB internal assessment simulation",
  "IB Group 4",
  "IB sciences online",
  "IB chemistry IA",
  "IB biology IA",
  "virtual labs international baccalaureate"
];

export const content = (
  <div>
    <p>
      Among the major science qualifications, the IB Diploma is unusually explicit about simulation. The Scientific Investigation, the single internal assessment that carries 20% of the subject grade across Biology, Chemistry and Physics, allows students to build their investigation on hands-on laboratory work, on databases, on modelling or simulation, or on a hybrid of these (
      <a
        href="https://www.ibo.org/programmes/diploma-programme/curriculum/sciences/"
        target="_blank"
        rel="noopener noreferrer"
      >
        IBO
      </a>
      ).
    </p>

    <p>
      That is a materially different position from the one most UK specifications take, and it is worth understanding precisely, because it is frequently either overlooked by schools with laboratories or over-read by schools without them.
    </p>

    <h2>What Exactly Does the IB Permit?</h2>

    <p>
      The Scientific Investigation is a single individual investigation, allocated ten hours, reported in no more than 3,000 words, marked out of 24, internally assessed by the teacher and externally moderated. The methodology is the student's choice, and simulation-based and database-based investigations are assessed against the same criteria as wet-lab ones.
    </p>

    <p>
      The important word is <em>same</em>. A simulation route is not an easier route, and it is not a concession for schools that lack facilities. The investigation still has to show a focused research question, a methodology the student justified, data handled properly with uncertainties addressed, and analysis that engages with the limitations of the approach taken. A student who chooses simulation inherits a specific set of limitations to discuss, and examiners can tell whether they have thought about them.
    </p>

    {labFigure('lamps', 'en')}

    <h2>Where Does a Simulation-Based IA Genuinely Excel?</h2>

    <p>
      Several categories of investigation are better done in simulation than at a school bench, and not for reasons of convenience.
    </p>

    <p>
      <strong>Investigations requiring large sample counts.</strong> A student testing how reaction rate varies across a range of concentrations, with repeats sufficient for meaningful error bars, is limited at a real bench by reagent, time and patience. Ten hours of laboratory access rarely produces a data set with enough points to support the analysis the criteria reward.
    </p>

    <p>
      <strong>Investigations across a wide parameter range.</strong> Physics investigations in particular suffer from apparatus that works well across one decade of a variable and badly outside it. A simulation lets a student explore where a relationship holds and where it breaks down, which is a considerably more interesting investigation than confirming it in the region where it was always going to work.
    </p>

    <p>
      <strong>Investigations that are hazardous, slow, or need controlled substances.</strong> A school cannot hand a sixteen-year-old the reagents or the timescales that some genuinely interesting questions require. Simulation removes the constraint without removing the science.
    </p>

    <p>
      <strong>Investigations where the variable of interest is the method itself.</strong> Comparing techniques, or quantifying how a specific procedural error propagates through to a result, is difficult to do at a bench because you need to make the error deliberately and repeatably. In a physics-driven simulation that is straightforward, and it produces exactly the kind of methodological reflection the top mark bands ask for.
    </p>

    <h2>Where Does Simulation Still Fall Short?</h2>

    <p>
      Two places, and schools should be clear-eyed about both.
    </p>

    <p>
      The first is manipulative skill. The IB sciences course as a whole expects students to develop practical technique, and the Diploma is a preparation for university science where that technique is assumed. An IA is one piece of work within a two-year course; a student can produce an excellent simulation-based investigation while still needing real bench hours across the rest of the programme. Using simulation for the IA is a legitimate methodological choice, not a reason to stop doing practical work.
    </p>

    <p>
      The second is the quality of the simulation itself. An investigation built on a platform that plays scripted animations has a fatal problem at the analysis stage: there is nothing genuine to analyse. If the outcome was authored rather than calculated, there is no measurement uncertainty to characterise, no systematic error to identify, no noise floor, and no honest discussion of the model's limitations to be had. A student can only interrogate a simulation that is actually simulating something.
    </p>

    <p>
      This is the practical test to apply before letting a class base IAs on any platform: <strong>does the simulation produce data with realistic variation, and can the student explain where that variation comes from?</strong> If every run returns the same clean number, it is unsuitable, whatever else it does well.
    </p>

    {labFigure('record', 'en')}

    <h2>What About the Collaborative Element?</h2>

    <p>
      The IB sciences course includes collaborative project work across the science subjects, designed around a shared problem approached from different disciplinary angles. For schools whose students are geographically distributed, such as international schools with multiple campuses or online schools, this is logistically the hardest part of the Group 4 experience to deliver, because the whole point is students working together on something.
    </p>

    <p>
      A shared simulated environment handles this well, since students in different countries can work on the same apparatus, on the same problem, with the same equipment available to all of them, which is something no distributed set of physical laboratories can offer.
    </p>

    <h2>How Should an IB School Actually Use This?</h2>

    <p>
      Our recommendation, for what it is worth from a vendor with an obvious interest:
    </p>

    <ul>
      <li>
        <strong>Do not present simulation to students as the easy option.</strong> It has its own demands, and students who choose it expecting less work produce weak IAs.
      </li>
      <li>
        <strong>Use it to widen the question space.</strong> The best argument for simulation in the IA is that it makes genuinely more interesting research questions viable, not that it saves the school money.
      </li>
      <li>
        <strong>Teach the limitations explicitly.</strong> A student who can articulate what their model does not capture is demonstrating exactly the understanding the criteria reward.
      </li>
      <li>
        <strong>Keep the bench.</strong> Where you have laboratories, use simulation to prepare students for them rather than to replace them. The{" "}
        <a href="/blog/flipped-practical-preloading-lab-skills/">flipped practical model</a>{" "}
        applies as well to the IB as to anything else.
      </li>
    </ul>

    <h2>Where WhimsyLabs Fits</h2>

    <p>
      WhimsyLabs runs on a physics engine, which is the property that matters for the IA. Reagents carry realistic concentrations and impurities, measurements have genuine uncertainty, and outcomes are calculated rather than authored, so a student investigating a relationship gets scatter they have to account for, and a student who introduces a procedural error sees it propagate. That gives an IB student something to analyse and something honest to write in their evaluation.
    </p>

    <p>
      It also runs in a browser on ordinary hardware, which matters for international and online IB cohorts working across time zones on their own devices. And because our assessment is based on what a student did rather than what they wrote, teachers moderating a set of investigations have a record of the actual process behind each one.
    </p>

    <p>
      The IB has made a considered judgement that a well-constructed simulation-based investigation can demonstrate scientific thinking as well as a wet-lab one. It is worth taking them up on it, carefully, and with a platform that can bear the weight.
    </p>

    <>
      <h2>Related Articles</h2>
      <ul>
        <li>
          <a href="/blog/virtual-labs-online-schools-distance-learning/">
            Virtual Labs for Online Schools: Science at a Distance
          </a>
        </li>
        <li>
          <a href="/blog/flipped-practical-preloading-lab-skills/">
            The Flipped Practical: Arriving at the Bench Already Competent
          </a>
        </li>
        <li>
          <a href="/blog/why-traditional-virtual-labs-fail-physics-engine/">
            What a Physics Engine Changes in a Virtual Lab
          </a>
        </li>
        <li>
          <a href="/blog/process-based-lab-assessment-future/">
            Grading the Process, Not the Answer
          </a>
        </li>
      </ul>
    </>

    <div className="references-section">
      <h3>References</h3>
      <ul className="references-list">
        <li key="ref-1">
          International Baccalaureate Organization. Diploma Programme sciences.{" "}
          <a href="https://www.ibo.org/programmes/diploma-programme/curriculum/sciences/" target="_blank" rel="noopener noreferrer">
            https://www.ibo.org/programmes/diploma-programme/curriculum/sciences/
          </a>
        </li>
        <li key="ref-2">
          International Baccalaureate Organization. Assessment and exams, Diploma Programme.{" "}
          <a href="https://www.ibo.org/programmes/diploma-programme/assessment-and-exams/" target="_blank" rel="noopener noreferrer">
            https://www.ibo.org/programmes/diploma-programme/assessment-and-exams/
          </a>
        </li>
        <li key="ref-3">
          Finkelstein, N. D., et al. (2010). When learning about the real world is better done virtually. Physical Review Special Topics: Physics Education Research.
        </li>
      </ul>
    </div>
  </div>
);
