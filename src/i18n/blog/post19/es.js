// Spanish - Post 19: OECD AI Learning Paradox
import React from "react";

export const title = "¿Qué hace el alumnado cuando la IA deja de dar pistas?";
export const description = "Un estudio de matemáticas separó la práctica con IA del trabajo autónomo. Comprueba en ciencias cómo realiza el alumnado una valoración sin pistas.";
export const keywords = [
  "OCDE educación IA",
  "paradoja de aprendizaje IA",
  "dominio falso",
  "laboratorio virtual",
  "aprendizaje práctico",
  "educación STEM",
  "IA en escuelas",
  "habilidades cognitivas",
  "educación científica"
];

export const content = (
  <div>
    <figure className="blog-image">
      <img
        src="https://res.cloudinary.com/dgrrhld5t/image/upload/v1770038801/lab_wide_senxx0.png"
        alt="Estudiantes participando en aprendizaje práctico en laboratorio virtual"
        style={{ width: '100%', maxWidth: '700px', margin: '0 auto 1.5rem', display: 'block', borderRadius: '8px' }}
      />
      <figcaption style={{ textAlign: 'center', fontStyle: 'italic', color: '#666', marginBottom: '1.5rem' }}>
        El aprendizaje práctico desarrolla habilidades que perduran más allá del asistente de IA
      </figcaption>
    </figure>

    <p>Si alguien resuelve un problema con una pista, ¿qué ocurrirá cuando lo intente a solas? El informe <a href="https://www.oecd.org/en/publications/oecd-digital-education-outlook-2026_062a7394-en.html" target="_blank" rel="noopener noreferrer">
        <em>Perspectivas de la Educación Digital de la OCDE 2026</em>
      </a> de la OCDE analiza la diferencia entre la práctica guiada y la evaluación individual.</p>

    <h2>Dos tipos de apoyo</h2>

    <p>En <a href="https://www.pnas.org/doi/10.1073/pnas.2422633122" target="_blank" rel="noopener noreferrer">un estudio de Bastani y su equipo</a>, estudiantes de secundaria de Turquía practicaron matemáticas en tres grupos.</p>
    <ul>
      <li><strong>IA basada en respuestas:</strong> Un chatbot que proporciona soluciones directas a los problemas</li>
      <li><strong>IA estilo tutor:</strong> Un chatbot que ofrece pistas paso a paso en lugar de respuestas</li>
      <li><strong>Grupo de control:</strong> Métodos de estudio tradicionales sin IA</li>
    </ul>
    <p>En los ejercicios de práctica, GPT Base superó al grupo de control en un 48 % y GPT Tutor en un 127 %.</p>

    <p>En el examen posterior sin IA, GPT Base obtuvo un 17 % menos que el grupo de control. No hubo una diferencia estadísticamente significativa entre GPT Tutor y el grupo de control.</p>

    <h2>¿Qué evaluarías en ciencias?</h2>

    <p>El estudio trataba de matemáticas. Un departamento de ciencias puede comprobar si, tras ensayar una valoración con ayuda, el alumnado reconoce el punto final de forma autónoma.</p>
    <h2>Por Qué el Esfuerzo Importa en la Educación Científica</h2>
    <p>
      Considera lo que sucede cuando un estudiante aprende a hacer una titulación en un laboratorio de química. Se pasan del punto final. La solución se vuelve demasiado rosa. Tienen que empezar de nuevo.
    </p>
    <p>
      Ese fracaso es el aprendizaje.
    </p>
    <p>
      La coordinación manual cuidadosa requerida para controlar una bureta. La atención visual necesaria para detectar el cambio de color. La memoria procedimental construida a través de la repetición. Nada de esto se puede adquirir leyendo la explicación de una IA sobre cómo funciona la titulación.
    </p>
    <p>
      El informe de la OCDE incluye una línea que podría servir como manifiesto para la educación científica práctica:
    </p>
    <blockquote style={{ borderLeft: '4px solid #dabeff', paddingLeft: '1rem', margin: '1.5rem 0', fontStyle: 'italic' }}>
      "La lucha, la confusión y el progreso lento no son defectos en la educación. Son el objetivo."
    </blockquote>

    <h2>Prueba dos veces la misma práctica</h2>

    <p>En WhimsyLabs puedes elegir una práctica del currículo o adaptarla. WhimsyCat puede orientar al alumnado según sus acciones. No hay un chat abierto.</p>

    <p>Pide que repitan la tarea sin ayuda y revisad las últimas gotas. ¿Qué material eligieron? ¿Cuándo redujeron el caudal? ¿Qué vieron al agitar?</p>

    <h2>Evalúa el método</h2>

    <p>El docente puede variar la concentración de la muestra. Una pregunta se basa en las acciones de cada estudiante. Una respuesta genérica puede omitir una observación clave, aunque sigue siendo posible pedir ayuda externa.</p>

    <p>Contrasta la nota propuesta con tus criterios. Ante la duda, pide que repitan el paso. El docente decide la nota.</p>
    <h2>La Diferencia Entre Asistencia y Reemplazo</h2>
    <p>
      No toda la IA educativa es problemática. La propia investigación de la OCDE muestra que la tutoría con IA bien diseñada, que proporciona pistas en lugar de respuestas, puede ser genuinamente beneficiosa. La distinción clave es si la tecnología <em>asiste</em> el trabajo cognitivo o lo <em>reemplaza</em>.
    </p>
    <p>
      Pide al alumnado que explique su siguiente decisión antes de recibir otra pista. ¿Qué resultado le haría cambiar de opinión?
    </p>

    <h2>Qué Deben Preguntar las Escuelas Antes de Adoptar Herramientas de IA</h2>
    <p>
      El informe de la OCDE plantea preguntas importantes para cualquier escuela que considere herramientas de aprendizaje mejoradas con IA:
    </p>
    <ol>
      <li><strong>¿Esta herramienta requiere que los estudiantes piensen, o piensa por ellos?</strong></li>
      <li><strong>¿Qué pasa con los resultados de aprendizaje cuando se retira la herramienta?</strong></li>
      <li><strong>¿Esto desarrolla habilidades que se transfieren a contextos del mundo real?</strong></li>
      <li><strong>¿Hay esfuerzo productivo, o solo respuestas pulidas?</strong></li>
    </ol>
    <p>
      Una demostración puede presentar el método. Después, pide que elijan los materiales y justifiquen su elección.
    </p>

    <h2>Preparando a los Estudiantes para un Mundo con IA</h2>
    <p>
      Aquí está la ironía: los estudiantes necesitarán trabajar junto a la IA a lo largo de sus carreras. Pero para usar la IA de manera efectiva, necesitan la comprensión fundamental para evaluar los resultados de la IA, reconocer errores y saber cuándo se requiere el juicio humano.
    </p>
    <p>
      No puedes evaluar críticamente el análisis químico de una IA si nunca has desarrollado tu propia comprensión de la química a través de la práctica práctica. La OCDE llama a esto la necesidad de "habilidades híbridas humano-IA": saber cuándo usar la IA y cuándo alejarse.
    </p>
    <p>Pide a la clase que explique una decisión autónoma. Observa ese mismo paso en la siguiente práctica presencial.</p>
    <p>
      ¿Listo para ver laboratorios virtuales que desarrollan habilidades reales? <a href="/es/contact/">Contáctanos</a> para experimentar la diferencia de WhimsyLabs.
    </p>

    <hr style={{ margin: '2rem 0', border: 'none', borderTop: '1px solid #ddd' }} />
    <p style={{ fontSize: '0.9rem', color: '#666' }}>
      <strong>Fuentes:</strong>
    </p>
    <ul style={{ fontSize: '0.9rem', color: '#666' }}>
      <li>
        <a href="https://www.oecd.org/en/publications/oecd-digital-education-outlook-2026_062a7394-en.html" target="_blank" rel="noopener noreferrer">
          Perspectivas de la Educación Digital de la OCDE 2026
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
