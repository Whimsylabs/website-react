import titration from './titrationStudio.json';
import microscopy from './microscopyStudio.json';
import circuits from './circuitsStudio.json';
import students from './students.json';

// Shared navigation, authoring and replay screenshots, teacher links and fallbacks.
export function studioWords(challenge, language) {
  const shared = titration[language] || titration.en;
  if (challenge === 'titration') return shared;
  if (challenge === 'circuits') {
    const words = circuits[language] || circuits.en;
    const lab = (students[language] || students.en).challenges.circuits;
    return {
      ...shared, ...lab, ...words,
      captions: [words.film, ...shared.captions.slice(1)],
      features: [words.physics, ...shared.features.slice(1)],
      states: { ...words.states, series: lab.series, parallel: lab.parallel },
    };
  }
  if (challenge !== 'microscopy') return null;
  const words = microscopy[language] || microscopy.en;
  return {
    ...shared, ...words,
    captions: [words.film, words.builder, words.replay],
    features: [words.biology, ...shared.features.slice(1)],
  };
}

