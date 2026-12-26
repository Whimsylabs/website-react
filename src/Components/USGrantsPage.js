import React, { useState } from "react";
import CampaignEnquiryForm from "./CampaignEnquiryForm";
import "./RoyalSocietyGrantPage.css";
import InternationalGrantsPage from "./InternationalGrantsPage";
import { sendToCRM, parseFullName } from "../utils/crmWebhook";

import enTranslations from "../i18n/grants/us-education/en";

const USGrantsPage = ({ language = "en" }) => {
  const t = enTranslations;
  const [formData, setFormData] = useState({
    name: "",
    school: "",
    email: "",
    role: "",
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
        source: 'us_grants_page',
        country: 'United States'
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
          message: formData.message,
          subject: "US School Funding Inquiry - WhimsyLabs Virtual Science Labs",
        }),
      });

      const result = await response.json();
      if (result.success) {
        setFormStatus("success");
        setFormData({ name: "", school: "", email: "", role: "", message: "" });
      } else {
        setFormStatus("error");
      }
    } catch (error) {
      setFormStatus("error");
    }
  };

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
