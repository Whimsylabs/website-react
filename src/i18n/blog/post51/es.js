import { labFigure } from '../../labFigure';
import React from "react";
export const title = "Laboratorios virtuales para escuelas online: ciencia a distancia";
export const description =
  "Las escuelas online enseñan bien todas las asignaturas salvo una. Un análisis honesto de cómo los centros a distancia resuelven las prácticas de ciencias y qué funciona de verdad.";
export const keywords = [
  "escuela online ciencias",
  "prácticas de laboratorio a distancia",
  "laboratorio virtual educación online",
  "acreditación educación online",
  "educación en casa ciencias",
  "ciencia experimental remota",
  "bachillerato online ciencias",
  "software de laboratorio virtual"
];
export const content = (
  <>
    <p>
      Las escuelas online se han convertido, sin hacer ruido, en una parte normal del sistema educativo británico. El Departamento de Educación del Reino Unido creó el Online Education Accreditation Scheme como respuesta directa a la velocidad a la que crecía el sector, y su publicación estadística de enero de 2026 registró un nuevo aumento de la educación en el hogar por elección familiar en Inglaterra (
      <a
        href="https://explore-education-statistics.service.gov.uk/find-statistics/elective-home-education"
        target="_blank"
        rel="noopener noreferrer"
      >
        DfE, 2026
      </a>
      ). Los centros acreditados imparten hoy el currículo británico completo a decenas de miles de alumnos, algunos de ellos en hemisferios distintos al de sus profesores.
    </p>

    <p>
      Estas escuelas hacen casi todo al menos tan bien como un centro presencial, y algunas cosas mejor. La enseñanza en directo en grupos reducidos, los horarios flexibles y una accesibilidad real para el alumnado que no puede acudir a un edificio son fortalezas auténticas. Luego llegan las ciencias, y el modelo choca con un muro que ninguna cantidad de buena docencia permite salvar: en algún momento, el estudiante tiene que manipular el material de laboratorio.
    </p>

    {labFigure('bench', 'es')}

    <h2>¿Por qué las prácticas de ciencias son la parte más difícil de la escolarización online?</h2>

    <p>
      Porque la ciencia experimental no es un cuerpo de conocimientos. Es un conjunto de competencias físicas. Un estudiante puede aprender qué es una valoración en un libro de texto, en un vídeo o con un profesor excelente por videollamada. Nada de eso le enseña a controlar la llave con una mano mientras agita el matraz con la otra, a leer el menisco a la altura de los ojos o a darse cuenta de que el viraje de color que acaba de obtener llegó una gota tarde.
    </p>

    <p>
      Cualquier otra asignatura de una escuela online se degrada con elegancia a distancia. La historia pierde el aula de seminario. Las matemáticas pierden la pizarra. Las ciencias pierden el modo de aprendizaje entero que las distingue de leer sobre ciencia. Por eso la oferta práctica es la pregunta que más plantean las familias interesadas a las escuelas online, y aquella en la que más cuesta dar una respuesta honesta.
    </p>

    <h2>¿Qué hacen hoy las escuelas online con las prácticas?</h2>

    <p>
      Se emplean habitualmente cuatro enfoques, y cada uno resuelve una parte del problema.
    </p>

    <p>
      <strong>Sesiones presenciales en centros asociados.</strong> El alumnado se desplaza a un laboratorio físico, a menudo en un colegio o una universidad asociada, para un bloque concentrado de trabajo de banco. Es la única opción que ofrece experiencia manipulativa genuina y, por esa razón, es la columna vertebral de casi toda oferta seria de ciencias online. Sus límites son geográficos y económicos. Una escuela con alumnos repartidos en varios husos horarios no puede reunirlos a todos ante el mismo banco, y las familias que eligieron la educación online por accesibilidad o por motivos de salud suelen ser precisamente las que menos pueden viajar.
    </p>

    <p>
      <strong>Kits de prácticas para casa.</strong> Enviar equipamiento a los estudiantes funciona para un subconjunto de experimentos realmente útil, sobre todo en biología y en química de bajo riesgo. Falla en cuanto se necesita una vitrina de gases, una toma de corriente, una centrifugadora, sustancias controladas o una supervisión adulta que una familia no puede asumir de forma razonable. Los costes de envío y las aduanas internacionales lo complican todavía más en una cohorte global.
    </p>

    <p>
      <strong>Vídeo de demostración.</strong> Barato, seguro y disponible para todos a la vez. También es pasivo. Ver a un técnico experimentado ejecutar una destilación impecable le enseña al estudiante qué aspecto tiene el éxito, y casi nada sobre cómo lograrlo. Ya hemos escrito sobre por qué{" "}
      <a href="/es/blog/edtech-critics-right-passive-learning-vs-active-labs/">la mayoría de la tecnología educativa fracasa por ser pasiva</a>, y el vídeo de demostración es el ejemplo más claro en ciencias.
    </p>

    <p>
      <strong>Simulación.</strong> El candidato evidente, y aquel en el que la calidad varía de forma más extrema. Una simulación de clics que conduce al estudiante por un recorrido fijo y bloquea las decisiones erróneas se parece más a un vídeo interactivo que a un laboratorio. Una simulación gobernada por la física, en la que el material se comporta según las leyes físicas, es algo completamente distinto.
    </p>

    <h2>¿Qué debe hacer un laboratorio virtual para sustituir a un banco de trabajo?</h2>

    <p>
      Si la simulación va a soportar peso real en una escuela online en lugar de decorar el folleto informativo, tiene que superar cuatro listones que la mayoría de las plataformas no alcanza.
    </p>

    <p>
      <strong>Tiene que modelar la física, no encadenar animaciones.</strong> El aprendizaje de una práctica nace del vínculo causal entre lo que hiciste y lo que ocurrió. Si añadir ácido demasiado deprisa produce un mensaje de error en lugar de un exceso, ese vínculo se rompe y el estudiante ha aprendido a seguir instrucciones, no a realizar un experimento. Finkelstein y sus colegas comprobaron que las simulaciones basadas en física mejoraban la comprensión conceptual bastante más que las animaciones simplificadas, y el trabajo de Kapur sobre el fracaso productivo sugiere que dejar que el alumnado se equivoque primero puede superar con claridad a la instrucción directa por sí sola.
    </p>

    <p>
      <strong>Tiene que evaluar lo que el estudiante hizo, no lo que escribió.</strong> Una escuela online no puede poner a un profesor detrás del hombro de cada alumno. Si la plataforma solo registra respuestas finales, el centro no dispone de ninguna evidencia de competencia práctica, que es justo la evidencia que más necesita. Una plataforma que registra manipulación, secuencia, conducta de seguridad y técnica le da al centro algo que un colegio presencial da por descontado: la observación del docente mientras el alumno trabaja en el banco.
    </p>

    <p>
      <strong>Tiene que funcionar con lo que la familia ya tiene.</strong> El alumnado de escuela online trabaja con equipos domésticos y conexiones domésticas. Una plataforma que presupone un PC para juegos o unas gafas de realidad virtual excluye precisamente a los estudiantes a los que el centro existe para atender. Funcionar en el navegador de un Chromebook modesto no es aquí una concesión: es el requisito.
    </p>

    <p>
      <strong>Tiene que funcionar de forma asíncrona.</strong> Una escuela que combina horarios del Reino Unido, Oriente Medio y el Sudeste Asiático tiene alumnos trabajando a cualquier hora. El trabajo práctico que exige un profesor presente en tiempo real es trabajo práctico al que una parte de la cohorte no puede acceder.
    </p>

    {labFigure('flasks', 'es')}

    <h2>¿Satisface el trabajo práctico simulado a las juntas examinadoras?</h2>

    <p>
      Aquí las escuelas online merecen una respuesta directa y no un argumento de venta, así que esta es la nuestra: <strong>en parte, y depende de la titulación.</strong> Cualquier proveedor que le diga que la simulación cumple todos los requisitos prácticos no se ha leído las especificaciones.
    </p>

    <p>
      En el Practical Endorsement de A-level, el alumnado debe demostrar los Common Practical Assessment Criteria mediante trabajo manipulativo observado por un docente. La simulación no sustituye a eso, y no vamos a pretender lo contrario. Lo que sí hace es garantizar que, cuando el estudiante llegue a un banco real, el tiempo limitado disponible se dedique a la técnica y no a las explicaciones, porque el procedimiento y los riesgos ya le resultan familiares.
    </p>

    <p>
      En las prácticas obligatorias de GCSE la evaluación es escrita, y las especificaciones exigen que el alumnado haya realizado el trabajo práctico. Cada centro debe confirmar la posición de su propia junta examinadora, pero el valor práctico de la simulación aquí es que los estudiantes llegan a las preguntas escritas con experiencia real del material y de sus modos de fallo, en lugar de con un método memorizado.
    </p>

    <p>
      En el Diploma del IB el panorama es notablemente más abierto. La Scientific Investigation, la evaluación interna que vale el 20% de la nota de la asignatura, permite de forma explícita investigaciones construidas sobre bases de datos, modelización, simulación o una combinación de todo ello junto al trabajo manipulativo. Una escuela online que imparta el IB puede usar por tanto la simulación como una vía de pleno derecho para la evaluación interna, y no como un apaño, algo sobre lo que hemos escrito aparte en{" "}
      <a href="/es/blog/ib-diploma-science-practicals-virtual-labs/">nuestra guía sobre las ciencias del IB en modalidad online</a>.
    </p>

    <h2>¿Cómo es una buena oferta práctica en la realidad?</h2>

    <p>
      Las escuelas online que mejor resuelven esto no eligen entre los cuatro enfoques anteriores. Los secuencian. La simulación soporta el volumen, porque es la única opción disponible para todo el alumnado, en cualquier huso horario y a cualquier hora. Los kits domésticos cubren los experimentos que de verdad se pueden enviar. El tiempo de banco presencial se reserva para lo que solo puede ocurrir en un banco, y se programa después del trabajo de simulación y no antes, de modo que unas horas de laboratorio escasas y caras se dediquen al método manipulativo y no a las charlas de seguridad y las demostraciones.
    </p>

    <p>
      Esa inversión del orden es la parte que más centros pasan por alto, y conviene decirlo sin rodeos: el valor de una buena simulación para una escuela online no está solo en que sustituye el tiempo de banco que el centro no puede ofrecer. Está en que multiplica varias veces el valor del tiempo de banco que el centro <em>sí</em> puede ofrecer.
    </p>

    <h2>Dónde encaja WhimsyLabs</h2>

    <p>
      Construimos WhimsyLabs sobre un motor de física y no sobre un guion, de modo que el alumnado puede combinar cualquier reactivo con cualquier instrumento y obtener las consecuencias que su técnica se ha ganado. Funciona en el navegador de los Chromebooks, Macs y PCs que las familias ya tienen, con la realidad virtual como mejora opcional y no como requisito. La evaluación se basa en lo que el estudiante hizo físicamente en el laboratorio, así que una escuela online obtiene evidencia registrada de la competencia práctica de alumnos a los que nunca ve ante un banco. Y como WhimsyCat, nuestro tutor, infiere la comprensión a partir de las acciones y no a través de una ventana de chat, acompaña a un estudiante que trabaja solo a medianoche en Kuala Lumpur sin que nadie tenga que estar despierto en el Reino Unido.
    </p>

    <p>
      Nada de esto elimina los argumentos a favor de la experiencia real de laboratorio allí donde un centro puede ofrecerla. Lo que sí significa es que las prácticas de ciencias de ningún alumno dependan de poder llegar hasta uno.
    </p>

    <>
      <h2>Artículos relacionados</h2>
      <ul>
        <li>
          <a href="/es/blog/flipped-practical-preloading-lab-skills/">
            La práctica invertida: llegar al banco de trabajo ya competente
          </a>
        </li>
        <li>
          <a href="/es/blog/ib-diploma-science-practicals-virtual-labs/">
            Ciencias del IB en línea: simulación y Scientific Investigation
          </a>
        </li>
        <li>
          <a href="/es/blog/physicality-in-virtual-labs/">
            La fisicalidad en los laboratorios virtuales: más allá de las simulaciones tradicionales
          </a>
        </li>
        <li>
          <a href="/es/blog/how-to-choose-virtual-lab-software-school/">
            Software de laboratorio virtual para secundaria: guía de compra
          </a>
        </li>
      </ul>
    </>

    <div className="references-section">
      <h3>Referencias</h3>
      <ul className="references-list">
        <li key="ref-1">
          Department for Education. (2026). Elective home education statistics, England.{" "}
          <a href="https://explore-education-statistics.service.gov.uk/find-statistics/elective-home-education" target="_blank" rel="noopener noreferrer">
            https://explore-education-statistics.service.gov.uk/find-statistics/elective-home-education
          </a>
        </li>
        <li key="ref-2">
          Department for Education. Online Education Accreditation Scheme.{" "}
          <a href="https://www.gov.uk/government/publications/online-education-accreditation-scheme" target="_blank" rel="noopener noreferrer">
            https://www.gov.uk/government/publications/online-education-accreditation-scheme
          </a>
        </li>
        <li key="ref-3">
          International Baccalaureate Organization. Diploma Programme sciences guide: the scientific investigation.{" "}
          <a href="https://www.ibo.org/programmes/diploma-programme/curriculum/sciences/" target="_blank" rel="noopener noreferrer">
            https://www.ibo.org/programmes/diploma-programme/curriculum/sciences/
          </a>
        </li>
        <li key="ref-4">
          Finkelstein, N. D., et al. (2010). When learning about the real world is better done virtually. Physical Review Special Topics: Physics Education Research.
        </li>
        <li key="ref-5">
          Kapur, M. (2015). Learning from productive failure. Learning: Research and Practice, 1(1), 51&ndash;65.
        </li>
      </ul>
    </div>
  </>
);
