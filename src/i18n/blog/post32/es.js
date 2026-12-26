import React from "react";

export const title = "Evaluación práctica e IA | Seminario de Pearson";
export const description = "El 26 de febrero de 2026, la Dra. Marisa French habló sobre evaluación de prácticas de ciencias en realidad virtual en un seminario de Pearson.";
export const keywords = [
  "webinar Pearson",
  "evaluación RV",
  "aprendizaje inmersivo",
  "evaluación resistente a IA",
  "evaluación basada en procesos",
  "educación científica",
  "laboratorios virtuales"
];

export const content = (
  <>
    <p>{description}</p>
    <h2>Dos alumnos obtienen el mismo volumen. ¿Usaron la misma técnica?</h2>
    <p>Una alumna añadió el reactivo gota a gota al cambiar el color. Otro alumno sobrepasó el punto final, se dio cuenta y repitió la valoración. Ambos anotaron 24,6 ml. ¿Qué les preguntarías sobre la precisión y la decisión de repetir?</p>
    <p>En la sesión, Pearson aportó estudios sobre IA generativa y evaluación. Exploramos lo que revela la secuencia de decisiones en el laboratorio virtual. Esta valoración es un ejemplo para el aula. <a href="https://plc.pearson.com/en-GB/news-and-insights/assessment-evolved-redefining-formative-assessment-in-a-generative-ai-era">Investigación de Pearson sobre evaluación formativa e IA ↗</a></p>
    <h2>Una actividad de cinco minutos</h2>
    <p>Muestra primero los resultados idénticos. Pide a la clase que anote algo que pueda deducir y una duda pendiente. Explica después cómo utilizó cada estudiante la bureta. Pide un comentario para cada uno, citando la acción que lo motivó.</p>
    <p>Ahora imagina que el registro termina antes de la segunda valoración. ¿Demuestra eso que no se repitió la medida? Deja abierta la decisión y pide la segunda lectura. La laguna en el registro permite iniciar una conversación.</p>
    <figure className="blog-image">
      <img
        src="/images/grading dashboard2.jpg"
        alt="Panel docente con la evaluación de una práctica"
        style={{ width: '100%', maxWidth: '700px', margin: '0 auto 1.5rem', display: 'block', borderRadius: '8px' }}
      />
      <figcaption>Compara la propuesta con las acciones y respuestas. Guarda un borrador privado y decide cuándo publicarlo.</figcaption>
    </figure>
    <h2>¿Qué puede comprobar el docente hoy?</h2>
    <p>En las prácticas de examen compatibles, las reglas del laboratorio proponen puntuaciones a partir de las evidencias. La IA puede redactar comentarios. El docente comprueba las evidencias, ajusta la nota y decide qué publicar.</p>
    <p><a href="/es/ai-grading/">Cómo revisar las notas de prácticas →</a></p>
    <h2>¿Es una doble corrección?</h2>
    <p>En la doble corrección suelen intervenir dos evaluadores. En WhimsyLabs la corrección automática pasa por una revisión docente. El profesor ve la propuesta y decide la nota final.</p>
    <p><a href="https://le.ac.uk/policies/regulations/senate-regulations/senate-regulation-7">Guía de evaluación de la Universidad de Leicester</a></p>
    <p><a href="https://ofqual.blog.gov.uk/2026/01/14/using-ai-in-marking-why-technical-capability-fairness-and-transparency-all-matter/">Por qué Ofqual exige criterio humano en la evaluación de alto impacto ↗</a></p>
    <div className="references-section">
      <h3>Referencias</h3>
      <ul className="references-list">
        <li key="ref-1">
          Alkouk, W.A., & Khlaif, Z.N. (2024). AI-resistant assessments in higher education: practical insights from faculty training workshops.
          <em> Frontiers in Education</em>, 9, 1499495.
          <a href="https://doi.org/10.3389/feduc.2024.1499495" target="_blank" rel="noopener noreferrer"> https://doi.org/10.3389/feduc.2024.1499495</a>
        </li>
        <li key="ref-2">
          Pearson (2025). Assessment Evolved: Redefining Formative Assessment in a Generative AI Era.
          <a href="https://plc.pearson.com/en-GB/news-and-insights/assessment-evolved-redefining-formative-assessment-in-a-generative-ai-era" target="_blank" rel="noopener noreferrer"> Pearson Insights</a>
        </li>
      </ul>
    </div>
  </>
);
