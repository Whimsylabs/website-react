// Keep product claims in the same translation files that render the public pages.
const { walkthrough } = require('../src/data/walkthroughs.js');
const lab = require('../src/i18n/featureLab.json');
const tour = require('../src/i18n/featureTour.json');
const modes = require('../src/i18n/assessmentModes.json');
const launch = require('../src/i18n/launch.json');
const guides = require('../src/i18n/schoolGuides/metadata.json');

function schoolProduct(baseUrl) {
  return {
    '@type': 'SoftwareApplication',
    '@id': baseUrl + '/#school-labs',
    name: 'WhimsyLabs Virtual Laboratory',
    url: baseUrl + '/',
    applicationCategory: 'EducationalApplication',
    operatingSystem: 'Desktop and VR',
    publisher: { '@id': baseUrl + '/#organization' }
  };
}

function videoSchema(baseUrl, canonicalUrl, route, language) {
  const film = walkthrough(route, language);
  if (!film) return null;
  return {
    '@type': 'VideoObject',
    '@id': canonicalUrl + '#' + film.id,
    name: film.title, description: film.description,
    contentUrl: baseUrl + film.src,
    thumbnailUrl: baseUrl + film.poster,
    duration: film.duration,
    uploadDate: ['/ai-assessment', '/ai-grading'].includes(route) ? '2026-12-27' : '2026-12-26',
    inLanguage: 'en',
    caption: film.steps.join(' '),
    about: { '@id': schoolProduct(baseUrl)['@id'] }
  };
}

function featurePage(baseUrl, canonicalUrl, language) {
  const copy = lab[language];
  const t = tour[language];
  const locale = language === 'jp' ? 'ja' : language;
  const product = schoolProduct(baseUrl);
  return {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    '@id': canonicalUrl + '#page',
    url: canonicalUrl,
    name: copy.label + ' | WhimsyLabs',
    inLanguage: locale,
    description: copy.intro,
    publisher: product.publisher,
    video: videoSchema(baseUrl, canonicalUrl, '/features', language),
    mainEntity: {
      ...product,
      mainEntityOfPage: { '@id': canonicalUrl + '#page' },
      audience: ['teacher', 'student'].map(educationalRole => ({
        '@type': 'EducationalAudience', educationalRole
      })),
      featureList: [
        copy.analytics, copy.replay, copy.audit, copy.auditText,
        copy.builder, t.tour[3][1], copy.physical, copy.sandbox,
        copy.coach, modes[language].examText, copy.rewards, copy.mobile
      ],
      screenshot: [
        ['teachdash.jpg', copy.dashboardAlt],
        ['grading%20dashboard3.jpg', copy.replayAlt],
        ['grading%20dashboard.jpg', copy.gradeAlt]
      ].map(([file, caption]) => ({
        '@type': 'ImageObject', contentUrl: baseUrl + '/images/' + file, caption
      }))
    }
  };
}

// A short, source-linked guide before the longer index and historical posts.
// Keep the timetable separate from the features available on each device.
function schoolGuide(baseUrl) {
  const dates = launch.en;
  const copy = lab.en;
  const t = tour.en;
  const link = (label, route) => `[${label}](${baseUrl}/${route})`;
  return `## WhimsyLabs for schools

WhimsyLabs is a 3D virtual laboratory for teaching biology, chemistry and physics. Pupils choose equipment and practise a method. Teachers can replay how they reached a result, including when two pupils record the same measurement.

- ${link('Virtual lab features', 'features/')}. ${copy.mobile} Homework is available on desktop. Homework on phones and personal headsets is not currently supported.
- ${link('Practical skills assessment', 'practical-skills-assessment/')}. ${guides['practical-skills-assessment'].en.description}
- ${link('Teacher review of AI grading', 'ai-grading/')}. ${copy.auditText}
- ${link('WhimsyCat and exam mode', 'ai-assessment/')}. ${t.chatAnswer} ${modes.en.examText}
- ${link('Custom experiments', 'experiment-builder/')}. Teachers can assign a practical from the library, adapt it or create one. The beta builder includes optional AI drafting. ${t.tour[3][1]}
- ${link(walkthrough('/features', 'en').title, 'experiment-builder/#walkthrough')}. Watch the 38-second walkthrough of a teacher setting a 25 mL volume check and publishing a practice lab.
- ${link(walkthrough('/educators', 'en').title, 'educators/#walkthrough')}. See how a teacher sets two attempts and checks who receives a published lab.
- ${link(walkthrough('/ai-grading', 'en').title, 'ai-grading/#walkthrough')}. In this dashboard preview a teacher checks a flagged balance reading, saves a private draft, then confirms the release of two selected reviews.
- ${link('Class analytics and replays', 'features/#evidence')}. ${copy.stats}
- ${link('Teaching practical skills', 'educators/')}. Teachers can vary samples and ask pupils to explain their own measurements. Technique and equipment choices contribute to assessment.

## School access and planned releases

- ${link(dates.free, 'free-virtual-labs/')}. ${dates.freeIntro} Free activities run on the website. Full software access requires a school trial or a licence.
- ${link(dates.promo, 'school-pricing/')}. ${dates.start} to 31 August 2027. ${dates.six} ${guides['school-pricing'].en.description} Annual fees excluding VAT for 30, 100, 300, 500 and 1,000 pupils are respectively £750, £1,250, £2,250, £3,250 and £5,500 for Core or £950, £1,750, £3,000, £4,500 and £8,000 for Complete. Full conversion adds bespoke development of the school’s entire agreed programme to Complete, quoted separately after scope review. Converted labs include school branding. A virtual room based on photos of the school lab can be scoped separately.
- ${link('School registration', 'features/#join')} for ${dates.launch}. ${dates.full}
- ${link('Class trial', 'school-trial/')}. ${guides['school-trial'].en.description}

## Recognition

WhimsyLabs won the Kids Judge Bett 2025 award for Best Science Lab (Start Up) and was featured in ${link('Tech & Learning’s Best of Bett 2026', 'blog/whimsylabs-wins-techlearning-best-of-bett-2026/')}.

## Industry

School licences include SafeLab industrial practicals. WhimsyLabs adds about three labs per month on average, excluding teacher-created and shared labs. Employers can enquire about a separate ${link('UK industrial training pilot', 'industrial/')} for process operators and laboratory staff.`;
}

module.exports = { schoolProduct, featurePage, schoolGuide, videoSchema };
