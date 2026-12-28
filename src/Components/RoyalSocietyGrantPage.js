import React from "react";
import CampaignEnquiryForm from "./CampaignEnquiryForm";
import SchoolGrantPage from "./SchoolGrantPage";
import useGrantEnquiry from "./useGrantEnquiry";

const RoyalSocietyGrantPage = ({ language = "en" }) => {
  const { formData, formStatus, handleInputChange, handleSubmit } = useGrantEnquiry(
    {
      name: "",
      school: "",
      email: "",
      role: "",
      deadline: "",
      message: ""
    },
    { source: 'royal_society_grant_page', subject: "Royal Society project enquiry - WhimsyLabs", language }
  );

  return (
    <SchoolGrantPage id="royal-society" language={language}>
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
            <label htmlFor="school">School Name *</label>
            <input
              type="text"
              id="school"
              name="school"
              value={formData.school}
              onChange={handleInputChange}
              disabled={formStatus === "sending"}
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
              placeholder="e.g., Head of Science, Teacher"
            />
          </div>
        </div>

        <div className="rsg-form-group">
          <label htmlFor="deadline">Which Deadline Are You Targeting?</label>
          <select
            id="deadline"
            name="deadline"
            value={formData.deadline}
            onChange={handleInputChange}
            disabled={formStatus === "sending"}
          >
            <option value="">Select a deadline...</option>
            <option value="spring-2027">Spring 2027</option>
            <option value="summer-2027">Summer 2027</option>
            <option value="autumn-2027">Autumn 2027</option>
            <option value="not-sure">Not sure yet</option>
          </select>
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
            placeholder="What subjects do you teach? Have you applied for grants before? Any specific questions?"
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

export default RoyalSocietyGrantPage;
