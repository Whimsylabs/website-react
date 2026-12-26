import { schoolSource } from './schoolReferral';

export function trackAudienceEvent(event, source) {
  try {
    if (window.localStorage.getItem('cookie_consent') === 'granted') {
      window.dataLayer = window.dataLayer || [];
      window.dataLayer.push({ event, audience_source: source });
    }
  } catch {
    // Storage may be unavailable in private browsing.
  }
}

// Only count internal, named actions. Never pass a raw href, query string or form value.
export function observeSchoolActions() {
  function followLink(event) {
    const link = event.target.closest?.('a[href]');
    if (!link || link.origin !== window.location.origin || event.defaultPrevented) return;
    const path = link.pathname.replace(/^\/(?:es|fr|de|jp)\//, '/');
    const origin = window.location.pathname.replace(/^\/(?:es|fr|de|jp)\//, '/').split('/')[1];
    const source = schoolSource(origin || 'home');
    if (path === '/school-trial/') trackAudienceEvent('school_trial_open', source);
    if (path === '/school-pricing/') trackAudienceEvent('school_pricing_open', source);
    if (path === '/practical-skills-assessment/' && link.hash === '#compare-attempts') {
      trackAudienceEvent('assessment_example_open', source);
    }
  }
  document.addEventListener('click', followLink);
  return () => document.removeEventListener('click', followLink);
}
