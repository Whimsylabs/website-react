import React, { useEffect, useState } from 'react';
import { submitWebsiteEnquiry } from '../utils/submitWebsiteEnquiry';
import { trackAudienceEvent } from '../utils/audienceEvents';
import './IndustrialEnquiry.css';

export default function IndustrialEnquiry() {
  const [status, setStatus] = useState('idle');
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);

  async function enquire(event) {
    event.preventDefault();
    if (!ready || status === 'sending') return;
    const data = new FormData(event.currentTarget);
    if (data.get('website')) return;
    setStatus('sending');
    try {
      await submitWebsiteEnquiry({
        name: data.get('name'), email: data.get('email'), school: data.get('organisation'),
        message: 'SafeLab pilot enquiry\n' + data.get('message'), website: ''
      }, {
        formType: 'general', crmType: 'partnership', metadata: { audience: 'industry', enquiry: 'safelab_pilot' }
      });
      setStatus('sent');
      trackAudienceEvent('safelab_pilot_enquiry', 'industrial');
    } catch {
      setStatus('error');
    }
  }

  return (
    <section className="ind-band ind-enquiry" id="pilot-enquiry" aria-labelledby="pilot-heading">
      <div className="ind-wrap ind-enquiry-grid">
        <div>
          <h2 id="pilot-heading">Enquire about a SafeLab pilot</h2>
          <p>Which procedure would your team like to practise? Tell us about the people you train and the equipment they use. We’ll get in touch to discuss whether the pilot fits.</p>
          <p>Prefer email? <a href="mailto:inquiries@whimsylabs.ai?subject=SafeLab%20pilot">Email the SafeLab team</a>.</p>
        </div>
        {status === 'sent' ? <p role="status">Thank you. Your pilot enquiry has reached WhimsyLabs.</p> : (
          <form onSubmit={enquire} method="post" hidden={!ready} className="ind-enquiry-form">
            <label>Your name<input name="name" autoComplete="name" required /></label>
            <label>Work email<input type="email" name="email" autoComplete="email" required /></label>
            <label>Organisation<input name="organisation" autoComplete="organization" required /></label>
            <label>What would you like your team to practise?<textarea name="message" rows="3" required /></label>
            <input name="website" hidden tabIndex="-1" autoComplete="off" />
            <small>We use these details to respond to your enquiry. <a href="/privacy/">Privacy policy</a></small>
            <button type="submit" className="ind-btn ind-btn-primary" disabled={!ready || status === 'sending'}>
              {status === 'sending' ? 'Sending…' : 'Send pilot enquiry'}
            </button>
            {status === 'error' && <p role="alert">We couldn’t confirm delivery. Please try again or email the SafeLab team.</p>}
          </form>
        )}
      </div>
    </section>
  );
}
