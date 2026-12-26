import React, { useState, useRef } from "react";
import CampaignEnquiryForm from "./CampaignEnquiryForm";
import "./BettPage.css";
import Header from "./Header";
import Footer from "./Footer";
import BubbleContainer from "./BubbleContainer";
import AnimatedTitle from "./AnimatedTitle";
import withTranslation from "./withTranslation";
import { getLocalizedPath } from "../i18n";
import { sendToCRM, parseFullName } from "../utils/crmWebhook";

const BettPage = ({ t, language }) => {
  const [formData, setFormData] = useState({
    name: "",
    school: "",
    email: "",
    phone: "",
    message: ""
  });
  const [formStatus, setFormStatus] = useState("");
  const submissionInFlight = useRef(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (submissionInFlight.current) return;
    submissionInFlight.current = true;
    setFormStatus("sending");
    const submittedFormData = { ...formData };

    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 15000);
    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        signal: controller.signal,
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: "56f94211-0d3e-48a1-a2e0-2d174b945080",
          name: submittedFormData.name,
          school: submittedFormData.school,
          email: submittedFormData.email,
          phone: submittedFormData.phone,
          message: submittedFormData.message,
          subject: "Post-BETT 2026 Demo Request from WhimsyLabs Website",
        }),
      });

      const result = await response.json();
      if (response.ok && result.success === true) {
        // Mirror only accepted requests, using the same submitted values.
        const { first_name, last_name } = parseFullName(submittedFormData.name);
        sendToCRM({
          form_type: 'demo_request',
          email: submittedFormData.email,
          first_name,
          last_name,
          company: submittedFormData.school,
          phone: submittedFormData.phone,
          message: submittedFormData.message,
          metadata: {
            source: 'bett_page'
          }
        });
        setFormStatus("success");
        setFormData({ name: "", school: "", email: "", phone: "", message: "" });
      } else {
        setFormStatus("error");
      }
    } catch (error) {
      setFormStatus("error");
    } finally {
      clearTimeout(timeout);
      submissionInFlight.current = false;
    }
  };

  return (
    <main className="container-fluid text-center p-0">
      <Header language={language} />

      <section id="main-content" className="bett-hero-section">
        <div
          className="bett-map-section-bg"
          style={{ backgroundImage: "url(/images/tiled.png)" }}
        ></div>
        <div className="container">
          <div className="bett-hero-content">
            <AnimatedTitle
              text={t("bett.heroTitle")}
              className="bett-hero-title"
              delay={0}
              darkMode={false}
              uppercase={true}
            />
            <p className="bett-hero-subtitle">{t("bett.heroSubtitle")}</p>
            <div className="bett-hero-badges">
              <div className="bett-award-badge">
                🏆 BETT 2025 Kids Judge Award Winner
              </div>
              <div className="bett-award-badge techlearning">
                {t('home.demo.mockups.techLearningAward')}
              </div>
            </div>
          </div>

          <div className="bett-hero-ctas">
            <a href="#contact" className="bett-cta-button bett-cta-primary">
              {t("bett.missedCtaButton")}
            </a>
            <a href="#video" className="bett-cta-button bett-cta-secondary">
              {t("bett.discoverButton")}
            </a>
          </div>
        </div>
        <div className="bett-wave-divider">
          <svg viewBox="0 0 1200 120" preserveAspectRatio="none">
            {/* Set fill to #2C2170 */}
            <path
              d="M0,0 C150,80 350,0 600,50 C850,100 1050,20 1200,80 L1200,120 L0,120 Z"
              fill="#201853"
            />
          </svg>
        </div>
      </section>

      <BubbleContainer>
        <section id="video" className="bett-video-why-section">
          <h2>{t("bett.videoTitle")}</h2>
          <p className="bett-section-description">
            {t("bett.videoDescription")}
          </p>
          <div className="bett-video-container">
            <iframe
              src="https://www.youtube.com/embed/9D2e2e2gzvk"
              title="WhimsyLabs Virtual Lab Demo"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="bett-video"
            ></iframe>
          </div>

          <div className="bett-why-visit">
            <h2>{t("bett.whyVisitTitle")}</h2>
            <p className="bett-section-description">
              {t("bett.whyVisitDescription")}
            </p>

            <div className="bett-features-grid">
              <div className="bett-feature-item">
                <h4>{t("bett.feature1Title")}</h4>
                <p>{t("bett.feature1Desc")}</p>
              </div>
              <div className="bett-feature-item">
                <h4>{t("bett.feature2Title")}</h4>
                <p>{t("bett.feature2Desc")}</p>
              </div>
              <div className="bett-feature-item">
                <h4>{t("bett.feature3Title")}</h4>
                <p>{t("bett.feature3Desc")}</p>
              </div>
              <div className="bett-feature-item">
                <h4>{t("bett.feature4Title")}</h4>
                <p>{t("bett.feature4Desc")}</p>
              </div>
              <div className="bett-feature-item">
                <h4>{t("bett.feature5Title")}</h4>
                <p>{t("bett.feature5Desc")}</p>
              </div>
              <div className="bett-feature-item">
                <h4>{t("bett.feature6Title")}</h4>
                <p>{t("bett.feature6Desc")}</p>
              </div>
              <div className="bett-feature-item">
                <h4>{t("bett.feature7Title")}</h4>
                <p>{t("bett.feature7Desc")}</p>
              </div>
              <div className="bett-feature-item">
                <h4>{t("bett.feature8Title")}</h4>
                <p>{t("bett.feature8Desc")}</p>
              </div>
              <div className="bett-feature-item">
                <h4>{t("bett.feature9Title")}</h4>
                <p>{t("bett.feature9Desc")}</p>
              </div>
            </div>
          </div>
          
          <div className="bett-blog-link-section" style={{ display: "flex", justifyContent: "center", margin: "30px 0" }}>
            <a 
              href={getLocalizedPath("/blog/whimsylabs-bett-2026-exhibition-announcement/", language)}
              className="bett-cta-button bett-cta-primary"

            >
              {t("bett.blogButtonText")}
            </a>
          </div>
        </section>
      </BubbleContainer>

      <section id="contact" className="bett-contact-section">
        <div className="container" id="booking">
          <h2>{t("bett.contactTitle")}</h2>
          <p className="bett-contact-description">
            {t("bett.contactDescription")}
          </p>

          <CampaignEnquiryForm className="bett-contact-form" onSubmit={handleSubmit}>
            <div className="bett-form-row">
              <div className="bett-form-group">
                <label htmlFor="name">{t("bett.formName")} *</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  disabled={formStatus === "sending"}
                  required
                  placeholder={t("bett.formNamePlaceholder")}
                />
              </div>

              <div className="bett-form-group">
                <label htmlFor="school">{t("bett.formSchool")} *</label>
                <input
                  type="text"
                  id="school"
                  name="school"
                  value={formData.school}
                  onChange={handleInputChange}
                  disabled={formStatus === "sending"}
                  required
                  placeholder={t("bett.formSchoolPlaceholder")}
                />
              </div>
            </div>

            <div className="bett-form-group">
              <label htmlFor="email">{t("bett.formEmail")} *</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                disabled={formStatus === "sending"}
                required
                placeholder={t("bett.formEmailPlaceholder")}
              />
            </div>

            <div className="bett-form-group">
              <label htmlFor="phone">{t("bett.formPhone")}</label>
              <input
                type="tel"
                id="phone"
                name="phone"
                value={formData.phone}
                onChange={handleInputChange}
                disabled={formStatus === "sending"}
                placeholder={t("bett.formPhonePlaceholder")}
              />
            </div>

            <div className="bett-form-group">
              <label htmlFor="message">{t("bett.formMessage")}</label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleInputChange}
                disabled={formStatus === "sending"}
                rows="4"
                placeholder={t("bett.formMessagePlaceholder")}
              ></textarea>
            </div>

            <button
              type="submit"
              className="bett-submit-btn"
              disabled={formStatus === "sending"}
            >
              {formStatus === "sending"
                ? t("bett.formSending")
                : t("bett.formSubmit")}
            </button>

            {formStatus === "success" && (
              <div role="status" className="bett-form-success">{t("bett.formSuccess")}</div>
            )}

            {formStatus === "error" && (
              <div role="alert" className="bett-form-error">{t("bett.formError")}</div>
            )}
          </CampaignEnquiryForm>
        </div>
      </section>

      <BubbleContainer>
        <section className="bett-cta-section">
          <h2>{t("bett.ctaTitle")}</h2>
          <p>{t("bett.ctaText")}</p>
          <div className="bett-cta-buttons">
            <a href="#contact" className="btn bett-cta-primary">
              {t("bett.missedCtaButton")}
            </a>
          </div>
        </section>
      </BubbleContainer>

      <Footer language={language} />
    </main>
  );
};

export default withTranslation(BettPage);
