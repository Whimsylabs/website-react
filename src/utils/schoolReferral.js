import { quotePlans, validCount, subjects, devices, goals } from '../data/schoolPlans';

const schoolSources = new Set([
  'home', 'services', 'students', 'school-pricing', 'school-trial',
  'experiment-builder', 'practical-skills-assessment', 'gcse-required-practicals',
  'chemistry', 'biology', 'physics', 'choose-virtual-lab', 'features',
  'ai-assessment', 'teacher-demo', 'blog',
  'primary-school-science', 'secondary-school-science', 'university-virtual-labs'
]);

// A quote request from these pages names its audience. Their prices are
// quoted, so the contact page opens the quote form for them.
const quoteAudiences = { 'primary-school-science': 'primary', 'university-virtual-labs': 'university' };

export function quoteAudience(source) {
  return quoteAudiences[source];
}

// Only known route names reach the sheet and consented analytics.
export function schoolSource(value, fallback = 'education') {
  return schoolSources.has(value) ? value : fallback;
}

export function schoolEnquiry(search) {
  const query = new URLSearchParams(search);
  const source = schoolSource(query.get('from'));
  const pupils = query.get('pupils') || '';
  const valid = validCount(pupils);
  const lab = query.get('lab');
  const device = query.get('device');
  const goal = query.get('goal');
  const subject = Object.keys(subjects).find(key => subjects[key].includes(lab));
  if (source !== 'education' && source !== 'school-pricing' && valid && subject &&
      devices.includes(device) && goals.includes(goal)) {
    return { source, count: pupils, plan: { subject, lab, device, goal } };
  }
  if (quoteAudience(source)) return { source, count: valid ? pupils : '' };
  const option = query.get('plan');
  if (source === 'school-pricing' && quotePlans.includes(option)) {
    return { source, count: valid ? pupils : '', option };
  }
  return { source, count: source === 'school-pricing' && valid ? pupils : '' };
}

// Language switches may retain the original quote or trial context. Never
// copy arbitrary query strings or details a visitor has entered in the form.
export function localisedEnquiryPath(path, search) {
  const match = path.match(/^\/(?:[a-z]{2}\/)?(contact|school-trial)\/?$/);
  if (!match) return path;
  const { source, count, plan, option } = schoolEnquiry(search);
  if (source === 'education' || (match[1] === 'school-trial' && source === 'school-pricing')) return path;
  const query = new URLSearchParams({ from: source });
  if (option) query.set('plan', option);
  if (count) query.set('pupils', count);
  if (plan && match[1] === 'contact') {
    for (const key of ['lab', 'device', 'goal']) query.set(key, plan[key]);
  }
  return path + '?' + query.toString();
}
