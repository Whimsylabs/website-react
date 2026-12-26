import { labFigure } from '../../labFigure';
import React from "react";
export const title = "Ciencias del IB: la simulación en la investigación científica";
export const description =
  "El IB permite explícitamente la simulación y la modelización en la investigación científica. Cómo aprovecharla bien y dónde sigue siendo imprescindible el laboratorio real.";
export const keywords = [
  "ciencias Programa del Diploma",
  "investigación científica evaluación interna",
  "evaluación interna IB simulación",
  "Grupo 4 IB",
  "ciencias IB en línea",
  "EI química IB",
  "EI biología IB",
  "laboratorios virtuales Bachillerato Internacional"
];
export const content = (
  <>
    <p>
      Entre las grandes titulaciones de ciencias, el Programa del Diploma del IB es excepcionalmente explícito respecto a la simulación. La investigación científica, la única evaluación interna que aporta el 20% de la calificación de la asignatura en Biología, Química y Física, permite que el alumnado base su trabajo en la práctica de laboratorio, en bases de datos, en la modelización o la simulación, o en una combinación de estos enfoques (
      <a
        href="https://www.ibo.org/programmes/diploma-programme/curriculum/sciences/"
        target="_blank"
        rel="noopener noreferrer"
      >
        IBO
      </a>
      ).
    </p>

    <p>
      Es una posición sustancialmente distinta de la que adoptan la mayoría de los programas británicos, y conviene entenderla con precisión, porque los centros con laboratorios suelen pasarla por alto y los centros que carecen de ellos tienden a interpretarla en exceso.
    </p>

    <h2>¿Qué permite exactamente el IB?</h2>

    <p>
      La investigación científica es una única investigación individual, a la que se asignan diez horas, que se presenta en un máximo de 3.000 palabras, se califica sobre 24, la evalúa internamente el profesorado y se modera externamente. La metodología la elige el propio alumno, y las investigaciones basadas en simulación o en bases de datos se evalúan con los mismos criterios que las de laboratorio real.
    </p>

    <p>
      La palabra clave es <em>mismos</em>. La vía de la simulación no es una vía más fácil ni una concesión para los centros que carecen de instalaciones. La investigación sigue teniendo que mostrar una pregunta de investigación bien acotada, una metodología justificada por el alumno, datos tratados correctamente y con las incertidumbres abordadas, y un análisis que se enfrente a las limitaciones del enfoque elegido. Quien opta por la simulación hereda un conjunto específico de limitaciones que debe comentar, y los examinadores distinguen sin dificultad si ha reflexionado sobre ellas.
    </p>

    {labFigure('lamps', 'es')}

    <h2>¿Dónde destaca de verdad una EI basada en simulación?</h2>

    <p>
      Varias categorías de investigación se resuelven mejor mediante simulación que en la mesa de laboratorio de un centro, y no por razones de comodidad.
    </p>

    <p>
      <strong>Investigaciones que exigen muestras numerosas.</strong> Un alumno que estudia cómo varía la velocidad de reacción a lo largo de un intervalo de concentraciones, con repeticiones suficientes para obtener barras de error significativas, está limitado en el laboratorio real por los reactivos, el tiempo y la paciencia. Diez horas de acceso al laboratorio rara vez producen un conjunto de datos con puntos suficientes para sostener el análisis que premian los criterios.
    </p>

    <p>
      <strong>Investigaciones en un intervalo amplio de parámetros.</strong> Las investigaciones de Física sufren especialmente el problema de aparatos que funcionan bien en una década de la variable y mal fuera de ella. Una simulación permite explorar dónde se cumple una relación y dónde deja de cumplirse, lo que resulta mucho más interesante que confirmarla en el intervalo en el que siempre iba a funcionar.
    </p>

    <p>
      <strong>Investigaciones peligrosas, lentas o que requieren sustancias controladas.</strong> Un centro no puede poner en manos de un alumno de dieciséis años los reactivos ni los plazos que exigen algunas preguntas realmente interesantes. La simulación elimina la restricción sin eliminar la ciencia.
    </p>

    <p>
      <strong>Investigaciones en las que la variable de interés es el propio método.</strong> Comparar técnicas, o cuantificar cómo se propaga hasta el resultado un error de procedimiento concreto, es difícil en el laboratorio porque hay que cometer el error de forma deliberada y repetible. En una simulación gobernada por un motor de física eso es sencillo, y genera exactamente el tipo de reflexión metodológica que piden las bandas de calificación más altas.
    </p>

    <h2>¿Dónde sigue quedándose corta la simulación?</h2>

    <p>
      En dos aspectos, y los centros deberían verlos con claridad.
    </p>

    <p>
      El primero es la destreza manual. El curso de ciencias del IB en su conjunto espera que el alumnado desarrolle técnica práctica, y el Diploma prepara para unos estudios universitarios de ciencias en los que esa técnica se da por supuesta. Una EI es un único trabajo dentro de un curso de dos años; un alumno puede elaborar una excelente investigación basada en simulación y seguir necesitando horas reales de laboratorio a lo largo del resto del programa. Usar la simulación para la EI es una elección metodológica legítima, no un motivo para dejar de hacer trabajo práctico.
    </p>

    <p>
      El segundo es la calidad de la propia simulación. Una investigación construida sobre una plataforma que reproduce animaciones guionizadas tiene un problema fatal en la fase de análisis: no hay nada auténtico que analizar. Si el resultado se escribió de antemano en lugar de calcularse, no hay incertidumbre de medida que caracterizar, ni error sistemático que identificar, ni nivel de ruido, ni discusión honesta posible sobre las limitaciones del modelo. Solo se puede interrogar una simulación que esté simulando algo de verdad.
    </p>

    <p>
      Esta es la prueba práctica que conviene aplicar antes de permitir que una clase base sus EI en cualquier plataforma: <strong>¿produce la simulación datos con variación realista y puede el alumno explicar de dónde procede esa variación?</strong> Si cada ejecución devuelve el mismo número limpio, no sirve, por bien que haga todo lo demás.
    </p>

    {labFigure('record', 'es')}

    <h2>¿Y el componente colaborativo?</h2>

    <p>
      El curso de ciencias del IB incluye un proyecto colaborativo entre las asignaturas de ciencias, diseñado en torno a un problema común abordado desde distintos ángulos disciplinares. Para los centros cuyo alumnado está disperso geográficamente, como los colegios internacionales con varios campus o los centros en línea, esta es la parte logísticamente más difícil de la experiencia del Grupo 4, porque todo su sentido reside en que los alumnos trabajen juntos en algo.
    </p>

    <p>
      Un entorno simulado compartido resuelve bien esta situación, ya que alumnos de distintos países pueden trabajar sobre el mismo aparato, sobre el mismo problema y con el mismo equipamiento a disposición de todos, algo que ningún conjunto disperso de laboratorios físicos puede ofrecer.
    </p>

    <h2>¿Cómo debería usar esto un colegio IB?</h2>

    <p>
      Nuestra recomendación, con el valor que pueda tener viniendo de un proveedor con un interés evidente:
    </p>

    <ul>
      <li>
        <strong>No presente la simulación al alumnado como la opción fácil.</strong> Tiene sus propias exigencias, y quienes la eligen esperando trabajar menos entregan EI flojas.
      </li>
      <li>
        <strong>Úsela para ampliar el espacio de preguntas.</strong> El mejor argumento a favor de la simulación en la EI es que hace viables preguntas de investigación realmente más interesantes, no que ahorre dinero al centro.
      </li>
      <li>
        <strong>Enseñe las limitaciones de forma explícita.</strong> Un alumno capaz de articular qué no captura su modelo está demostrando exactamente la comprensión que premian los criterios.
      </li>
      <li>
        <strong>Conserve el laboratorio.</strong> Donde haya laboratorios, use la simulación para preparar al alumnado antes de entrar en ellos, no para sustituirlos. El{" "}
        <a href="/es/blog/flipped-practical-preloading-lab-skills/">modelo de práctica invertida</a>{" "}
        se aplica al IB tan bien como a cualquier otro contexto.
      </li>
    </ul>

    <h2>El papel de WhimsyLabs</h2>

    <p>
      WhimsyLabs funciona sobre un motor de física, que es la propiedad que importa para la EI. Los reactivos tienen concentraciones e impurezas realistas, las medidas llevan incertidumbre genuina y los resultados se calculan en lugar de escribirse de antemano, de modo que un alumno que investiga una relación obtiene una dispersión de la que debe dar cuenta, y quien introduce un error de procedimiento ve cómo se propaga. Eso da al alumnado del IB algo que analizar y algo honesto que escribir en su evaluación.
    </p>

    <p>
      Además funciona en un navegador sobre equipos corrientes, lo que importa para las promociones internacionales y en línea del IB, que trabajan en distintos husos horarios y con sus propios dispositivos. Y como nuestra evaluación se basa en lo que el alumno hizo y no en lo que escribió, el profesorado que modera un conjunto de investigaciones dispone de un registro del proceso real que hay detrás de cada una.
    </p>

    <p>
      El IB ha emitido un juicio meditado: una investigación bien construida basada en simulación puede demostrar pensamiento científico tan bien como una realizada en el laboratorio. Merece la pena aceptar esa invitación, con cuidado y con una plataforma capaz de soportar el peso.
    </p>

    <>
      <h2>Artículos relacionados</h2>
      <ul>
        <li>
          <a href="/es/blog/virtual-labs-online-schools-distance-learning/">
            Laboratorios virtuales para centros en línea: ciencia a distancia
          </a>
        </li>
        <li>
          <a href="/es/blog/flipped-practical-preloading-lab-skills/">
            La práctica invertida: llegar al laboratorio ya competente
          </a>
        </li>
        <li>
          <a href="/es/blog/why-traditional-virtual-labs-fail-physics-engine/">
            Qué cambia un motor físico en el laboratorio virtual
          </a>
        </li>
        <li>
          <a href="/es/blog/process-based-lab-assessment-future/">
            Calificar el proceso, no la respuesta
          </a>
        </li>
      </ul>
    </>

    <div className="references-section">
      <h3>Referencias</h3>
      <ul className="references-list">
        <li key="ref-1">
          International Baccalaureate Organization. Diploma Programme sciences.{" "}
          <a href="https://www.ibo.org/programmes/diploma-programme/curriculum/sciences/" target="_blank" rel="noopener noreferrer">
            https://www.ibo.org/programmes/diploma-programme/curriculum/sciences/
          </a>
        </li>
        <li key="ref-2">
          International Baccalaureate Organization. Assessment and exams, Diploma Programme.{" "}
          <a href="https://www.ibo.org/programmes/diploma-programme/assessment-and-exams/" target="_blank" rel="noopener noreferrer">
            https://www.ibo.org/programmes/diploma-programme/assessment-and-exams/
          </a>
        </li>
        <li key="ref-3">
          Finkelstein, N. D., et al. (2010). When learning about the real world is better done virtually. Physical Review Special Topics: Physics Education Research.
        </li>
      </ul>
    </div>
  </>
);
