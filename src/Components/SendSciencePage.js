import React from "react";
import Header from "./Header";
import Footer from "./Footer";
import GuideHero from './GuideHero';
import { getLocalizedPath } from "../i18n";
import "./SendSciencePage.css";

const adjustments = [
  ['Controls', 'microscopy', 'Can you focus a slide?', 'Try the focus controls with the pupil’s preferred input device. Ask which movement feels easiest to repeat.'],
  ['Pace', 'water-displacement', 'How much water moved?', 'Pause after the first reading. Let the pupil decide when to drop the rock and take the second reading.'],
  ['Instructions', 'virtual-kidney-dissection', 'Where is the cortex?', 'Give one prompt at a time. Open the kidney together, then ask the pupil to find the outer layer.']
];

const SendSciencePage = ({ language }) => {
  const [choice, choose] = React.useState(0);
  const [, route, question, prompt] = adjustments[choice];
  return (
    <main className="container-fluid text-center p-0" lang="en">
      <Header language={language} />

      <GuideHero language={language} title="Accessible Science Practicals for SEND Students"
        intro="Give pupils time to try one step, practise it again and show you how they did it. Start with an adjustment that matters to a pupil in your class."
        side={<div className="guide-panel">
          <strong>What gets in the way?</strong>
          <div className="guide-options">
            {adjustments.map(([label], i) => <button type="button" key={label}
              onClick={() => choose(i)} aria-pressed={choice === i}>{label}</button>)}
          </div>
          <div aria-live="polite">
            <p>{prompt}</p>
            <a href={getLocalizedPath('/students/' + route + '/', language)}>{question} →</a>
          </div>
        </div>}>
        <a href="#adjustments">Plan an adjustment ↓</a>
        <a href={getLocalizedPath("/contact/", language)}>Book a SEND demo →</a>
      </GuideHero>

      <section className="send-content" aria-label="Accessible science practicals for SEND students">
        {/* Barriers */}
        <div className="send-row">
          <div className="send-text">
            <h2>Why Do SEND Students Miss Out on Science Practicals?</h2>
            <p>
              A fixed-height bench can put the apparatus out of reach. Noise,
              time pressure or difficulty handling glassware may leave one
              pupil watching while a partner carries out the experiment.
            </p>
            <p>
              Ask the pupil which step they want to tackle independently.
              Could they adjust a microscope, measure a volume or choose
              the right instrument? Read{" "}
              <a href={getLocalizedPath("/blog/send-white-paper-2026-science-practicals/", language)}>
                our analysis of the 2026 SEND White Paper and science practicals
              </a>.
            </p>
          </div>
          <div className="send-image">
            <a href={getLocalizedPath('/virtual-microscope/', language)}>
              <img src="/labs/microscopy/preview.webp" alt="Virtual microscope practical" />
              Try the focus controls →
            </a>
          </div>
        </div>

        {/* How virtual labs remove barriers */}
        <div className="send-row reverse">
          <div className="send-text">
            <h2>How Do Virtual Labs Remove Those Barriers?</h2>
            <p>
              A pupil who wants more time at the microscope can practise
              adjusting the focus on screen. A classmate can slow down at
              the end of a titration and try the last few drops again.
            </p>
            <p>
              Check whether the controls, text and pace work for the pupil.
              Ask them what still gets in the way. Explore{" "}
              <a href={getLocalizedPath("/features/", language)}>
                the full WhimsyLabs feature set
              </a>{" "}
              to see how the simulation works.
            </p>
          </div>
          <div className="send-image">
            <img
              src="/images/kidney_barclays.jpg"
              alt="Participants carrying out the WhimsyLabs virtual kidney dissection at a public demonstration"
              loading="lazy"
            />
          </div>
        </div>

        {/* Accessibility features */}
        <div className="send-features">
          <h2 id="adjustments">Which adjustments should we try with a pupil?</h2>
          <p>Model one step, give the pupil a prompt, then take the prompt away when they can do it independently.
            See the <a href="https://educationendowmentfoundation.org.uk/education-evidence/inclusive-teaching/schools/universal-approaches">Education Endowment Foundation’s guidance on scaffolding</a>.</p>
          <p>Start with a short practical on the device the pupil normally uses.</p>
          <ul className="send-features-list">
            <li>
              <strong>Controls.</strong> Can the pupil pick up, move and release
              apparatus comfortably using their usual input device?{" "}
              <a href={getLocalizedPath("/students/microscopy/", language)}>Try focusing a slide</a>.
            </li>
            <li>
              <strong>Instructions.</strong> Check the text size and any audio
              prompts together before starting the task.{" "}
              <a href={getLocalizedPath("/students/virtual-kidney-dissection/", language)}>Explore the kidney</a>.
            </li>
            <li>
              <strong>Pace.</strong> Allow time to repeat a step and ask which
              parts still need a demonstration.{" "}
              <a href={getLocalizedPath("/students/water-displacement/", language)}>Measure water displacement</a>.
            </li>
            <li>
              <strong>Transfer.</strong> Check the same skill at the physical
              bench with the adjustments agreed by the school.
            </li>
          </ul>
          <p>
            Desktop and VR are included in every package. Desktop homework
            is available now. Tablet support is planned for 2027.
          </p>
        </div>

        {/* Kidney dissection example */}
        <div className="send-row">
          <div className="send-text">
            <h2>What could a pupil try in a kidney dissection?</h2>
            <p>
              In our public demonstration at Barclays, visitors used a virtual
              scalpel and explored the kidney under a simulated microscope.
            </p>
            <p>
              For a class trial, choose a single goal. Can the pupil find the
              renal artery and trace the path of blood into the kidney?
              Ask which controls helped and what they would change. Read{" "}
              <a href={getLocalizedPath("/blog/virtual-kidney-dissection-send-engagement/", language)}>
                about our virtual kidney dissection
              </a>.
            </p>
          </div>
        </div>

        {/* Reviewing an adjustment */}
        <div className="send-whitepaper">
          <h2>What can a SENCO learn from a replay?</h2>
          <p>
            A replay can help a pupil and their teacher show a SENCO which
            adjustment made a difference. Compare two attempts. Did more time
            let the pupil focus the microscope independently? Record the
            pupil’s own view alongside what you saw.
          </p>
        </div>

        <div className="send-funding">
          <h2>How can we plan funding for a trial?</h2>
          <p>
            In England, discuss the barrier and proposed activity with your
            SENCO and budget lead. Check the evidence for your approach and the
            funding rules before including a software licence. See{" "}
            <a href={getLocalizedPath("/grants/uk-school-funding/", language)}>
              our guide to UK school funding routes
            </a>{" "}
            for how to put a pilot together.
          </p>
        </div>

        {/* CTA */}
        <div className="send-cta">
          <h2>Give Every Pupil a Place at the Bench</h2>
          <p>
            See how WhimsyLabs works for your SEND cohort &mdash; from control
            remapping to the evidence trail for Individual Support Plans.
          </p>
          <a href={getLocalizedPath("/contact/", language)} className="send-cta-button">
            Book a Demo
          </a>
        </div>
      </section>

      <Footer language={language} />
    </main>
  );
};

export default SendSciencePage;
