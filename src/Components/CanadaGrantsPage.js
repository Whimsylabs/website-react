import React from "react";
import CampaignEnquiryForm from "./CampaignEnquiryForm";
import "./RoyalSocietyGrantPage.css";
import InternationalGrantsPage from "./InternationalGrantsPage";
import useGrantEnquiry from "./useGrantEnquiry";

// Import translations
import enTranslations from "../i18n/grants/canada-education/en";

const CanadaGrantsPage = ({ language = "en" }) => {
  // Get the appropriate translations based on language
  const t = enTranslations; // Currently English only

  const { formData, formStatus, handleInputChange, handleSubmit } = useGrantEnquiry(
    {
      name: "",
      school: "",
      email: "",
      role: "",
      grantType: "",
      message: ""
    },
    { source: 'canada_grants_page', subject: "Canada Education Grant Inquiry - WhimsyLabs", language }
  );

  return (
    <InternationalGrantsPage programme="canada" copy={t} language={language}>
      <CampaignEnquiryForm className="rsg-contact-form" onSubmit={handleSubmit}>
        <div className="rsg-form-row">
          <div className="rsg-form-group">
            <label htmlFor="name">{t.apply.form.name} *</label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleInputChange}
              disabled={formStatus === "sending"}
              required
              placeholder={t.apply.form.namePlaceholder}
            />
          </div>

          <div className="rsg-form-group">
            <label htmlFor="school">{t.apply.form.school} *</label>
            <input
              type="text"
              id="school"
              name="school"
              value={formData.school}
              onChange={handleInputChange}
              disabled={formStatus === "sending"}
              required
              placeholder={t.apply.form.schoolPlaceholder}
            />
          </div>
        </div>

        <div className="rsg-form-row">
          <div className="rsg-form-group">
            <label htmlFor="email">{t.apply.form.email} *</label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleInputChange}
              disabled={formStatus === "sending"}
              required
              placeholder={t.apply.form.emailPlaceholder}
            />
          </div>

          <div className="rsg-form-group">
            <label htmlFor="role">{t.apply.form.role}</label>
            <input
              type="text"
              id="role"
              name="role"
              value={formData.role}
              onChange={handleInputChange}
              disabled={formStatus === "sending"}
              placeholder={t.apply.form.rolePlaceholder}
            />
          </div>
        </div>

        <div className="rsg-form-group">
          <label htmlFor="grantType">{t.apply.form.grantType}</label>
          <select
            id="grantType"
            name="grantType"
            value={formData.grantType}
            onChange={handleInputChange}
            disabled={formStatus === "sending"}
          >
            {Object.entries(t.apply.form.grantTypeOptions).map(([value,label]) => (
              <option key={value} value={value === 'select' ? '' : value}>{label}</option>
            ))}
          </select>
        </div>

        <div className="rsg-form-group">
          <label htmlFor="message">{t.apply.form.message}</label>
          <textarea
            id="message"
            name="message"
            value={formData.message}
            onChange={handleInputChange}
            disabled={formStatus === "sending"}
            rows="4"
            placeholder={t.apply.form.messagePlaceholder}
          ></textarea>
        </div>

        <button
          type="submit"
          className="rsg-submit-btn"
          disabled={formStatus === "sending"}
        >
          {formStatus === "sending" ? t.apply.form.sending : t.apply.form.submit}
        </button>

        {formStatus === "success" && (
          <div className="rsg-form-success" role="status">
            ✅ {t.apply.form.success}
          </div>
        )}

        {formStatus === "error" && (
          <div className="rsg-form-error" role="alert">
            {t.apply.form.error}
          </div>
        )}
      </CampaignEnquiryForm>
    </InternationalGrantsPage>
  );
};

export default CanadaGrantsPage;
