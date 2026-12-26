import { labFigure } from '../../labFigure';
import React from "react";
export const title = "Warum KI eine Pipettiertechnik nicht falsch bewerten kann";
export const description = "KI-Bewertungssysteme scheitern bei der Interpretation schriftlicher Antworten, aber prozessbasierte Bewertung physischer Handlungen in virtuellen Laboren eliminiert Mehrdeutigkeiten vollständig. Hier erfahren Sie, warum das Messen von Handlungen besser ist als das Analysieren von Texten.";
export const keywords = [
  "KI-Bewertungsprobleme",
  "prozessbasierte Bewertung",
  "virtuelles Labor Bewertung",
  "KI-Bewertungsfehler",
  "automatisierte Aufsatzbewertung",
  "virtuelles Labor",
  "naturwissenschaftliche Bildungsbewertung",
  "Bildungstechnologie"
];

export const content = (
  <>
    <p>
      Ein Schüler schreibt, dass eine chemische Reaktion "mindestens einen Katalysator" erfordert. Das KI-Bewertungssystem interpretiert dies als "nur einen Katalysator" und zieht Punkte ab. Der Schüler legt Einspruch ein. Der Lehrer überprüft die Antwort. Die Antwort war richtig. Die KI hat sie falsch verstanden.
    </p>

    <p>
      Dies ist kein hypothetisches Szenario. Berichte über KI-Bewertungsfehler bei textbasierten Prüfungen sind an Bildungseinrichtungen aufgetaucht, von standardisierten Tests bis hin zu Universitätskursen. Das Muster ist konsistent: KI-Systeme, die auf Sprachmustern trainiert wurden, kämpfen mit der inhärenten Mehrdeutigkeit schriftlicher Ausdrucksweise. Sie bestrafen korrekte Antworten mit unerwarteter Formulierung. Sie belohnen selbstbewusst klingenden Unsinn. Sie versagen genau dort, wo menschliches Urteilsvermögen erfolgreich ist.
    </p>

    <p>
      Währenddessen erweist sich ein anderer Ansatz zur Bewertung als weitaus zuverlässiger. An der Arizona State University bewertet das{" "}
      <a
        href="https://www.dreamscapelearn.com/research"
        target="_blank"
        rel="noopener noreferrer"
      >
        Dreamscape Learn Programm
      </a>{" "}
      Studierende nicht nach dem, was sie schreiben, sondern nach den Denkschritten, die sie in immersiven VR-Erfahrungen unternehmen. Frühe Studien zeigen, dass Studierende, die an diesen prozessbasierten Bewertungen teilnehmen, dramatisch bessere Labornoten erzielen als Kommilitonen in konventionellen Kursen. Der Grund ist einfach: Wenn Sie bewerten, was Studierende <em>tun</em> statt was sie <em>sagen</em>, verschwindet die Mehrdeutigkeit.
    </p>

    <h2>Warum kämpft KI mit schriftlicher Bewertung?</h2>

    <p>
      Sprache ist von Natur aus mehrdeutig. Der Ausdruck "mindestens einer" kann "einer oder mehrere" bedeuten (korrekt) oder von einem System, das nach präziser Terminologie sucht, als "genau einer" missverstanden werden. Der Satz "die Reaktion erfordert Wärme" könnte als falsch markiert werden, weil die Bewertungskriterien "thermische Energie" oder "erhöhte Temperatur" angaben.
    </p>

    <p>
      Forschung zu automatisierten Aufsatzbewertungssystemen hat diese Fehler ausführlich dokumentiert. Eine Studie aus dem Jahr 2023 in{" "}
      <a
        href="https://www.ncbi.nlm.nih.gov/pmc/articles/PMC10162923/"
        target="_blank"
        rel="noopener noreferrer"
      >
        Educational Technology Research and Development
      </a>{" "}
      fand heraus, dass KI-Bewertungssysteme signifikante Abweichungen bei der Bewertung identischer Inhalte zeigten, wenn sie mit unterschiedlichen Formulierungen präsentiert wurden. Die Systeme bestraften unkonventionelle Satzstrukturen, selbst wenn der wissenschaftliche Inhalt akkurat war.
    </p>

    <p>
      Das grundlegende Problem ist, dass KI-Textinterpretation auf Mustererkennung basiert. Das System lernt, wie "korrekte" Antworten typischerweise aussehen, und bewertet Einreichungen basierend auf der Ähnlichkeit zu diesen Mustern. Wenn ein Schüler korrektes Verständnis auf unerwartete Weise ausdrückt, erkennt das System es nicht.
    </p>

    {labFigure('quiz', 'de')}

    <h2>Wie sieht prozessbasierte Bewertung aus?</h2>

    <p>
      Prozessbasierte Bewertung kehrt das traditionelle Modell um. Anstatt Studierende zu bitten zu beschreiben, was sie tun würden, und ihre Sprache zu analysieren, beobachten Sie, was sie tatsächlich tun, und messen es direkt.
    </p>

    <p>
      In einem virtuellen Chemielabor bedeutet dies, zu verfolgen, ob ein Schüler:
    </p>

    <ul>
      <li>Das korrekte Volumen des Reagenz pipettiert hat (nicht ob er "2,5 ml" oder "2,5 Milliliter" geschrieben hat)</li>
      <li>Den Kolben geschwenkt hat, um die Lösung zu mischen (nicht ob er "Agitation" erwähnt hat)</li>
      <li>Den Meniskus auf Augenhöhe abgelesen hat (nicht ob er die richtige Messtechnik beschrieben hat)</li>
      <li>Das Reagenz tropfenweise nahe dem Endpunkt zugegeben hat (nicht ob er den Begriff "inkrementelle Zugabe" verwendet hat)</li>
    </ul>

    <p>
      Es gibt keine Mehrdeutigkeit in diesen Messungen. Entweder hat der Schüler 2,5 ml hinzugefügt oder nicht. Entweder hat er die Pipette richtig positioniert oder nicht. Das Bewertungssystem muss keine Sprache interpretieren, weil es physische Handlungen direkt misst.
    </p>

    <p>
      Die Arbeit der Arizona State University mit Dreamscape Learn demonstriert dieses Prinzip in großem Maßstab. In ihren VR-Biologiekursen lösen Studierende Probleme in immersiven Umgebungen, in denen ihr Denkprozess durch ihre Handlungen erfasst wird, nicht durch ihre schriftlichen Erklärungen. Die{" "}
      <a
        href="https://www.insidehighered.com/news/tech-innovation/teaching-learning/2024/09/26/asus-required-virtual-reality-lab-boosted"
        target="_blank"
        rel="noopener noreferrer"
      >
        Ergebnisse waren bemerkenswert
      </a>
      : Studierende in VR-basierten Sektionen erzielten höhere Noten und zeigten eine bessere Behaltensleistung von Konzepten als die in traditionellen Sektionen.
    </p>

    <h2>Das tiefere Problem mit textbasierter KI-Bewertung</h2>

    <p>
      Die Probleme mit der KI-Bewertung schriftlicher Arbeiten gehen über gelegentliche Fehlinterpretationen hinaus. Es gibt ein fundamentaleres Problem: Textbasierte Bewertung belohnt Schreibfähigkeiten über wissenschaftliche Kompetenz.
    </p>

    <p>
      Betrachten Sie zwei Studierende in einem Chemiekurs. Student A versteht Titration tiefgreifend, schreibt aber unbeholfen, mit ungenauer Sprache und Schachtelsätzen. Student B hat ein oberflächliches Verständnis, schreibt aber wunderschön, verwendet Fachterminologie fließend und konstruiert grammatisch perfekte Absätze. In einer textbasierten KI-Bewertung wird Student B wahrscheinlich höher punkten. In einer prozessbasierten Bewertung, bei der beide Studierenden eine tatsächliche Titration durchführen, wird das überlegene Verständnis von Student A sofort sichtbar.
    </p>

    <p>
      Dies ist nicht nur eine Frage der Fairness. Es ist eine Frage der Validität. Der Zweck der naturwissenschaftlichen Bewertung ist es, wissenschaftliche Kompetenz zu messen, nicht Schreibfähigkeit. Wenn wir beides vermischen, benachteiligen wir systematisch Studierende, die starke Wissenschaftler, aber schwache Schreiber sind.
    </p>

    <h2>Wie WhimsyLabs prozessbasierte Bewertung implementiert</h2>

    <p>
      Wir haben WhimsyLabs von Anfang an um prozessbasierte Bewertung herum konzipiert, weil wir verstanden haben, dass der wahre Wert virtueller Labore nicht in der Simulation physischer Erscheinungen liegt, sondern in der Erfassung des prozeduralen Wissens, das wissenschaftliche Praxis definiert.
    </p>

    <p>
      Wenn ein Schüler ein Experiment in WhimsyLabs durchführt, erfasst unser System:
    </p>

    <ul>
      <li><strong>Handlungssequenzen</strong>: Hat der Schüler die richtige Reihenfolge der Schritte befolgt? Hat er kritische Sicherheitsverfahren übersprungen?</li>
      <li><strong>Technikqualität</strong>: Wie stabil hat er die Pipette kontrolliert? Hat er Endpunkte angemessen angenähert?</li>
      <li><strong>Fehlerkorrektur</strong>: Wenn etwas schief ging, hat er es erkannt? Was hat er dagegen unternommen?</li>
      <li><strong>Wissenschaftliches Denken</strong>: Basierend auf Zwischenbeobachtungen, hat er seinen Ansatz angemessen angepasst?</li>
    </ul>

    <p>
      Nichts davon erfordert Sprachinterpretation. Ein Schüler aus Deutschland, Japan oder Spanien führt dieselbe Pipettierbewegung aus. Ein Schüler, der Englisch als Zweitsprache spricht, demonstriert dasselbe Verständnis, indem er einen Kolben im richtigen Moment schwenkt. Die universelle Sprache wissenschaftlicher Verfahren transzendiert die Mehrdeutigkeiten schriftlicher Ausdrucksweise.
    </p>

    <p>
      Unser KI-Tutor, WhimsyCat, verwendet diese Prozessdaten, um personalisiertes Feedback zu geben. Wenn ein Schüler einen Fehler macht, identifiziert WhimsyCat genau, was schief gegangen ist, nicht basierend auf der Analyse einer mehrdeutigen schriftlichen Erklärung, sondern basierend auf der Beobachtung der spezifischen Handlung, die von der korrekten Technik abwich.
    </p>

    {labFigure('cat', 'de')}

    <h2>Die Implikationen für KI in der Bewertung</h2>

    <p>
      Nichts davon bedeutet, dass KI keine Rolle in der Bildungsbewertung hat. Es bedeutet, dass KI am besten funktioniert, wenn sie auf eindeutige Daten angewendet wird. Natürliche Sprachverarbeitung ist schwierig, weil natürliche Sprache von Natur aus mehrdeutig ist. Physische Handlungen zu messen ist vergleichsweise einfach, weil physische Handlungen eindeutig sind.
    </p>

    <ul>
      <li><strong>KI für das einsetzen, was sie gut kann</strong>: Mustererkennung in strukturierten Daten, prozedurale Verfolgung, Identifizierung spezifischer Technikfehler</li>
      <li><strong>KI für das vermeiden, was sie schlecht kann</strong>: Interpretation mehrdeutiger Sprache, Bewertung kreativen Ausdrucks, Bewertung offener schriftlicher Antworten</li>
      <li><strong>Bewertungen um KI-Stärken herum gestalten</strong>: Anstatt KI zu zwingen, Textmehrdeutigkeit zu bewältigen, Bewertungen erstellen, die eindeutige Daten produzieren</li>
    </ul>

    <p>
      Virtuelle Labore bieten genau diese Neugestaltung. Anstatt dreißig schriftliche Laborberichte zu lesen, überprüft ein Lehrer ein Dashboard, das zeigt, welche Schüler mit bestimmten Techniken Schwierigkeiten hatten. Anstatt zu versuchen zu interpretieren, ob ein Schüler Titration aus einem Prosaparagraphen versteht, sieht der Lehrer Daten, die genau zeigen, wo die Pipettiertechnik jedes Schülers vom korrekten Verfahren abwich.
    </p>

    <h2>Über die Bewertung hinaus: Was Prozessdaten enthüllen</h2>

    <p>
      Prozessbasierte Bewertung vermeidet nicht nur die Fallstricke der Textinterpretation. Sie enthüllt Informationen, die textbasierte Bewertung grundsätzlich nicht erfassen kann.
    </p>

    <p>
      Betrachten Sie einen Schüler, der zur richtigen Antwort durch einen falschen Prozess gelangt. In einer textbasierten Bewertung, die nach dem Ergebnis einer Berechnung fragt, erhält dieser Schüler volle Punktzahl. In einer prozessbasierten Bewertung, die verfolgt, wie er zu diesem Ergebnis gelangt ist, wird die konzeptuelle Lücke sichtbar.
    </p>

    <p>
      Betrachten Sie einen Schüler, der das Konzept perfekt versteht, aber unter Zeitdruck einen prozeduralen Fehler macht. Textbasierte Bewertung könnte dies als falsches Verständnis bestrafen. Prozessbasierte Bewertung unterscheidet zwischen konzeptuellen Fehlern und Ausführungsfehlern.
    </p>

    <p>
      Der Reichtum an Prozessdaten ermöglicht eine Art von pädagogischer Einsicht, die traditionelle Bewertungsmethoden einfach nicht bieten können. Wenn wir nicht nur wissen, was Schüler geschlussfolgert haben, sondern wie sie dorthin gelangt sind, können wir effektiver unterrichten.
    </p>

    <h2>Die Zukunft der naturwissenschaftlichen Bewertung</h2>

    <p>
      Der aktuelle Moment in der Bildungstechnologie stellt uns vor eine Wahl. Wir können weiterhin versuchen, KI dazu zu bringen, geschriebene Sprache zu interpretieren, und gelegentliche Bewertungsfehler als Preis der Automatisierung akzeptieren. Oder wir können die Bewertung um Aufgaben herum neu gestalten, die eindeutige Daten produzieren, und die Fehler vollständig eliminieren.
    </p>

    <p>
      Virtuelle Labore repräsentieren einen Weg zu dieser Neugestaltung. Indem sie wissenschaftliche Verfahren von schriftlichen Beschreibungen in tatsächlich durchgeführte Handlungen übersetzen, schaffen sie Bewertungskontexte, in denen KI glänzt, anstatt zu kämpfen.
    </p>

    <p>
      Deshalb haben wir WhimsyLabs um prozessbasierte Bewertung herum aufgebaut. Nicht weil wir KI vermeiden wollten, sondern weil wir KI dort einsetzen wollten, wo sie am besten funktioniert. Das Ergebnis ist eine Bewertung, die gleichzeitig genauer, fairer und pädagogisch wertvoller ist als traditionelle Ansätze.
    </p>

    <p>
      KI kann eine Pipettiertechnik nicht falsch bewerten, weil es nichts zu missverstehen gibt. Die Handlung ist entweder korrekt erfolgt oder nicht. In dieser Klarheit liegt die Zukunft der naturwissenschaftlichen Bewertung.
    </p>

    <>
      <h2>Verwandte Artikel</h2>
      <ul>
        <li>
          <a href="/de/blog/ai-assessment-crisis-solution/">
            KI und die Bewertungskrise: Wie Prozessdaten alles verändern
          </a>
        </li>
        <li>
          <a href="/de/blog/vr-stem-education-research-pedagogical-scaffolding/">
            Neue VR-Forschung bestätigt: Technologie ohne Pädagogik versagt
          </a>
        </li>
        <li>
          <a href="/de/blog/edtech-critics-right-passive-learning-vs-active-labs/">
            Die Kritiker haben Recht: Die meiste EdTech ist nutzlos
          </a>
        </li>
      </ul>
    </>

    <div className="references-section">
      <h3>Referenzen</h3>
      <ul className="references-list">
        <li key="ref-1">
          ASU EdPlus Action Lab. (2022).{" "}
          <em>Dreamscape Learn Compendium: BIO 181 Spring 2022</em>. Arizona State University.
        </li>
        <li key="ref-2">
          Hamilton, L. S., Nussbaum, E. M., &amp; Snow, R. E. (2003). Interview procedures for validating science assessments.{" "}
          <em>Journal of Educational Research, 96</em>(3), 181-196.
        </li>
        <li key="ref-3">
          Inside Higher Ed. (2024). ASU's required virtual reality lab boosted grades, retention.{" "}
          <em>Inside Higher Ed</em>.
        </li>
      </ul>
    </div>
  </>
);
