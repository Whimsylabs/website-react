import React, { useState } from "react";
import CampaignEnquiryForm from "./CampaignEnquiryForm";
import "./ErasmusGrantPage.css";
import InternationalGrantsPage from "./InternationalGrantsPage";
import { sendToCRM, parseFullName } from "../utils/crmWebhook";

// Import translations
import enTranslations from "../i18n/grants/erasmus/en";
import esTranslations from "../i18n/grants/erasmus/es";
import frTranslations from "../i18n/grants/erasmus/fr";
import deTranslations from "../i18n/grants/erasmus/de";
import jaTranslations from "../i18n/grants/erasmus/ja";

const translations = {
  en: enTranslations,
  es: esTranslations,
  fr: frTranslations,
  de: deTranslations,
  jp: jaTranslations,
  ja: jaTranslations, // alias
};

const ErasmusGrantPage = ({ language = "en" }) => {
  const t = translations[language] || translations.en;

  const [formData, setFormData] = useState({
    name: "",
    school: "",
    email: "",
    role: "",
    country: "",
    projectIdea: "",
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

    // Send to CRM (fire-and-forget - don't block form submission)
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
        source: 'erasmus_grant_page',
        country: formData.country,
        project_idea: formData.projectIdea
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
          country: formData.country,
          projectIdea: formData.projectIdea,
          message: formData.message,
          subject: "Erasmus+ school project enquiry - WhimsyLabs",
        }),
      });

      const result = await response.json();
      if (result.success) {
        setFormStatus("success");
        setFormData({ name: "", school: "", email: "", role: "", country: "", projectIdea: "", message: "" });
      } else {
        setFormStatus("error");
      }
    } catch (error) {
      setFormStatus("error");
    }
  };

  return (
    <InternationalGrantsPage programme="erasmus" copy={t} language={language}>
      <CampaignEnquiryForm className="erasmus-contact-form" onSubmit={handleSubmit}>
        <div className="erasmus-form-row">
          <div className="erasmus-form-group">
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

          <div className="erasmus-form-group">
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

        <div className="erasmus-form-row">
          <div className="erasmus-form-group">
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

          <div className="erasmus-form-group">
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

        <div className="erasmus-form-group">
          <label htmlFor="country">{t.apply.form.country}</label>
          <select
            id="country"
            name="country"
            value={formData.country}
            onChange={handleInputChange}
          >
            <option value="">{t.apply.form.countryPlaceholder}</option>
            {t.apply.form.countries.map((country, index) => (
              <option key={index} value={country.value}>{country.label}</option>
            ))}
          </select>
        </div>

        <div className="erasmus-form-group">
          <label htmlFor="projectIdea">{t.apply.form.projectIdea}</label>
          <textarea
            id="projectIdea"
            name="projectIdea"
            value={formData.projectIdea}
            onChange={handleInputChange}
            rows="3"
            placeholder={t.apply.form.projectIdeaPlaceholder}
          ></textarea>
        </div>

        <div className="erasmus-form-group">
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
          className="erasmus-submit-btn"
          disabled={formStatus === "sending"}
        >
          {formStatus === "sending" ? t.apply.form.sending : t.apply.form.submit}
        </button>

        {formStatus === "success" && (
          <div className="erasmus-form-success" role="status">
            ✅ <strong>{t.apply.form.successTitle}</strong> {t.apply.form.successMessage}
          </div>
        )}

        {formStatus === "error" && (
          <div className="erasmus-form-error" role="alert">
            {t.apply.form.errorMessage}
          </div>
        )}
      </CampaignEnquiryForm>
    </InternationalGrantsPage>
  );
};

export default ErasmusGrantPage;
