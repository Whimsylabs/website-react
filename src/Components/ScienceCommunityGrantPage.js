import React, { useState } from "react";
import CampaignEnquiryForm from "./CampaignEnquiryForm";
import SchoolGrantPage from "./SchoolGrantPage";
import { sendToCRM, parseFullName } from "../utils/crmWebhook";

const ScienceCommunityGrantPage = ({ language = "en" }) => {
  const [formData, setFormData] = useState({
    name: "",
    school: "",
    email: "",
    role: "",
    partnerType: "",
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
        source: 'science_community_grant_page',
        partner_type: formData.partnerType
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
          partnerType: formData.partnerType,
          message: formData.message,
          subject: "Science Community project enquiry - WhimsyLabs",
        }),
      });

      const result = await response.json();
      if (result.success) {
        setFormStatus("success");
        setFormData({ name: "", school: "", email: "", role: "", partnerType: "", message: "" });
      } else {
        setFormStatus("error");
      }
    } catch (error) {
      setFormStatus("error");
    }
  };

  return (
    <SchoolGrantPage id="science-community" language={language}>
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
            <label htmlFor="school">School Name *</label>
            <input
              type="text"
              id="school"
              name="school"
              value={formData.school}
              onChange={handleInputChange}
              required
              placeholder="Your school's name"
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
              placeholder="your.email@school.edu"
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
              placeholder="e.g., Head of Science, STEM Lead"
            />
          </div>
        </div>

        <div className="rsg-form-group">
          <label htmlFor="partnerType">Are you working with a local STEM network?</label>
          <select
            id="partnerType"
            name="partnerType"
            value={formData.partnerType}
            onChange={handleInputChange}
          >
            <option value="">Select an option...</option>
            <option value="existing-network">Already involved</option>
            <option value="new-network">Looking for a network</option>
            <option value="exploring">Still exploring options</option>
          </select>
        </div>

        <div className="rsg-form-group">
          <label htmlFor="message">Tell Us About Your Vision</label>
          <textarea
            id="message"
            name="message"
            value={formData.message}
            onChange={handleInputChange}
            rows="4"
            placeholder="What's your 3-year STEM vision? Which subjects or year groups? Any specific goals?"
          ></textarea>
        </div>

        <button
          type="submit"
          className="rsg-submit-btn"
          disabled={formStatus === "sending"}
        >
          {formStatus === "sending" ? "Sending…" : "Send enquiry"}
        </button>

        {formStatus === "success" && (
          <div className="rsg-form-success" role="status">Thanks. WhimsyLabs has received your enquiry.</div>
        )}

        {formStatus === "error" && (
          <div className="rsg-form-error" role="alert">Please try again or email <a href="mailto:inquiries@whimsylabs.ai">inquiries@whimsylabs.ai</a>.</div>
        )}
      </CampaignEnquiryForm>
    </SchoolGrantPage>
  );
};

export default ScienceCommunityGrantPage;
