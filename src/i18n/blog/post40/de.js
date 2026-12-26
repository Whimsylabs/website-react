import { labFigure } from '../../labFigure';
import React from "react";
export const title = "Praktische Leistungen beim Einsatz von KI beurteilen";
export const description = "Die HEPI-Umfrage 2026 untersucht die KI-Nutzung im Studium. Aufzeichnungen und gezielte Rückfragen helfen, praktische Laborarbeit zu beurteilen.";
export const keywords = [
  "KI in der Bildung",
  "Studierende KI-Nutzung",
  "Bewertungskrise",
  "prozessbasierte Bewertung",
  "Bewertung von Laborarbeit",
  "virtuelles Labor Bewertung",
  "HEPI KI-Umfrage 2026",
  "KI-Erkennung Fehler"
];
export const content = (
  <>
    <p>In der HEPI-Umfrage 2026 gaben 94 % der befragten Studierenden im britischen Grundstudium an, generative KI für benotete Arbeiten zu nutzen (<a
        href="https://www.hepi.ac.uk/reports/student-generative-ai-survey-2026/"
        target="_blank"
        rel="noopener noreferrer"
      >
        HEPI, 2026
      </a>). Die Nutzungsarten unterscheiden sich.</p>

    <h2>Was zeigt die HEPI-Umfrage tatsächlich?</h2>

    <p>
      Der HEPI-Bericht, durchgeführt von Savanta im Dezember 2025 mit 1.054 Vollzeit-Studierenden in Großbritannien, zeigt ein nuancierteres Bild als die Schlagzeile suggeriert. Ja, 94% nutzen KI zur Unterstützung bei bewerteten Arbeiten. Aber "Unterstützung" umfasst ein breites Spektrum: Zusammenfassen dichter Lektüre, Erstellen von Entwurfsgliederungen, Erklären schwieriger Konzepte und Grammatikprüfung. Nur 12% geben an, KI-generierten Text direkt in ihre Einreichungen aufzunehmen, gegenüber 8% im Vorjahr.
    </p>

    <p>
      Die qualitativen Antworten sind besonders aufschlussreich. Ein Studierender erklärte: "KI-Tools ermöglichten es mir, dichte Lektüre schnell zusammenzufassen und Entwürfe oder Gliederungen für Aufgaben zu erstellen, was Stunden mühsamer Arbeit sparte und mir ermöglichte, mich auf kritische Analyse und tieferes Verständnis zu konzentrieren." Ein anderer gab einfach zu: "Ich benutze mein Gehirn überhaupt nicht." Die HEPI-Autoren bemerken den auffälligen Kontrast: "Es gibt einen Unterschied zwischen einem Studierenden, der KI nutzt, um sein Lernen voranzutreiben, und einem Studierenden, der sein Lernen an KI auslagert."
    </p>

    <p>
      Diese Unterscheidung ist wichtig. Der erste Studierende nutzt KI als kognitives Gerüst und setzt mentale Ressourcen für höherwertige Denkprozesse frei. Der zweite erlebt das, was die OECD "kognitives Auslagern" nennt, wobei er die KI denken lässt und den für echtes Lernen notwendigen Kampf verpasst. Beide Verhaltensweisen werden als "KI-Nutzung" registriert, aber ihre bildungsbezogenen Auswirkungen sind gegensätzlich.
    </p>

    <h2>Warum Erkennung dieses Problem nicht lösen kann</h2>

    <p>
      Die instinktive Reaktion auf steigende KI-Nutzung ist die Verbesserung der Erkennung. Wenn Studierende KI unangemessen nutzen, erwischen Sie sie. Aber dieser Ansatz ist gescheitert, scheitert und wird aus gut dokumentierten Gründen weiterhin scheitern.
    </p>

    <p>
      Unabhängige Analysen haben ergeben, dass KI-Erkennungstools Falsch-Positiv-Raten zwischen 5% und 20% produzieren, was bedeutet, dass echte Studierendenarbeit routinemäßig als maschinengeneriert markiert wird (
      <a
        href="https://nmllplaw.com/blog/when-ai-gets-you-accused-what-to-do-if-your-school-says-you-used-chatgpt/"
        target="_blank"
        rel="noopener noreferrer"
      >
        Nesenoff &amp; Miltenberg, 2025
      </a>
      ). Die Konsequenzen sind nicht abstrakt. Im Jahr 2024 beschuldigte die Australian Catholic University fälschlicherweise etwa 1.500 Studierende auf Basis von Turnitins KI-Detektor. Studierende verloren Stellen als Pflegekräfte nach dem Studium. Transkripte wurden monatelang als "Ergebnisse zurückgehalten" markiert. Einige wurden gezwungen, ihren gesamten Internet-Browserverlauf zu übergeben, um ihre Unschuld zu beweisen.
    </p>

    <p>
      Diese Tools sind besonders unzuverlässig für nicht-muttersprachliche Englischsprecher und neurodivergente Studierende, deren Schreibmuster natürlich von dem abweichen können, was Algorithmen als "menschliches Schreiben" erwarten. Ein Studierender der Yale School of Management klagte 2025 wegen unrechtmäßiger Suspendierung, nachdem GPTZero seine Prüfung markiert hatte, und führte Diskriminierung gegen nicht-muttersprachliche Englischsprecher an. Das Erkennungs-Wettrüsten ist nicht nur wirkungslos; es schadet aktiv den Studierenden, die es zu schützen vorgibt.
    </p>

    <p>
      Selbst wenn Erkennung funktioniert, behandelt sie nur das Symptom. Ein Studierender, der die Erkennung erfolgreich umgeht, hat trotzdem nichts aus der Aufgabe gelernt. Ein Studierender, der erwischt wird, wurde bestraft, aber die zugrundeliegende Anreizstruktur bleibt unverändert. Solange wir Ergebnisse bewerten, die KI produzieren kann, schaffen wir Anreize für Studierende, KI zu nutzen, um sie zu produzieren. Erkennung behandelt das Verhalten als moralisches Versagen, wenn es tatsächlich eine rationale Reaktion auf falsch ausgerichtete Anreize ist.
    </p>

    {labFigure('record', 'de')}

    <h2>Das eigentliche Problem: Bewertung von Ergebnissen, die kein menschliches Denken mehr erfordern</h2>

    <p>
      Der traditionelle Aufsatz, der Laborbericht, der Aufgabensatz: Diese Bewertungsformate entwickelten sich, als ihre Produktion anhaltende kognitive Anstrengung erforderte. Wenn Sie ein gut strukturiertes Argument über Photosynthese wollten, mussten Sie Photosynthese verstehen. Wenn Sie eine kohärente Analyse von Titrationsergebnissen wollten, mussten Sie die Titration durchführen und die Daten durchdenken. Das Ergebnis diente als vernünftiger Beweis für den Prozess.
    </p>

    <p>
      Diese Korrelation ist zerbrochen. Ein Studierender kann jetzt eine KI auffordern, einen ausgeklügelten Aufsatz mit Zitaten in weniger als einer Minute zu generieren. Sie können einen Laborbericht mit plausiblen Beobachtungen, angemessener Fehleranalyse und gut begründeten Schlussfolgerungen anfordern, ohne Geräte zu berühren. Das Ergebnis sieht korrekt aus, weil KI synthetisieren kann, wie korrekte Ergebnisse aussehen. Aber der Studierende hat keine der Fähigkeiten entwickelt, die die Aufgabe vermitteln sollte.
    </p>

    <p>
      Dies ist kein neues Problem. Studierende haben immer Wege gefunden, Bewertungen abzukürzen: Kopieren von Vorjahren, Aufteilen der Arbeit unter Studiengruppen, Online-Kauf von Aufsätzen. KI hat einfach die Abkürzung demokratisiert und sie allen zugänglich gemacht, nicht nur denen mit Ressourcen oder Verbindungen. Das Ausmaß hat sich geändert, aber das zugrundeliegende Problem, dass wir vom Prozess losgelöste Ergebnisse bewerten, existiert seit Jahrzehnten.
    </p>

    <h2>Welche Beobachtungen belegen eine Fertigkeit?</h2>

    <p>Ein Bericht kann eine perfekte Titration beschreiben. Sehen Sie die letzten Tropfen erneut an. Wie wurde der Endpunkt erkannt? Besprechen Sie die Bewertung des Vorgehens (<a
        href="https://www.oecd.org/en/publications/oecd-digital-education-outlook-2026_062a7394-en.html"
        target="_blank"
        rel="noopener noreferrer"
      >
        OECD, 2026
      </a>).</p>
    <h2>Wie virtuelle Labore Prozessbewertung ermöglichen</h2>

    <p>In WhimsyLabs können Lehrende die Aufzeichnung ansehen, die Gerätewahl prüfen und den Ablauf mit den Bewertungskriterien vergleichen.</p>

    <p>Zwei Studierende notieren dasselbe Volumen. Eine Person schwenkte nach jedem Tropfen, die andere schloss den Hahn vor dem Mischen. Welche Beobachtung war entscheidend? Was würden sie wiederholen?</p>

    <p>Eine Reflexionsfrage greift das eigene Vorgehen auf. Vergleichen Sie die vorgeschlagene Note mit der Erklärung. Lehrende entscheiden über die endgültige Note.</p>
    {labFigure('replay', 'de')}

    <h2>Die Bewertungskrise ist auch eine Chance</h2>

    <p>
      Die HEPI-Umfrage zeigt etwas, das jeden Pädagogen beunruhigen sollte: Fast zwei Drittel der Studierenden (65%) sagen, dass sich die Bewertung als Reaktion auf KI erheblich verändert hat, und viele artikulieren Angst vor falschen Anschuldigungen wegen Fehlverhaltens. Studierende leben in einer Überwachungsumgebung, in der ihre authentische Arbeit als betrügerisch markiert werden könnte, während KI-unterstützte Arbeit unentdeckt bleiben könnte. Die Anreize sind pervers.
    </p>

    <p>
      Aber dieselbe Umfrage zeigt einen Weg nach vorn. Studierende sehen KI-Fähigkeiten überwältigend als wesentlich an, wobei 68% glauben, dass diese Fähigkeiten notwendig sind, um in der heutigen Welt erfolgreich zu sein. Sie versuchen nicht zu betrügen. Sie versuchen, Fähigkeiten zu entwickeln, die sie korrekt als wichtig wahrnehmen. Das Problem ist, dass aktuelle Bewertungsstrukturen sie zwingen, zwischen der Entwicklung von KI-Kompetenz und dem Nachweis von Fachwissen zu wählen, wenn beides gleichzeitig möglich sein sollte.
    </p>

    <p>
      Prozessorientierte Bewertung löst diese Spannung. Wenn wir bewerten, wie Studierende denken, statt was sie produzieren, wird KI zu einem Werkzeug statt zu einer Bedrohung. Studierende können KI nutzen, um Lektüre zusammenzufassen, Entwurfsgliederungen zu erstellen oder ihre Argumentation zu überprüfen, während sie weiterhin auf die kognitive Arbeit bewertet werden, die zählt: Hypothesen bilden, Daten interpretieren, sich an unerwartete Ergebnisse anpassen und praktische Laborfähigkeiten entwickeln, die keine KI replizieren kann.
    </p>

    <h2>Was das für die naturwissenschaftliche Bildung bedeutet</h2>

    <p>Die Aufzeichnung zeigt Handlungen in der Simulation. Sie beweist keine Urheberschaft und schließt fremde Hilfe nicht aus. Prüfen Sie praktische Handgriffe auch im Labor.</p>

    <p>
      Die HEPI-Autoren schließen, dass "Institutionen eine entscheidende Rolle dabei spielen, sicherzustellen, dass KI das Lernen verbessert statt es zu vermindern." Sie empfehlen strukturierte KI-Einführung, Lehrplanänderungen zur expliziten Vermittlung von KI-Fähigkeiten und klare bewertungsspezifische Leitlinien. All das ist wichtig. Aber die grundlegendste erforderliche Änderung ist das Überdenken dessen, was wir überhaupt bewerten.
    </p>

    <p>
      Vergleichen Sie nach dem Kurs einige Berichte mit den Aufzeichnungen. Welche Entscheidungen wären beim Lesen allein unbemerkt geblieben?
    </p>

    <>
      <h2>Verwandte Artikel</h2>
      <ul>
        <li>
          <a href="/de/blog/oecd-process-oriented-assessment-validation/">
            OECD sagt: Bewerten Sie den Prozess, nicht das Produkt
          </a>
        </li>
        <li>
          <a href="/de/blog/ai-text-grading-fails-process-assessment-works/">
            Warum KI-Textbewertung scheitert und Prozessbewertung funktioniert
          </a>
        </li>
        <li>
          <a href="/de/blog/process-based-lab-assessment-future/">
            Den Prozess bewerten, nicht die Antwort: Die Zukunft der Laborbewertung
          </a>
        </li>
        <li>
          <a href="/de/blog/ai-assessment-crisis-solution/">
            KI und die Bewertungskrise: Eine praktische Lösung
          </a>
        </li>
      </ul>
    </>

    <div className="references-section">
      <h3>Referenzen</h3>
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
          OECD. (2026). OECD Digital Education Outlook 2026: Exploring Effective Uses of Generative AI in Education. OECD Publishing.{" "}
          <a href="https://www.oecd.org/en/publications/oecd-digital-education-outlook-2026_062a7394-en.html" target="_blank" rel="noopener noreferrer">
            https://www.oecd.org/en/publications/oecd-digital-education-outlook-2026_062a7394-en.html
          </a>
        </li>
      </ul>
    </div>
  </>
);
