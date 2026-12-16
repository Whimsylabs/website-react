// Spanish - Post 16: Why Other Virtual Labs Fail
import React from "react";

export const title = "Qué cambia un motor físico en el laboratorio virtual";
export const description = "Dos alumnos anotan el mismo volumen. Compara los pasos que siguieron, revisa el cambio de color y decide qué preguntar a cada uno en el laboratorio virtual.";
export const keywords = [
  "limitaciones de laboratorios virtuales",
  "simulación con motor de física",
  "datos emergentes vs datos predefinidos",
  "laboratorio sintético de alta fidelidad",
  "brecha de habilidades STEM",
  "tecnología de aprendizaje activo"
];

export const content = (
  <div>
    <figure className="blog-image">
      <img
        src="/images/whimsylabssquare.jpg"
        alt="Laboratorio virtual de WhimsyLabs mostrando un microscopio, medidor de pH, bomba de pipeta, balanza con riñón y vaso de precipitados calentándose sobre un mechero Bunsen mientras WhimsyCat observa desde arriba"
        style={{ width: '100%', maxWidth: '600px', margin: '0 auto 1.5rem', display: 'block', borderRadius: '8px' }}
      />
      <figcaption style={{ textAlign: 'center', fontStyle: 'italic', color: '#666', marginBottom: '1.5rem' }}>
        Entorno de laboratorio virtual impulsado por física de WhimsyLabs
      </figcaption>
    </figure>

    <p>Dos alumnos anotan 24,8 mL en una valoración. Un matraz queda rosa pálido y otro rosa intenso. ¿Qué momento de cada intento querrías revisar antes de poner la nota?</p>

    <h2>Decide qué debe controlar el alumnado</h2>

    <p>Una demostración permite enseñar la escala de la bureta. Para practicar, el alumnado necesita decidir cuándo reducir el caudal y cuándo parar. Elige qué decisiones ensayar y qué destrezas observar en el laboratorio físico (<a
        href="https://pubs.acs.org/doi/10.1021/acs.jchemed.2c00710"
        target="_blank"
        rel="noopener noreferrer"
      >
        Accettone et al., 2023
      </a>).</p>

    <p>En el entorno libre de WhimsyLabs, la simulación responde a las acciones del alumnado. Pregunta qué ocurrirá si dejan el grifo abierto cuando el indicador empiece a cambiar de color. Deja que lo prueben y comparen el resultado con su predicción.</p>

    <h2>Repite el ensayo con la misma muestra</h2>

    <p>Mantén constantes la muestra de ácido y la concentración de la base. Cerca del punto final, añade varias gotas juntas. En el segundo intento, añade una a una y agita entre gotas. Revisa cuándo cambió el color. ¿Qué pudo observar cada alumno? Una acción concreta permite orientar los comentarios (<a
        href="https://link.springer.com/article/10.3758/s13423-012-0333-8"
        target="_blank"
        rel="noopener noreferrer"
      >
        Sigrist et al., 2013
      </a>).</p>

    <p>Después, modifica la concentración de la muestra con los controles del docente. ¿Qué comparaciones siguen siendo válidas si cambian las condiciones iniciales?</p>

    <h2>Formula una pregunta sobre lo ocurrido</h2>

    <p>«Cerraste el grifo antes de agitar. ¿Cómo comprobarías si bastaba la gota anterior?» Una buena respuesta describe la observación, propone un cambio y explica cómo evaluarlo.</p>

    <p>Una explicación genérica de la valoración deja parte de la pregunta sin responder. El registro facilita el diálogo con el alumno. Por sí solo no demuestra la autoría de la respuesta ni descarta ayuda externa.</p>

    <h2>Vuelve al laboratorio</h2>

    <p>Pide al alumnado que elija un cambio y repita el ensayo (<a
        href="https://www.tandfonline.com/doi/abs/10.1080/23735082.2015.1002195"
        target="_blank"
        rel="noopener noreferrer"
      >
        Kapur, 2015
      </a>). En el laboratorio físico, observa si puede manejar el grifo, agitar el matraz y reconocer el punto final de forma autónoma.</p>
    <h2>Artículos Relacionados</h2>
    <ul>
      <li>
        <a href="/es/blog/physicality-in-virtual-labs/">
          La Importancia de la Fisicalidad en los Laboratorios Virtuales: Un Paso Más
          Allá de las Simulaciones Tradicionales
        </a>
      </li>
      <li>
        <a href="/es/blog/science-real-time-physics-simulations-virtual-labs/">
          La Ciencia Detrás de las Simulaciones de Física en Tiempo Real en Laboratorios
          Virtuales
        </a>
      </li>
      <li>
        <a href="/es/blog/sandbox-learning-revolution-stem-education/">
          La Revolución del Aprendizaje Sandbox: Por Qué la Libertad de Fracasar es
          Esencial para la Educación STEM
        </a>
      </li>
    </ul>

    <div className="references-section">
      <h3>Referencias</h3>
      <ul className="references-list">
        <li key="ref-1">
          Accettone, S. L., DeFrancesco, C., King, C. A., & Lariviere, M. K.
          (2023). Laboratory Skills Assignments as a Teaching Tool to Develop
          Undergraduate Chemistry Students' Conceptual Understanding of
          Practical Laboratory Skills.{" "}
          <em>Journal of Chemical Education, 100</em>
          (3), 1138-1148.
        </li>
        <li key="ref-2">
          Holmes, N. G., Wieman, C. E., & Bonn, D. A. (2015). Teaching critical
          thinking.{" "}
          <em>Proceedings of the National Academy of Sciences, 112</em>
          (36), 11199–11204.
        </li>
        <li key="ref-3">
          Kapur, M. (2015). Learning from productive failure.{" "}
          <em>Learning: Research and Practice, 1</em>(1), 51-65.
        </li>
        <li key="ref-4">
          Sigrist, R., Rauter, G., Riener, R., & Wolf, P. (2013). Augmented
          visual, auditory, haptic, and multimodal feedback in motor learning: A
          review. <em>Psychonomic Bulletin & Review, 20</em>, 21-53.
        </li>
      </ul>
    </div>
  </div>
);
