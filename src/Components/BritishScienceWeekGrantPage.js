import React from "react";
import CampaignEnquiryForm from "./CampaignEnquiryForm";
import SchoolGrantPage from "./SchoolGrantPage";
import useGrantEnquiry from "./useGrantEnquiry";

const BritishScienceWeekGrantPage = ({ language = "en" }) => {
  const { formData, formStatus, handleInputChange, handleSubmit } = useGrantEnquiry(
    {
      name: "",
      school: "",
      email: "",
      role: "",
      eventType: "",
      message: ""
    },
    { source: 'british_science_week_grant_page', subject: "British Science Week 2027 - WhimsyLabs Demo Request", language }
  );

  return (
    <SchoolGrantPage id="british-science-week" language={language}>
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
            <label htmlFor="school">School/Organisation Name *</label>
            <input
              type="text"
              id="school"
              name="school"
              value={formData.school}
              onChange={handleInputChange}
              disabled={formStatus === "sending"}
              required
              placeholder="Your organisation's name"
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
              disabled={formStatus === "sending"}
              placeholder="e.g., Science Lead, Event Coordinator"
            />
          </div>
        </div>

        <div className="rsg-form-group">
          <label htmlFor="eventType">What type of event are you planning?</label>
          <select
            id="eventType"
            name="eventType"
            value={formData.eventType}
            onChange={handleInputChange}
            disabled={formStatus === "sending"}
          >
            <option value="">Select an option...</option>
            <option value="whole-school">Whole-school Science Week</option>
            <option value="discovery-day">VR Discovery Day</option>
            <option value="family-evening">Family Science Evening</option>
            <option value="science-fair">Science Fair</option>
            <option value="not-sure">Not sure yet</option>
          </select>
        </div>

        <div className="rsg-form-group">
          <label htmlFor="message">Tell Us About Your Plans</label>
          <textarea
            id="message"
            name="message"
            value={formData.message}
            onChange={handleInputChange}
            disabled={formStatus === "sending"}
            rows="4"
            placeholder="What are you planning for Science Week? How many students involved? Any specific ideas?"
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

export default BritishScienceWeekGrantPage;
