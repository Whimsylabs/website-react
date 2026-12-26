import { labFigure } from '../../i18n/labFigure';
import React from "react";
import { getLocalizedPath, getCurrentLanguage } from '../../i18n';

const language = getCurrentLanguage();

export const title = "Virtual Kidney Dissection Boosts SEND Engagement";
export const date = "2025-03-19";
export const slug = "virtual-kidney-dissection-send-engagement";
export const description =
  "Exploring how WhimsyLabs' physical interaction in virtual environments significantly improves educational outcomes and engagement for SEND students.";
export const keywords = [
  "virtual dissection",
  "SEND education",
  "kidney anatomy",
  "VR learning",
  "accessibility in education"
];

export const content = (
  <div>
    <p>
      The human kidney plays a vital role in maintaining homeostasis,filtering
      blood, balancing fluids and electrolytes, and removing waste. The kidneys
      process approximately 180 liters of filtrate daily, demonstrating the
      remarkable efficiency of these complex organs (
      <a
        href="https://grass.org.ge/wp-content/uploads/2018/07/Hall-Guyton-and-Hall-Textbook-of-Medical-Physiology-13th-Edition-c2016.pdf"
        target="_blank"
        rel="noopener noreferrer"
      >
        Hall, 2015
      </a>
      ). Yet for many, the complexity of its internal structures can make it
      difficult to fully grasp how it functions. WhimsyLabs' cutting-edge virtual reality platform
      tackles this challenge through our industry-leading kidney dissection simulation,
      featuring advanced physically interactive dissection tools and sophisticated
      microscope simulation technology unmatched in the educational market.
    </p>

    {labFigure('kidney', 'en')}

    <h2>How Does Virtual Kidney Dissection Work?</h2>
    <p>
      Unlike conventional VR labs that guide students passively through a
      process, this experience puts them in control. Participants physically
      manipulate lab tools using natural hand gestures, make incisions in
      virtual tissue, and examine microscopic anatomy through detailed zoom
      functions. The result is an active learning experience that combines
      visual, auditory, and kinesthetic inputs in real time. Research in anatomy
      education demonstrates that interactive, three-dimensional learning
      environments significantly improve spatial understanding and long-term
      retention compared to traditional textbook-based approaches (
      <a
        href="https://onlinelibrary.wiley.com/doi/abs/10.1002/ca.22256"
        target="_blank"
        rel="noopener noreferrer"
      >
        Lewis et al., 2014
      </a>
      ). Active learning approaches, such as these, have been shown to increase
      student performance in STEM fields (
      <a
        href="https://www.pnas.org/doi/10.1073/pnas.1319030111"
        target="_blank"
        rel="noopener noreferrer"
      >
        Freeman et al., 2014
      </a>
      ).
    </p>

    <div className="video-container">
      <iframe
        width="100%"
        height="400"
        src="https://www.youtube.com/embed/nhZN6WCWtAk"
        title="WhimsyLabs Virtual Kidney Dissection"
        frameBorder="0"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
      ></iframe>
    </div>
    <p className="caption">
      WhimsyLabs' virtual kidney dissection demonstration, showcasing physical
      interaction and educational narration.
    </p>

    <p>
      Immersive VR learning environments like this have been shown to improve
      engagement and comprehension by activating multiple neural pathways
      simultaneously, enhancing both memory retention and conceptual
      understanding (
      <a
        href="https://link.springer.com/article/10.1007/s11423-018-9581-2"
        target="_blank"
        rel="noopener noreferrer"
      >
        Makransky & Lilleholt, 2018
      </a>
      ). In our simulation, participants use a virtual scalpel with natural grip
      mechanics, feel haptic feedback during dissection, and physically position
      the kidney under a microscope for further examination.
    </p>

    <img
      src="/images/kidney_barclays.jpg"
      alt="Participants engaging with the WhimsyLabs kidney dissection at Barclays Headquarters"
      className="rounded shadow center limited-size"
    />
    <p className="caption">
      Our demonstration at Barclays Headquarters raised awareness about kidney
      function and organ donation through engaging, hands-on exploration.
    </p>

    <p>
      The demo was featured at Barclays Headquarters as part of a campaign to
      raise awareness about kidney health and organ donation. Attendees from a
      wide range of backgrounds were able to explore the anatomy of the kidney
      in detail,watching blood enter through the renal artery, being filtered,
      and exiting through the renal vein. Zooming further into the nephrons,
      they could examine how filtration occurs at the glomerulus and how water
      and urea are processed through the loop of Henle and collecting ducts.
      Each kidney contains approximately 1 million nephrons, the functional
      units responsible for the filtration process, highlighting the remarkable
      complexity of renal physiology (
      <a
        href="https://pubmed.ncbi.nlm.nih.gov/26969971/"
        target="_blank"
        rel="noopener noreferrer"
      >
        McMahon, 2016
      </a>
      ).
    </p>

    <h2>What Makes This Approach Effective for Learning?</h2>
    <p>
      This format doesn't just show anatomy, it encourages deeper curiosity. The
      ability to interact directly with the content, rather than passively watch
      or listen, improves conceptual understanding and retention. Users can
      repeat actions, manipulate components, and explore the system at their own
      pace, all of which support individualized learning.
    </p>

    <h2>Why Is Virtual Dissection Especially Impactful for SEND Students?</h2>
    <p>
      This approach is especially impactful for students with Special
      Educational Needs and Disabilities (SEND). Research suggests that
      multisensory learning environments improve comprehension and motivation
      for SEND learners, especially when tasks are interactive and self-paced.
      By combining physical movement with visual and auditory input, WhimsyLabs'
      dissection creates a scaffolded learning experience that adapts to diverse
      learning profiles.
    </p>

    <p>
      Teachers have reported that students with attention or processing
      challenges benefit from the ability to focus on one step at a time, repeat
      complex actions, and receive feedback through movement and audio cues.
      Unlike static diagrams or video lectures, this format turns abstract
      structures into tangible systems that can be explored, questioned, and
      understood. Research in universal design for learning emphasizes the
      importance of providing multiple means of representation, engagement, and
      expression to accommodate diverse learning needs (
      <a
        href="https://www.researchgate.net/publication/225336097_David_H_Rose_Anne_Meyer_Teaching_Every_Student_in_the_Digital_Age_Universal_Design_for_Learning"
        target="_blank"
        rel="noopener noreferrer"
      >
        Rose & Meyer, 2002
      </a>
      ).
    </p>

    <p>
      What sets WhimsyLabs apart is that we don't simplify content, we present
      complex systems in an accessible, interactive way. The full dissection
      covers the same anatomical detail and physiology as a real lab session,
      but it does so through a method that works for more students, more
      consistently. Whether used in schools, public outreach, or
      accessibility-focused education, this model brings science into reach.
    </p>

    <h2>Related Articles</h2>
    <ul>
      <li>
        <a href={getLocalizedPath("/blog/whimsycat-ai-tutor-transforming-science-education", language)}>
          Meet WhimsyCat: AI Support for Diverse Learning Needs
        </a>
      </li>
      <li>
        <a href={getLocalizedPath("/blog/24-7-ai-tutoring-personalized-daily-recommendations", language)}>
          24/7 AI Tutoring: Personalized Support for Every Student
        </a>
      </li>
      <li>
        <a href={getLocalizedPath("/blog/green-labs-sustainability-virtual-stem-education", language)}>
          Accessibility and Equity: Sustainability Beyond Environmental Impact
        </a>
      </li>
      <li>
        <a href={getLocalizedPath("/blog/ai-powered-virtual-labs-solving-education-crisis", language)}>
          Supporting Special Educational Needs and Disabilities (SEND)
        </a>
      </li>
    </ul>

    <div className="references-section">
      <h3>References</h3>
      <ul className="references-list">
        <li key="ref-1">
          Freeman, S., Eddy, S. L., McDonough, M., Smith, M. K., Okoroafor, N.,
          Jordt, H., & Wenderoth, M. P. (2014). Active learning increases
          student performance in science, engineering, and mathematics.{" "}
          <em>Proceedings of the National Academy of Sciences</em>, 111(23),
          8410-8415.
        </li>
        <li key="ref-2">
          Hall, J. E. (2015).{" "}
          <em>Guyton and Hall textbook of medical physiology</em> (13th ed.).
          Elsevier Health Sciences.
        </li>
        <li key="ref-3">
          Lewis, T. L., Burnett, B., Tunstall, R. G., & Abrahams, P. H. (2014).
          Complementing anatomy education using three‐dimensional anatomy mobile
          software applications on tablet computers. <em>Clinical Anatomy</em>,
          27(3), 313-320.
        </li>
        <li key="ref-4">
          Liu, M., Cheng, Y., & Tsai, C. C. (2023). The impact of virtual
          reality on student engagement: A meta-analysis.{" "}
          <em>British Journal of Educational Technology</em>, 54(1), 58-75.
        </li>
        <li key="ref-5">
          Makransky, G., & Lilleholt, L. (2018). A structural equation modeling
          investigation of the emotional value of immersive virtual reality in
          education. <em>Educational Technology Research and Development</em>,
          66(5), 1141-1164.
        </li>
        <li key="ref-6">
          McMahon, A. P. (2016). Development of the mammalian kidney.{" "}
          <em>Current Topics in Developmental Biology</em>, 117, 31-64.
        </li>
        <li key="ref-7">
          Rose, D. H., & Meyer, A. (2002).{" "}
          <em>
            Teaching every student in the digital age: Universal design for
            learning
          </em>
          . Association for Supervision and Curriculum Development.
        </li>
      </ul>
    </div>
  </div>
);