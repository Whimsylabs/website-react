import { labFigure } from '../../i18n/labFigure';
import React from "react";

export const title = "Virtual Labs for Online Schools: Science at a Distance";
export const date = "2026-07-20";
export const slug = "virtual-labs-online-schools-distance-learning";
export const description =
  "Online schools can teach every subject well except one. Here is an honest look at how distance providers deliver practical science, and what actually works.";
export const keywords = [
  "online school science",
  "distance learning practicals",
  "virtual labs online school",
  "OEAS accreditation",
  "elective home education science",
  "remote practical science",
  "online school GCSE science",
  "virtual laboratory software"
];

export const content = (
  <div>
    <p>
      Online schools have quietly become a normal part of British education. The Department for Education created the Online Education Accreditation Scheme in direct response to how fast the sector was growing, and its January 2026 statistics release recorded a further rise in elective home education in England (
      <a
        href="https://explore-education-statistics.service.gov.uk/find-statistics/elective-home-education"
        target="_blank"
        rel="noopener noreferrer"
      >
        DfE, 2026
      </a>
      ). Accredited providers now teach the full British curriculum to tens of thousands of pupils, some of them in different hemispheres from their teachers.
    </p>

    <p>
      These schools do most things at least as well as a physical school, and some things better. Live small-group teaching, flexible timetabling, and genuine accessibility for pupils who cannot attend a building are real strengths. Then you reach science, and the model runs into a wall that no amount of good teaching gets you over: at some point, a student has to handle apparatus.
    </p>

    {labFigure('bench', 'en')}

    <h2>Why Is Practical Science the Hardest Part of Online Schooling?</h2>

    <p>
      Because practical science is not a body of knowledge. It is a set of physical competencies. A student can learn what a titration is from a textbook, a video, or an excellent teacher on a video call. None of those teach them to control a tap with one hand while swirling a flask with the other, to read a meniscus at eye level, or to notice that the colour change they just got was one drop too late.
    </p>

    <p>
      Every other subject in an online school degrades gracefully at a distance. History loses a seminar room. Maths loses a whiteboard. Science loses the entire mode of learning that distinguishes it from reading about science. That is why practical provision is the question online schools get asked most by prospective parents, and the one where honest answers are hardest to give.
    </p>

    <h2>What Do Online Schools Currently Do About Practicals?</h2>

    <p>
      Four approaches are in common use, and each solves part of the problem.
    </p>

    <p>
      <strong>Residential or partner-site sessions.</strong> Students travel to a physical laboratory, often at a partner school or university, for a concentrated block of bench time. This is the only option that delivers genuine hands-on experience, and for that reason it is the backbone of most serious online science provision. Its limits are geographic and financial. A school with pupils across several time zones cannot bring all of them to one bench, and families who chose online education for accessibility or health reasons are frequently the ones least able to travel.
    </p>

    <p>
      <strong>Home practical kits.</strong> Posting equipment to students works for a genuinely useful subset of experiments, particularly in biology and low-hazard chemistry. It falls down on anything requiring a fume cupboard, a mains supply, a centrifuge, controlled substances, or adult supervision that a parent cannot reasonably provide. Shipping costs and international customs make it harder still for a global cohort.
    </p>

    <p>
      <strong>Demonstration video.</strong> Cheap, safe, and available to everyone at once. It is also passive. Watching an experienced technician perform a distillation flawlessly teaches a student what success looks like, and almost nothing about how to achieve it. We have written before about why{" "}
      <a href="/blog/edtech-critics-right-passive-learning-vs-active-labs/">most edtech fails by being passive</a>, and demonstration video is the clearest example in science.
    </p>

    <p>
      <strong>Simulation.</strong> The obvious candidate, and the one where quality varies most wildly. A click-through simulation that walks a student along a fixed path and blocks wrong choices is closer to an interactive video than to a laboratory. A physics-driven simulation where apparatus behaves according to physical law is a different proposition entirely.
    </p>

    <h2>What Does a Virtual Lab Need to Do to Replace a Bench?</h2>

    <p>
      If simulation is going to carry real weight in an online school rather than decorate the prospectus, it has to clear four bars that most platforms do not.
    </p>

    <p>
      <strong>It has to model physics, not sequence animations.</strong> The learning in a practical comes from the causal link between what you did and what happened. If adding acid too quickly produces an error message rather than an overshoot, that link is severed and the student has learned to follow instructions rather than to run an experiment. Finkelstein and colleagues found that physics-based simulations improved conceptual understanding significantly more than simplified animations, and Kapur's work on productive failure suggests that letting students get it wrong first can substantially outperform direct instruction alone.
    </p>

    <p>
      <strong>It has to assess what the student did, not what they typed.</strong> An online school cannot put a teacher behind every pupil's shoulder. If the platform only records final answers, the school has no evidence of practical competence at all, which is precisely the evidence it most needs. A platform that records handling, sequence, safety behaviour and technique gives the school something a physical school takes for granted: a teacher's observation of the pupil at the bench.
    </p>

    <p>
      <strong>It has to run on what the family already owns.</strong> Online-school pupils work on domestic hardware over domestic broadband. A platform that assumes a gaming PC or a VR headset excludes exactly the students the school exists to serve. Browser delivery on a modest Chromebook is not a compromise here, it is the requirement.
    </p>

    <p>
      <strong>It has to work asynchronously.</strong> A school running UK, Middle East and South-East Asian timetables has pupils working at every hour. Practical work that requires a teacher present in real time is practical work that some cohort cannot access.
    </p>

    {labFigure('flasks', 'en')}

    <h2>Does Simulated Practical Work Satisfy the Exam Boards?</h2>

    <p>
      This is where online schools deserve a straight answer rather than a sales pitch, so here is ours: <strong>partly, and it depends on the qualification.</strong> Any vendor who tells you simulation satisfies every practical requirement is not reading the specifications.
    </p>

    <p>
      For the A-level Practical Endorsement, students must demonstrate the Common Practical Assessment Criteria through hands-on work observed by a teacher. Simulation does not substitute for that, and we would not claim otherwise. What it does is ensure that when a student reaches a real bench, the limited time available is spent on technique rather than on instruction, because the procedure and the hazards are already familiar.
    </p>

    <p>
      For GCSE required practicals, the assessment is written, and the specifications require students to have carried out the practical work. Schools should confirm their own board's position, but the practical value of simulation here is that students arrive at the written questions with genuine experience of the apparatus and its failure modes rather than a memorised method.
    </p>

    <p>
      For the IB Diploma the picture is markedly more open. The Scientific Investigation internal assessment, worth 20% of the subject grade, explicitly permits investigations built on databases, modelling, simulation, or a hybrid of these alongside hands-on work. An online school running the IB can therefore use simulation as a first-class route through the IA rather than a workaround, which we have written about separately in{" "}
      <a href="/blog/ib-diploma-science-practicals-virtual-labs/">our guide to IB sciences online</a>.
    </p>

    <h2>What Does Good Provision Actually Look Like?</h2>

    <p>
      The online schools handling this best are not choosing between the four approaches above. They are sequencing them. Simulation carries the volume, because it is the only option available to every pupil in every time zone at any hour. Home kits cover the experiments that genuinely travel. Residential bench time is reserved for the things that can only happen at a bench, and it is scheduled after the simulation work rather than before it, so that scarce and expensive laboratory hours are spent on hands-on method rather than on safety briefings and demonstrations.
    </p>

    <p>
      That inversion is the part most schools miss, and it is worth stating plainly: the value of a good simulation to an online school is not only that it replaces bench time the school cannot provide. It is that it makes the bench time the school <em>can</em> provide worth several times more.
    </p>

    <h2>Where WhimsyLabs Fits</h2>

    <p>
      We built WhimsyLabs around a physics engine rather than a script, so students can combine any reagent with any apparatus and get the consequences their technique earned. It runs in a browser on the Chromebooks, Macs and PCs families already own, with VR as an optional enhancement rather than a requirement. Assessment is based on what a student physically did in the lab, so an online school gets recorded evidence of practical competence for pupils it never sees at a bench. And because WhimsyCat, our tutor, infers understanding from actions rather than through a chat window, it supports a student working alone at midnight in Kuala Lumpur without anyone needing to be awake in the UK.
    </p>

    <p>
      None of that removes the case for real laboratory experience where a school can offer it. It does mean that no pupil's practical science depends on being able to reach one.
    </p>

    <>
      <h2>Related Articles</h2>
      <ul>
        <li>
          <a href="/blog/flipped-practical-preloading-lab-skills/">
            The Flipped Practical: Arriving at the Bench Already Competent
          </a>
        </li>
        <li>
          <a href="/blog/ib-diploma-science-practicals-virtual-labs/">
            IB Sciences Online: Simulation and the Scientific Investigation
          </a>
        </li>
        <li>
          <a href="/blog/physicality-in-virtual-labs/">
            Physicality in Virtual Labs: Beyond Traditional Simulations
          </a>
        </li>
        <li>
          <a href="/blog/how-to-choose-virtual-lab-software-school/">
            Virtual Lab Software for Secondary Schools: A Buyer's Guide
          </a>
        </li>
      </ul>
    </>

    <div className="references-section">
      <h3>References</h3>
      <ul className="references-list">
        <li key="ref-1">
          Department for Education. (2026). Elective home education statistics, England.{" "}
          <a href="https://explore-education-statistics.service.gov.uk/find-statistics/elective-home-education" target="_blank" rel="noopener noreferrer">
            https://explore-education-statistics.service.gov.uk/find-statistics/elective-home-education
          </a>
        </li>
        <li key="ref-2">
          Department for Education. Online Education Accreditation Scheme.{" "}
          <a href="https://www.gov.uk/government/publications/online-education-accreditation-scheme" target="_blank" rel="noopener noreferrer">
            https://www.gov.uk/government/publications/online-education-accreditation-scheme
          </a>
        </li>
        <li key="ref-3">
          International Baccalaureate Organization. Diploma Programme sciences guide: the scientific investigation.{" "}
          <a href="https://www.ibo.org/programmes/diploma-programme/curriculum/sciences/" target="_blank" rel="noopener noreferrer">
            https://www.ibo.org/programmes/diploma-programme/curriculum/sciences/
          </a>
        </li>
        <li key="ref-4">
          Finkelstein, N. D., et al. (2010). When learning about the real world is better done virtually. Physical Review Special Topics: Physics Education Research.
        </li>
        <li key="ref-5">
          Kapur, M. (2015). Learning from productive failure. Learning: Research and Practice, 1(1), 51&ndash;65.
        </li>
      </ul>
    </div>
  </div>
);
