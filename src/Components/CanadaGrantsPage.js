import React, { useState } from "react";
import CampaignEnquiryForm from "./CampaignEnquiryForm";
import "./CanadaGrantsPage.css";
import InternationalGrantsPage from "./InternationalGrantsPage";
import { sendToCRM, parseFullName } from "../utils/crmWebhook";

// Import translations
import enTranslations from "../i18n/grants/canada-education/en";

const CanadaGrantsPage = ({ language = "en" }) => {
  // Get the appropriate translations based on language
  const t = enTranslations; // Currently English only

  const [formData, setFormData] = useState({
    name: "",
    school: "",
    email: "",
    role: "",
    grantType: "",
    message: ""
  });
  const [formStatus, setFormStatus] = useState("");

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormStatus("sending");

    // Send to CRM (fire-and-forget)
    const { first_name, last_name } = parseFullName(formData.name);
    sendToCRM({
      form_type: 'partnership',
      email: formData.email,
      first_name,
      last_name,
      company: formData.school,
      job_title: formData.role,
      message: formData.message,
      metadata: {
        source: 'canada_grants_page',
        grant_type: formData.grantType,
        country: 'Canada'
      }
    });

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: "56f94211-0d3e-48a1-a2e0-2d174b945080",
          name: formData.name,
          school: formData.school,
          email: formData.email,
          role: formData.role,
          grantType: formData.grantType,
          message: formData.message,
          subject: "Canada Education Grant Inquiry - WhimsyLabs",
        }),
      });

      const result = await response.json();
      if (result.success) {
        setFormStatus("success");
        setFormData({ name: "", school: "", email: "", role: "", grantType: "", message: "" });
      } else {
        setFormStatus("error");
      }
    } catch (error) {
      setFormStatus("error");
    }
  };

  return (
    <InternationalGrantsPage programme="canada" copy={t} language={language}>
      <CampaignEnquiryForm className="cag-contact-form" onSubmit={handleSubmit}>
        <div className="cag-form-row">
          <div className="cag-form-group">
            <label htmlFor="name">{t.apply.form.name} *</label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleInputChange}
              required
              placeholder={t.apply.form.namePlaceholder}
            />
          </div>

          <div className="cag-form-group">
            <label htmlFor="school">{t.apply.form.school} *</label>
            <input
              type="text"
              id="school"
              name="school"
              value={formData.school}
              onChange={handleInputChange}
              required
              placeholder={t.apply.form.schoolPlaceholder}
            />
          </div>
        </div>

        <div className="cag-form-row">
          <div className="cag-form-group">
            <label htmlFor="email">{t.apply.form.email} *</label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleInputChange}
              required
              placeholder={t.apply.form.emailPlaceholder}
            />
          </div>

          <div className="cag-form-group">
            <label htmlFor="role">{t.apply.form.role}</label>
            <input
              type="text"
              id="role"
              name="role"
              value={formData.role}
              onChange={handleInputChange}
              placeholder={t.apply.form.rolePlaceholder}
            />
          </div>
        </div>

        <div className="cag-form-group">
          <label htmlFor="grantType">{t.apply.form.grantType}</label>
          <select
            id="grantType"
            name="grantType"
            value={formData.grantType}
            onChange={handleInputChange}
          >
            {Object.entries(t.apply.form.grantTypeOptions).map(([value,label]) => (
              <option key={value} value={value === 'select' ? '' : value}>{label}</option>
            ))}
          </select>
        </div>

        <div className="cag-form-group">
          <label htmlFor="message">{t.apply.form.message}</label>
          <textarea
            id="message"
            name="message"
            value={formData.message}
            onChange={handleInputChange}
            rows="4"
            placeholder={t.apply.form.messagePlaceholder}
          ></textarea>
        </div>

        <button
          type="submit"
          className="cag-submit-btn"
          disabled={formStatus === "sending"}
        >
          {formStatus === "sending" ? t.apply.form.sending : t.apply.form.submit}
        </button>

        {formStatus === "success" && (
          <div className="cag-form-success" role="status">
            ✅ {t.apply.form.success}
          </div>
        )}

        {formStatus === "error" && (
          <div className="cag-form-error" role="alert">
            {t.apply.form.error}
          </div>
        )}
      </CampaignEnquiryForm>
    </InternationalGrantsPage>
  );
};

export default CanadaGrantsPage;
