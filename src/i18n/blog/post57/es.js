import React from "react";

export const title = "¿Un 20 % para las destrezas prácticas en ciencias?";
export const description =
  "Ofqual propone dar más peso a las destrezas prácticas en los GCSE de ciencias. Pruebe una valoración virtual y pida a su clase que explique un error.";
export const keywords = [
  "GCSE de ciencias",
  "propuesta de Ofqual",
  "destrezas prácticas",
  "punto final de una valoración",
  "laboratorio virtual de química"
];

export const content = (
  <>
    <p>
      «Lo añadiría gota a gota para que el resultado fuera más exacto».
    </p>
    <p>
      ¿Qué puntuación daría a esa respuesta? El estudiante recuerda la instrucción. Cuesta más saber si entiende qué ocurre en el matraz cuando no la sigue.
    </p>

    <h2>¿Qué cambiaría con la propuesta de Ofqual?</h2>
    <p>
      El 30 de noviembre de 2026, <a href="https://www.gov.uk/government/consultations/changes-to-gcses-from-2029/part-2-subject-specific-proposals">Ofqual, el organismo regulador de los exámenes en Inglaterra, propuso elevar del 15 % al 20 %</a> la proporción mínima de puntos que evalúan destrezas prácticas en los GCSE de ciencias combinadas y en los de biología, química y física por separado. Los puntos seguirían obteniéndose al contestar preguntas de examen. Además de observar cómo el alumno maneja una bureta, habría que ayudarle a explicar sus decisiones por escrito.
    </p>
    <p>
      La <a href="https://www.gov.uk/government/consultations/changes-to-gcses-from-2029">consulta termina el 8 de febrero de 2027</a>. El primer grupo empezaría los nuevos cursos en septiembre de 2029 y se examinaría en 2031. El alumnado actual mantiene el programa vigente.
    </p>
    <p>
      Hay motivos para probar hoy mismo una actividad breve de escritura. En la <a href="https://www.rsc.org/policy-and-campaigning/education/the-science-teaching-survey/2026/the-frequency-of-hands-on-practical-work-is-declining">encuesta de 2026 de la Royal Society of Chemistry</a>, el porcentaje de participantes que indicaron que hacían prácticas cada semana bajó respecto a 2025 en todas las franjas de edad del alumnado. Si escasea el tiempo de laboratorio, aprovechemos el error mientras la clase aún recuerda cómo se produjo.
    </p>

    <h2>Una razón para ir más despacio</h2>
    <p>
      Antes de mostrar el dibujo, explique que en el primer ensayo se gastaron unos 24,4 mL de base. ¿A partir de qué volumen pasarían de añadir porciones de 1 mL a añadir gotas sueltas? Pida a cada estudiante que anote su predicción.
    </p>
    <ol>
      <li><strong>Primer intento.</strong> Añadan 1,00 mL cada vez. A los 24,00 mL la disolución sigue incolora. Con la siguiente adición pasa a rosa intenso. ¿Qué valores intermedios han podido observar?</li>
      <li><strong>Segundo intento.</strong> Vuelvan a los 24,00 mL sobre el papel. Sumen 0,05 mL por gota. ¿Cuántas gotas hacen falta para alcanzar el primer rosa pálido persistente del dibujo?</li>
    </ol>

    <img
      src="/images/titration-endpoint.svg"
      alt="Tres matraces del modelo con disolución incolora a 24,00 mL, rosa pálido a 24,35 mL y rosa intenso a 25,00 mL"
    />
    <p>
      En el segundo ensayo se alcanza el punto final a los 24,35 mL. ¿Cuánto se pasaron en el primero? La diferencia de 0,65 mL permite precisar tanto la magnitud como el sentido del error.
    </p>
    <p>
      Prueben después la <a href="/es/students/titration/">valoración en 3D</a>. Esta vez la bureta contiene ácido. Antes de abrir la llave, pida a la clase que prediga el cambio de color. ¿Podrán agitar el matraz y parar justo cuando desaparezca el rosa?
    </p>

    <h2>Una pregunta para la pizarra</h2>
    <blockquote>Una alumna anota 25,00 mL porque le resulta más fácil ver el rosa intenso. Explica cómo afecta esa decisión al volumen registrado y propone un cambio en el método para evitar el error.</blockquote>
    <p>
      Para este ejercicio, dé un punto por explicar que se siguió añadiendo base después del primer cambio de color persistente y por eso el volumen anotado es demasiado alto. Dé otro por una mejora que corrija ese error, como añadir la base gota a gota cerca del punto final y agitar tras cada gota para comprobar el color. «Ser más preciso» deja al siguiente grupo sin saber qué hacer.
    </p>

    <h2><a href="/es/practical-skills-assessment/#compare-attempts">¿Qué intento merece puntos?</a></h2>
    <p>Dos estudiantes anotan 24,8 mL. Evalúa las últimas gotas y pide una explicación de cuándo cerrar la llave.</p>

    <h2>De vuelta al laboratorio</h2>
    <p>
      Reserve tiempo para la práctica presencial. Manejar una llave real, agitar el matraz y apreciar un tono tenue requiere práctica. El modelo sirve para ensayar cuándo ir más despacio.
    </p>
    <p>
      Después, <a href="/es/practical-skills-assessment/#compare-attempts">compare dos intentos</a> en el ejemplo para docentes. Ambos estudiantes anotan el mismo volumen. Tape las notas sugeridas y pregunte qué observación les convencería de que cada estudiante paró a tiempo. La <a href="/es/gcse-required-practicals/">guía de prácticas obligatorias de GCSE</a> ofrece ideas para combinar esta conversación con el trabajo de laboratorio.
    </p>
  </>
);
