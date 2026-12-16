import React from "react";
import { getLocalizedPath, getCurrentLanguage } from '../../i18n';

export const title = "What Can Pupils Do After the AI Hints Stop?";
export const date = "2026-01-26";
export const slug = "oecd-ai-learning-paradox-virtual-labs";
export const description = "A maths study separated practice with AI from independent work. Try the same question in practical science by watching pupils repeat a titration without hints.";
export const keywords = [
  "OECD AI education",
  "AI learning paradox",
  "false mastery",
  "virtual laboratory",
  "hands-on learning",
  "STEM education",
  "AI in schools",
  "cognitive skills",
  "science education"
];

const ContactCTA = () => {
  const language = getCurrentLanguage();
  return (
    <p>
      Ready to see virtual labs that build real skills? <a href={getLocalizedPath("/contact", language)}>Get in touch</a> to experience the WhimsyLabs difference.
    </p>
  );
};

export const content = (
  <div>
    <figure className="blog-image">
      <img
        src="https://res.cloudinary.com/dgrrhld5t/image/upload/v1770038801/lab_wide_senxx0.png"
        alt="Students engaged in hands-on virtual laboratory learning"
        style={{ width: '100%', maxWidth: '700px', margin: '0 auto 1.5rem', display: 'block', borderRadius: '8px' }}
      />
      <figcaption style={{ textAlign: 'center', fontStyle: 'italic', color: '#666', marginBottom: '1.5rem' }}>
        Hands-on learning builds skills that survive beyond the AI assistant
      </figcaption>
    </figure>

    <p>When a pupil gets a tricky problem right with a hint, what happens the next time they meet it alone? The OECD’s <a href="https://www.oecd.org/en/publications/oecd-digital-education-outlook-2026_062a7394-en.html" target="_blank" rel="noopener noreferrer">
        <em>Digital Education Outlook 2026</em>
      </a> discusses what teachers can learn from separating guided practice from independent assessment.</p>

    <h2>Two kinds of support</h2>

    <p>In <a href="https://www.pnas.org/doi/10.1073/pnas.2422633122" target="_blank" rel="noopener noreferrer">a study by Bastani and colleagues</a>, secondary pupils in Türkiye practised maths in three groups.</p>
    <ul>
      <li><strong>Answer-based AI:</strong> A chatbot providing direct solutions to problems</li>
      <li><strong>Tutor-style AI:</strong> A chatbot offering step-by-step hints rather than answers</li>
      <li><strong>Control group:</strong> Traditional study methods without AI</li>
    </ul>
    <p>On practice problems, the GPT Base group scored 48% above the control group and the GPT Tutor group scored 127% above it.</p>

    <p>On a later exam without AI, the GPT Base group scored 17% below the control group. The researchers found no statistically significant difference between GPT Tutor and the control group on that exam.</p>

    <h2>What would you check in science?</h2>

    <p>The researchers studied maths. A science department can test a similar question in its own lessons. After pupils rehearse a titration with help, can they recognise the endpoint independently?</p>
    <h2>Why Struggle Matters in Science Education</h2>
    <p>
      Consider what happens when a student learns to titrate in a chemistry lab. They overshoot the endpoint. The solution turns too pink. They have to start again.
    </p>
    <p>
      That failure is the learning.
    </p>
    <p>
      The careful hand coordination required to control a burette. The visual attention needed to spot the colour change. The procedural memory built through repetition. None of this can be acquired by reading an AI's explanation of how titration works.
    </p>
    <p>
      The OECD report includes a line that could serve as a manifesto for practical science education:
    </p>
    <blockquote style={{ borderLeft: '4px solid #dabeff', paddingLeft: '1rem', margin: '1.5rem 0', fontStyle: 'italic' }}>
      "The struggle, the confusion, and the slow progress are not flaws in education. They are the point."
    </blockquote>

    <h2>Try one practical twice</h2>

    <p>In WhimsyLabs, choose a curriculum practical or adapt it for your class. During practice, WhimsyCat can offer guidance based on actions in the lab. Pupils have no open chat box.</p>

    <p>Ask pupils to repeat the task independently. Replay the last few drops with them. Which piece of equipment did they choose? When did they slow down? What did they see after swirling?</p>

    <h2>Mark the method</h2>

    <p>The teacher can vary the sample concentration. One reflection question draws on what the pupil did. A generic explanation may miss the observation that mattered, although a pupil could still seek outside help.</p>

    <p>Compare the suggested mark with your own criteria. If the evidence is unclear, ask the pupil to demonstrate the step again. The teacher decides the mark.</p>
    <h2>The Difference Between Assistance and Replacement</h2>
    <p>
      Not all educational AI is problematic. The OECD's own research shows that well-designed AI tutoring, which provides hints rather than answers, can be genuinely beneficial. The key distinction is whether technology <em>assists</em> cognitive work or <em>replaces</em> it.
    </p>
    <p>
      A useful test is whether pupils can explain their next decision before they see another hint. Ask them to write a prediction and say what would change their mind.
    </p>

    <h2>What Schools Should Ask Before Adopting AI Tools</h2>
    <p>
      The OECD report prompts important questions for any school considering AI-enhanced learning tools:
    </p>
    <ol>
      <li><strong>Does this tool require students to think, or does it think for them?</strong></li>
      <li><strong>What happens to learning outcomes when the tool is removed?</strong></li>
      <li><strong>Does this build skills that transfer to real-world contexts?</strong></li>
      <li><strong>Is there productive struggle, or just polished answers?</strong></li>
    </ol>
    <p>
      A demonstration can introduce a method. Follow it with a task where pupils choose equipment and explain their choice.
    </p>

    <h2>Preparing Students for a World With AI</h2>
    <p>
      Here's the irony: students will need to work alongside AI throughout their careers. But to use AI effectively, they need the foundational understanding to evaluate AI outputs, recognise errors, and know when human judgment is required.
    </p>
    <p>
      You cannot critically assess an AI's chemistry analysis if you've never developed your own understanding of chemistry through hands-on practice. The OECD calls this the need for "hybrid human-AI skills": knowing when to use AI and when to step away.
    </p>
    <p>Ask the class to explain one decision they made independently. In the next physical practical, check the same step at the bench.</p>
    <ContactCTA />

    <hr style={{ margin: '2rem 0', border: 'none', borderTop: '1px solid #ddd' }} />
    <p style={{ fontSize: '0.9rem', color: '#666' }}>
      <strong>Sources:</strong>
    </p>
    <ul style={{ fontSize: '0.9rem', color: '#666' }}>
      <li>
        <a href="https://www.oecd.org/en/publications/oecd-digital-education-outlook-2026_062a7394-en.html" target="_blank" rel="noopener noreferrer">
          OECD Digital Education Outlook 2026
        </a>
      </li>
      <li>
        <a href="https://www.pnas.org/doi/10.1073/pnas.2422633122" target="_blank" rel="noopener noreferrer">
          Bastani, H. et al. (2025). "Generative AI without guardrails can harm learning: Evidence from high school mathematics." PNAS.
        </a>
      </li>
      <li>
        <a href="https://knowledge.wharton.upenn.edu/article/without-guardrails-generative-ai-can-harm-education/" target="_blank" rel="noopener noreferrer">
          Knowledge@Wharton: "Without Guardrails, Generative AI Can Harm Education"
        </a>
      </li>
    </ul>
  </div>
);
