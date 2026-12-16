#!/usr/bin/env node

// Check the same source questions and translation keys that the FAQ page renders.
require('@babel/register')();
const { faqCategories } = require('../src/data/faqData');
const { faqTranslationKey } = require('../src/i18n/faqDataGenerator');
const translations = require('../src/i18n/faq').default;

const questionCount = Object.values(faqCategories).flat().length;
console.log(`EN: ${questionCount} source questions`);

for (const language of ['es', 'fr', 'de', 'ja']) {
  const { categories, faqs } = translations[language];
  const issues = [];
  for (const [category, questions] of Object.entries(faqCategories)) {
    if (!categories[category]?.trim()) issues.push(`Missing heading for ${category}`);
    for (const { question } of questions) {
      const entry = faqs[faqTranslationKey(question)];
      if (!entry?.question?.trim() || !entry.answer?.trim() ||
          entry.question.includes('[TRANSLATE]') || entry.answer.includes('[TRANSLATE]')) {
        issues.push(`Missing translation for ${question}`);
      }
    }
  }

  if (issues.length) {
    process.exitCode = 1;
    console.error(`${language.toUpperCase()}:\n${issues.join('\n')}`);
  } else {
    console.log(`${language.toUpperCase()}: all ${questionCount} questions and ${Object.keys(faqCategories).length} headings translated`);
  }
}
