import React from "react";

export const title = "Ciencias en PISA 2025 con dos bombillas";
export const description =
  "Lleve PISA 2025 al aula con un circuito virtual gratuito. Pida a sus estudiantes que comprueben una predicción y justifiquen el resultado con un dibujo.";
export const keywords = [
  "PISA 2025 ciencias",
  "educación STEM UNESCO",
  "circuitos en serie y en paralelo",
  "razonamiento científico",
  "clase de física"
];

export const content = (
  <>
    <p>
      Desconecta la bombilla A. La B sigue encendida. Un alumno dice «Ya lo sabía. La B está más cerca de la pila».
    </p>
    <p>
      Ha acertado. ¿Qué le pediría que dibujara ahora?
    </p>

    <h2>Una idea para clase a raíz de PISA</h2>
    <p>
      En septiembre, la OCDE comunicó que <a href="https://www.oecd.org/en/publications/pisa-2025-results-volume-i_73451bc5-en/full-report/executive-summary_3701b0ef.html">cerca de tres de cada cuatro estudiantes alcanzaron al menos el nivel básico de ciencias en PISA 2025</a>. En ese nivel, los jóvenes de 15 años pueden recurrir a conocimientos científicos familiares para explicar lo que ven e interpretar datos sencillos. Ese porcentaje nos dice poco sobre el alumno que acaba de acertar con la bombilla B.
    </p>
    <p>
      La primera sesión del <a href="https://www.unesco.org/en/articles/unesco-launches-webinar-series-stem-education-policies">nuevo ciclo de la UNESCO sobre educación STEM</a> ofreció una pista. En noviembre, al resumir el debate sobre Finlandia e Irlanda, la UNESCO explicó cómo la doctora Pinar Arpacay utilizó experiencias prácticas para que el alumnado hiciera predicciones, las comprobara y explicara los resultados. Proponemos una versión para una clase de electricidad. Bastan un proyector y una hoja por persona.
    </p>

    <h2>Dos predicciones antes de tocar un cable</h2>
    <p>
      Muestre los dos circuitos. Pida a cada estudiante que tape el símbolo de A en ambos dibujos e imagine que queda un hueco. Dé treinta segundos para que cada cual decida si B se encenderá en cada caso. Que anoten una razón junto a cada predicción, aunque sea un simple trazo a lápiz.
    </p>

    <img
      src="/images/two-lamp-circuits.svg"
      alt="Dos bombillas A y B en serie y en paralelo. En paralelo, X está en el tramo común e Y en la rama de A."
    />
    <p>
      Abra el <a href="/es/students/circuits/">reto gratuito de circuitos en serie y en paralelo</a>. Desconecte A en el circuito en serie. Cambie al montaje en paralelo y vuelva a desconectar A. Pida que anoten solo lo que ha pasado con B y conserven las predicciones originales.
    </p>

    <h2>¿Por dónde puede circular la corriente?</h2>
    <p>
      En serie, B se apaga. En paralelo sigue encendida. Si alguien responde «porque está en paralelo», dele un lápiz. Pídale que trace un camino desde un polo de la pila hasta el otro pasando por B sin cruzar el hueco.
    </p>
    <p>
      Ese trazo es la prueba que buscamos. Quien se detiene en B ha encontrado la ida. Pídale que complete la vuelta. Quien pasa por la bombilla que falta acaba de mostrarle por dónde empezar la siguiente conversación.
    </p>
    <p>
      Retome la idea de la distancia. Dibuje de nuevo el circuito en paralelo con B lejos de la pila en el papel y A cerca. Mantenga las mismas conexiones. Invite al alumno a trazar otra vez el recorrido. ¿Qué ha cambiado al mover el símbolo?
    </p>

    <h2><a href="/es/physics/">¿Por qué sigue encendida la lámpara B?</a></h2>
    <p>En paralelo, B mantiene un camino cerrado a través de la fuente al quitar A. En serie, se interrumpe el único circuito.</p>

    <h2>Una última pregunta</h2>
    <blockquote>Las dos bombillas están conectadas en paralelo. Puedes colocar un único interruptor en X o en Y. ¿Dónde lo pondrías para apagar las dos? Demuestra por qué falla la otra opción.</blockquote>
    <p>
      Al abrir el interruptor en X se interrumpe el recorrido común a ambas. En Y solo se interrumpe el de A. B conserva un camino cerrado. Pida que marquen los dos recorridos y se intercambien las hojas. Un compañero debería poder comprobar la respuesta siguiendo las líneas.
    </p>
    <p>
      El reto incluye notas imprimibles para docentes. Si dispone de más tiempo, explore el <a href="/es/physics/">laboratorio de física de WhimsyLabs</a> y pida que diseñen por parejas un circuito donde cada bombilla pueda apagarse de forma independiente. Antes de montarlo, ¿qué observación demostraría que su diseño falla?
    </p>
  </>
);