import { labFigure } from '../../labFigure';
import React from "react";

export const title = "¿Qué debería preguntar un centro sobre los chatbots de IA?";
export const description =
  "Compara el chat abierto, las respuestas escritas y las pistas en el laboratorio. Comprueba quién puede intervenir cuando un alumno pide ayuda.";
export const keywords = [
  "chatbots en el aula",
  "IA en centros educativos",
  "protección del alumnado",
  "WhimsyCat",
  "prácticas de ciencias"
];

export const content = (
  <>
    <p>
      Una familia pregunta si su hija puede hablar con una IA en clase de ciencias. Decir que el
      programa utiliza IA aclara muy poco. ¿Puede iniciar una conversación, escribir una respuesta o
      recibir una pista cuando cambia de instrumento?
    </p>
    <p>
      En enero de 2026, <a href="https://www.kentucky.gov/Pages/Activity-stream.aspx?n=AttorneyGeneral&prId=1857">la fiscalía general de Kentucky anunció una demanda contra Character.AI</a>.
      La demanda se refiere a un chatbot diseñado para ofrecer compañía. Las alegaciones invitan
      a hacer preguntas concretas a los proveedores, pero no permiten deducir cómo funciona una
      herramienta educativa determinada.
    </p>

    <h2>Pide ver la pantalla del alumno</h2>
    <p>
      Recorre una clase entera, desde el inicio de sesión hasta la entrega de la actividad.
      Pide al proveedor que muestre cada lugar donde se puede introducir texto, también al hacer
      los deberes en casa. Averigua quién o qué responde en cada caso.
    </p>
    <ul>
      <li><strong>Chat abierto.</strong> ¿Puede el alumno elegir cualquier tema? ¿Qué información conserva el sistema entre sesiones?</li>
      <li><strong>Respuesta escrita.</strong> ¿Quién la ve y en qué momento puede revisarla el docente?</li>
      <li><strong>Pistas.</strong> ¿Qué acción provoca la pista? ¿Puede el docente comprobarlo?</li>
    </ul>

    {labFigure('quiz', 'es')}

    <h2>Prueba una acción con dos explicaciones posibles</h2>
    <p>
      Un alumno cambia dos veces de instrumento de medida. Quizá duda sobre cuál elegir.
      Quizá está comparando la precisión de ambos. Observa cómo responde la herramienta y pregunta
      qué información tendrá el docente para entender la decisión.
    </p>
    <p>
      En WhimsyLabs el alumnado no tiene un chat abierto. WhimsyCat ofrece orientación en función
      de las acciones en el laboratorio. Durante una evaluación, el alumno puede responder por escrito
      a una pregunta sobre un paso que ha realizado. El docente puede
      <a href="/es/practical-skills-assessment/"> revisar la práctica</a> y preguntarle qué pretendía
      comprobar. La sucesión de acciones por sí sola no permite saber cómo se siente.
    </p>

    <h2>Sigue el recorrido de una petición de ayuda</h2>
    <p>
      Plantea un ejemplo ficticio. Un alumno pide ayuda en una respuesta que entrega después de clase.
      ¿Dónde aparece su mensaje? ¿Se avisa a alguien? Si es así, ¿a quién y cuándo? Si nadie
      va a leer la respuesta hasta la clase siguiente, ¿cómo puede contactar con una persona adulta?
    </p>
    <p>
      Comprueba el procedimiento con la persona responsable de protección del alumnado.
      No des por hecho que se enviará una alerta. La supervisión del personal sigue siendo necesaria
      aunque no haya un chat abierto. En Inglaterra, las
      {" "}<a href="https://www.gov.uk/government/publications/generative-ai-product-safety-standards/generative-ai-product-safety-standards">normas de seguridad de productos de IA del Departamento de Educación</a>
      {" "}pueden orientar la revisión.
    </p>

    <h2>Da una respuesta concreta a las familias</h2>
    <p>
      En una clase con WhimsyLabs podrías decir «Puedes probar otro método. WhimsyCat puede darte
      una pista según lo que hagas. Yo puedo revisar la práctica y leer tu respuesta.
      Si necesitas ayuda, dímelo directamente».
    </p>
    <p>
      Antes de extender el uso del programa, prueba una de tus prácticas y contrasta lo que has
      observado con la <a href="/es/data-security/">información sobre el tratamiento de datos</a>.
    </p>
  </>
);
