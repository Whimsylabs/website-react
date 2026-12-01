import React, { useState, useEffect, useRef } from 'react';
import Header from './Header';
import Footer from './Footer';
import PageReader from './PageReader';
import './ContactPage.css';
import StaticPageHead from './StaticPageHead';
import { sendToCRM, parseFullName } from '../utils/crmWebhook';
import { getLocalizedPath } from '../i18n';

const ContactPage = ({ language }) => {
  const [activeForm, setActiveForm] = useState('trial'); // 'general' or 'trial'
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
  const [errorMessage, setErrorMessage] = useState('Please fill out all required fields.');
  const [scriptURL, setScriptURL] = useState('');
  const submissionInFlight = useRef(false);
  
  // Fetch the script URL from a secure source
  useEffect(() => {
    // Option 1: Load from config file that's in .gitignore
    import('../config.js')
      .then(config => {
        setScriptURL(config.config?.formScriptUrl || process.env.REACT_APP_FORM_SCRIPT_URL || '');
      })
      .catch(error => {
        console.error('Error loading config:', error);
        // Fallback to environment variable if config fails
        if (process.env.REACT_APP_FORM_SCRIPT_URL) {
          setScriptURL(process.env.REACT_APP_FORM_SCRIPT_URL);
        }
      });
  }, []);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
  };

  const [isSubmitting, setIsSubmitting] = useState(false);
  
  const handleSubmit = async (e) => {
    e.preventDefault();

    // State updates are asynchronous; guard repeated submit events immediately.
    if (submissionInFlight.current) return;
    
    // Basic validation
    if (!formData.name || !formData.email || !formData.school || !formData.message) {
      setFormError(true);
      setErrorMessage('Please fill out all required fields.');
      return;
    }
    
    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      setFormError(true);
      setErrorMessage('Please enter a valid email address.');
      return;
    }
    
    // Check configuration before sending any personal information.
    if (!scriptURL.trim()) {
      setFormError(true);
      setErrorMessage('Unable to submit form at this time. Please email us directly.');
      return;
    }

    submissionInFlight.current = true;
    setIsSubmitting(true);
    setFormError(false);
    
    // Prepare form data for submission
    const formDataToSend = new FormData();
    Object.keys(formData).forEach(key => {
      formDataToSend.append(key, formData[key]);
    });
    
    // Add form type (trial or general)
    formDataToSend.append('formType', activeForm);
    
    // Add user agent for spam detection
    formDataToSend.append('userAgent', navigator.userAgent);
    
    // Preserve the honeypot value so the receiving script can detect spam.
    formDataToSend.append('website', e.currentTarget.elements.website.value);
    
    // Send data to Google Sheets
    try {
      const response = await fetch(scriptURL.trim(), { method: 'POST', body: formDataToSend });
      if (!response.ok) {
        throw new Error(`Form service returned HTTP ${response.status}`);
      }

      // Apps Script can return HTTP 200 even when it fails to store the row.
      // Keep compatibility with older scripts that acknowledge in plain text,
      // while rejecting explicit failures and HTML sign-in/error pages.
      const acknowledgement = (await response.text()).trim();
      if (response.headers.get('content-type')?.includes('text/html') ||
          acknowledgement.startsWith('<') || /^(error|failed|failure)\b/i.test(acknowledgement)) {
        throw new Error('Form service returned an error page');
      }
      let result;
      try {
        result = JSON.parse(acknowledgement);
      } catch {
        // The existing Google Sheets integration may use a text response.
      }
      if (result && (result.success === false || result.error ||
          [result.result, result.status].some(value =>
            typeof value === 'string' && /^(error|failed|failure)$/i.test(value)))) {
        throw new Error('Form service rejected submission');
      }

      // Only mirror accepted submissions. Retrying a failed Sheets request
      // must not create a second CRM lead for the same unsent message.
      const { first_name, last_name } = parseFullName(formData.name);
      sendToCRM({
        form_type: activeForm === 'trial' ? 'trial_request' : 'contact',
        email: formData.email,
        first_name,
        last_name,
        company: formData.school,
        job_title: formData.role,
        phone: formData.phoneNumber,
        message: formData.message,
        metadata: {
          student_count: formData.studentCount,
          preferred_contact: formData.preferredContact
        }
      });

      setFormSubmitted(true);
      setFormError(false);

      // Reset form after submission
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
    } catch (error) {
      console.error('Error!', error.message);
      setFormError(true);
      setErrorMessage('There was a problem submitting your form. Please try again or email us directly.');
    } finally {
      submissionInFlight.current = false;
      setIsSubmitting(false);
    }
  };

  return (
    <main className="container-fluid text-center p-0">
      <StaticPageHead>
        <title>Contact Us | WhimsyLabs Virtual Lab Software</title>
        <meta name="description" content="Get in touch with WhimsyLabs to request a trial for your school or ask questions about our virtual lab software for STEM education." />
        <meta name="keywords" content="contact WhimsyLabs, virtual lab trial, STEM education software, school lab simulation" />
      </StaticPageHead>
      <Header currentLang={language} />
      <div id="contact-page-background" className="page-content">
        <div className="container py-5">
          {/* Trust Banner */}
          <div className="contact-trust-banner">
            <div className="trust-badge">
              <span className="trust-icon">🏆</span>
              <span className="trust-text">BETT 2025 Award Winner</span>
            </div>
            <div className="trust-badge">
              <span className="trust-icon">🏫</span>
              <span className="trust-text">Trusted by Schools Across the UK</span>
            </div>
            <div className="trust-badge">
              <span className="trust-icon">⚡</span>
              <span className="trust-text">Response Within 24 Hours</span>
            </div>
          </div>

          <div className="contact-header-container">
            <h1 className="contact-main-heading">Contact WhimsyLabs</h1>
            <p className="contact-subheading">
              We'd love to hear from you! Whether you're interested in trying our virtual labs at your school or have general questions, we're here to help.
            </p>
          </div>
          
          {/* Social Proof / Testimonial */}
          <div className="contact-testimonial">
            <blockquote className="testimonial-quote">
              "WhimsyLabs transformed how our students engage with science practicals. The virtual experiments feel genuinely hands-on, and the AI feedback helps students learn from mistakes safely."
            </blockquote>
            <cite className="testimonial-author">- Head of Science, Secondary School</cite>
          </div>
          
          <div className="contact-form-selector">
            <button 
              className={`form-selector-button ${activeForm === 'trial' ? 'active' : ''}`}
              onClick={() => setActiveForm('trial')}
              disabled={isSubmitting}
            >
              Request a Trial for Your School
            </button>
            <button 
              className={`form-selector-button ${activeForm === 'general' ? 'active' : ''}`}
              onClick={() => setActiveForm('general')}
              disabled={isSubmitting}
            >
              General Inquiries
            </button>
          </div>
          
          {formSubmitted ? (
            <div className="form-success-message" role="status">
              <h2>Thank You!</h2>
              <p>Your message has been sent successfully. We'll get back to you as soon as possible.</p>
              <button 
                className="submit-another-button"
                onClick={() => setFormSubmitted(false)}
              >
                Submit Another Message
              </button>
            </div>
          ) : (
            <div className="contact-form-container">
              <form onSubmit={handleSubmit} className="contact-form">
                {formError && (
                  <div className="form-error-message" role="alert">
                    {errorMessage}
                  </div>
                )}
                
                <div className="form-group">
                  <label htmlFor="name">Name <span className="required">*</span></label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    disabled={isSubmitting}
                    required
                    className="form-control"
                  />
                </div>
                
                <div className="form-group">
                  <label htmlFor="email">Email <span className="required">*</span></label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    disabled={isSubmitting}
                    required
                    className="form-control"
                  />
                </div>
                
                <div className="form-group">
                  <label htmlFor="school">School/Organization <span className="required">*</span></label>
                  <input
                    type="text"
                    id="school"
                    name="school"
                    value={formData.school}
                    onChange={handleInputChange}
                    disabled={isSubmitting}
                    required
                    className="form-control"
                  />
                </div>
                
                {activeForm === 'trial' && (
                  <>
                    <div className="form-group">
                      <label htmlFor="role">Your Role</label>
                      <select
                        id="role"
                        name="role"
                        value={formData.role}
                        onChange={handleInputChange}
                        disabled={isSubmitting}
                        className="form-control"
                      >
                        <option value="">Select your role</option>
                        <option value="teacher">Teacher</option>
                        <option value="administrator">Administrator</option>
                        <option value="it_staff">IT Staff</option>
                        <option value="department_head">Department Head</option>
                        <option value="other">Other</option>
                      </select>
                    </div>
                    
                    <div className="form-group">
                      <label htmlFor="phoneNumber">Phone Number</label>
                      <input
                        type="tel"
                        id="phoneNumber"
                        name="phoneNumber"
                        value={formData.phoneNumber}
                        onChange={handleInputChange}
                        disabled={isSubmitting}
                        className="form-control"
                      />
                    </div>
                    
                    <div className="form-group">
                      <label htmlFor="studentCount">Number of Students</label>
                      <input
                        type="number"
                        id="studentCount"
                        name="studentCount"
                        value={formData.studentCount}
                        onChange={handleInputChange}
                        disabled={isSubmitting}
                        className="form-control"
                        min="1"
                      />
                    </div>
                    
                    <fieldset className="form-group">
                      <legend>Preferred Contact Method</legend>
                      <div className="radio-group">
                        <label>
                          <input
                            type="radio"
                            name="preferredContact"
                            value="email"
                            checked={formData.preferredContact === 'email'}
                            onChange={handleInputChange}
                            disabled={isSubmitting}
                          />
                          Email
                        </label>
                        <label>
                          <input
                            type="radio"
                            name="preferredContact"
                            value="phone"
                            checked={formData.preferredContact === 'phone'}
                            onChange={handleInputChange}
                            disabled={isSubmitting}
                          />
                          Phone
                        </label>
                      </div>
                    </fieldset>
                  </>
                )}
                
                <div className="form-group">
                  <label htmlFor="message">Message <span className="required">*</span></label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    disabled={isSubmitting}
                    required
                    className="form-control"
                    rows="5"
                    placeholder={activeForm === 'trial' 
                      ? "Tell us about your school's needs and what subjects you're interested in for the trial."
                      : "How can we help you?"}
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
                  <p>By submitting this form, you agree to our <a href={getLocalizedPath("/privacy", language)}>Privacy Policy</a>. We'll only use your information to respond to your inquiry.</p>
                </div>
                
                <button 
                  type="submit" 
                  className="submit-button"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? 'Sending...' : (activeForm === 'trial' ? 'Request Trial' : 'Send Message')}
                </button>
              </form>
            </div>
          )}
          
          <div className="contact-alternative">
            <h2>Prefer to email us directly?</h2>
            <p>Reach out to <a href="mailto:inquiries@whimsylabs.ai">inquiries@whimsylabs.ai</a></p>
          </div>
        </div>
      </div>
      <PageReader contentSelector=".page-content" language={language || 'en'} />
      <Footer language={language} />
    </main>
  );
};

export default ContactPage;
