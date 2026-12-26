const schoolSources = new Set([
  'home', 'services', 'students', 'school-pricing', 'school-trial',
  'experiment-builder', 'practical-skills-assessment', 'gcse-required-practicals',
  'chemistry', 'biology', 'physics', 'choose-virtual-lab', 'features',
  'ai-assessment', 'teacher-demo', 'blog'
]);

// Only known route names reach the sheet, CRM and consented analytics.
export function schoolSource(value, fallback = 'education') {
  return schoolSources.has(value) ? value : fallback;
}

export function schoolEnquiry(search) {
  const query = new URLSearchParams(search);
  const source = schoolSource(query.get('from'));
  const pupils = query.get('pupils') || '';
  const valid = /^[1-9]\d*$/.test(pupils) && Number.isSafeInteger(Number(pupils));
  return { source, count: source === 'school-pricing' && valid ? pupils : '' };
}

// Language switches may retain the original quote or trial context. Never
// copy arbitrary query strings or details a visitor has entered in the form.
export function localisedEnquiryPath(path, search) {
  const match = path.match(/^\/(?:[a-z]{2}\/)?(contact|school-trial)\/?$/);
  if (!match) return path;
  const { source, count } = schoolEnquiry(search);
  if (source === 'education' || (match[1] === 'school-trial' && source === 'school-pricing')) return path;
  const query = new URLSearchParams({ from: source });
  if (count) query.set('pupils', count);
  return path + '?' + query.toString();
}
