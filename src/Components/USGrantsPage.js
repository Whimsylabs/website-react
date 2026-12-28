import React from "react";
import CampaignEnquiryForm from "./CampaignEnquiryForm";
import "./RoyalSocietyGrantPage.css";
import InternationalGrantsPage from "./InternationalGrantsPage";
import useGrantEnquiry from "./useGrantEnquiry";

import enTranslations from "../i18n/grants/us-education/en";

const USGrantsPage = ({ language = "en" }) => {
  const t = enTranslations;
  const { formData, formStatus, handleInputChange, handleSubmit } = useGrantEnquiry(
    {
      name: "",
      school: "",
      email: "",
      role: "",
      message: ""
    },
    { source: 'us_grants_page', subject: "US School Funding Inquiry - WhimsyLabs Virtual Science Labs", language }
  );

  return (
    <InternationalGrantsPage programme="usa" copy={t} language={language}>
      <CampaignEnquiryForm className="rsg-contact-form" onSubmit={handleSubmit}>
        <div className="rsg-form-row">
          <div className="rsg-form-group">
            <label htmlFor="name">Your Name *</label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleInputChange}
              disabled={formStatus === "sending"}
              required
              placeholder="Enter your full name"
            />
          </div>

          <div className="rsg-form-group">
            <label htmlFor="school">School or District *</label>
            <input
              type="text"
              id="school"
              name="school"
              value={formData.school}
              onChange={handleInputChange}
              disabled={formStatus === "sending"}
              required
              placeholder="Your school or district name"
            />
          </div>
        </div>

        <div className="rsg-form-row">
          <div className="rsg-form-group">
            <label htmlFor="email">Email Address *</label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleInputChange}
              disabled={formStatus === "sending"}
              required
              placeholder="your.email@school.org"
            />
          </div>

          <div className="rsg-form-group">
            <label htmlFor="role">Your Role</label>
            <input
              type="text"
              id="role"
              name="role"
              value={formData.role}
              onChange={handleInputChange}
              disabled={formStatus === "sending"}
              placeholder="e.g., Science Teacher, Title Coordinator, Principal"
            />
          </div>
        </div>

        <div className="rsg-form-group">
          <label htmlFor="message">Anything Else We Should Know?</label>
          <textarea
            id="message"
            name="message"
            value={formData.message}
            onChange={handleInputChange}
            disabled={formStatus === "sending"}
            rows="4"
            placeholder="What subjects do you teach? Which funding route are you considering? Any specific questions?"
          ></textarea>
        </div>

        <button
          type="submit"
          className="rsg-submit-btn"
          disabled={formStatus === "sending"}
        >
          {formStatus === "sending" ? "Sending…" : "Send inquiry"}
        </button>

        {formStatus === "success" && (
          <div className="rsg-form-success" role="status">Thank you. WhimsyLabs has received your inquiry.</div>
        )}

        {formStatus === "error" && (
          <div className="rsg-form-error" role="alert">Please try again or email <a href="mailto:inquiries@whimsylabs.ai">inquiries@whimsylabs.ai</a>.</div>
        )}
      </CampaignEnquiryForm>
    </InternationalGrantsPage>
  );
};

export default USGrantsPage;
