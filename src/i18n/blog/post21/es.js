import { labFigure } from '../../labFigure';
import React from "react";

export const title = "Ayudas de la Royal Society para centros en 2027";
export const description = "Las solicitudes se reabren en febrero de 2027. Prepara una investigación dirigida por el alumnado y comprueba qué gastos admite la Royal Society.";
export const keywords = "Royal Society Partnership Grants, STEM, Ayudas de la Royal Society para centros en 2027";

export const content = (
  <>
    <p>La convocatoria de 2026 cerró el 30 de noviembre. Las solicitudes se reabrirán en febrero de 2027. Se prevén cierres a finales de abril, principios de julio y finales de noviembre. Comprueba la fecha de la primera fase.</p>
    <p><a href="https://royalsociety.org/grants/partnership-grants/">Calendario de la Royal Society</a></p>
    <h2>¿Qué pregunta podría investigar tu clase?</h2>
    <p>¿Cómo influye la ubicación de un panel solar en su producción? El alumnado puede probar un circuito en pantalla y recoger datos en el patio. Con un profesional de ingeniería, decidid qué variables controlar durante un trimestre.</p>
    <div style={{ maxWidth: '700px', margin: '2rem auto' }}>
      <iframe
        src="https://www.youtube-nocookie.com/embed/fQdEVO7fmsI"
        title="Demostración de WhimsyLabs" loading="lazy"
        style={{ width: '100%', aspectRatio: '16 / 9', border: 0, borderRadius: '8px' }}
        allowFullScreen
      />
    </div>
    {labFigure('lamps', 'es')}

    <h2>Preparar la colaboración</h2>
    <p>Un centro británico con alumnado de 5 a 18 años inicia la solicitud. Los estudiantes realizan una investigación nueva de uno a seis trimestres con un profesional STEM en activo que cumpla los requisitos.</p>
    <p>Hasta 3.000 £ principalmente para material imprescindible. Se excluyen los gastos ordinarios y las compras al socio STEM. El socio no puede obtener un beneficio comercial del proyecto. Confirma con la Royal Society cualquier gasto en licencias o equipos de realidad virtual.</p>
    <ul>
      <li><a href="https://royalsociety.org/grants/partnership-grants/eligibility/">Requisitos y gastos</a></li>
      <li><a href="/es/grants/royal-society/">Guía para centros</a></li>
    </ul>
  </>
);
