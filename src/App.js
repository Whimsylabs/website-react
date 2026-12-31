import React from "react";
import { HelmetProvider } from "react-helmet-async";
import { isServerRendered } from "./hydration";
import MetaTags from "./Components/MetaTags";
import SchemaMarkup from "./Components/SchemaMarkup";
import { observeSchoolActions } from "./utils/audienceEvents";
import { ALevelScience, IBScience, APScience } from './Components/Curriculum';
import VirtualMicroscope from './Components/VirtualMicroscope';
import ChemistrySimulator from './Components/ChemistrySimulator';
import { PhysicsSimulator, KidneyDissection } from './Components/SimulatorPages';
import FreeLabDirectory from "./Components/FreeLabDirectory";
import { PrimarySchoolPage, SecondarySchoolPage, UniversityPage } from "./Components/AudiencePage";
import Blog from "./Components/Blog";
import StudentsPage, { WaterDisplacementPage, CircuitsChallengePage, TitrationChallengePage, MicroscopyChallengePage } from "./Components/StudentsPage";
import {
  ExperimentBuilderPage, PracticalSkillsAssessmentPage, GCSERequiredPracticalsPage, SchoolPricingPage, SchoolTrialPage, FreeLabsPage, GradingPage
} from "./Components/SchoolGuidePage";
import Services from "./Components/Services";
import Features from "./Components/FeaturesPage";
import FAQPage from "./Components/FAQPage";
import ContactPage from "./Components/ContactPage";
import PrivacyPage from "./Components/PrivacyPage";
import DataSecurityPage from "./Components/DataSecurityPage";
import BettTourPage from "./Components/BettTourPage";
import BettPage from "./Components/BettPage";
import GrantsPage from "./Components/GrantsPage";
import RoyalSocietyGrantPage from "./Components/RoyalSocietyGrantPage";
import ScienceCommunityGrantPage from "./Components/ScienceCommunityGrantPage";
import BritishScienceWeekGrantPage from "./Components/BritishScienceWeekGrantPage";
import JapanEducationGrantPage from "./Components/JapanEducationGrantPage";
import ErasmusGrantPage from "./Components/ErasmusGrantPage";
import ArmourersGrantPage from "./Components/ArmourersGrantPage";
import UKSchoolFundingGrantPage from "./Components/UKSchoolFundingGrantPage";
import USGrantsPage from "./Components/USGrantsPage";
import InclusiveMainstreamFundGrantPage from "./Components/InclusiveMainstreamFundGrantPage";
import ChemistryPage from "./Components/ChemistryPage";
import BiologyPage from "./Components/BiologyPage";
import PhysicsPage from "./Components/PhysicsPage";
import AIAssessmentPage from "./Components/AIAssessmentPage";
import IndustrialPage from "./Components/IndustrialPage";
import IndustrialPageV2 from "./Components/IndustrialPageV2";
import ChooseVirtualLabPage from "./Components/ChooseVirtualLabPage";
import SendSciencePage from "./Components/SendSciencePage";
import LandingDemo from "./Components/LandingDemo";
import BlogPost from "./Components/BlogPost";
import { getCurrentLanguage } from "./i18n";
import "./i18n/i18n"; // Initialize i18next
// import IgnitePitchDeck from "./Components/IgnitePitchDeck";

// Private/unreleased components
// import CashflowProjection from "./Components/CashflowProjection";
// import PricingPage from "./Components/PricingPage";

const learningPages = {
  "/experiment-builder": ExperimentBuilderPage,
  "/practical-skills-assessment": PracticalSkillsAssessmentPage,
  "/gcse-required-practicals": GCSERequiredPracticalsPage,
  "/school-pricing": SchoolPricingPage,
  "/school-trial": SchoolTrialPage,
  "/a-level-science-practicals": ALevelScience,
  "/ib-science-labs": IBScience,
  "/ap-science-labs": APScience,
  "/virtual-microscope": VirtualMicroscope,
  "/chemistry-simulator": ChemistrySimulator,
  "/physics-simulator": PhysicsSimulator,
  "/students/virtual-kidney-dissection": KidneyDissection,
  "/free-labs": FreeLabDirectory,
  "/free-virtual-labs": FreeLabsPage,
  "/ai-grading": GradingPage,
  "/primary-school-science": PrimarySchoolPage,
  "/secondary-school-science": SecondarySchoolPage,
  "/university-virtual-labs": UniversityPage,
  "/students/water-displacement": WaterDisplacementPage,
  "/students/circuits": CircuitsChallengePage,
  "/students/titration": TitrationChallengePage,
  "/students/microscopy": MicroscopyChallengePage,
};

function App(props = {}) {
  // Get language from props (for SSR) or detect from URL (for client-side)
  const language = props.language || getCurrentLanguage();
  
  // Determine which component to render based on the current path
  // Use the initial route set by the static build if available
  const currentPath =
    typeof window !== "undefined"
      ? window.__INITIAL_ROUTE__ || window.location.pathname
      : "/";

  const getComponentForPath = (path) => {
    // Remove language prefix to get the base path
    const basePath = path.replace(/^\/[a-z]{2}(?=\/|$)/, "") || "/";
    const LearningPage = learningPages[basePath.replace(/\/$/, "")];
    if (LearningPage) return <LearningPage language={language} />;

    if (basePath === "/") return <LandingDemo language={language} />;
    if (basePath === "/blog/" || basePath === "/blog") return <Blog language={language} />;
    if (basePath === "/students/" || basePath === "/students") return <StudentsPage language={language} />;
    if (/^\/(educators|services)\/?$/.test(basePath))
      return <Services language={language} />;
    if (basePath === "/features/" || basePath === "/features")
      return <Features language={language} />;
    if (basePath === "/faq/" || basePath === "/faq") return <FAQPage language={language} />;
    if (basePath === "/contact/" || basePath === "/contact")
      return <ContactPage language={language} />;
    if (basePath === "/privacy/" || basePath === "/privacy")
      return <PrivacyPage language={language} />;
    if (basePath === "/data-security/" || basePath === "/data-security")
      return <DataSecurityPage language={language} />;
    if (basePath === "/bett/" || basePath === "/bett")
      return <BettTourPage language={language} />;
    if (basePath === "/bett-2026/" || basePath === "/bett-2026")
      return <BettPage language={language} />;
    if (basePath === "/grants/" || basePath === "/grants")
      return <GrantsPage language={language} />;
    if (basePath === "/grants/royal-society/" || basePath === "/grants/royal-society")
      return <RoyalSocietyGrantPage language={language} />;
    if (basePath === "/grants/science-community/" || basePath === "/grants/science-community")
      return <ScienceCommunityGrantPage language={language} />;
    if (basePath === "/grants/british-science-week/" || basePath === "/grants/british-science-week")
      return <BritishScienceWeekGrantPage language={language} />;
    if (basePath === "/grants/japan-education/" || basePath === "/grants/japan-education")
      return <JapanEducationGrantPage language={language} />;
    if (basePath === "/grants/erasmus-plus/" || basePath === "/grants/erasmus-plus")
      return <ErasmusGrantPage language={language} />;
    if (basePath === "/grants/armourers/" || basePath === "/grants/armourers")
      return <ArmourersGrantPage language={language} />;
    if (basePath === "/grants/uk-school-funding/" || basePath === "/grants/uk-school-funding")
      return <UKSchoolFundingGrantPage language={language} />;
    if (basePath === "/grants/us-education/" || basePath === "/grants/us-education")
      return <USGrantsPage language={language} />;
    if (basePath === "/grants/inclusive-mainstream-fund/" || basePath === "/grants/inclusive-mainstream-fund")
      return <InclusiveMainstreamFundGrantPage language={language} />;
    if (basePath === "/chemistry/" || basePath === "/chemistry")
      return <ChemistryPage language={language} />;
    if (basePath === "/biology/" || basePath === "/biology")
      return <BiologyPage language={language} />;
    if (basePath === "/physics/" || basePath === "/physics")
      return <PhysicsPage language={language} />;
    if (basePath === "/ai-assessment/" || basePath === "/ai-assessment")
      return <AIAssessmentPage language={language} />;
    // English-only route: rendered without a language prop by design
    if (basePath === "/industrial/" || basePath === "/industrial")
      return <IndustrialPage />;
    // v2 concept, live alongside v1 so both can be compared. Revert by
    // deleting this branch and IndustrialPageV2.{js,css}; v1 is untouched.
    if (basePath === "/industrial-v2/" || basePath === "/industrial-v2")
      return <IndustrialPageV2 />;
    if (basePath === "/choose-virtual-lab/" || basePath === "/choose-virtual-lab")
      return <ChooseVirtualLabPage language={language} />;
    if (basePath === "/send/" || basePath === "/send")
      return <SendSciencePage language={language} />;
    // landing-demo is now the homepage
    // if (basePath === "/landing-demo/" || basePath === "/landing-demo")
    //   return <LandingDemo language={language} />;
    // Private/unreleased routes (disabled)
    // if (basePath === "/ignite-pitch/" || basePath === "/ignite-pitch")
    //   return <IgnitePitchDeck />;
    // if (basePath === "/cashflow/" || basePath === "/cashflow")
    //   return <CashflowProjection />;
    // if (basePath === "/pricing/" || basePath === "/pricing")
    //   return <PricingPage />;

    // Handle blog posts
    if (
      basePath.startsWith("/blog/") &&
      basePath !== "/blog/" &&
      basePath !== "/blog"
    ) {
      let slug = basePath.replace("/blog/", "").replace(/\/$/, "");
      // Handle both /slug/ and /slug/index.html patterns
      if (slug.endsWith("/index.html")) {
        slug = slug.replace("/index.html", "");
      }
      return <BlogPost {...props.initialPost} slug={slug} language={language} />;
    }

    // Default to LandingDemo (homepage)
    return <LandingDemo language={language} />;
  };

  React.useEffect(() => {
    if (isServerRendered()) performance.mark?.("whimsylabs:hydrated");
    return observeSchoolActions();
  }, []);

  return (
    <HelmetProvider>
      {/* Static pages already have route-specific metadata and schema in their HTML. */}
      {!isServerRendered() && <>
        <MetaTags />
        <SchemaMarkup />
      </>}
      {getComponentForPath(currentPath)}
    </HelmetProvider>
  );
}

export default App;
