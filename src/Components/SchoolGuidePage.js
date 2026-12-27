import { CourseQuestions } from './Curriculum';
import Walkthrough from './Walkthrough';
import React, { useEffect, useState } from 'react';
import PageHead from './PageHead';
import { getLocalizedPath } from '../i18n';
import { trackAudienceEvent } from '../utils/audienceEvents';
import { schoolSource } from '../utils/schoolReferral';
import metadata from '../i18n/schoolGuides/metadata.json';
import en from '../i18n/schoolGuides/en.json';
import es from '../i18n/schoolGuides/es.json';
import fr from '../i18n/schoolGuides/fr.json';
import de from '../i18n/schoolGuides/de.json';
import jp from '../i18n/schoolGuides/jp.json';
import { EarlyBird } from './LaunchPages';
import BuilderDemo from './BuilderDemo';
import launch from '../i18n/launch.json';
import Header from './Header';
import Footer from './Footer';
import BubbleContainer from './BubbleContainer';
import './SchoolGuidePage.css';
import assessmentModes from '../i18n/assessmentModes.json';
import ReagentPreview from './ReagentPreview';
import { FlaskExample, MarkExample } from './LessonExample';

export { default as FreeLabDirectory } from './FreeLabDirectory';
export { FreeLabsPage, GradingPage } from './LaunchPages';

const languages = { en, es, fr, de, jp };
const photos = {
  'practical-skills-assessment': { src: '/images/grading%20dashboard3.jpg', width: 881, height: 847 },
  'gcse-required-practicals': { src: '/images/Sandbox.jpg', width: 1742, height: 992 },
};
const specifications = {
  chemistry: 'https://www.aqa.org.uk/subjects/chemistry/gcse/chemistry-8462/specification/practical-assessment',
  biology: 'https://www.aqa.org.uk/subjects/biology/gcse/biology-8461/specification/practical-assessment',
  physics: 'https://www.aqa.org.uk/subjects/physics/gcse/physics-8463/specification/practical-assessment'
};

function SchoolQuote({ copy, language }) {
  // Only an optional headcount crosses pages. Contact details stay on the enquiry form.
  return (
    <form className="school-quote" action={getLocalizedPath('/contact/', language)} method="get"
      onSubmit={() => trackAudienceEvent('school_quote_start', 'school-pricing')}>
      <input type="hidden" name="from" value="school-pricing" />
      <label htmlFor="school-pupils">{copy.number}</label>
      <input id="school-pupils" name="pupils" type="number" inputMode="numeric" min="1" step="1"
        aria-describedby="pupil-count-hint" />
      <p id="pupil-count-hint">{copy.sizeHint}</p>
      <button className="school-action" type="submit">{copy.quote} →</button>
    </form>
  );
}

function TeacherNotes({ copy, path }) {
  return (
    <section className="school-notes" id="teacher-notes">
      <h3>{copy.resources}</h3>
      <ul>
        <li><a href={path('/students/circuits/') + '#teacher-notes'}>{copy.circuit} →</a></li>
        <li><a href={path('/students/titration/') + '#teacher-notes'}>{copy.titration} →</a></li>
        <li><a href={path('/students/water-displacement/') + '#teacher-notes'}>{copy.displacement} →</a></li>
      </ul>
    </section>
  );
}

function SessionFeedback({ session }) {
  return (
    <section id="sample-feedback" className="school-spread school-feedback">
      <div>
        <h2>{session.heading}</h2>
        <p>{session.context}</p>
      </div>
      <div>
        <h3>{session.feedback}</h3>
        <blockquote>{session.body}</blockquote>
        <h3>{session.question}</h3>
        <blockquote>{session.reflection}</blockquote>
      </div>
    </section>
  );
}

export default function SchoolGuidePage({ language = 'en', slug }) {
  const modes = assessmentModes[language];
  const copy = languages[language];
  const article = copy[slug];
  const meta = metadata[slug][language];
  const path = route => getLocalizedPath(route, language);
  const builder = slug === 'experiment-builder';
  const trial = slug === 'school-trial';
  const pricing = slug === 'school-pricing';
  const [source, setSource] = useState(slug);

  useEffect(() => {
    if (!trial) return;
    const referral = schoolSource(new URLSearchParams(window.location.search).get('from'), 'school-trial');
    if (referral !== 'school-pricing') setSource(referral);
  }, [trial]);

  const contact = path('/contact/') + '?from=' + source;
  const destination = trial || pricing ? contact : path('/school-trial/') + '?from=' + slug;
  const action = pricing ? copy.quote : trial ? copy.request : copy.trial;
  return (
    <>
      <PageHead>
        <title>{meta.title}</title>
        <meta name="description" content={meta.description} />
      </PageHead>
      <Header language={language} />
      <main id="main-content" className="school-guide">
        <BubbleContainer>
          <div className="school-spread school-hero">
            <div>
              <a className="school-back" href={path('/educators/')}>← {copy.back}</a>
              <h1>{meta.heading}</h1>
              <p>{article.intro}</p>
              {pricing && <p className="school-included"><strong>{article.included}</strong></p>}
              {pricing && <a className="school-action" href="#early-bird">{launch[language].early} ↓</a>}
              {builder && <a className="school-action" href="#build-a-step">{launch[language].preview} ↓</a>}
              {article.session && <a className="school-action" href="#compare-attempts">{article.title} ↓</a>}
              {!builder && !article.session && !pricing && <a className="school-action" href={destination}>{action} →</a>}
            </div>
            {pricing ? <SchoolQuote copy={copy} language={language} /> : builder || trial ? (
              <Walkthrough route={'/' + slug} language={language} compact />
            ) : (
              <figure className="school-shot">
                <a href={photos[slug].src}>
                  <img {...photos[slug]} alt={article.imageAlt} />
                </a>
                {article.caption && (
                  <figcaption><strong>{copy.mediaLabel}</strong> {article.caption}</figcaption>
                )}
              </figure>
            )}
          </div>
        </BubbleContainer>
        {pricing && <EarlyBird language={language} full />}
        {builder && <BuilderDemo language={language} />}
        <section className="school-spread school-lesson" id={article.session ? 'compare-attempts' : undefined}>
          <div className="school-question">
            {!article.session && <img src={pricing ? '/images/cat_brain.png' : '/images/cat_beaker.png'} alt="" width="80" height="80" />}
            <h2>{article.title}</h2>
            {!article.session && <p>{article.lead}</p>}
            {slug === 'experiment-builder' && <FlaskExample language={language} />}
            {slug === 'practical-skills-assessment' && <MarkExample language={language} />}
            {trial && <TeacherNotes copy={copy} path={path} />}
          </div>
          <div className="school-evidence">
            {article.session && <p className="school-rubric-intro">{article.lead}</p>}
            {article.sections.map(([heading, text, link, href]) => (
              <section key={heading}>
                <h3>{heading}</h3>
                <p>{text}</p>
                {link && <a href={path(href)}>{link} →</a>}
              </section>
            ))}
            {article.optional && <p className="school-note">{article.optional}</p>}
            {article.note && <p className="school-note">{article.note}</p>}
            {article.session && <a className="school-action" href={path('/ai-grading/')}>{launch[language].audit} →</a>}
          </div>
        </section>
        {slug === 'gcse-required-practicals' && <CourseQuestions language={language} course="gcse" />}
        {article.session && <SessionFeedback session={article.session} />}
        {(article.session || trial) && (
          <section id="assignment-modes" className="school-spread school-modes">
            <div>
              <h2>{modes.modes}</h2>
              <h3>{modes.homework}</h3>
              <p>{modes.access}</p>
              <h3>{modes.exam}</h3>
              <p>{modes.examText}</p>
            </div>
            <div>
              <h2>{modes.title}</h2>
              <p>{modes.variation}</p>
              <p>{modes.method}</p>
            </div>
          </section>
        )}
        {slug === 'experiment-builder' && <ReagentPreview language={language} />}
        <nav className="school-more" aria-label={copy.related}>
          <div className="school-spread">
            <div>
              <h2>{copy.related}</h2>
              <ul>
                {article.links.map(([label, route]) => (
                  <li key={route}><a href={specifications[route] || path(route)}>{label} →</a></li>
                ))}
              </ul>
            </div>
            <a className="school-action" href={destination}>{action} →</a>
          </div>
        </nav>
      </main>
      <Footer language={language} />
    </>
  );
}

export const ExperimentBuilderPage = props => <SchoolGuidePage {...props} slug="experiment-builder" />;
export const PracticalSkillsAssessmentPage = props => <SchoolGuidePage {...props} slug="practical-skills-assessment" />;
export const GCSERequiredPracticalsPage = props => <SchoolGuidePage {...props} slug="gcse-required-practicals" />;
export const SchoolPricingPage = props => <SchoolGuidePage {...props} slug="school-pricing" />;
export const SchoolTrialPage = props => <SchoolGuidePage {...props} slug="school-trial" />;
