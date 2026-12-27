import React, { useEffect, useRef, useState } from 'react';
import studentCopy from '../i18n/students.json';
import Header from './Header';
import Footer from './Footer';
import BubbleContainer from './BubbleContainer';
import SplashSection from './SplashSection';
import journeys from '../i18n/journeys.json';
import PracticalEmailSignup from './PracticalEmailSignup';
import Testimonial from './Testimonial';
import Partners from './Partners';
import { useTranslation } from '../i18n/translations';
import { getLocalizedPath } from '../i18n';
import './LandingDemo.css';
import DropReplay from './DropReplay';
import { CourseLinks } from './Curriculum';
import activities from '../i18n/homeActivities.json';
import HomePractical from './HomePractical';
import { EarlyBird } from './LaunchPages';
import BuilderDemo from './BuilderDemo';
import launch from '../i18n/launch.json';
import kidney from '../i18n/kidney.json';
import { FlaskExample } from './LessonExample';
import HomeModel from './miniLabs/HomeModel';
import './miniLabs/HomeModels.css';
import ReagentPreview from './ReagentPreview';
import modes from '../i18n/assessmentModes.json';
import examples from '../i18n/lessonExamples.json';

function HeroVideo({ guide }) {
  const videoRef = useRef(null);
  const [playing, setPlaying] = useState(false);
  const [available, setAvailable] = useState(false);

  function play(video) {
    video.play()?.catch(error => {
      // A browser that blocks autoplay can still allow a deliberate click.
      if (error.name === 'NotSupportedError') setAvailable(false);
    });
  }

  useEffect(() => {
    const video = videoRef.current;
    const motion = window.matchMedia?.('(prefers-reduced-motion: reduce)');
    const respectMotion = () => {
      if (motion?.matches) video.pause();
      else play(video);
    };
    video.muted = true;
    setAvailable(true);
    respectMotion();
    motion?.addEventListener?.('change', respectMotion);
    return () => motion?.removeEventListener?.('change', respectMotion);
  }, []);

  const label = playing ? guide.pauseVideo : guide.playVideo;
  return (
    <>
      <div className="hero-video-container" aria-hidden="true">
        <video ref={videoRef} className="hero-video" muted loop playsInline preload="none"
          poster="/images/Sandbox.jpg" onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)}>
          <source src="https://res.cloudinary.com/dgrrhld5t/video/upload/q_auto/Whimsylabs_Short_1_ushm4f.webm" type="video/webm" />
          <source src="https://res.cloudinary.com/dgrrhld5t/video/upload/q_auto,f_auto/Whimsylabs_Short_1_ushm4f"
            type="video/mp4" onError={() => setAvailable(false)} />
        </video>
        <div className="hero-video-overlay" />
      </div>
      {available && (
        <button className="hero-video-toggle" type="button" aria-label={label} title={label}
          onClick={() => videoRef.current.paused ? play(videoRef.current) : videoRef.current.pause()}>
          <svg aria-hidden="true" viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
            <path d={playing ? 'M5 4h5v16H5zM14 4h5v16h-5z' : 'M6 3v18l15-9z'} />
          </svg>
        </button>
      )}
    </>
  );
}

// ============================================
// MOCK UI COMPONENTS (Code-based "screenshots")
// ============================================

// Dashboard Stat Card - matches Teacher Analytics UI
const StatCard = ({ label, value, icon, subtext, trend, highlight }) => (
  <div className={`stat-card ${highlight ? 'stat-highlight' : ''}`}>
    <div className="stat-card-top">
      <div className="stat-card-info">
        <p className="stat-label">{label}</p>
        <p className="stat-value">{value}</p>
      </div>
      <div className={`stat-icon-box ${highlight ? 'highlight' : ''}`}>
        {icon}
      </div>
    </div>
    {(subtext || trend) && (
      <div className="stat-card-bottom">
        {trend && (
          <span className={`stat-trend ${trend > 0 ? 'positive' : 'negative'}`}>
            {trend > 0 ? '↑' : '↓'} {Math.abs(trend)}%
          </span>
        )}
        {subtext && <span className="stat-subtext">{subtext}</span>}
      </div>
    )}
  </div>
);

// Class Performance Row - matches Teacher Analytics
const ClassRow = ({ name, students, avgScore, trend, atRisk, studentsLabel, atRiskLabel }) => (
  <div className="class-row">
    <div className="class-info">
      <span className="class-name">{name}</span>
      <span className="class-students">{students} {studentsLabel}</span>
    </div>
    <div className="class-metrics">
      <div className="class-score">
        <div className="score-bar-bg">
          <div className="score-bar-fill" style={{ width: `${avgScore}%` }}></div>
        </div>
        <span className="score-value">{avgScore}%</span>
      </div>
      <span className={`class-trend ${trend > 0 ? 'positive' : 'negative'}`}>
        {trend > 0 ? '+' : ''}{trend}%
      </span>
      {atRisk > 0 && (
        <span className="at-risk-badge">{atRisk} {atRiskLabel}</span>
      )}
    </div>
  </div>
);

// Skills Breakdown Bar - matches Teacher Analytics
const SkillBar = ({ skill, avgScore, benchmark }) => (
  <div className="skill-row">
    <span className="skill-name">{skill}</span>
    <div className="skill-bar-container">
      <div className="skill-bar-bg">
        <div
          className={`skill-bar-fill ${avgScore >= benchmark ? 'above' : 'below'}`}
          style={{ width: `${avgScore}%` }}
        ></div>
        <div className="skill-benchmark" style={{ left: `${benchmark}%` }}></div>
      </div>
      <span className="skill-score">{avgScore}%</span>
    </div>
  </div>
);

const exampleClasses = [
  { key: 'year9ChemistryA', students: 28, avgScore: 78, trend: 5, atRisk: 3 },
  { key: 'year9ChemistryB', students: 26, avgScore: 72, trend: -2, atRisk: 5 },
  { key: 'year10Chemistry', students: 24, avgScore: 81, trend: 8, atRisk: 1 },
];
const classSize = exampleClasses.reduce((sum, row) => sum + row.students, 0);
const average = Math.round(exampleClasses.reduce((sum, row) => sum + row.students * row.avgScore, 0) / classSize);
const needSupport = exampleClasses.reduce((sum, row) => sum + row.atRisk, 0);

// MAIN LANDING DEMO COMPONENT
// ============================================

const LandingDemo = ({ language = 'en' }) => {
  const { t } = useTranslation(language);
  const guide = journeys[language];
  const example = examples[language];
  const observerRef = useRef(null);

  useEffect(() => {
    observerRef.current = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in-view');
            observerRef.current.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );

    document.querySelectorAll('.animate-on-scroll').forEach((el) => {
      observerRef.current.observe(el);
    });

    return () => {
      if (observerRef.current) {
        observerRef.current.disconnect();
      }
    };
  }, []);

  return (
    <main className="landing-demo">
      
      <Header language={language} />

      <div id="main-content" className="page-content">
      {/* Hero Section */}
      <section className="hero-section">
        <HeroVideo guide={guide} />
        <div className="hero-pattern"></div>
        <div className="hero-content container">
          <div className="hero-prompt">
            <h1 className="hero-title" dangerouslySetInnerHTML={{ __html: t('home.demo.heroTitle') }} />
            <p className="hero-tagline">
              {t('home.demo.heroTagline')}
            </p>
          </div>
          <div className="hero-offer">
            <p className="hero-description">
              {t('home.demo.heroDescription')}
            </p>
            <div className="hero-cta">
              <div className="home-audiences">
                <a href={getLocalizedPath('/free-labs/', language)}>{launch[language].free} →</a>
                <a href="#early-bird">{launch[language].early} ↓</a>
              </div>
              <nav className="home-paths" aria-label="WhimsyLabs">
                <a href={getLocalizedPath('/educators/', language)}>{studentCopy[language].educators} →</a>
                <a href={getLocalizedPath('/students/', language)}>{studentCopy[language].students} →</a>
                <a href="/industrial/">{studentCopy[language].industry} · SafeLab →</a>
              </nav>
            </div>
            <p className="hero-subtext hero-dual-focus">
              <strong>{t('home.demo.heroDualFocus')}</strong>{' '}
              <span dangerouslySetInnerHTML={{ __html: t('home.demo.heroDualFocusText') }} />
            </p>
          </div>
          <DropReplay language={language} />
        </div>
      </section>

      {/* What is WhimsyLabs? - Definitional Section for GEO */}
      <section className="definition-section">
        <div className="container">
          <div className="definition-content animate-on-scroll">
            <div className="section-header-row">
              <h2 className="section-title">{t('home.demo.whatIsTitle')}</h2>
            </div>
            <p className="section-text definition-text">
              {t('home.demo.whatIsText')}{' '}
              <a className="section-inline-link" href="#try-a-lab">{activities[language].try}</a>
            </p>
            <div className="home-labs">
              <a href={getLocalizedPath('/biology/', language) + '#kidney'}>
                <span className="bench-object"><img src="/labs/kidney/open.webp" alt="" width="96" height="85" loading="lazy" /></span>
                <span>{kidney[language].title}</span><b aria-hidden="true">→</b>
              </a>
              <a href={getLocalizedPath('/students/titration/', language)}>
                <HomeModel kind="flask"><img src="/images/bubble beaker.webp" alt="" role="presentation" loading="lazy" /></HomeModel>
                <span>{guide.titrate}</span><b aria-hidden="true">→</b>
              </a>
              <a href={getLocalizedPath('/students/microscopy/', language)}>
                <HomeModel kind="microscope"><img src="/images/microscope.webp" alt="" role="presentation" loading="lazy" /></HomeModel>
                <span>{studentCopy[language].challenges.microscopy.heading}</span><b aria-hidden="true">→</b>
              </a>
              <a href={getLocalizedPath('/students/circuits/', language)}>
                <HomeModel kind="lamp">
                  <svg width="78%" height="78%" viewBox="0 0 100 100" fill="none" stroke="#30275e" strokeWidth="3">
                    <path fill="#ffdd71" d="M38 67C38 55 24 53 24 36a26 26 0 0 1 52 0c0 17-14 19-14 31Z" />
                    <path strokeLinecap="round" d="M44 67 40 36l10 7 10-7-4 31M30 24l-3 6" />
                    <path fill="#9694be" d="M38 67H62V80L55 87H45L38 80ZM38 74H62" />
                  </svg>
                </HomeModel>
                <span>{studentCopy[language].challenges.circuits.heading}</span><b aria-hidden="true">→</b>
              </a>
            </div>
            <a className="section-inline-link" href={getLocalizedPath('/students/water-displacement/', language)}>
              {studentCopy[language].challenges['water-displacement'].heading} →
            </a>
          </div>
        </div>
      </section>

      <HomePractical language={language} />
      <EarlyBird language={language} benefitsLabel={activities[language].perks} />
      <BuilderDemo language={language} compact />
      <ReagentPreview language={language} source="home" />
      <BubbleContainer>
        <section className="muscle-memory-section container">
          <div className="section-grid">
            <div className="section-content animate-on-scroll">
              <h2 className="section-title">{modes[language].title}</h2>
              <p className="section-text">{modes[language].variation}</p>
              <p className="section-text highlight-text">{modes[language].highlight}</p>
              <p className="section-text">{modes[language].method}</p>
              <details className="home-engine">
                <summary>{t('home.demo.muscleMemoryTitle')}</summary>
                <p className="section-text">{activities[language].engine}</p>
              </details>
              <a className="section-inline-link" href={getLocalizedPath('/experiment-builder/', language)}>{guide.builder} →</a>
            </div>
            <div className="section-visual animate-on-scroll">
              <h2 className="section-title">{modes[language].modes}</h2>
              <h3>{modes[language].homework}</h3>
              <p className="section-text">{modes[language].access}</p>
              <h3>{modes[language].exam}</h3>
              <p className="section-text">{modes[language].examText}</p>
            </div>
          </div>
        </section>
      </BubbleContainer>

      {/* Assessment Section - in SplashSection */}
      <SplashSection topColor="#95CEF6" bottomColor="#f8f9fc">
      <section className="assessment-section splash-inner">
        <div className="container">
          <div className="section-grid reverse">
            <div className="section-visual animate-on-scroll">
              <figure className="lesson-capture">
                <a href={getLocalizedPath('/practical-skills-assessment/', language)}>
                  <img src="/images/grading%20dashboard3.jpg" alt={example.replay} width="881" height="847" loading="lazy" />
                </a>
                <figcaption>{guide.otherReplay}</figcaption>
              </figure>
            </div>
            <div className="section-content animate-on-scroll">
              <div className="section-header-row">
                <h2 className="section-title">{t('home.demo.assessmentTitle')}</h2>
              </div>
              <p className="section-text">
                {t('home.demo.assessmentText1')}
              </p>
              <p className="section-text">
                {t('home.demo.assessmentText2')}
              </p>
              <p className="section-text callout-text">
                {t('home.demo.assessmentCallout')}
              </p>
              <div className="question-mockup-wrapper">
                <blockquote className="question-preview">
                  <strong>{guide.reflection}</strong>
                  <p className="question-text">{guide.question}</p>
                </blockquote>
              </div>
              <p className="section-text">{t('home.demo.aiSafetyNote')}</p>
              <a href={getLocalizedPath('/practical-skills-assessment/', language) + '#compare-attempts'} className="section-inline-link">
                {guide.compare} →
              </a><br />
              <a href={getLocalizedPath('/ai-grading/', language)} className="section-inline-link">
                {launch[language].audit} →
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Teacher discussion prompt */}
        <section className="time-saving-section container splash-inner">
          <div className="time-saving-content animate-on-scroll">
            <div className="time-badge">
              <img src="/images/cat_beaker.png" alt="" width="120" height="120" loading="lazy" />
            </div>
            <div className="time-text">
              <div className="section-header-row">
                <h2 className="section-title">
                  {t('home.demo.timeSavingTitle')}
                </h2>
              </div>
              <p className="section-text">
                {t('home.demo.timeSavingText')}
              </p>
            </div>
          </div>
        </section>
      </SplashSection>

      {/* Curriculum Labs Section */}
      <section className="curriculum-section">
        <div className="container">
          <div className="section-grid">
            <div className="section-content animate-on-scroll">
              <div className="section-header-row">
                <h2 className="section-title">{t('home.demo.curriculumTitle')}</h2>
              </div>
              <p className="section-text">
                {t('home.demo.curriculumText1')}
              </p>
              <p className="section-text">
                {t('home.demo.curriculumText2')}
              </p>
              <p className="section-text">
                {t('home.demo.curriculumText3')}
              </p>
              <CourseLinks language={language} />
              <p className="section-text">
                <a className="section-inline-link" href={getLocalizedPath('/experiment-builder/', language)}>{guide.builder} →</a>
              </p>
            </div>
            <div className="section-visual animate-on-scroll">
              <figure className="lesson-capture">
                <img src="/images/whimsycat-observing.jpg" alt={example.bench} width="829" height="469" loading="lazy" />
                <figcaption>{example.bench}</figcaption>
              </figure>
              <FlaskExample language={language} />
            </div>
          </div>
        </div>
      </section>

      {/* Data Dashboard Section */}
      <section className="dashboard-section">
        <div className="container">
          <div className="section-grid">
            <div className="section-content animate-on-scroll">
              <div className="section-header-row">
                <h2 className="section-title">{t('home.demo.dashboardTitle')}</h2>
              </div>
              <p className="section-text">
                {t('home.demo.dashboardText1')}
              </p>
              <p className="section-text">
                {t('home.demo.dashboardText2')}
              </p>
            </div>
            <div className="section-visual animate-on-scroll">
              {/* Code-based UI mockup: Teacher Dashboard */}
              <div className="mockup-container dashboard-mockup">
                <div className="mockup-header">
                  <span className="mockup-title">
                    {t('home.demo.mockups.teacherDashboard')}
                  </span>
                  <span className="mockup-badge">{guide.illustration}</span>
                </div>
                <div className="mockup-content">
                  {/* Stats Row */}
                  <div className="stats-grid">
                    <StatCard
                      label={t('home.demo.mockups.totalStudents')}
                      value={classSize}
                      icon={<span>👥</span>}
                      subtext={t('home.demo.mockups.across3Classes')}
                    />
                    <StatCard
                      label={t('home.demo.mockups.averageScore')}
                      value={average + '%'}
                      icon={<span>🎯</span>}
                      trend={4}
                    />
                    <StatCard
                      label={t('home.demo.mockups.labsCompleted')}
                      value="247"
                      icon={<span>🧪</span>}
                      subtext={t('home.demo.mockups.thisTerm')}
                    />
                    <StatCard
                      label={t('home.demo.mockups.atRiskStudents')}
                      value={needSupport}
                      icon={<span>⚠️</span>}
                      highlight={true}
                      subtext={t('home.demo.mockups.needAttention')}
                    />
                  </div>

                  {/* Class Performance */}
                  <div className="classes-section">
                    <h3 className="section-subtitle">{t('home.demo.mockups.classPerformance')}</h3>
                    {exampleClasses.map(({ key, ...row }) => (
                      <ClassRow
                        key={key}
                        name={t('home.demo.mockups.' + key)}
                        {...row}
                        studentsLabel={t('home.demo.mockups.students')}
                        atRiskLabel={t('home.demo.mockups.atRisk')}
                      />
                    ))}
                  </div>

                  {/* Skills Breakdown */}
                  <div className="skills-section">
                    <h3 className="section-subtitle">
                      {t('home.demo.mockups.skillsAssessment')}
                    </h3>
                    <SkillBar skill={t('home.demo.mockups.labSafety')} avgScore={88} benchmark={85} />
                    <SkillBar
                      skill={t('home.demo.mockups.measurementAccuracy')}
                      avgScore={72}
                      benchmark={80}
                    />
                    <SkillBar
                      skill={t('home.demo.mockups.dataRecording')}
                      avgScore={81}
                      benchmark={75}
                    />
                    <SkillBar
                      skill={t('home.demo.mockups.practicalTechnique')}
                      avgScore={69}
                      benchmark={75}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Three Features Grid - Gassy Section */}
      <section className="gassy-section">
        <div className="gassy-bubbles"></div>
        <div className="features-grid-section container">
          <div className="gassy-header">
            <h2 className="gassy-title">{t('home.demo.whyStudentsLove')}</h2>
            <div className="bett-award-badges">
              <a href={getLocalizedPath("/blog/whimsylabs-education-revolution", language)} className="bett-award-badge">
                <span className="award-text">{t('home.demo.mockups.bettAward')}</span>
              </a>
              <a href="https://www.techlearning.com/learning/classroom-tools/best-of-bett-2026-the-floor-of-bett-uk-reveals-the-future-of-education-tech" target="_blank" rel="noopener noreferrer" className="bett-award-badge techlearning">
                <span className="award-text">{t('home.demo.mockups.techLearningAward')}</span>
              </a>
            </div>
          </div>
          <div className="features-grid animate-on-scroll">
            <article className="feature-block">
              <img src="/images/meowdy.png" alt="" className="feature-icon-img" loading="lazy" />
              <div className="feature-header-row">
                <h3>{t('home.demo.freedomToExplore')}</h3>
              </div>
              <p>
                {t('home.demo.freedomToExploreText')}
              </p>
            </article>
            <article className="feature-block">
              <img src="/images/cat_beaker.png" alt="" className="feature-icon-img" loading="lazy" />
              <div className="feature-header-row">
                <h3>{t('home.demo.scienceForEveryone')}</h3>
              </div>
              <p>
                {t('home.demo.scienceForEveryoneText')}
              </p>
            </article>
            <article className="feature-block">
              <img src="/images/cat_brain.png" alt="" className="feature-icon-img" loading="lazy" />
              <div className="feature-header-row">
                <h3>{t('home.demo.rewardingMastery')}</h3>
              </div>
              <p>
                {t('home.demo.rewardingMasteryText')}
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className="pioneer-section">
        <div className="container">
          <div className="pioneer-content animate-on-scroll">
            <h2 className="section-title">{guide.trialHeading}</h2>
            <p className="pioneer-intro">{guide.trialIntro}</p>
            <div className="home-audiences">
              <a href={getLocalizedPath('/school-trial/', language) + '?from=home'}>{guide.trial} →</a>
              <a href={getLocalizedPath('/school-pricing/', language)}>{guide.pricing} →</a>
              <a href={getLocalizedPath('/gcse-required-practicals/', language)}>{guide.gcse} →</a>
            </div>
          </div>
        </div>
      </section>

      <PracticalEmailSignup language={language} />

      {/* Testimonials Section */}
      <BubbleContainer>
        <Testimonial />
      </BubbleContainer>

      {/* Subjects Footer Banner */}
      <section className="subjects-banner">
        <div className="container">
          <p className="subjects-list">
            {t('home.demo.subjectsBanner')}
          </p>
        </div>
      </section>

      {/* Explore the labs: internal links to subject pages and buyer's guide */}
      <nav className="explore-labs" aria-labelledby="explore-labs-heading">
        <h2 id="explore-labs-heading">{t('exploreLabs.heading')}</h2>
        <p>{t('exploreLabs.intro')}</p>
        <ul className="explore-labs-links">
          <li>
            <a href={getLocalizedPath("/biology/", language)} className="explore-labs-link">
              {t('exploreLabs.biology')}
            </a>
          </li>
          <li>
            <a href={getLocalizedPath("/chemistry/", language)} className="explore-labs-link">
              {t('exploreLabs.chemistry')}
            </a>
          </li>
          <li>
            <a href={getLocalizedPath("/physics/", language)} className="explore-labs-link">
              {t('exploreLabs.physics')}
            </a>
          </li>
          <li>
            <a
              href={getLocalizedPath("/choose-virtual-lab/", language)}
              className="explore-labs-link explore-labs-link--guide"
            >
              {t('exploreLabs.chooseVirtualLab')}
            </a>
          </li>
        </ul>
      </nav>

      {/* Partners Section */}
      <Partners />

      {/* References Section */}
      <section className="references-section">
        <div className="container">
          <h3 className="references-title">{t('home.demo.referencesTitle')}</h3>
          <ol className="references-list">
            <li id="ref-1">
              Levac, D.E., Huber, M.E., & Sternad, D. (2019). Learning and transfer of complex motor skills in virtual reality: a perspective review. <em>Journal of NeuroEngineering and Rehabilitation</em>, 16, 121. 
              <a href="https://jneuroengrehab.biomedcentral.com/articles/10.1186/s12984-019-0587-8" target="_blank" rel="noopener noreferrer">doi:10.1186/s12984-019-0587-8</a>
            </li>
            <li id="ref-2">
              Van der Kleij, F.M., Feskens, R.C.W., & Eggen, T.J.H.M. (2015). Effects of Feedback in a Computer-Based Learning Environment on Students' Learning Outcomes: A Meta-Analysis. <em>Review of Educational Research</em>, 85(4), 475-511.
              <a href="https://journals.sagepub.com/doi/10.3102/0034654314564881" target="_blank" rel="noopener noreferrer">doi:10.3102/0034654314564881</a>
            </li>
            <li id="ref-3">
              Shu, Y., et al. (2024). Effectiveness of virtual laboratory in engineering education: A meta-analysis. <em>PLoS ONE</em>, 19(12). Effect sizes: motivation (3.571), engagement (2.888).
              <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC11684589/" target="_blank" rel="noopener noreferrer">doi:10.1371/journal.pone.0316269</a>
            </li>
          </ol>
        </div>
      </section>
      </div>

      <Footer language={language} />
    </main>
  );
};

export default LandingDemo;
