import PilotDiscussion from "./PilotDiscussion";
import React from "react";
import IndustrialHeader from "./IndustrialHeader";
import IndustrialEnquiry from "./IndustrialEnquiry";
import IndustrialFooter from "./IndustrialFooter";
import { Helmet } from "react-helmet-async";
import "./IndustrialPage.css";

// Industrial / vocational landing page.
// English-only by design (see src/i18n/englishOnlyRoutes.json): the SafeLab
// pilot is UK-based and Ufi-funded, so this route is not built per-language.
// Copy is intentionally hardcoded rather than translated.

const Stat = ({ value, label }) => (
  <div className="ind-stat">
    <span className="ind-stat-value">{value}</span>
    <span className="ind-stat-label">{label}</span>
  </div>
);

const Module = ({ code, title, children }) => (
  <div className="ind-module">
    <span className="ind-module-code">{code}</span>
    <h3>{title}</h3>
    <p>{children}</p>
  </div>
);

const IndustrialPage = () => {
  return (
    <main className="container-fluid text-center p-0">
      <Helmet>
        <title>SafeLab by WhimsyLabs | Industrial Safety Training</title>
        <meta
          name="description"
          content="SafeLab is a UK pilot for process operators and lab technicians. Rehearse safety and quality procedures on desktop or in VR, then review the session with a supervisor."
        />
        <meta
          name="keywords"
          content="industrial safety training simulation, COSHH training, spill response training, VR safety training, process operator training, lab technician training, competency assessment"
        />
      </Helmet>

      <IndustrialHeader />

      {/* Hero */}
      <section className="ind-hero" id="main-content">
        <div className="ind-wrap">
          <span className="ind-eyebrow">SafeLab by WhimsyLabs</span>
          <h1 className="ind-hero-title">
            SafeLab for industrial process and safety training
          </h1>
          <p className="ind-hero-sub">
            SafeLab helps process operators and laboratory technicians rehearse COSHH handling, spill response and quality procedures. Supervisors can review the steps each trainee took in the simulation.
          </p>
          <div className="ind-hero-actions">
            <a className="ind-btn ind-btn-primary" href="/industrial/#pilot-enquiry">
              Enquire about a pilot
            </a>
            <a className="ind-btn ind-btn-ghost" href="#pilot">
              About the pilot programme
            </a>
          </div>
          <p className="ind-funder">
            Funded by the{" "}
            <a href="https://ufi.co.uk/voctech-directory/safelab-virtual-process-training-for-chemical-and-manufacturing-industries/" target="_blank" rel="noopener noreferrer">
              Ufi VocTech Trust
            </a>
            &nbsp;·&nbsp; Built on the platform featured in{" "}
            <a
              href="https://www.techlearning.com/learning/classroom-tools/best-of-bett-2026-the-floor-of-bett-uk-reveals-the-future-of-education-tech"
              target="_blank"
              rel="noopener noreferrer"
            >
              Best of BETT 2026
            </a>{" "}
            by Tech &amp; Learning
          </p>
        </div>
      </section>

      <section className="ind-band ind-band--paper" id="quality-control">
        <div className="ind-wrap">
          <span className="ind-eyebrow ind-eyebrow--dark">Example pilot scenario</span>
          <h2>Can we practise our own standard operating procedure?</h2>
          <div className="ind-two-col">
            <div>
              <p>Bring one procedure to the pilot discussion. We’ll agree which decisions matter to your team and check what we can model in SafeLab.</p>
              <p>Take a routine viscosity check. A technician gets a reading outside the expected range. The supervisor wants to know what they checked before reporting it.</p>
            </div>
            <div>
              <p>In the simulation the technician has fitted one spindle and selected another on the instrument. Do they notice? What do they record?</p>
              <p>Review the replay together, compare the decision with your procedure and run it again. Your site retains responsibility for signing off competence.</p>
              <p className="ind-note">Illustrative example based on a viscosity check. Your pilot would start with a procedure you choose.</p>
            </div>
          </div>
        </div>
      </section>

      {/* What it is */}
      <section className="ind-band ind-band--ground">
        <div className="ind-wrap">
          <span className="ind-eyebrow ind-eyebrow--dark">What SafeLab is</span>
          <h2>A simulation your team can get things wrong in</h2>
          <p className="ind-lede">
            In SafeLab, a change in temperature, concentration or contamination
            can affect a result. Trainees can repeat the procedure and see
            which decision made the difference.
          </p>
          <div className="ind-modules">
            <Module code="01" title="COSHH &amp; chemical handling">
              Substance identification, PPE selection, safe transfer and storage,
              decanting and labelling, and the consequences of getting any of it
              wrong.
            </Module>
            <Module code="02" title="Spill &amp; emergency response">
              The scenario staff rarely get to rehearse: containment, escalation,
              evacuation decisions and clean-up, run as many times as it takes to
              become automatic.
            </Module>
            <Module code="03" title="Quality control procedures">
              Sampling, measurement technique, recording and the discipline of
              repeating an anomalous result rather than writing it down and
              moving on.
            </Module>
            <Module code="04" title="Site &amp; pedestrian safety">
              Movement around live plant, exclusion zones, and the situational
              awareness that is difficult to teach from a slide deck.
            </Module>
          </div>
          <p className="ind-note">
            Ask your training lead to identify a step worth practising. We can discuss
            which equipment, conditions and decisions to include in a pilot.
          </p>
        </div>
      </section>

      {/* Assessment */}
      <section className="ind-band ind-band--ink">
        <div className="ind-wrap">
          <span className="ind-eyebrow">Supervisor review</span>
          <h2>It records what people actually did</h2>
          <p className="ind-lede">
            Use the record of a rehearsal to discuss when a trainee put on protective
            equipment, how they handled a transfer or what they did when something
            unexpected happened. Agree what to practise on the next run.
          </p>
          <div className="ind-stats">
            <Stat value="01" label="Choose one decision to review" />
            <Stat value="02" label="Replay what the trainee did" />
            <Stat value="03" label="Practise the difficult step again" />
          </div>
          <ul className="ind-checklist">
            <li>
              <strong>Check the setup.</strong>{" "}
              Which spindle did the technician fit and which setting did they select?
            </li>
            <li>
              <strong>Replay the reading.</strong>{" "}
              Did they spot the mismatch and correct it before recording the result?
            </li>
            <li>
              <strong>Review the decision.</strong>{" "}
              Ask what they would check if the next reading were still outside the expected range.
            </li>
          </ul>
          <p className="ind-note ind-note--light">
            Use the rehearsal to guide a supervisor discussion. Your site remains
            responsible for workplace training and sign-off.
          </p>
        </div>
      </section>

      {/* Pilot */}
      <section className="ind-band ind-band--paper" id="pilot">
        <div className="ind-wrap">
          <span className="ind-eyebrow ind-eyebrow--dark">UK pilot enquiries</span>
          <PilotDiscussion prefix="ind" />
          <div className="ind-hero-actions ind-hero-actions--center">
            <a className="ind-btn ind-btn-primary" href="/industrial/#pilot-enquiry">
              Talk to us about a pilot place
            </a>
          </div>
        </div>
      </section>

      {/* Practical questions */}
      <section className="ind-band ind-band--ground">
        <div className="ind-wrap">
          <span className="ind-eyebrow ind-eyebrow--dark">Practical questions</span>
          <h2>The things people ask first</h2>
          <dl className="ind-faq">
            <dt>Do we need VR headsets?</dt>
            <dd>
              No. You can rehearse on desktop or in VR. Tell us which computers
              or headsets you have so we can check compatibility together.
            </dd>
            <dt>How much time should we allow?</dt>
            <dd>
              It depends on the procedure and how many staff take part. We
              can plan the rehearsal and supervisor review around your shifts.
            </dd>
            <dt>Who sees the results?</dt>
            <dd>
              Before a pilot, agree who can review individual sessions, how long
              records are kept and what may be shared for evaluation.
            </dd>
            <dt>What information should we send?</dt>
            <dd>
              A short description of the task is enough for an initial enquiry.
              Please leave out confidential site documents and personal records.
            </dd>
            <dt>How is SafeLab related to WhimsyLabs?</dt>
            <dd>
              SafeLab uses the simulation engine behind our education platform.
              We are developing the workplace scenarios and review criteria
              with employers through the Ufi project.
            </dd>
          </dl>
        </div>
      </section>

      {/* Who we are */}
      <section className="ind-band ind-band--paper">
        <div className="ind-wrap">
          <span className="ind-eyebrow ind-eyebrow--dark">Who is building it</span>
          <h2>People who have worked in the environments we simulate</h2>
          <div className="ind-two-col">
            <div>
              <p>
                <strong>Dr Marisa French, Chief Executive.</strong> PhD physics
                and simulation development. Leads the platform and the learning
                design behind how competence is measured.
              </p>
              <p>
                <strong>Dr Alex Papiez, Chief Operating Officer.</strong> PhD
                chemistry, with close to a decade of technical leadership in the
                chemical industry, including a three year KTP partnership. He
                defines the industrial content, which is why the scenarios read
                like a real site rather than a textbook.
              </p>
            </div>
            <div>
              <p>
                <strong>WhimsyLabs Limited</strong> is an Edinburgh company
                building virtual laboratory software used in schools and, through
                this programme, in industry. The platform represents several
                years of engineering in physics simulation, action logging and
                automated competency assessment.
              </p>
              <p>
                This work is supported by the Ufi VocTech Trust, whose funding
                exists specifically to improve vocational skills through
                technology.
              </p>
            </div>
          </div>
        </div>
      </section>

      <IndustrialEnquiry />
      <IndustrialFooter />
    </main>
  );
};

export default IndustrialPage;
