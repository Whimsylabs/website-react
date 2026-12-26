import { labFigure } from '../../i18n/labFigure';
import React from "react";

export const title = "The Flipped Practical: Arrive at the Bench Competent";
export const date = "2026-07-25";
export const slug = "flipped-practical-preloading-lab-skills";
export const description =
  "Most lab time is spent on briefing, not doing. Running the practical in simulation first turns a demonstration slot into a genuine investigation.";
export const keywords = [
  "flipped practical",
  "flipped classroom science",
  "lab preparation simulation",
  "practical science time",
  "health and safety training science",
  "blended science teaching",
  "virtual labs before real labs",
  "required practicals"
];

export const content = (
  <div>
    <p>
      Watch a school practical from the back of the room and count the minutes. Settling the class. Handing out equipment. The safety briefing. The demonstration. The method on the board, read aloud, then read again for the three students who missed it. By the time thirty teenagers actually touch anything, a good chunk of the lesson is gone, and what remains is usually enough to follow the method once, get a number, and pack away.
    </p>

    <p>
      This is not a criticism of teachers. Given a single period, a class of thirty, live hazards and shared equipment, it is close to the only way to run the session safely. But it means the scarcest, most expensive resource in the school, the laboratory, staffed and with apparatus out, is spent mostly on instruction, and the part that can only happen at a bench gets whatever is left.
    </p>

    <p>
      The flipped classroom solved a version of this problem for content subjects years ago: move the exposition out of the room, and use contact time for the thing that needs the room. Practical science has been slower to adopt the idea, largely because until recently there was nothing good enough to flip <em>into</em>.
    </p>

    <h2>What Is a Flipped Practical?</h2>

    <p>
      A flipped practical means students run the experiment in a physics-driven simulation before they run it for real. Not a video of the experiment, and not a click-through walkthrough that blocks wrong choices, but a simulation in which they set up the apparatus themselves, make their own mistakes, and see the consequences.
    </p>

    <p>
      By the time they enter the laboratory they already know the sequence of operations, which piece of apparatus does what, where the hazards are, what PPE the task requires, and what the experiment looks like when it goes wrong. The briefing has already happened, in a place where getting it wrong cost nothing.
    </p>

    {labFigure('goggles', 'en')}

    <h2>Why Does This Change What a Lab Session Can Be?</h2>

    <p>
      Because it changes where the session starts. Instead of opening with instruction and hoping to reach the doing, you open at the doing.
    </p>

    <p>
      That has three consequences worth spelling out.
    </p>

    <p>
      <strong>The same slot supports a harder task.</strong> If students arrive knowing the standard method, the lesson does not have to be the standard method. It can be an investigation with a variable they choose, a comparison between techniques, an error analysis, or an open question the teacher does not know the answer to. The practical stops being a recipe to follow and becomes something closer to actual science.
    </p>

    <p>
      <strong>The teacher stops being a broadcaster.</strong> A teacher who does not have to deliver a fifteen-minute briefing is a teacher circulating, watching technique, and correcting the pipetting grip of the student who has been doing it wrong all term. That is the highest-value thing a science teacher can do in a laboratory, and it is usually the first thing squeezed out.
    </p>

    <p>
      <strong>Safety improves rather than degrades.</strong> This is the counterintuitive one. Handing students more freedom in a real lab sounds like a safety risk, and it would be if the freedom were the first thing they encountered. Preceded by simulation, the opposite happens: hazard recognition has already been practised, PPE habits are already formed, and students have already met the failure modes in an environment where a spill is a lesson rather than an incident. They arrive having been trained, not merely told.
    </p>

    <h2>Doesn't Simulation Just Replace the Real Thing?</h2>

    <p>
      It can, and for some schools and some students it has to.{" "}
      <a href="/blog/virtual-labs-online-schools-distance-learning/">Online schools</a>{" "}
      have no alternative, and the Royal Society's Science Education Tracker found the proportion of GCSE pupils doing practical work at least fortnightly fell from 44% in 2016 to 26% in 2023, which suggests a great many pupils in physical schools are not getting much bench time either.
    </p>

    <p>
      But replacement is the less interesting use, and framing simulation only that way sells it short. A school with excellent laboratories and technicians has just as much to gain, because its constraint is not the absence of a bench. Its constraint is time at the bench, and the flipped model attacks exactly that.
    </p>

    <p>
      Put crudely: the question is not whether a simulation is as good as a real laboratory. It is what the real laboratory is for, once the things that do not need it have been moved out.
    </p>

    <h2>What Makes a Simulation Good Enough to Flip Into?</h2>

    <p>
      The model only works if the simulation transfers. A student who has memorised a sequence of clicks has learned a user interface, not a procedure, and will arrive at the bench no better prepared than a student who watched a video.
    </p>

    <p>
      Transfer requires three things. The simulation must be governed by physics rather than by a script, so that cause and effect behave the way they will at the bench. It must permit failure, because the hazard awareness you want students to bring is built by encountering hazards, not by reading about them. And it must demand something of the hands: focusing, pouring, aligning, timing. A simulation where success is a matter of choosing correct options from a list trains decision-making, which is useful, but it does not build the motor competence that makes a real practical go faster.
    </p>

    <p>
      This is the argument we have made at length about{" "}
      <a href="/blog/physicality-in-virtual-labs/">physicality in virtual labs</a>, and the flipped practical is where it pays off most concretely. Muscle memory built in simulation is the entire mechanism by which the model saves time later.
    </p>

    {labFigure('practice', 'en')}

    <h2>How Do You Actually Run It?</h2>

    <p>
      The sequence that works is unglamorous.
    </p>

    <ul>
      <li>
        <strong>Set the simulation as prep,</strong> the week before the laboratory session. It is safe to set unsupervised, because there is nothing to spill at home.
      </li>
      <li>
        <strong>Check the data before the lesson.</strong> If the platform assesses process, you will know before anyone enters the room which students have the method and which do not, and you can pair them accordingly.
      </li>
      <li>
        <strong>Open the practical at the apparatus.</strong> Skip the demonstration. A ninety-second recap of hazards is enough when the class has already worked through them.
      </li>
      <li>
        <strong>Spend the recovered time on something harder.</strong> This is the whole point. If the flipped practical simply produces the same experiment finished earlier, the gain has been wasted.
      </li>
      <li>
        <strong>Return to simulation afterwards</strong> for the variations there was no time, equipment or safety margin to attempt in the room.
      </li>
    </ul>

    <h2>Who Benefits Most?</h2>

    <p>
      Three groups. Schools with strong laboratories and not enough hours in them, which is most secondary schools. Schools whose practical provision is constrained by equipment budgets rather than facilities. EngineeringUK's 2024 research reported that 27% of UK science teachers say their school cannot afford the equipment needed for practical lessons. And students who find the physical laboratory environment overwhelming, for whom arriving already familiar with the room's demands is the difference between participating and coping. That last group is why we wrote about{" "}
      <a href="/blog/virtual-kidney-dissection-send-engagement/">virtual dissection and SEND engagement</a>, and it is a benefit that tends to surprise schools who adopted the model purely for time reasons.
    </p>

    <p>
      The framing to take away is simple. A virtual lab is usually sold as a substitute for a laboratory you do not have. Its more valuable use is as a multiplier on the laboratory you do.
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
          <a href="/blog/physicality-in-virtual-labs/">
            Physicality in Virtual Labs: Beyond Traditional Simulations
          </a>
        </li>
        <li>
          <a href="/blog/sandbox-learning-revolution-stem-education/">
            Sandbox Learning: Why Freedom to Fail Is Essential for STEM
          </a>
        </li>
        <li>
          <a href="/blog/virtual-reality-prepares-students-real-world-stem-careers/">
            VR Prepares Students for STEM Careers with Physical Lab Skills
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
        <li key="ref-3">
          Kapur, M. (2015). Learning from productive failure. Learning: Research and Practice, 1(1), 51&ndash;65.
        </li>
        <li key="ref-4">
          Freeman, S., et al. (2014). Active learning increases student performance in science, engineering, and mathematics. PNAS, 111(23), 8410&ndash;8415.
        </li>
      </ul>
    </div>
  </div>
);
