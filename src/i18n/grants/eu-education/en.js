export default {
  lang: "en",
  title: "European school science projects",
  intro: "Agree on what partner schools will investigate together, then choose a programme whose aims fit that activity.",
  details: [
    ["Cooperation Partnerships", "KA220 requires at least three organisations from three different EU Member States or countries associated with Erasmus+. Check the current guide for coordinator requirements."],
    ["Small-scale Partnerships", "Compare this route for a smaller project. It requires at least two organisations from two different eligible countries. Read the conditions for each participating school."],
    ["Project costs", "Explain how the resource supports a defined activity and deliverable. Check your National Agency’s funding and procurement rules before including any subscription."],
  ],
  example: "Compare lesson plans for the same practical with two partner schools. Try a paper briefing and a virtual rehearsal, use a common assessment rubric and compare anonymised results alongside staff time and licensing costs.",
  sources: [
    ["Cooperation Partnerships", "https://erasmus-plus.ec.europa.eu/programme-guide/part-b/key-action-2/cooperation-partnerships"],
    ["Small-scale Partnerships", "https://erasmus-plus.ec.europa.eu/programme-guide/part-b/key-action-2/small-scale-partnerships"],
    ["Find your National Agency", "https://erasmus-plus.ec.europa.eu/about-erasmus/contacts/national-agencies"],
  ],
  apply: {
    form: {
      name: "Your Name",
      namePlaceholder: "e.g., Marie Schmidt",
      school: "Organisation",
      schoolPlaceholder: "e.g., Berlin International School",
      email: "Email Address",
      emailPlaceholder: "e.g., m.schmidt@school.eu",
      role: "Your Role",
      rolePlaceholder: "e.g., Project Coordinator",
      grantType: "Programme of Interest",
      grantTypeOptions: {
        select: "Select a programme...",
        ka2: "Cooperation Partnerships",
        small: "Small-scale Partnerships",
        other: "Other / unsure",
      },
      message: "Project Description",
      messagePlaceholder: "Tell us about your project idea, partners you're working with, or questions you have.",
      submit: "Send enquiry",
      sending: "Sending...",
      success: "Thank you. WhimsyLabs has received your enquiry.",
      error: "Submission failed. Please contact us directly at inquiries@whimsylabs.ai"
    }
  }
};
