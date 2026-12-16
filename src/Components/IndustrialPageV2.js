import PilotDiscussion from "./PilotDiscussion";
import React from "react";
import IndustrialHeader from "./IndustrialHeader";
import IndustrialFooter from "./IndustrialFooter";
import { Helmet } from "react-helmet-async";
import "./IndustrialPageV2.css";

/* IndustrialPageV2 - /industrial-v2
   ---------------------------------------------------------------------------
   v2 of the industrial page. v1 stays live and untouched at /industrial.

   The structure and most of the copy are v1's, because they were right. What
   changed is the visual register and one new section:

   - Type is named and actually loaded (Barlow / Barlow Condensed / IBM Plex
     Mono). v1's own CSS comment notes the site asks for Poppins and never
     loads it. Naming the face makes the marketing page and the product read
     as one company.
   - The ISO 7010 state vocabulary from the product is shown on the page
     rather than described: green square current, amber triangle due, red
     slashed circle lapsed. Shape carries state alongside colour.
   - A new inspection-readiness section, built on the question an H&S lead is
     actually worried about. This is the sharpest argument we have and v1 only
     gestured at it under "Supervisor review".
   - The scenario library is presented as open-ended rather than as a fixed
     set, because the platform is not limited to the first four.
   --------------------------------------------------------------------------- */

/* ISO 7010 state glyphs. Each pairs a colour with a distinct SHAPE, so the
   state survives a colourblind reader and reads at a distance on a shop floor.
   Inline SVG rather than icon font: no network dependency, scales cleanly. */

const Current = () => (
  <svg width="18" height="18" viewBox="0 0 18 18" role="img" aria-label="Current">
    <rect x="0.5" y="0.5" width="17" height="17" fill="#007A33" />
    <path
      d="M4.6 9.3 L7.6 12.3 L13.2 5.9"
      fill="none"
      stroke="#FFFFFF"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const Due = () => (
  <svg width="18" height="18" viewBox="0 0 18 18" role="img" aria-label="Due">
    <path d="M9 0.8 L17.4 16.6 L0.6 16.6 Z" fill="#F5A800" />
    <rect x="8.1" y="6.2" width="1.8" height="5.2" fill="#131A1E" />
    <rect x="8.1" y="12.4" width="1.8" height="1.8" fill="#131A1E" />
  </svg>
);

const Lapsed = () => (
  <svg width="18" height="18" viewBox="0 0 18 18" role="img" aria-label="Lapsed">
    <circle cx="9" cy="9" r="7.6" fill="none" stroke="#C8102E" strokeWidth="2.4" />
    <path d="M4.2 13.8 L13.8 4.2" stroke="#C8102E" strokeWidth="2.4" strokeLinecap="round" />
  </svg>
);

const Action = () => (
  <svg width="18" height="18" viewBox="0 0 18 18" role="img" aria-label="Action required">
    <circle cx="9" cy="9" r="8.2" fill="#005EB8" />
    <rect x="8.1" y="4.1" width="1.8" height="1.8" fill="#FFFFFF" />
    <rect x="8.1" y="7.1" width="1.8" height="6.8" fill="#FFFFFF" />
  </svg>
);

const Stat = ({ value, label }) => (
  <div className="iv2-stat">
    <span className="iv2-stat-value">{value}</span>
    <span className="iv2-stat-label">{label}</span>
  </div>
);

const Module = ({ code, title, children, next }) => (
  <div className={next ? "iv2-module iv2-module--next" : "iv2-module"}>
    <span className="iv2-module-code">{code}</span>
    <h3>{title}</h3>
    <p>{children}</p>
  </div>
);

const Row = ({ state, name, status }) => {
  const glyph =
    state === "ok" ? <Current /> : state === "due" ? <Due /> : <Lapsed />;
  return (
    <div className="iv2-row">
      {glyph}
      <span className="iv2-row-name">{name}</span>
      <span className={`iv2-row-state iv2-row-state--${state}`}>{status}</span>
    </div>
  );
};

const IndustrialPageV2 = () => {
  return (
    <main className="container-fluid p-0 iv2">
      <Helmet>
        <title>Virtual Process &amp; Safety Training for Industry | WhimsyLabs</title>
        <meta
          name="description"
          content="Explore the Ufi-supported SafeLab pilot for UK process and laboratory teams. Rehearse a procedure on desktop or in VR and review it with a supervisor."
        />
        <meta
          name="keywords"
          content="industrial safety training simulation, COSHH training, spill response training, VR safety training, process operator training, competency evidence"
        />
        {/* Concept page living alongside v1 for comparison. Keep it out of
            search until a decision is made, otherwise two near-identical pages
            compete for the same terms. Remove this when v2 replaces v1. */}
        <meta name="robots" content="noindex, nofollow" />
        {/* Fonts are imported at the top of IndustrialPageV2.css, not here.
            build.js does not collect Helmet output (metadata is injected by
            scripts/metadata-injector.js instead), so a stylesheet link in this
            block would load under `npm start` and silently vanish from the
            static build. That is the same failure v1 has with Poppins. */}
      </Helmet>

      <IndustrialHeader />

      {/* Hero */}
      <section className="iv2-hero" id="main-content">
        <div className="iv2-wrap">
          <span className="iv2-eyebrow iv2-eyebrow--light">
            Virtual process &amp; safety training
          </span>
          <h1>
            Practise the procedure.
            <br />
            Not the paperwork.
          </h1>
          <p className="iv2-hero-sub">
            Your team has done the training. The question is whether they could
            do it under pressure, twelve months later, on a Tuesday afternoon.
            SafeLab lets process and laboratory staff rehearse COSHH handling,
            spill response and quality procedures as often as they need, on the
            computers you already own.
          </p>
          <div className="iv2-actions">
            <a className="iv2-btn iv2-btn-primary" href="/industrial/#pilot-enquiry">
              Enquire about a pilot
            </a>
            <a className="iv2-btn iv2-btn-ghost" href="#pilot">
              About the pilot programme
            </a>
          </div>
          <p className="iv2-funder">
            Funded by the{" "}
            <a href="https://ufi.co.uk/voctech-directory/safelab-virtual-process-training-for-chemical-and-manufacturing-industries/" target="_blank" rel="noopener noreferrer">
              Ufi VocTech Trust
            </a>
            &nbsp;&middot;&nbsp; Built on the platform featured in{" "}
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

      {/* Inspection readiness. The sharpest argument, so it goes first. */}
      <section className="iv2-band iv2-band--paper">
        <div className="iv2-wrap">
          <span className="iv2-eyebrow">The question behind the question</span>
          <h2>What would you look for in a replay?</h2>
          <div className="iv2-inspector">
            <div>
              <p className="iv2-lede">
                A technician records an unexpected viscosity. Which part of the setup would you check first?
              </p>
              <p>Watch the choice of spindle, then compare it with the setting selected on the instrument.</p>
              <p>Ask the technician to explain what changed before the reading settled.</p>
            </div>
            <div className="iv2-card">
              <h3>Example review checklist</h3>
              <ul className="iv2-check">
                <li>
                  <Current />
                  <span>Correct spindle fitted</span>
                </li>
                <li>
                  <Current />
                  <span>Reading allowed to settle</span>
                </li>
                <li>
                  <Lapsed />
                  <span>
                    Setting differs from the fitted spindle
                  </span>
                </li>
                <li>
                  <Action />
                  <span>Repeat with the correct setting</span>
                </li>
              </ul>
              <p className="iv2-card-foot">
                Illustrative training example for a supervisor debrief.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Problem */}
      <section className="iv2-band iv2-band--wash">
        <div className="iv2-wrap">
          <span className="iv2-eyebrow">The problem</span>
          <h2>Where would more practice help?</h2>
          <div className="iv2-two">
            <div>
              <p>
                Some procedures come up rarely on shift. How can a new starter practise them again before their first real incident?
              </p>
              <p>
                Practising properly means taking people off the line, consuming
                materials, and tying up a supervisor. For a small manufacturer
                running lean, that is a genuine cost, so it does not happen as
                often as anyone would like.
              </p>
            </div>
            <div>
              <p>
                Meanwhile a completion record only tells you who attended. It
                does not tell you who can actually do the procedure, where the
                weak points are across your team, or whether the person you
                hired last month is ready to work unsupervised.
              </p>
              <p>
                Use the replay to discuss one decision, then let the trainee try it again.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* What it is */}
      <section className="iv2-band iv2-band--paper">
        <div className="iv2-wrap">
          <span className="iv2-eyebrow">What SafeLab is</span>
          <h2>A simulation your team can get things wrong in</h2>
          <p className="iv2-lede">
            SafeLab is built on a real physics and chemistry engine, not a
            branching slideshow. Liquids pour and spill. Vessels break.
            Reactions respond to temperature, concentration and contamination.
            If someone skips a step, they see what actually happens, and they
            can try again.
          </p>
          <div className="iv2-modules">
            <Module code="01" title="COSHH &amp; chemical handling">
              Substance identification, PPE selection, safe transfer and
              storage, decanting and labelling, and the consequences of getting
              any of it wrong.
            </Module>
            <Module code="02" title="Spill &amp; emergency response">
              The scenario staff rarely get to rehearse: containment,
              escalation, evacuation decisions and clean-up, run as many times
              as it takes to become automatic.
            </Module>
            <Module code="03" title="Quality control procedures">
              Sampling, measurement technique, recording, and the discipline of
              repeating an anomalous result rather than writing it down and
              moving on.
            </Module>
            <Module code="04" title="Site &amp; pedestrian safety">
              Movement around live plant, exclusion zones, and the situational
              awareness that is difficult to teach from a slide deck.
            </Module>
            <Module code="05 +" title="Your procedures next" next>
              Which step of your own procedure would you like to rehearse?
            </Module>
          </div>
          <p className="iv2-note">
            Ask your training lead to identify a step worth practising. We can discuss
            which equipment, conditions and decisions to include in a pilot.
          </p>
        </div>
      </section>

      {/* Evidence, with the state vocabulary shown */}
      <section className="iv2-band iv2-band--ink">
        <div className="iv2-wrap">
          <span className="iv2-eyebrow iv2-eyebrow--light">
            Supervisor review
          </span>
          <h2>It records what people actually did</h2>
          <p className="iv2-lede">
            Review a simulated procedure with a supervisor. A quality control task gives you a starting point for discussion.
          </p>
          <div className="iv2-stats">
            <Stat value="01" label="Choose one decision to review" />
            <Stat value="02" label="Replay what the trainee did" />
            <Stat value="03" label="Practise the difficult step again" />
          </div>
          <ul className="iv2-list">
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
          <p className="iv2-note">
            Use the rehearsal to guide a supervisor discussion. Your site remains
            responsible for workplace training and sign-off.
          </p>
        </div>
      </section>

      {/* Status at a glance */}
      <section className="iv2-band iv2-band--wash">
        <div className="iv2-wrap">
          <span className="iv2-eyebrow">Status at a glance</span>
          <h2>Readable across a room, not just on a screen</h2>
          <p className="iv2-lede">
            Every state in SafeLab uses the signage vocabulary already on your
            walls and your drums. Colour carries the meaning, and so does the
            shape, so it still works for a colourblind supervisor and still
            works from the other side of the floor.
          </p>

          <div className="iv2-strip">
            <div className="iv2-strip-head">
              <span className="iv2-strip-title">Production floor, powder handling</span>
              <span className="iv2-strip-meta">9 people</span>
            </div>
            <Row state="ok" name="Respirator worn during powder handling" status="8 of 9 current" />
            <Row state="ok" name="Correct material charged" status="9 of 9 current" />
            <Row state="due" name="Guard interlock respected" status="2 due within 30 days" />
            <Row state="lapsed" name="Batch record completed" status="1 lapsed" />
            <div className="iv2-legend">
              <span>
                <Current /> Current
              </span>
              <span>
                <Due /> Due
              </span>
              <span>
                <Lapsed /> Lapsed
              </span>
              <span>
                <Action /> Action required
              </span>
            </div>
          </div>

          <p className="iv2-note">
            The same four states appear on the overview, on an individual record
            and in the exported register, so nobody has to learn a second
            vocabulary to read the second screen.
          </p>
        </div>
      </section>

      {/* Pilot */}
      <section className="iv2-band iv2-band--brand" id="pilot">
        <div className="iv2-wrap">
          <span className="iv2-eyebrow iv2-eyebrow--light">
            UK pilot enquiries
          </span>
          <PilotDiscussion prefix="iv2" />
        </div>
      </section>

      {/* CTA */}
      <section className="iv2-cta">
        <div className="iv2-wrap">
          <h2>Tell us about your team</h2>
          <p>
            Describe a procedure you would like to practise. Leave out personal records and confidential site documents.
          </p>
          <div className="iv2-actions">
            <a className="iv2-btn iv2-btn-primary" href="/industrial/#pilot-enquiry">
              Enquire about a pilot
            </a>
            <a className="iv2-btn iv2-btn-ghost" href="#pilot">
              Explore the pilot
            </a>
          </div>
        </div>
      </section>

      <IndustrialFooter />
    </main>
  );
};

export default IndustrialPageV2;
