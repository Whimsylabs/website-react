import React from "react";
import Header from "./Header";
import Footer from "./Footer";
import BubbleContainer from "./BubbleContainer";
import { getLocalizedPath } from "../i18n";
import "./SendSciencePage.css";

const SendSciencePage = ({ language }) => {
  return (
    <main className="container-fluid text-center p-0">
      <Header language={language} />

      <BubbleContainer>
        <section id="main-content" className="send-hero">
          <h1>Accessible Science Practicals for SEND Students</h1>
          <p className="send-hero-sub">
            Give pupils time to try one step, practise it again and show you
            how they did it. Start with an adjustment that matters to a pupil
            in your class.
          </p>
          <a href={getLocalizedPath("/contact/", language)} className="send-cta-button">
            Book a Demo for Your SEND Department
          </a>
        </section>
      </BubbleContainer>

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
            <img
              src="/images/microscope.webp"
              alt="Adjusting the focus of a simulated microscope in the WhimsyLabs virtual lab"
              loading="lazy"
            />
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
          <h2>Which adjustments should we try with a pupil?</h2>
          <p>Start with a short practical on the device the pupil normally uses.</p>
          <ul className="send-features-list">
            <li>
              <strong>Controls.</strong> Can the pupil pick up, move and release
              apparatus comfortably using their usual input device?
            </li>
            <li>
              <strong>Instructions.</strong> Check the text size and any audio
              prompts together before starting the task.
            </li>
            <li>
              <strong>Pace.</strong> Allow time to repeat a step and ask which
              parts still need a demonstration.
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
