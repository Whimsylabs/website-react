import { labFigure } from '../../i18n/labFigure';
import React from "react";

export const title = "Rolling Out Virtual Labs Across a School Group";
export const date = "2026-07-30";
export const slug = "multi-school-group-virtual-lab-rollout";
export const description =
  "Buying edtech for twenty schools is not buying it twenty times. A practical guide to piloting, evidencing and scaling virtual labs across a trust or group.";
export const keywords = [
  "multi academy trust edtech",
  "MAT procurement science",
  "school group edtech rollout",
  "virtual labs trust wide",
  "edtech pilot design",
  "central procurement schools",
  "school group science strategy",
  "international school group"
];

export const content = (
  <div>
    <p>
      Most edtech is designed, marketed and sold as though the buyer were a single school. A great deal of it is actually bought by someone responsible for twenty schools, or a hundred and twenty, and that person's problem is not the one the sales deck addresses. They are not asking whether the software is good. They are asking whether it will still be good in a school whose intake, timetable, technician capacity and network are nothing like the school where it was piloted.
    </p>

    <p>
      We build for school groups, and the failure patterns below come from what group-scale buyers and heads of department consistently describe. They are worth writing down, because most of them are avoidable.
    </p>

    <h2>Why Do Group-Wide Rollouts Fail?</h2>

    <p>
      Rarely because the software was bad. Usually for one of four reasons.
    </p>

    <p>
      <strong>The pilot school was unrepresentative.</strong> Pilots naturally happen at the school with the enthusiastic head of science, the good network and the technician who likes new things. That school will make almost anything work. Its success predicts very little about the school with two long-term supply teachers and a saturated wi-fi network.
    </p>

    <p>
      <strong>The rollout was announced rather than adopted.</strong> Central procurement can buy licences. It cannot buy the willingness of a head of department to restructure a scheme of work. Software imposed from the centre without departmental buy-in reliably produces high licence counts and low usage, which is the most expensive possible outcome.
    </p>

    <p>
      <strong>Nobody defined what success looked like before starting.</strong> If the pilot's success measure is "positive feedback", the pilot will succeed and tell you nothing. Groups that get value define measures they could actually fail against.
    </p>

    <p>
      <strong>Technical variance was discovered late.</strong> Device estates in a group are never uniform, however much the IT strategy says otherwise. Finding out in week three of term that one school's Chromebooks are four years older than everyone else's is a recoverable problem in a pilot and a serious one at scale.
    </p>

    {labFigure('custom', 'en')}

    <h2>How Should a Group Structure a Pilot?</h2>

    <p>
      The instinct is to pick one school and run it for a year. We would suggest the opposite: pick <strong>three schools that disagree with each other</strong>, and run for a term.
    </p>

    <p>
      Three because one school tells you whether the software works and three tell you whether it works across your actual variance. Choose deliberately for difference: the strongest science department and the most stretched one, the best-resourced laboratories and the worst, and if the group is international, more than one curriculum. If the software survives your hardest case, the rollout is a scheduling exercise. If it only works in the easy case, you have learned that for the cost of one term rather than one year.
    </p>

    <p>
      A term rather than a year because the useful signal arrives early. If a department has not integrated the tool into a scheme of work within a term, a second term will not fix it, and you have burned a year of budget discovering something week eight would have told you.
    </p>

    <h2>What Should You Measure?</h2>

    <p>
      Four things, all of which a group can collect without much effort, and none of which is satisfaction.
    </p>

    <ul>
      <li>
        <strong>Usage depth, not licence activation.</strong> How many students completed multiple practicals, not how many logged in once. Activation is a vanity metric and vendors quote it because it flatters them.
      </li>
      <li>
        <strong>Teacher time.</strong> Ask departments to estimate hours spent on lab setup, supervision and marking before and after. It will be rough, and it will still be the number that persuades your finance director.
      </li>
      <li>
        <strong>Practical skill evidence.</strong> If the platform assesses process rather than answers, you have per-student data on technique and safety that you could not previously collect at all. That is worth examining for its own sake, separately from the procurement question.
      </li>
      <li>
        <strong>Access.</strong> Specifically: did the pupils who normally miss practical work take part? Students with attendance difficulties, medical needs, anxiety around laboratory environments, or SEND requirements are the group where virtual labs most often produce an effect that shows up in the data.
      </li>
    </ul>

    {labFigure('log', 'en')}

    <h2>Should Procurement Be Central or Devolved?</h2>

    <p>
      Central for the contract, devolved for the pedagogy. That split matters more than it sounds.
    </p>

    <p>
      Groups have real buying power and should use it: one negotiation, one data protection assessment, one integration with the MIS or LMS, one security review. Making twenty schools each run their own vendor due diligence is a waste of twenty people's time, and it produces twenty different answers to the same data protection question, which is a governance problem waiting to happen. Our{" "}
      <a href="/blog/edtech-vendor-security-questions-powerschool/">list of questions to put to edtech vendors</a>{" "}
      is written to be run once, centrally.
    </p>

    <p>
      But the decision about how a tool fits into a scheme of work belongs to the department teaching it. A group that mandates specific usage patterns across schools with different intakes and different curricula is making a decision it does not have the information to make. Buy centrally, then let departments decide how much of it they use and when.
    </p>

    <h2>What Should You Ask Vendors That a Single School Wouldn't?</h2>

    <p>
      Five questions that only matter at group scale:
    </p>

    <ul>
      <li>
        <strong>Does reporting roll up?</strong> Can you see one school, one department, one region and the whole group, or does someone have to export twenty spreadsheets and merge them?
      </li>
      <li>
        <strong>Can content be shared between schools?</strong> If a teacher in one school builds something good, can the group's other schools use it, or does the work stay trapped where it was made?
      </li>
      <li>
        <strong>What is the device floor, honestly?</strong> Not the recommended spec. The oldest machine on which it genuinely works, because you own some of those.
      </li>
      <li>
        <strong>How does onboarding scale?</strong> Vendor-led training for three schools is easy to promise. Ask what happens at school fifteen, and whether they can train your trainers instead.
      </li>
      <li>
        <strong>What happens to our data if we leave?</strong> Ask before signing, not during the exit.
      </li>
    </ul>

    <h2>How Do You Scale After a Successful Pilot?</h2>

    <p>
      In waves, and led by the pilot schools rather than by the centre.
    </p>

    <p>
      The most effective mechanism is a head of science from a pilot school talking to a head of science from a prospective one. It is more persuasive than anything a vendor or a central team can say, because the concerns are the ones only a practitioner thinks to raise. Groups that build this into the rollout, with a short session per wave run by teachers, get adoption curves that look completely different from groups that send an email announcing licences.
    </p>

    <p>
      Expect the second wave to surface problems the first did not. That is the wave where you find the network issues, the timetable clashes and the departments who need a different implementation. Budget time for it rather than treating it as a failure of the pilot.
    </p>

    <h2>The Underlying Point</h2>

    <p>
      A school group's advantage is not that it can buy more cheaply. It is that it can run a genuine comparison, the same intervention in the same term across schools that differ in ways you understand, and reach an evidenced conclusion that no single school could reach on its own. Most groups do not use that advantage, and buy on a demo like everyone else.
    </p>

    <p>
      If you are going to have the power to run a controlled rollout, it is worth designing one.
    </p>

    <>
      <h2>Related Articles</h2>
      <ul>
        <li>
          <a href="/blog/how-to-choose-virtual-lab-software-school/">
            Virtual Lab Software for Secondary Schools: A Buyer's Guide
          </a>
        </li>
        <li>
          <a href="/blog/edtech-vendor-security-questions-powerschool/">
            10 Questions to Ask EdTech Vendors After the PowerSchool Breach
          </a>
        </li>
        <li>
          <a href="/blog/virtual-labs-vs-physical-labs-cost-benefit-analysis/">
            Virtual vs Physical Labs: A Cost-Benefit Analysis
          </a>
        </li>
        <li>
          <a href="/blog/edtech-critics-right-passive-learning-vs-active-labs/">
            The Critics Are Right: Most EdTech Is Useless
          </a>
        </li>
      </ul>
    </>

    <div className="references-section">
      <h3>References</h3>
      <ul className="references-list">
        <li key="ref-1">
          The Royal Society. (2023). Science Education Tracker 2023.{" "}
          <a href="https://royalsociety.org/news-resources/projects/science-education-tracker/" target="_blank" rel="noopener noreferrer">
            https://royalsociety.org/news-resources/projects/science-education-tracker/
          </a>
        </li>
        <li key="ref-2">
          EngineeringUK. (2024). Science education and practical work in UK schools.{" "}
          <a href="https://www.engineeringuk.com/research-policy/" target="_blank" rel="noopener noreferrer">
            https://www.engineeringuk.com/research-policy/
          </a>
        </li>
      </ul>
    </div>
  </div>
);
