import React from "react";

export const title = "PISA 2025 im Physikunterricht mit zwei Lampen";
export const description =
  "Eine kostenlose Schaltungsaufgabe zu PISA 2025 für den Physikunterricht. Lassen Sie die Klasse eine Vorhersage prüfen und den Stromweg einzeichnen.";
export const keywords = [
  "PISA 2025 Naturwissenschaften",
  "UNESCO MINT-Bildung",
  "Reihenschaltung und Parallelschaltung",
  "wissenschaftliches Denken",
  "virtuelles Physiklabor"
];

export const content = (
  <>
    <p>
      Sie trennen Lampe A vom Stromkreis. Lampe B leuchtet weiter. Ein Schüler sagt „Wusste ich doch. B ist näher an der Batterie.“
    </p>
    <p>
      Das Ergebnis hat er richtig vorhergesagt. Was würden Sie ihn jetzt zeichnen lassen?
    </p>

    <h2>Eine Unterrichtsidee aus der Diskussion um PISA</h2>
    <p>
      Im September meldete die OECD, dass <a href="https://www.oecd.org/en/publications/pisa-2025-results-volume-i_73451bc5-en/full-report/executive-summary_3701b0ef.html">bei PISA 2025 rund drei Viertel der Jugendlichen in den Naturwissenschaften mindestens das Grundniveau erreichten</a>. Auf diesem Niveau können 15-Jährige mit vertrautem Wissen Beobachtungen erklären und einfache Daten interpretieren. Über den Schüler mit der richtigen Vorhersage zu Lampe B sagt die Zahl wenig aus.
    </p>
    <p>
      Eine Anregung für den Unterricht lieferte der Auftakt der <a href="https://www.unesco.org/en/articles/unesco-launches-webinar-series-stem-education-policies">neuen UNESCO-Reihe zur MINT-Bildung</a>. Im November berichtete die UNESCO über die Diskussion zu Finnland und Irland. Dr. Pinar Arpacay zeigte, wie Lernende mit Experimenten Vorhersagen treffen, überprüfen und ihre Ergebnisse erklären. Hier ist unsere Variante für den Physikunterricht. Ein Projektor und ein Blatt Papier pro Person reichen aus.
    </p>

    <h2>Zwei Vorhersagen vor dem ersten Handgriff</h2>
    <p>
      Zeigen Sie beide Schaltungen. Lassen Sie die Klasse jeweils das Symbol für A abdecken und sich dort eine Lücke vorstellen. Geben Sie allen dreißig Sekunden, um für sich zu entscheiden, ob B jeweils leuchten wird. Neben jede Vorhersage gehört eine Begründung. Ein Bleistiftstrich kann schon genügen.
    </p>

    <img
      src="/images/two-lamp-circuits.svg"
      alt="Lampen A und B in Reihe und parallel. In der Parallelschaltung liegt X auf der gemeinsamen Leitung und Y im Zweig von A."
    />
    <p>
      Öffnen Sie die <a href="/de/students/circuits/">kostenlose Aufgabe zur Reihen- und Parallelschaltung</a>. Trennen Sie A in der Reihenschaltung ab. Wechseln Sie zur Parallelschaltung und trennen Sie A erneut ab. Die Klasse hält nur fest, was mit B passiert. Die ursprünglichen Vorhersagen bleiben stehen.
    </p>

    <h2>Welchen Weg kann der Strom nehmen?</h2>
    <p>
      In der Reihenschaltung geht B aus. In der Parallelschaltung leuchtet B weiter. Wenn jemand sagt „weil es eine Parallelschaltung ist“, reichen Sie der Person einen Stift. Bitten Sie sie, einen Weg von einem Pol der Batterie durch B zum anderen Pol zu zeichnen, ohne die Lücke zu überqueren.
    </p>
    <p>
      Diese Linie zeigt, wie weit das Verständnis reicht. Wer bei B aufhört, hat den Hinweg gefunden. Fragen Sie nach dem Rückweg. Wer durch die fehlende Lampe zeichnet, zeigt Ihnen genau, wo Sie im nächsten Gespräch ansetzen können.
    </p>
    <p>
      Greifen Sie die Vermutung zum Abstand auf. Zeichnen Sie die Parallelschaltung neu, diesmal mit B weit von der Batterie entfernt und A ganz nah. Behalten Sie die Verbindungen bei. Lassen Sie den Schüler den Weg erneut nachzeichnen. Was hat sich durch das Verschieben des Symbols geändert?
    </p>

    <h2><a href="/de/physics/">Warum leuchtet Lampe B weiter?</a></h2>
    <p>Bei Parallelschaltung bleibt der Stromkreis über B und die Quelle geschlossen. In Reihe unterbricht die Lücke den einzigen Stromkreis.</p>

    <h2>Eine Frage zum Abschluss</h2>
    <blockquote>Beide Lampen sind parallel angeschlossen. Du darfst einen einzigen Schalter bei X oder bei Y einsetzen. Wohin setzt du ihn, um beide Lampen auszuschalten? Zeige, warum die andere Stelle ungeeignet ist.</blockquote>
    <p>
      Bei X unterbricht der geöffnete Schalter den gemeinsamen Weg beider Lampen. Bei Y ist nur der Zweig von A unterbrochen. Der Kreis durch B bleibt geschlossen. Lassen Sie die Klasse beide Wege markieren und die Blätter tauschen. Die Sitznachbarn sollten die Antwort anhand der Linien überprüfen können.
    </p>
    <p>
      Die Aufgabe enthält Hinweise für Lehrkräfte zum Ausdrucken. Für eine längere Stunde bietet sich das <a href="/de/physics/">virtuelle Physiklabor von WhimsyLabs</a> an. Lassen Sie die Klasse zu zweit eine Schaltung entwerfen, in der sich jede Lampe unabhängig ausschalten lässt. Welche Beobachtung würde schon beim ersten Test zeigen, dass der Entwurf einen Fehler hat?
    </p>
  </>
);