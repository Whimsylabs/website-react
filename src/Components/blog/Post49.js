import { labFigure } from '../../i18n/labFigure';
import React from "react";

export const title = "How to Evidence Inclusion in Science for Ofsted's New Toolkit";
export const date = "2026-07-16";
export const slug = "ofsted-inclusion-2026-science-evidence";
export const description =
  "Use pupil voice, lesson observations and a practical replay to see who takes part in school science. Check whether a change helps at the physical bench.";
export const keywords = [
  "Ofsted inclusion 2026",
  "practical science",
  "SEND science",
  "Inclusive Mainstream Fund",
  "science department"
];

export const content = (
  <div>
    <p>
      A pair of pupils hands in one set of readings. Both can calculate the answer. Who chose the measuring
      cylinder? Who read the scale? Who had a second turn when their first result looked odd?
    </p>
    <p>
      Those are useful questions for a science department reviewing inclusion.
      <a href="https://educationinspection.blog.gov.uk/2026/06/12/what-you-need-to-know-about-the-september-2026-updates-to-education-inspections/"> Ofsted’s September 2026 inspection update</a>
      {" "}discusses inclusion across the school. The lesson review below is one way to examine participation in
      practical science. It is a suggestion for department planning, with no promise of a particular inspection outcome.
    </p>

    <h2>Pick a decision every pupil should get to make</h2>
    <p>
      Take a density practical. An irregular stone will not give you its volume with a ruler.
      Plan for each pupil to choose a way to measure it, take the readings and explain why the change
      in water level gives the volume.
    </p>
    <p>
      Observe a few pairs. Does one person always handle the apparatus while the other writes?
      Ask each pupil which part they would like another go at. A shared result can conceal a
      difference in the opportunities pupils have had to practise.
    </p>

    {labFigure('displacement', 'en')}

    <h2>Ask about barriers before choosing a change</h2>
    <p>
      Ask pupils what made the task difficult. The scale might be hard to see, instructions might
      arrive too quickly or the position of the equipment might make it difficult to reach.
      Agree one change with the pupil and, where appropriate, the school’s special educational needs coordinator.
    </p>
    <ul>
      <li>For a difficult scale, try a larger display or a different viewing position.</li>
      <li>For a task with several steps, offer a short sequence to rehearse at the pupil’s own pace.</li>
      <li>For limited time with the apparatus, build in a second attempt with roles swapped.</li>
    </ul>
    <p>
      A digital rehearsal is another option. Test the controls, visual contrast, sound and pace
      with the pupil on the device they will use. A headset can be uncomfortable or distracting.
      Offer a desktop route or a different way to practise when the simulation creates a new barrier.
    </p>

    <h2>Compare rehearsal with the next practical</h2>
    <p>
      Try the <a href="/students/water-displacement/">free water displacement challenge</a> to practise reading
      two levels. For an assigned practical in the full WhimsyLabs lab, a teacher can use a
      <a href="/practical-skills-assessment/"> replay and action log</a> to see which equipment a pupil chose
      and when they took a reading. The pupil’s written explanation can help you understand their decision.
    </p>
    <p>
      Back at the bench, give the pupil a chance to choose the cylinder, read the scale and explain
      the result with physical equipment. Ask what helped and what still made the activity difficult.
      A replay shows the virtual attempt. Your observation tells you how far that rehearsal carried over.
    </p>

    <h2>A short example for a department meeting</h2>
    <p>Here is a fictional lesson note. Use your usual school records and share only what colleagues need.</p>
    <ul>
      <li><strong>Before.</strong> The pupil recorded a partner’s readings and had no turn at the cylinder.</li>
      <li><strong>Change.</strong> The pupil practised the two readings on screen. We moved the cylinder to a more accessible position and swapped roles.</li>
      <li><strong>What we saw.</strong> The pupil took both readings at the bench and explained the difference. They still wanted help choosing a suitable scale.</li>
      <li><strong>Next lesson.</strong> Offer two cylinders with different scales and ask the pupil which they would choose and why.</li>
    </ul>
    <p>
      Several things changed in that lesson. The example cannot tell us which one made the difference.
      Ask the pupil and try the most useful adjustment again with another practical.
    </p>

    <h2>Where the Inclusive Mainstream Fund fits</h2>
    <p>
      In England the Inclusive Mainstream Fund is allocated to eligible schools. If your department
      is considering a resource, speak to the leaders responsible for inclusion and finance about
      the school’s strategy and the barrier you have identified. Check the
      {" "}<a href="https://www.gov.uk/government/publications/inclusive-mainstream-fund-2026-to-2027/inclusive-mainstream-fund-for-schools-conditions-of-grant-2026-to-2027">Department for Education’s conditions of grant</a>
      {" "}before committing any spending. A supplier’s quote cannot establish whether the proposed use qualifies.
    </p>
    <p>
      For more ways to adapt a lesson, see <a href="/send/">practical science for pupils with SEND</a>.
      At the next department meeting, start with one concrete question. Which practical decision did the pupil
      get to make this time that they missed last time?
    </p>
  </div>
);
