import { labFigure } from '../../labFigure';
import React from "react";
export const title = "Cómo evaluar las prácticas cuando el alumnado usa IA";
export const description = "La encuesta HEPI de 2026 estudió el uso de IA entre universitarios británicos. Una repetición y una pregunta ayudan a evaluar la técnica de laboratorio.";
export const keywords = [
  "IA en educación",
  "uso de IA por estudiantes",
  "crisis de evaluación",
  "evaluación basada en procesos",
  "evaluación de prácticas",
  "evaluación laboratorio virtual",
  "encuesta HEPI IA 2026",
  "fallos detección IA"
];
export const content = (
  <>
    <p>En la encuesta HEPI de 2026, el 94 % de los universitarios británicos encuestados declaró usar IA generativa en trabajos evaluados (<a
        href="https://www.hepi.ac.uk/reports/student-generative-ai-survey-2026/"
        target="_blank"
        rel="noopener noreferrer"
      >
        HEPI, 2026
      </a>). La cifra abarca distintos usos.</p>

    <h2>¿Qué muestra realmente la encuesta HEPI?</h2>

    <p>
      El informe HEPI, realizado por Savanta en diciembre de 2025 con 1.054 estudiantes universitarios a tiempo completo en el Reino Unido, revela una imagen más matizada de lo que sugiere el titular. Sí, el 94% usa IA para ayudar con trabajos evaluados. Pero "ayudar" cubre un amplio espectro: resumir lecturas densas, generar borradores de esquemas, explicar conceptos difíciles y revisar gramática. Solo el 12% reporta incluir directamente texto generado por IA en sus entregas, frente al 8% del año anterior.
    </p>

    <p>
      Las respuestas cualitativas son particularmente reveladoras. Un estudiante explicó que "las herramientas de IA me permitieron resumir rápidamente lecturas densas y generar borradores o esquemas para tareas, ahorrando horas de trabajo tedioso y permitiéndome enfocarme en el análisis crítico y una comprensión más profunda." Otro admitió simplemente: "No estoy usando mi cerebro en absoluto." Los autores de HEPI notan el contraste llamativo: "Hay una diferencia entre un estudiante que utiliza la IA para avanzar en su aprendizaje y un estudiante que externaliza su aprendizaje a la IA."
    </p>

    <p>
      Esta distinción importa. El primer estudiante está usando la IA como andamiaje cognitivo, liberando recursos mentales para el pensamiento de orden superior. El segundo está experimentando lo que la OCDE llama "descarga cognitiva", dejando que la IA haga el pensamiento y perdiendo la lucha necesaria para el aprendizaje genuino. Ambos comportamientos se registran como "uso de IA", pero sus implicaciones educativas son opuestas.
    </p>

    <h2>Por qué la detección no puede resolver este problema</h2>

    <p>
      La respuesta instintiva al aumento del uso de IA es mejorar la detección. Si los estudiantes están usando IA inapropiadamente, atrápelos. Pero este enfoque ha fallado, está fallando y continuará fallando por razones que ahora están bien documentadas.
    </p>

    <p>
      Análisis independientes han encontrado que las herramientas de detección de IA producen tasas de falsos positivos entre el 5% y el 20%, lo que significa que el trabajo genuino de estudiantes es rutinariamente marcado como generado por máquina (
      <a
        href="https://nmllplaw.com/blog/when-ai-gets-you-accused-what-to-do-if-your-school-says-you-used-chatgpt/"
        target="_blank"
        rel="noopener noreferrer"
      >
        Nesenoff &amp; Miltenberg, 2025
      </a>
      ). Las consecuencias no son abstractas. En 2024, la Australian Catholic University acusó falsamente a aproximadamente 1.500 estudiantes basándose en el detector de IA de Turnitin. Los estudiantes perdieron puestos de enfermería para graduados. Los expedientes fueron marcados como "resultados retenidos" durante meses. Algunos fueron obligados a entregar todo su historial de navegación de internet para probar su inocencia.
    </p>

    <p>
      Estas herramientas son particularmente poco confiables para hablantes no nativos de inglés y estudiantes neurodivergentes, cuyos patrones de escritura pueden diferir naturalmente de lo que los algoritmos esperan que parezca "escritura humana". Un estudiante de la Yale School of Management demandó en 2025 alegando suspensión injusta después de que GPTZero marcara su examen, citando discriminación contra hablantes no nativos de inglés. La carrera armamentista de detección no solo es ineficaz; daña activamente a los estudiantes que dice proteger.
    </p>

    <p>
      Incluso cuando la detección funciona, solo aborda el síntoma. Un estudiante que evade exitosamente la detección aún no ha aprendido nada de la tarea. Un estudiante que es atrapado ha sido castigado, pero la estructura de incentivos subyacente permanece sin cambios. Mientras evaluemos resultados que la IA puede producir, incentivamos a los estudiantes a usar IA para producirlos. La detección trata el comportamiento como un fracaso moral cuando en realidad es una respuesta racional a incentivos mal alineados.
    </p>

    {labFigure('record', 'es')}

    <h2>El verdadero problema: Evaluar resultados que ya no requieren pensamiento humano</h2>

    <p>
      El ensayo tradicional, el informe de laboratorio, el conjunto de problemas: estos formatos de evaluación evolucionaron cuando producirlos requería un esfuerzo cognitivo sostenido. Si querías un argumento bien estructurado sobre la fotosíntesis, tenías que entender la fotosíntesis. Si querías un análisis coherente de resultados de titulación, tenías que realizar la titulación y pensar en los datos. El resultado servía como evidencia razonable del proceso.
    </p>

    <p>
      Esa correlación se ha roto. Un estudiante ahora puede pedir a una IA que genere un ensayo sofisticado, completo con citas, en menos de un minuto. Pueden solicitar un informe de laboratorio con observaciones plausibles, análisis de errores apropiado y conclusiones bien razonadas sin tocar ningún equipo. El resultado parece correcto porque la IA puede sintetizar cómo se ven los resultados correctos. Pero el estudiante no ha desarrollado ninguna de las habilidades que la tarea estaba diseñada para enseñar.
    </p>

    <p>
      Este no es un problema nuevo. Los estudiantes siempre han encontrado formas de acortar las evaluaciones: copiar de años anteriores, dividir el trabajo entre grupos de estudio, comprar ensayos en línea. La IA simplemente ha democratizado el atajo, haciéndolo accesible para todos en lugar de solo para aquellos con recursos o conexiones. La escala ha cambiado, pero el problema subyacente, que evaluamos resultados desconectados del proceso, ha existido por décadas.
    </p>

    <h2>¿Qué demuestra la técnica empleada?</h2>

    <p>Un informe puede describir una valoración perfecta. Para observar cómo se reconoció el punto final, revisa las últimas gotas y comenta cómo evaluar el proceso (<a
        href="https://www.oecd.org/en/publications/oecd-digital-education-outlook-2026_062a7394-en.html"
        target="_blank"
        rel="noopener noreferrer"
      >
        OCDE, 2026
      </a>).</p>
    <h2>Cómo los laboratorios virtuales hacen posible la evaluación de procesos</h2>

    <p>En WhimsyLabs el docente puede reproducir la práctica, comprobar el material elegido y comparar la secuencia de acciones con sus criterios.</p>

    <p>Dos estudiantes anotan el mismo volumen. Uno agitó tras cada gota. Otro cerró el grifo antes de mezclar. Pregunta qué observaron y qué repetirían.</p>

    <p>Una pregunta de reflexión parte de las acciones de cada estudiante. Contrasta la nota propuesta con su explicación. El docente decide la nota final.</p>
    {labFigure('replay', 'es')}

    <h2>La crisis de evaluación también es una oportunidad</h2>

    <p>
      La encuesta HEPI revela algo que debería preocupar a todo educador: casi dos tercios de los estudiantes (65%) dicen que la evaluación ha cambiado significativamente en respuesta a la IA, y muchos articulan ansiedad sobre falsas acusaciones de mala conducta. Los estudiantes viven en un ambiente de vigilancia donde su trabajo auténtico podría ser marcado como fraudulento, mientras que el trabajo asistido por IA podría pasar desapercibido. Los incentivos son perversos.
    </p>

    <p>
      Pero la misma encuesta muestra un camino hacia adelante. Los estudiantes ven abrumadoramente las habilidades de IA como esenciales, con el 68% creyendo que estas capacidades son necesarias para prosperar en el mundo actual. No están tratando de hacer trampa. Están tratando de desarrollar habilidades que perciben correctamente como importantes. El problema es que las estructuras de evaluación actuales los obligan a elegir entre desarrollar alfabetización en IA y demostrar conocimiento de la materia, cuando ambos deberían ser posibles simultáneamente.
    </p>

    <p>
      La evaluación orientada a procesos resuelve esta tensión. Cuando evaluamos cómo piensan los estudiantes en lugar de lo que producen, la IA se convierte en una herramienta en lugar de una amenaza. Los estudiantes pueden usar IA para resumir lecturas, generar borradores de esquemas o verificar su razonamiento, mientras siguen siendo evaluados por el trabajo cognitivo que importa: formar hipótesis, interpretar datos, adaptarse a resultados inesperados y desarrollar habilidades de laboratorio físicas que ninguna IA puede replicar.
    </p>

    <h2>Qué significa esto para la educación científica</h2>

    <p>La repetición muestra la actividad en la simulación. No acredita la autoría ni descarta ayuda externa. Para evaluar la técnica física, observa también al estudiante en el laboratorio.</p>

    <p>
      Los autores de HEPI concluyen que "las instituciones tienen un papel crucial en asegurar que la IA mejore el aprendizaje en lugar de disminuirlo." Recomiendan inducción estructurada de IA, cambios curriculares para enseñar habilidades de IA explícitamente y orientación clara específica de evaluación. Todo esto es importante. Pero el cambio más fundamental requerido es repensar qué evaluamos en primer lugar.
    </p>

    <p>
      Tras la clase, compara varios informes con sus registros. ¿Qué decisiones habrían pasado inadvertidas si solo hubieras leído los informes?
    </p>

    <>
      <h2>Artículos relacionados</h2>
      <ul>
        <li>
          <a href="/es/blog/oecd-process-oriented-assessment-validation/">
            La OCDE dice: Evalúa el proceso, no el producto
          </a>
        </li>
        <li>
          <a href="/es/blog/ai-text-grading-fails-process-assessment-works/">
            Por qué falla la calificación de texto por IA y funciona la evaluación de procesos
          </a>
        </li>
        <li>
          <a href="/es/blog/process-based-lab-assessment-future/">
            Calificar el proceso, no la respuesta: El futuro de la evaluación de laboratorio
          </a>
        </li>
        <li>
          <a href="/es/blog/ai-assessment-crisis-solution/">
            IA y la crisis de evaluación: Una solución práctica
          </a>
        </li>
      </ul>
    </>

    <div className="references-section">
      <h3>Referencias</h3>
      <ul className="references-list">
        <li key="ref-1">
          Higher Education Policy Institute (HEPI). (2026). Student Generative AI Survey 2026. HEPI Report 199.{" "}
          <a href="https://www.hepi.ac.uk/reports/student-generative-ai-survey-2026/" target="_blank" rel="noopener noreferrer">
            https://www.hepi.ac.uk/reports/student-generative-ai-survey-2026/
          </a>
        </li>
        <li key="ref-2">
          Nesenoff &amp; Miltenberg LLP. (2025). When AI Gets You Accused: What to Do if Your School Says You Used ChatGPT.{" "}
          <a href="https://nmllplaw.com/blog/when-ai-gets-you-accused-what-to-do-if-your-school-says-you-used-chatgpt/" target="_blank" rel="noopener noreferrer">
            https://nmllplaw.com/blog/when-ai-gets-you-accused-what-to-do-if-your-school-says-you-used-chatgpt/
          </a>
        </li>
        <li key="ref-3">
          OCDE. (2026). OECD Digital Education Outlook 2026: Exploring Effective Uses of Generative AI in Education. OECD Publishing.{" "}
          <a href="https://www.oecd.org/en/publications/oecd-digital-education-outlook-2026_062a7394-en.html" target="_blank" rel="noopener noreferrer">
            https://www.oecd.org/en/publications/oecd-digital-education-outlook-2026_062a7394-en.html
          </a>
        </li>
      </ul>
    </div>
  </>
);
