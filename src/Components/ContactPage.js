import planCopy from '../i18n/schoolPlans.json';
import students from '../i18n/students.json';
import BettDoodles from './BettDoodles';
import launch from '../i18n/launch.json';
import React, { useEffect, useState } from 'react';
import Header from './Header';
import Footer from './Footer';
import PageReader from './PageReader';
import './ContactPage.css';
import PageHead from './PageHead';
import { submitWebsiteEnquiry } from '../utils/submitWebsiteEnquiry';
import { trackAudienceEvent } from '../utils/audienceEvents';
import { schoolEnquiry, quoteAudience } from '../utils/schoolReferral';
import schoolEnquiries from '../i18n/schoolEnquiries.json';
import { getContactTranslations } from '../i18n/contactDataGenerator';
import { useTranslation } from '../i18n/translations';
import { getLocalizedPath } from '../i18n';

const ContactPage = ({ language = 'en' }) => {
  const copy = getContactTranslations(language);
  const school = schoolEnquiries[language] || schoolEnquiries.en;
  const { t } = useTranslation(language);
  const [activeForm, setActiveForm] = useState('trial'); // 'general' or 'trial'
  const [source, setSource] = useState(null);
  const ready = source !== null;
  const direct = ready && source !== 'education';
  const [conversion, setConversion] = useState(false);
  // Primary schools and universities are priced by quote, so their pages open the quote form too.
  const stage = quoteAudience(source);
  const quote = source === 'school-pricing' || Boolean(stage);
  const words = stage ? school[stage] : { title: school.quoteTitle, intro: school.quoteIntro, example: school.quoteExample };
  const heading = quote ? words.title : direct ? school.trialTitle : copy.mainHeading;
  const intro = quote ? words.intro : direct ? school.trialIntro : copy.subheading;
  const prompt = quote ? words.example : direct ? school.trialExample :
    activeForm === 'trial' ? copy.trialPlaceholder : copy.generalPlaceholder;
  const action = quote ? school.quoteAction : activeForm === 'trial' ? copy.requestTrial : copy.sendMessage;
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    school: '',
    role: '',
    phoneNumber: '',
    studentCount: '',
    message: '',
    preferredContact: 'email'
  });
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formError, setFormError] = useState(false);
  const [errorMessage, setErrorMessage] = useState(copy.errorMessage);
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
  };

  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    const referral = schoolEnquiry(window.location.search);
    setSource(referral.source);
    if (quoteAudience(referral.source)) {
      setActiveForm('general');
      setFormData(data => ({ ...data, studentCount: referral.count }));
    } else if (referral.source === 'school-pricing') {
      setActiveForm('general');
      const t = planCopy[language];
      setConversion(referral.option === 'Conversion');
      const message = referral.option === 'Conversion' ? t.convert
        : referral.option === 'Early bird' ? t.early : referral.option || '';
      setFormData(data => ({ ...data, studentCount: referral.count, message }));
    } else if (referral.plan) {
      const { subject, lab, device, goal } = referral.plan;
      const t = planCopy[language];
      const message = [t[subject], students[language].challenges[lab].heading,
        t[device], t[goal]].join(' · ');
      setFormData(data => ({ ...data, studentCount: referral.count, message }));
    }
  }, [language]);
  
  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!ready || isSubmitting || e.currentTarget.elements.website.value) return;

    // Basic validation
    if (![formData.name, formData.email, formData.school, formData.message].every(value => value.trim())) {
      setFormError(true);
      setErrorMessage(copy.errorMessage);
      return;
    }
    
    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      setFormError(true);
      setErrorMessage(copy.emailError);
      return;
    }
    
    setIsSubmitting(true);
    
    try {
      // Keep a quote legible even if the sheet only reads general enquiry fields.
      const { name, email, school, message, studentCount } = formData;
      const fields = activeForm === 'trial' ? formData : { name, email, school, message };
      if (quote) {
        fields.studentCount = studentCount;
        const { option } = schoolEnquiry(window.location.search);
        const label = { primary: 'Primary school quote request', university: 'University quote request' }[stage];
        fields.message = [label || 'School quote request', option && option !== message.trim() && `Plan: ${option}`, studentCount && `${stage === 'university' ? 'Students' : 'Pupils'}: ${studentCount}`, message]
          .filter(Boolean).join('\n');
      }
      await submitWebsiteEnquiry({ ...fields, website: '', source }, {
        formType: activeForm,
        metadata: {
          audience: 'education', referral: source, student_count: fields.studentCount,
          preferred_contact: fields.preferredContact, language,
          ...(quote && { enquiry: 'school_quote' })
        }
      });
      if (activeForm === 'trial') trackAudienceEvent('school_trial_request', source);
      else if (quote) trackAudienceEvent('school_quote_request', source);
      setFormSubmitted(true);
      setFormError(false);
      setFormData({
        name: '',
        email: '',
        school: '',
        role: '',
        phoneNumber: '',
        studentCount: '',
        message: '',
        preferredContact: 'email'
      });
    } catch {
      setFormError(true);
      setErrorMessage(copy.submitError);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="container-fluid text-center p-0">
      <PageHead>
        <title>{copy.title}</title>
        <meta name="description" content={copy.description} />
        <meta name="keywords" content="contact WhimsyLabs, virtual lab trial, STEM education software, school lab simulation" />
      </PageHead>
      <Header currentLang={language} />
      <div id="contact-page-background" className="page-content">
        <BettDoodles />
        <div id="main-content" className="container contact-desk">
          <div className="contact-header-container">
            <h1 className="contact-main-heading">{heading}</h1>
            <p className="contact-subheading">{intro}</p>
            {conversion && <p className="contact-subheading">{planCopy[language].scope} {planCopy[language].brand}</p>}
            {quote && <p className="contact-subheading">{!stage && planCopy[language].creditInfo} {planCopy[language].enquiry}</p>}
            {activeForm === 'trial' && <p className="contact-subheading">
              <a href={getLocalizedPath('/school-trial/', language)}>{planCopy[language].trial}</a> {planCopy[language].termsTrial}
            </p>}
            <img src="/images/cat_beaker.png" alt="" />
            <div className="contact-links">
              <a href={getLocalizedPath('/faq/', language)}>{t('faq.title').split('|')[0]} →</a>
              <a href={getLocalizedPath('/free-labs/', language)}>{launch[language].free} →</a>
            </div>
          </div>
          <div className="contact-paper">
          {ready && !direct && !formSubmitted && (
            <div className="contact-form-selector">
              {['trial', 'general'].map(form => (
                <button key={form} type="button" disabled={isSubmitting}
                  className={`form-selector-button ${activeForm === form ? 'active' : ''}`}
                  aria-pressed={activeForm === form}
                  onClick={() => { setActiveForm(form); setFormError(false); }}
                >
                  {form === 'trial' ? copy.requestTrialTab : copy.generalInquiriesTab}
                </button>
              ))}
            </div>
          )}

          {formSubmitted ? (
            <div className="form-success-message" role="status">
              <h2>{copy.thankYou}</h2>
              <p>{copy.successMessage}</p>
              <button 
                className="submit-another-button"
                onClick={() => setFormSubmitted(false)}
              >
                {copy.submitAnother}
              </button>
            </div>
          ) : (
            <div className="contact-form-container" hidden={!ready}>
              <form onSubmit={handleSubmit} method="post" className="contact-form">
                {formError && (
                  <div className="form-error-message" role="alert">
                    {errorMessage}
                  </div>
                )}
                
                <div className="form-group">
                  <label htmlFor="name">{copy.name} <span className="required">*</span></label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    autoComplete="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                    className="form-control"
                  />
                </div>
                
                <div className="form-group">
                  <label htmlFor="email">{copy.email} <span className="required">*</span></label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    autoComplete="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                    className="form-control"
                  />
                </div>
                
                <div className="form-group">
                  <label htmlFor="school">{copy.school} <span className="required">*</span></label>
                  <input
                    type="text"
                    id="school"
                    name="school"
                    autoComplete="organization"
                    value={formData.school}
                    onChange={handleInputChange}
                    required
                    className="form-control"
                  />
                </div>
                
                {(activeForm === 'trial' || quote) && (
                  <div className="form-group">
                    <label htmlFor="studentCount">{(stage && school[stage].count) || copy.studentCount}</label>
                    <input type="number" inputMode="numeric" min="1" step="1"
                      id="studentCount" name="studentCount" className="form-control"
                      value={formData.studentCount} onChange={handleInputChange}
                    />
                  </div>
                )}
                {activeForm === 'trial' && (
                  <>
                    <div className="form-group">
                      <label htmlFor="role">{copy.role}</label>
                      <select
                        id="role"
                        name="role"
                        value={formData.role}
                        onChange={handleInputChange}
                        className="form-control"
                      >
                        <option value="">{copy.selectRole}</option>
                        <option value="teacher">{copy.teacher}</option>
                        <option value="administrator">{copy.administrator}</option>
                        <option value="it_staff">{copy.itStaff}</option>
                        <option value="department_head">{copy.departmentHead}</option>
                        <option value="other">{copy.other}</option>
                      </select>
                    </div>
                    
                    <div className="form-group">
                      <label htmlFor="phoneNumber">{copy.phoneNumber}</label>
                      <input
                        type="tel"
                        id="phoneNumber"
                        name="phoneNumber"
                        autoComplete="tel"
                        required={formData.preferredContact === 'phone'}
                        value={formData.phoneNumber}
                        onChange={handleInputChange}
                        className="form-control"
                      />
                    </div>
                    
                    <fieldset className="form-group contact-wide">
                      <legend>{copy.preferredContact}</legend>
                      <div className="radio-group">
                        <label>
                          <input
                            type="radio"
                            name="preferredContact"
                            value="email"
                            checked={formData.preferredContact === 'email'}
                            onChange={handleInputChange}
                          />
                          {copy.email}
                        </label>
                        <label>
                          <input
                            type="radio"
                            name="preferredContact"
                            value="phone"
                            checked={formData.preferredContact === 'phone'}
                            onChange={handleInputChange}
                          />
                          {copy.phone}
                        </label>
                      </div>
                    </fieldset>
                  </>
                )}
                
                <div className="form-group contact-wide">
                  <label htmlFor="message">{copy.message} <span className="required">*</span></label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    required
                    className="form-control"
                    rows="3"
                    placeholder={prompt}
                  ></textarea>
                </div>
                
                {/* Honeypot field - hidden from users but bots might fill it out */}
                <div className="honeypot-field" aria-hidden="true">
                  <input
                    type="text"
                    id="website"
                    name="website"
                    tabIndex="-1"
                    autoComplete="off"
                    aria-label="Leave this field empty"
                  />
                </div>

                <div className="form-group form-privacy-notice">
                  <p>{copy.privacyNotice} <a href={getLocalizedPath("/privacy/", language)}>{t("footer.privacy")}</a></p>
                </div>
                
                <button 
                  type="submit" 
                  className="submit-button"
                  disabled={!ready || isSubmitting}
                >
                  {isSubmitting ? copy.sending : action}
                </button>
              </form>
            </div>
          )}
          
          <div className="contact-alternative">
            <h2>{ready ? copy.emailDirectly : copy.formUnavailable}</h2>
            <p>{copy.reachOut} <a href="mailto:inquiries@whimsylabs.ai">inquiries@whimsylabs.ai</a></p>
          </div>
          </div>
        </div>
      </div>
      <PageReader contentSelector=".page-content" language={language || 'en'} />
      <Footer language={language} />
    </main>
  );
};

export default ContactPage;
