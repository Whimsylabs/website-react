import React from "react";

export const title = "Series and parallel circuits for PISA 2025 science";
export const description =
  "Which lamp stays on in series and parallel circuits? Use a free virtual circuit to practise the prediction and reasoning skills in PISA 2025 science.";
export const keywords = [
  "PISA 2025 science results",
  "UNESCO STEM education",
  "series and parallel circuits",
  "scientific reasoning",
  "physics lesson",
  "virtual physics lab"
];

export const content = (
  <>
    <p>
      You disconnect lamp A. Lamp B stays on. A pupil says, “I knew it. B is closer to the battery.”
    </p>
    <p>
      They predicted the right result. What would you ask them to draw next?
    </p>

    <h2>A teaching idea from the PISA discussion</h2>
    <p>
      In September, the OECD reported that <a href="https://www.oecd.org/en/publications/pisa-2025-results-volume-i_73451bc5-en/full-report/executive-summary_3701b0ef.html">roughly three in four pupils reached at least the baseline level in science in PISA 2025</a>. At that level, 15-year-olds can draw on familiar science to explain what they see and make sense of simple data. The headline figure tells you very little about the pupil who just made a correct prediction about lamp B.
    </p>
    <p>
      A useful bit of lesson planning came out of the first session in <a href="https://www.unesco.org/en/articles/unesco-launches-webinar-series-stem-education-policies">UNESCO’s new STEM education series</a>. In its November account of the discussion about Finland and Ireland, UNESCO describes how Dr Pinar Arpacay used practical work to get learners to predict, test and explain. Here’s our version for an electricity lesson. You can run it with one projector and a sheet of paper per pupil.
    </p>

    <h2>Predict twice before touching a wire</h2>
    <p>
      Show the two circuits. Ask pupils to cover the symbol for A in each one, imagining a gap where the lamp was. Give them thirty seconds on their own to decide whether B will light in each case. Ask for a reason beside each prediction, even if it’s only a pencil line.
    </p>

    <img
      src="/images/two-lamp-circuits.svg"
      alt="Two circuits with lamps A and B. The first has a single loop. The second has a separate branch for each lamp, with X on the shared wire and Y on the branch to A."
    />
    <p>
      Now open the <a href="/students/circuits/">free series and parallel circuits challenge</a>. Disconnect A in the series circuit. Switch to parallel and disconnect A again. Have pupils record just what happened to B. Leave the first predictions on the page.
    </p>

    <h2>Ask for the route the current can take</h2>
    <p>
      In series, B goes out. In parallel, B stays lit. If someone says “because it’s parallel”, give them a pencil and ask them to trace a route from one terminal of the cell through B and back to the other terminal without crossing the gap.
    </p>
    <p>
      That line is the evidence you want. A pupil who stops at B has identified a way into the lamp. Ask them to finish the journey. A pupil who draws through the missing lamp has shown you exactly where to start the next conversation.
    </p>
    <p>
      Go back to the claim about distance. Redraw the parallel circuit with B far away on the page and A close to the cell. Keep the connections the same. Ask the pupil to trace the loop again. What changed when you moved the symbol?
    </p>

    <h2><a href="/physics/">Why does lamp B stay on?</a></h2>
    <p>In a parallel circuit, B still has a closed path through the supply when A is removed. Trace that path. In series, the same gap breaks the only loop.</p>

    <h2>One question to take away</h2>
    <blockquote>With both lamps connected in the parallel circuit, you can put a single switch at X or Y. Where would you put it to turn both lamps off? Show why the other position fails.</blockquote>
    <p>
      At X, opening the switch breaks the path shared by both lamps. At Y, only A loses its path. B still has a complete loop. Ask pupils to mark both paths on their sketch and exchange papers. A partner should be able to check the answer by following the lines.
    </p>
    <p>
      The challenge includes printable teacher notes. For a longer lesson, explore <a href="/physics/">circuit building in the WhimsyLabs physics lab</a> and have pairs design a circuit where either lamp can be switched off independently. Before they build it, ask them to name one observation that would prove their design wrong.
    </p>
  </>
);