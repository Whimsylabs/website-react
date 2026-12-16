// German - Post 16: Why Other Virtual Labs Fail
import React from "react";

export const title = "Was eine Physiksimulation im virtuellen Labor verändert";
export const description = "Zwei Schüler lesen das gleiche Volumen ab. Vergleichen Sie die Arbeitsschritte, sehen Sie den Farbumschlag erneut an und stellen Sie gezielte Rückfragen.";
export const keywords = [
  "Einschränkungen virtueller Labore",
  "Physik-Engine-Simulation",
  "emergente Daten vs. vorgefertigte Daten",
  "hochpräzises synthetisches Labor",
  "MINT-Kompetenzlücke",
  "aktive Lerntechnologie"
];

export const content = (
  <div>
    <figure className="blog-image">
      <img
        src="/images/whimsylabssquare.jpg"
        alt="WhimsyLabs virtuelles Labor mit Mikroskop, pH-Meter, Pipettenpumpe, Waage mit Niere und Becherglas, das über einem Bunsenbrenner erhitzt wird, während WhimsyCat von oben zusieht"
        style={{ width: '100%', maxWidth: '600px', margin: '0 auto 1.5rem', display: 'block', borderRadius: '8px' }}
      />
      <figcaption style={{ textAlign: 'center', fontStyle: 'italic', color: '#666', marginBottom: '1.5rem' }}>
        Die physikbasierte virtuelle Laborumgebung von WhimsyLabs
      </figcaption>
    </figure>

    <p>Bei zwei Titrationen stehen jeweils 24,8 mL im Protokoll. Eine Lösung ist blassrosa, die andere kräftig pink. Welchen Moment würden Sie vor der Bewertung noch einmal ansehen?</p>

    <h2>Welche Entscheidungen trifft die Klasse?</h2>

    <p>Eine Vorführung zeigt, wie man die Skala einer Bürette abliest. Beim Üben entscheidet die Klasse selbst, wann sie den Zufluss drosselt und wann sie stoppt. Wählen Sie aus, welche Schritte die Klasse einübt und welche Sie im Labor beobachten (<a
        href="https://pubs.acs.org/doi/10.1021/acs.jchemed.2c00710"
        target="_blank"
        rel="noopener noreferrer"
      >
        Accettone et al., 2023
      </a>).</p>

    <p>In der offenen Simulation von WhimsyLabs können Lernende eigene Wege ausprobieren. Was passiert, wenn der Hahn beim ersten Farbumschlag offen bleibt? Lassen Sie die Klasse ihre Vermutung testen.</p>

    <h2>Zwei Versuche mit derselben Probe</h2>

    <p>Halten Sie die Säureprobe und die Konzentration der Lauge konstant. Geben Sie kurz vor dem Endpunkt mehrere Tropfen auf einmal zu. Beim zweiten Mal geben Sie einzelne Tropfen zu und schwenken den Kolben nach jedem Tropfen. Spielen Sie den Farbumschlag erneut ab. Was war jeweils zu sehen? So lässt sich gezielt Rückmeldung geben (<a
        href="https://link.springer.com/article/10.3758/s13423-012-0333-8"
        target="_blank"
        rel="noopener noreferrer"
      >
        Sigrist et al., 2013
      </a>).</p>

    <p>Ändern Sie danach in den Einstellungen für Lehrkräfte die Konzentration einer Probe. Was lässt sich bei unterschiedlichen Ausgangsbedingungen noch vergleichen?</p>

    <h2>Eine Rückfrage zum Versuch stellen</h2>

    <p>„Du hast den Hahn vor dem Schwenken geschlossen. Wie könntest du prüfen, ob schon der vorige Tropfen genügt hätte?“ Eine gute Antwort beschreibt die Beobachtung und schlägt eine überprüfbare Änderung vor.</p>

    <p>Eine allgemeine Erklärung der Titration lässt einen Teil der Frage offen. Das Protokoll hilft beim Gespräch über die Antwort. Es belegt weder die Urheberschaft noch schliesst es fremde Hilfe aus.</p>

    <h2>Zurück ins Labor</h2>

    <p>Lassen Sie für einen weiteren Versuch eine Änderung auswählen (<a
        href="https://www.tandfonline.com/doi/abs/10.1080/23735082.2015.1002195"
        target="_blank"
        rel="noopener noreferrer"
      >
        Kapur, 2015
      </a>). Prüfen Sie im Labor, ob die Lernenden den Hahn bedienen, den Kolben schwenken und den Endpunkt selbst erkennen.</p>
    <h2>Verwandte Artikel</h2>
    <ul>
      <li>
        <a href="/de/blog/physicality-in-virtual-labs/">
          Die Bedeutung der Physikalität in virtuellen Laboren: Ein Schritt über
          traditionelle Simulationen hinaus
        </a>
      </li>
      <li>
        <a href="/de/blog/science-real-time-physics-simulations-virtual-labs/">
          Die Wissenschaft hinter Echtzeit-Physiksimulationen in virtuellen Laboren
        </a>
      </li>
      <li>
        <a href="/de/blog/sandbox-learning-revolution-stem-education/">
          Die Sandbox-Lernrevolution: Warum die Freiheit zu scheitern für die
          MINT-Bildung wesentlich ist
        </a>
      </li>
    </ul>

    <div className="references-section">
      <h3>Referenzen</h3>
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
