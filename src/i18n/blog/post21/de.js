import { labFigure } from '../../labFigure';
import React from "react";

export const title = "Royal Society Projektförderung für Schulen 2027";
export const description = "Ab Februar 2027 sind wieder Anträge möglich. Planen Sie ein Forschungsprojekt mit Ihrer Klasse und prüfen Sie die Bedingungen für Ausrüstung und Partnerschaft.";
export const keywords = "Royal Society Partnership Grants, STEM, Royal Society Projektförderung für Schulen 2027";

export const content = (
  <>
    <p>Die Runde 2026 endete am 30. November. Ab Februar 2027 sind wieder Anträge möglich. Die Fristen werden Ende April, Anfang Juli und Ende November erwartet. Prüfen Sie auch die Frist für die erste Stufe.</p>
    <p><a href="https://royalsociety.org/grants/partnership-grants/">Zeitplan der Royal Society</a></p>
    <h2>Was könnte die Klasse untersuchen?</h2>
    <p>Wie verändert der Standort die Leistung eines Solarmoduls? Die Klasse kann eine Schaltung am Bildschirm testen und dann auf dem Schulgelände messen. Klären Sie mit einer Fachkraft, welche Bedingungen konstant bleiben sollen.</p>
    <div style={{ maxWidth: '700px', margin: '2rem auto' }}>
      <iframe
        src="https://www.youtube-nocookie.com/embed/fQdEVO7fmsI"
        title="WhimsyLabs im Unterricht" loading="lazy"
        style={{ width: '100%', aspectRatio: '16 / 9', border: 0, borderRadius: '8px' }}
        allowFullScreen
      />
    </div>
    {labFigure('lamps', 'de')}

    <h2>Die Partnerschaft planen</h2>
    <p>Eine britische Schule mit Lernenden im Alter von 5 bis 18 Jahren stellt den Antrag. Die Klasse führt mit einer geeigneten berufstätigen MINT-Fachkraft eine neue Untersuchung über ein bis sechs Schultrimester durch.</p>
    <p>Bis zu 3.000 £ stehen vor allem für notwendige Geräte zur Verfügung. Laufende Kosten und Käufe beim Projektpartner sind ausgeschlossen. Dieser darf wirtschaftlich nicht profitieren. Fragen Sie die Royal Society vorab zu VR-Geräten und Lizenzen.</p>
    <ul>
      <li><a href="https://royalsociety.org/grants/partnership-grants/eligibility/">Voraussetzungen und Kosten</a></li>
      <li><a href="/de/grants/royal-society/">Leitfaden für Schulen</a></li>
    </ul>
  </>
);
