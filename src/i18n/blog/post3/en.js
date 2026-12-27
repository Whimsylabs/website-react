import { labFigure } from '../../labFigure';
// English - post3: Hands-On Learning: Virtual Kidney Dissection Enhances SEND Student Engagement
import React from "react";

export const title =
  "Virtual Kidney Dissection Enhances SEND Student Engagement";
export const description =
  "Exploring how WhimsyLabs' physical interaction in virtual environments significantly improves educational outcomes and engagement for SEND students.";

export const content = (
  <div>
    <p><a href="/students/virtual-kidney-dissection/">Virtual kidney dissection →</a></p>
    <p>
      The human kidney plays a vital role in maintaining homeostasis,filtering
      blood, balancing fluids and electrolytes, and removing waste. The kidneys
      process approximately 180 liters of filtrate daily, demonstrating the
      remarkable efficiency of these complex organs. Yet for many, the
      complexity of its internal structures can make it difficult to fully grasp
      how it functions. WhimsyLabs' cutting-edge virtual reality platform
      tackles this challenge through our industry-leading kidney dissection
      simulation, featuring advanced physically interactive dissection tools and
      sophisticated microscope simulation technology unmatched in the
      educational market.
    </p>

    {labFigure('kidney', 'en')}

    <p>
      Unlike conventional VR labs that guide students passively through a
      process, this experience puts them in control. Participants physically
      manipulate lab tools using natural hand gestures, make incisions in
      virtual tissue, and examine microscopic anatomy through detailed zoom
      functions. The result is an active learning experience that combines
      visual, auditory, and kinesthetic inputs in real time. Research in anatomy
      education demonstrates that interactive, three-dimensional learning
      environments significantly improve spatial understanding and long-term
      retention compared to traditional textbook-based approaches. Active
      learning approaches, such as these, have been shown to increase student
      performance in STEM fields.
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
      understanding. In our simulation, participants use a virtual scalpel with
      natural grip mechanics, feel haptic feedback during dissection, and
      physically position the kidney under a microscope for further examination.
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
      complexity of renal physiology.
    </p>

    <p>
      This format doesn't just show anatomy,it encourages deeper curiosity. The
      ability to interact directly with the content, rather than passively watch
      or listen, improves conceptual understanding and retention. Users can
      repeat actions, manipulate components, and explore the system at their own
      pace, all of which support individualized learning.
    </p>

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
      expression to accommodate diverse learning needs.
    </p>

    <p>
      What sets WhimsyLabs apart is that we don't simplify content, we present
      complex systems in an accessible, interactive way. The full dissection
      covers the same anatomical detail and physiology as a real lab session,
      but it does so through a method that works for more students, more
      consistently. Whether used in schools, public outreach, or
      accessibility-focused education, this model brings science into reach.
    </p>
  </div>
);
