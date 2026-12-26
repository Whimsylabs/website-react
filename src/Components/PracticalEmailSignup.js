import React, { useRef, useState } from 'react';
import copyByLanguage from '../i18n/practicalEmails.json';
import { getLocalizedPath } from '../i18n';
import { leavePracticalsUrl, subscribeToPracticals } from '../utils/subscribeToPracticals';
import './PracticalEmailSignup.css';

const signupEmail = 'mailto:inquiries@whimsylabs.ai?subject=Subscribe%20to%20school%20practicals';

export default function PracticalEmailSignup({ language }) {
  const copy = copyByLanguage[language] || copyByLanguage.en;
  const [status, setStatus] = useState('idle');
  const pending = useRef(false);
  const complete = status === 'subscribed' || status === 'received';

  async function subscribe(event) {
    event.preventDefault();
    const form = event.currentTarget;
    if (pending.current || form.elements.website.value) return;
    pending.current = true;
    setStatus('sending');
    try {
      const consent = [copy.join, copy.consent].join(' — ');
      setStatus(await subscribeToPracticals(form.elements.email.value.trim(), language, consent));
    } catch {
      setStatus('error');
    } finally {
      pending.current = false;
    }
  }

  return (
    <section id="practical-emails" className="practical-emails" aria-labelledby="practical-email-heading">
      <div className="practical-emails-inner">
        <div>
          <h2 id="practical-email-heading">{copy.title}</h2>
          <p id="practical-email-consent">{copy.consent}</p>
        </div>
        <div>
          {!complete && (
            <form onSubmit={subscribe} action={signupEmail} method="post" encType="text/plain" aria-labelledby="practical-email-heading">
              <label htmlFor="practical-email-address">{copy.email}</label>
              <div className="practical-emails-fields">
                <input id="practical-email-address" name="email" type="email" autoComplete="email"
                  aria-describedby="practical-email-consent" required maxLength={254} readOnly={status === 'sending'} />
                <input name="website" hidden tabIndex="-1" autoComplete="off" />
                <button type="submit" disabled={status === 'sending'}>{status === 'sending' ? copy.sending : copy.join}</button>
              </div>
            </form>
          )}
          <div role="status" aria-live="polite">{complete && <p>{copy[status]}</p>}</div>
          {status === 'error' && <p role="alert">{copy.error} <a href={signupEmail}>{copy.emailUs}</a></p>}
          <div className="practical-emails-links">
            <a href={getLocalizedPath('/privacy/', language) + '#practical-emails'}>{copy.privacy}</a>
            <a href={leavePracticalsUrl}>{copy.leave}</a>
          </div>
        </div>
      </div>
    </section>
  );
}
