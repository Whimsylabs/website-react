export default {
  lang: "en",
  title: "Science project funding in Canada",
  intro: "Separate a school purchase from a community outreach project. Ask your school board which costs require local review before planning around a grant.",
  details: [
    ["School or board budget", "Explain the practical skill, number of students, length of access and devices already in use. Ask your board about its own purchasing rules and approved suppliers."],
    ["NSERC PromoScience", "PromoScience supports ongoing science and engineering outreach by eligible Canadian organisations. Elementary and high schools, school boards and for-profit providers are excluded as applicants."],
    ["Working with a local partner", "Ask an eligible science centre or post-secondary institution about joining an existing outreach programme. Check the programme terms with the lead organisation before including any paid resource."],
  ],
  example: "Compare a class demonstration of water displacement with a virtual rehearsal followed by the same practical. Track how many students can read the cylinder independently and compare costs and staff time for each approach.",
  sources: [
    ["NSERC PromoScience eligibility and application guidance", "https://nserc-crsng.canada.ca/en/funding-opportunity/promoscience"],
  ],
  apply: {
    form: {
      name: "Your Name",
      namePlaceholder: "e.g., David Chen",
      school: "School / District",
      schoolPlaceholder: "e.g., Vancouver School Board",
      email: "Email Address",
      emailPlaceholder: "e.g., dchen@vsb.bc.ca",
      role: "Your Role",
      rolePlaceholder: "e.g., Science Department Head",
      grantType: "Funding Program of Interest",
      grantTypeOptions: {
        select: "Select a program...",
        "school-board": "School board budget",
        outreach: "Outreach partnership",
        other: "Other / unsure",
      },
      message: "Questions or Comments",
      messagePlaceholder: "Tell us about your school, the grades you serve, your province, or any questions you have about funding options.",
      submit: "Send enquiry",
      sending: "Sending...",
      success: "Thank you. WhimsyLabs has received your enquiry.",
      error: "Submission failed. Please contact us directly at inquiries@whimsylabs.ai"
    }
  }
};
