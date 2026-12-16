import React from "react";

export const title = "Cómo presupuestar una prueba de laboratorio escolar";
export const description = "Calcula el coste de una práctica, compara el presupuesto del centro con las subvenciones y decide qué datos justificarían una licencia de laboratorio virtual.";
export const keywords = [
  "financiación de educación científica",
  "subvenciones escolares",
  "tecnología educativa accesible",
  "EdTech premium",
  "subvenciones WhimsyLabs",
  "equidad educativa"
];

export const content = (
  <>
    <figure className="blog-image">
      <img
        src="/images/kids_judge_bett.png"
        alt="Estudiantes de diversas escuelas usando el laboratorio virtual de ciencias WhimsyLabs"
        style={{ width: '100%', maxWidth: '700px', margin: '0 auto 1.5rem', display: 'block', borderRadius: '8px' }}
      />
      <figcaption style={{ textAlign: 'center', fontStyle: 'italic', color: '#666', marginBottom: '1.5rem' }}>
        Tecnología educativa científica premium, accesible a través de financiación por subvenciones
      </figcaption>
    </figure>

    <p>¿Qué ayudaría al alumnado a practicar una valoración antes de entrar en el laboratorio? Compara la compra de buretas, una sesión adicional y el ensayo virtual. Identifica a quienes tienen menos oportunidades de practicar. Consulta <a href="https://www.nfer.ac.uk/publications/science-education-2019/" target="_blank" rel="noopener noreferrer">el informe del NFER</a>.</p>

    <h2>Calcula el coste de una clase</h2>

    <p>Prueba la actividad con un grupo. Reserva ordenadores en el centro para quienes no tengan acceso en casa. Anota el tiempo de preparación del técnico y el de revisión del docente. Pregunta si se podría repetir la clase el próximo trimestre (<a href="https://doi.org/10.1007/s10956-020-09862-4" target="_blank" rel="noopener noreferrer">estudio sobre tecnología educativa</a>).</p>

    <p>Pide un presupuesto para el grupo. Todos los planes de WhimsyLabs incluyen ordenador y realidad virtual en el aula. Ya se pueden hacer tareas en ordenador. Incluye por separado visores, limpieza, almacenamiento, personal, renovaciones y soporte.</p>

    <h2>Comprueba la partida adecuada</h2>

    <p>Consulta al responsable del presupuesto sobre una licencia de centro. Las subvenciones para proyectos tienen sus propias reglas. Describe la investigación y comprueba cada gasto antes de presentar la solicitud.</p>

    <p>Las <a href="/blog/royal-society-partnership-grants-vr-science-labs/">Ayudas de la Royal Society para centros en 2027</a> apoyan investigaciones con profesionales STEM. El centro no puede usar esta ayuda para adquirir productos de su socio STEM. Consulta las bases antes de incluir software o elegir socio.</p>

    <h2>¿Qué justificaría una licencia?</h2>

    <p>Usa la misma muestra de ácido en dos ensayos. Pide que reduzcan el caudal cerca del punto final y expliquen por qué pararon. En WhimsyLabs, revisad la repetición y comparad la nota propuesta con vuestros criterios.</p>

    <p>En el laboratorio físico, ¿pueden controlar el grifo y reconocer el cambio de color sin ayuda? Consulta <a href="https://doi.org/10.1103/PhysRevSTPER.6.020108" target="_blank" rel="noopener noreferrer">el estudio sobre simulaciones</a> como referencia y documenta lo observado en clase, quién necesitó ayuda y qué cambiarías.</p>

    <h2>Acuerda cuándo decidir</h2>

    <p>Revisa el servicio con el responsable de protección de datos antes de empezar. Acordad qué pruebas revisar y quién decide la renovación. Si la subvención dura un año, ¿cuánto costará repetir la clase?</p>

    <p>Consulta las fechas y exclusiones en <a href="/es/grants/">la guía de financiación escolar</a>. Pide al organismo financiador que confirme por escrito los gastos dudosos.</p>

    <div className="references-section">
      <h3>Referencias</h3>
      <ul className="references-list">
        <li key="ref-1">
          Finkelstein, N. D., Adams, W. K., Keller, C. J., Kohl, P. B., Perkins, K. K., Podolefsky, N. S., & Reid, S. (2010). When learning about the real world is better done virtually: A study of substituting computer simulations for laboratory equipment.
          <em> Physical Review Special Topics - Physics Education Research</em>, 6(1), 020108.
          <a href="https://doi.org/10.1103/PhysRevSTPER.6.020108" target="_blank" rel="noopener noreferrer"> https://doi.org/10.1103/PhysRevSTPER.6.020108</a>
        </li>
        <li key="ref-2">
          National Foundation for Educational Research. (2019). Science Education in Schools.
          <a href="https://www.nfer.ac.uk/publications/science-education-2019/" target="_blank" rel="noopener noreferrer"> https://www.nfer.ac.uk/publications/science-education-2019/</a>
        </li>
        <li key="ref-3">
          Srisawasdi, N., & Panjaburee, P. (2020). Implementation of Game-transformed Inquiry-based Learning to Promote the Understanding of and Motivation to Learn Chemistry.
          <em> Journal of Science Education and Technology</em>, 29, 152-164.
          <a href="https://doi.org/10.1007/s10956-020-09862-4" target="_blank" rel="noopener noreferrer"> https://doi.org/10.1007/s10956-020-09862-4</a>
        </li>
      </ul>
    </div>

    <h2>Lecturas adicionales</h2>
    <ul>
      <li><a href="/blog/royal-society-partnership-grants-vr-science-labs/">Ayudas de la Royal Society para centros en 2027</a></li>
      <li><a href="/es/blog/virtual-labs-vs-physical-labs-cost-benefit-analysis/">Laboratorios virtuales vs laboratorios físicos: La comparación real de costos</a></li>
      <li><a href="/es/blog/whimsycat-ai-tutor-transforming-science-education/">Conoce a WhimsyCat: El tutor de IA que realmente entiende la ciencia</a></li>
      <li><a href="/es/blog/edtech-vendor-security-questions-powerschool/">10 preguntas que debes hacer a los proveedores de EdTech sobre seguridad de datos</a></li>
    </ul>
  </>
);
