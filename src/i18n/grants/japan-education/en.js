export default {
  lang: "en",
  title: "Science education funding in Japan",
  intro: "Can virtual practice help pupils make better measurements with real equipment? A school can investigate this question on devices it already has.",
  details: [
    ["GIGA School devices", "Start with the devices managed by your school or local board. Test the browser and network with a class. Check the process for buying teaching materials separately from any hardware budget."],
    ["Panasonic Education Foundation", "The general practice-based research programme includes junior and senior high schools. Describe a teaching problem, how digital tools will help you investigate it and how you will share the results."],
    ["Which expenses?", "The foundation’s general guidance lists ICT equipment and software necessary for the research. Ask whether the particular licence, term and procurement arrangement meet the current conditions."],
  ],
  example: "Compare a teacher demonstration with a virtual rehearsal before measuring volume by displacement. Use the same apparatus at the bench and record how often pupils read the scale independently. Compare preparation time and cost per class.",
  sources: [
    ["Application portal and guidance in Japanese", "https://www.pef.or.jp/school/grant/entry/"],
    ["General research guidelines (PDF, Japanese)", "https://www.pef.or.jp/wp-content/themes/panasonic_theme/dl/2027/oubo_ippan_shinsei_53rd.pdf"],
  ],
  apply: {
    form: {
      name: "Your Name",
      namePlaceholder: "e.g., Taro Yamada",
      school: "School / Institution",
      schoolPlaceholder: "e.g., Tokyo International School",
      email: "Email Address",
      emailPlaceholder: "e.g., teacher@school.ac.jp",
      role: "Your Role",
      rolePlaceholder: "e.g., Science Department Head",
      grantType: "Grant of Interest",
      grantTypeOptions: {
        select: "Select an option...",
        panasonic: "Panasonic Education Foundation",
        giga: "Using school devices",
        other: "Other / unsure",
      },
      message: "Questions or Comments",
      messagePlaceholder: "Please tell us about subjects you're considering, student numbers, or any questions you have.",
      submit: "Send enquiry",
      sending: "Sending...",
      success: "Thank you. WhimsyLabs has received your enquiry.",
      error: "Submission failed. Please contact us directly at inquiries@whimsylabs.ai"
    }
  }
};
