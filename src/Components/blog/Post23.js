import { labFigure } from '../../i18n/labFigure';
import React from "react";
import { getLocalizedPath, getCurrentLanguage } from '../../i18n';

const language = getCurrentLanguage();

export const title = "Teachers Are the Experts. We Just Build the Tools.";
export const date = "2026-02-03";
export const slug = "teachers-are-experts-custom-experiment-designer";
export const description = "WhimsyLabs puts teachers in control with a custom experiment designer. Teachers know their students best - we provide the tools.";
export const keywords = "teacher agency, custom experiment designer, virtual lab for teachers, science teacher tools, teacher-led EdTech, WhimsyLabs experiment builder, AI for teachers not replacing teachers";

export const content = (
  <>
    <figure className="blog-image">
      <img
        src="/images/custom.jpg"
        alt="The experiment builder lists the apparatus and reagents for a titration."
        style={{ width: '100%', maxWidth: '700px', margin: '0 auto 1.5rem', display: 'block', borderRadius: '8px' }}
      />
      <figcaption style={{ textAlign: 'center', fontStyle: 'italic', color: '#666', marginBottom: '1.5rem' }}>
        Teachers design the experiments. WhimsyLabs provides the virtual lab to run them.
      </figcaption>
    </figure>

    <p>
      There's a concerning narrative in EdTech right now. New platforms promise to "revolutionise" education by automating what teachers do. AI will write your lessons. AI will grade your students. AI will personalise learning. The unspoken message is that teachers are the bottleneck, and technology is the solution.
    </p>
    <p>
      We think that's backwards.
    </p>
    <p>
      Teachers aren't the problem to be solved. They're professionals who understand their students, their curriculum, and their classroom in ways no algorithm can match. Educational research consistently shows that teacher quality is the single most important in-school factor affecting student achievement (<a href="https://www.rand.org/pubs/research_reports/RR4312.html" target="_blank" rel="noopener noreferrer">Opper, 2019</a>). What teachers often lack isn't intelligence or creativity. It's time, resources, and the right tools.
    </p>
    <p>
      That's why we built WhimsyLabs the way we did. We provide a library of handcrafted virtual experiments ready to use out of the box, AND we give teachers the tools to create exactly what their students need.
    </p>

    <h2>Ready-Made Labs for Every Curriculum</h2>
    <p>
      Not every teacher wants to build their own experiments, and that's perfectly fine. WhimsyLabs comes with a comprehensive library of pre-built virtual practicals, each designed by science educators and aligned to major exam boards including AQA, OCR, Edexcel, and international curricula.
    </p>
    <p>
      These aren't basic simulations. Each experiment runs on our physics-accurate engine, so students experience realistic equipment behaviour, proper technique requirements, and genuine scientific outcomes. Research shows that physics-based simulations significantly improve conceptual understanding compared to simplified animations (<a href="https://doi.org/10.1103/PhysRevSTPER.6.020108" target="_blank" rel="noopener noreferrer">Finkelstein et al., 2010</a>). You can assign them as-is, confident that students are getting a quality practical experience.
    </p>

    <h2>The Problem with Only Pre-Packaged Experiments</h2>
    <p>
      Ready-made labs cover the core curriculum well. But teachers tell us they sometimes need something different:
    </p>
    <ul>
      <li><strong>A specific context.</strong> You want to teach titration using examples relevant to your local water supply, not a generic acid-base scenario.</li>
      <li><strong>Extra scaffolding.</strong> Your Year 10s need more support than the standard version provides.</li>
      <li><strong>Extended challenge.</strong> Your gifted students finished early and need something harder.</li>
      <li><strong>A unique practical.</strong> You've designed a brilliant experiment that doesn't exist in any textbook.</li>
    </ul>
    <p>
      Studies on teacher autonomy consistently find that when teachers have control over instructional decisions, both job satisfaction and student outcomes improve (<a href="https://doi.org/10.1016/j.tate.2015.02.003" target="_blank" rel="noopener noreferrer">Pearson & Moomaw, 2005</a>). Sometimes you need the flexibility to do things your way.
    </p>

    <h2>The Custom Experiment Designer</h2>
    <p>
      This is where our experiment designer comes in. The process is straightforward: paste in your existing lab protocol, or simply provide a list of equipment and learning objectives. Our AI generates the rest.
    </p>
    <p>
      You get a complete virtual experiment with:
    </p>
    <ul>
      <li><strong>Theory and background</strong> section introducing the science</li>
      <li><strong>Step-by-step lab guide</strong> walking students through the practical</li>
      <li><strong>Assessment questions</strong> testing understanding</li>
    </ul>
    <p>
      Here's the key: you can edit any of these. Accept what the AI generates, tweak the parts that don't quite fit your teaching style, or rewrite sections entirely. The AI handles the heavy lifting; you make the pedagogical decisions.
    </p>
    <p>
      The physics engine does the rest. Whatever equipment and reagents you specify, the virtual lab simulates them accurately. Students get realistic measurements, proper technique feedback, and the authentic feel of lab work.
    </p>

    {labFigure('goggles', 'en')}

    <h2>Why Teacher Control Matters</h2>
    <p>
      Research on effective teaching consistently emphasises the importance of pedagogical content knowledge, the specialised understanding that teachers develop about how to teach specific topics to specific students (<a href="https://doi.org/10.1177/0022487108324554" target="_blank" rel="noopener noreferrer">Ball et al., 2008</a>). When teachers can adapt their tools to their context, good things happen:
    </p>
    <ul>
      <li><strong>Lessons connect to what came before.</strong> You can design an experiment that builds on last week's topic, using the same terminology you've been developing.</li>
      <li><strong>You can respond to your students.</strong> If half the class struggled with a concept, you can create a targeted practical to address it that day, not next term when a vendor releases an update.</li>
      <li><strong>Assessment aligns with teaching.</strong> The questions you ask can match exactly what you taught, not what someone in a product team decided was "typical."</li>
      <li><strong>You stay the expert.</strong> Technology supports your professional judgement instead of overriding it.</li>
    </ul>
    <p>
      Teachers consistently tell us they want more customisation options in their EdTech tools. We're building what teachers actually ask for.
    </p>

    <h2>AI as Assistant, Not Replacement</h2>
    <p>
      We do use AI in WhimsyLabs. Our AI tutor, WhimsyCat, watches what students do in the virtual lab and offers guidance when they're stuck. Our grading system uses AI to assess practical technique, not just final answers.
    </p>
    <p>
      But here's the difference: the AI works for you, not instead of you. Research on AI in education emphasises the importance of keeping teachers in the loop for pedagogical decisions (<a href="https://doi.org/10.18608/jla.2019.62.3" target="_blank" rel="noopener noreferrer">Holstein et al., 2019</a>).
    </p>
    <ul>
      <li><strong>You set what it teaches.</strong> WhimsyCat follows the learning objectives you defined.</li>
      <li><strong>You review its feedback.</strong> AI-generated grades are suggestions. You have full override.</li>
      <li><strong>You decide when it intervenes.</strong> Want students to struggle productively before getting hints? You can set that.</li>
      <li><strong>It handles the tedious parts.</strong> Watching thirty students' titration technique is exhausting. AI can flag the ones who need your attention.</li>
    </ul>
    <p>
      Think of it like a teaching assistant who never gets tired, never misses a step, but always defers to your judgement. That's the role technology should play.
    </p>

    <h2>What This Looks Like in Practice</h2>
    <p>
      Here's a real example. A chemistry teacher we work with teaches in a school where many students have English as a second language. The standard titration experiment assumes students understand terms like "endpoint" and "burette reading" without support.
    </p>
    <p>
      Using our experiment designer, she:
    </p>
    <ul>
      <li>Pasted in her existing paper-based lab protocol</li>
      <li>Reviewed the AI-generated content and simplified the language</li>
      <li>Added visual glossary popups for key vocabulary</li>
      <li>Created scaffolded checkpoints ("Before you add more acid, check: is the solution still pink?")</li>
      <li>Wrote assessment questions using simplified language</li>
    </ul>
    <p>
      The core experiment is the same. The learning experience is transformed. Her students now consistently outperform in practical assessments, not because of better technology, but because she could adapt the technology to their needs. This aligns with research showing that scaffolding is particularly effective for English language learners in science education (<a href="https://doi.org/10.3102/0013189x13480524" target="_blank" rel="noopener noreferrer">Lee et al., 2013</a>).
    </p>

    <h2>Choose Your Level of Involvement</h2>
    <p>
      To be clear: you can use WhimsyLabs without ever touching the experiment designer. Our ready-made library covers the full science curriculum, and many teachers are perfectly happy using those.
    </p>
    <p>
      But if you want more control, the tools are there. Whether you tweak one question in an existing experiment or build something entirely new, we support both approaches. The goal is flexibility, not complexity.
    </p>

    <h2>Sharing What Works</h2>
    <p>
      When teachers create effective experiments, that knowledge shouldn't stay locked in one classroom. WhimsyLabs includes a sharing system where teachers can publish their custom experiments to a community library.
    </p>
    <p>
      You can browse experiments created by other teachers, see what worked for them, and adapt those designs for your own context. Research on teacher professional learning communities shows that sharing pedagogical resources improves outcomes across schools (<a href="https://doi.org/10.1016/j.tate.2007.01.004" target="_blank" rel="noopener noreferrer">Vescio et al., 2008</a>). It's not about replacing your expertise with someone else's. It's about building on each other's work the way professionals in any field do.
    </p>

    <h2>The Future of EdTech Should Amplify Teachers</h2>
    <p>
      We're not naive. We know why some EdTech companies push the "AI replaces teachers" narrative. It's easier to sell automation than to support human expertise. It's cheaper to build one-size-fits-all than to enable customisation.
    </p>
    <p>
      But education isn't a factory process. Learning happens between people. Technology can make those interactions richer, remove friction, save time, provide data. What it can't do is replace the human understanding that great teaching requires.
    </p>
    <p>
      So we built WhimsyLabs on a different premise: teachers are the experts at teaching. We're just experts at building virtual laboratories. When we stay in our lane and give you control, students get the best of both.
    </p>
    <p>
      If you're a teacher who wants virtual labs that work the way you do, we'd love to show you what that looks like. <a href={getLocalizedPath("/contact", language)}>Get in touch</a> and we'll set up a demo.
    </p>

    <div className="references-section">
      <h3>References</h3>
      <ul className="references-list">
        <li key="ref-1">
          Ball, D. L., Thames, M. H., & Phelps, G. (2008). Content knowledge for teaching: What makes it special?
          <em> Journal of Teacher Education</em>, 59(5), 389-407.
          <a href="https://doi.org/10.1177/0022487108324554" target="_blank" rel="noopener noreferrer"> https://doi.org/10.1177/0022487108324554</a>
        </li>
        <li key="ref-2">
          Finkelstein, N. D., Adams, W. K., Keller, C. J., Kohl, P. B., Perkins, K. K., Podolefsky, N. S., & Reid, S. (2010). When learning about the real world is better done virtually: A study of substituting computer simulations for laboratory equipment.
          <em> Physical Review Special Topics - Physics Education Research</em>, 6(1), 020108.
          <a href="https://doi.org/10.1103/PhysRevSTPER.6.020108" target="_blank" rel="noopener noreferrer"> https://doi.org/10.1103/PhysRevSTPER.6.020108</a>
        </li>
        <li key="ref-3">
          Holstein, K., McLaren, B. M., & Aleven, V. (2019). Co-Designing a Real-Time Classroom Orchestration Tool to Support Teacher-AI Complementarity.
          <em> Journal of Learning Analytics</em>, 6(2), 27-52.
          <a href="https://doi.org/10.18608/jla.2019.62.3" target="_blank" rel="noopener noreferrer"> https://doi.org/10.18608/jla.2019.62.3</a>
        </li>
        <li key="ref-4">
          Lee, O., Quinn, H., & Valdes, G. (2013). Science and language for English language learners in relation to Next Generation Science Standards and with implications for Common Core State Standards for English language arts and mathematics.
          <em> Educational Researcher</em>, 42(4), 223-233.
          <a href="https://doi.org/10.3102/0013189x13480524" target="_blank" rel="noopener noreferrer"> https://doi.org/10.3102/0013189x13480524</a>
        </li>
        <li key="ref-5">
          Opper, I. M. (2019). Teachers Matter: Understanding Teachers' Impact on Student Achievement.
          <em> RAND Corporation</em>.
          <a href="https://www.rand.org/pubs/research_reports/RR4312.html" target="_blank" rel="noopener noreferrer"> https://www.rand.org/pubs/research_reports/RR4312.html</a>
        </li>
        <li key="ref-6">
          Pearson, L. C., & Moomaw, W. (2005). The relationship between teacher autonomy and stress, work satisfaction, empowerment, and professionalism.
          <em> Educational Research Quarterly</em>, 29(1), 37-53.
          <a href="https://doi.org/10.1016/j.tate.2015.02.003" target="_blank" rel="noopener noreferrer"> https://doi.org/10.1016/j.tate.2015.02.003</a>
        </li>
        <li key="ref-7">
          Vescio, V., Ross, D., & Adams, A. (2008). A review of research on the impact of professional learning communities on teaching practice and student learning.
          <em> Teaching and Teacher Education</em>, 24(1), 80-91.
          <a href="https://doi.org/10.1016/j.tate.2007.01.004" target="_blank" rel="noopener noreferrer"> https://doi.org/10.1016/j.tate.2007.01.004</a>
        </li>
      </ul>
    </div>

    <h2>Further Reading</h2>
    <ul>
      <li><a href={getLocalizedPath("/blog/sandbox-learning-revolution-stem-education", language)}>The Sandbox Learning Revolution: Why Freedom to Fail is Essential</a></li>
      <li><a href={getLocalizedPath("/blog/whimsycat-ai-tutor-transforming-science-education", language)}>Meet WhimsyCat: AI That Supports, Not Replaces</a></li>
      <li><a href={getLocalizedPath("/blog/edtech-vendor-security-questions-powerschool", language)}>10 Questions to Ask EdTech Vendors After the PowerSchool Breach</a></li>
      <li><a href={getLocalizedPath("/blog/royal-society-partnership-grants-vr-science-labs", language)}>Royal Society Partnership Grants for schools in 2027</a></li>
    </ul>
  </>
);

export default { title, date, slug, description, keywords, content };
