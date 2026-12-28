import React from "react";
import CampaignEnquiryForm from "./CampaignEnquiryForm";
import SchoolGrantPage from "./SchoolGrantPage";
import useGrantEnquiry from "./useGrantEnquiry";

const ScienceCommunityGrantPage = ({ language = "en" }) => {
  const { formData, formStatus, handleInputChange, handleSubmit } = useGrantEnquiry(
    {
      name: "",
      school: "",
      email: "",
      role: "",
      partnerType: "",
      message: ""
    },
    { source: 'science_community_grant_page', subject: "Science Community project enquiry - WhimsyLabs", language }
  );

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
            disabled={formStatus === "sending"}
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
            disabled={formStatus === "sending"}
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
