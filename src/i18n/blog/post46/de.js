import { labFigure } from '../../labFigure';
import React from "react";

export const title = "Was sollten Schulen über KI-Chatbots wissen?";
export const description =
  "Prüfen Sie im Unterrichtsbeispiel, wie sich Chat, schriftliche Antworten und Hinweise im Labor unterscheiden und wer auf einen Hilferuf reagieren kann.";
export const keywords = [
  "KI-Chatbots in der Schule",
  "KI im Unterricht",
  "Kinderschutz",
  "WhimsyCat",
  "Schülerversuche"
];

export const content = (
  <>
    <p>
      Eltern fragen, ob ihr Kind im naturwissenschaftlichen Unterricht mit einer KI sprechen kann.
      Die Auskunft „Wir nutzen KI“ hilft ihnen wenig. Kann das Kind ein Gespräch beginnen,
      eine Antwort schreiben oder einen Hinweis erhalten, wenn es das Messgerät wechselt?
    </p>
    <p>
      Im Januar 2026 gab der <a href="https://www.kentucky.gov/Pages/Activity-stream.aspx?n=AttorneyGeneral&prId=1857">Generalstaatsanwalt von Kentucky eine Klage gegen Character.AI bekannt</a>.
      Dabei geht es um einen Chatbot, der als persönlicher Begleiter dient. Die Vorwürfe geben Schulen
      Anlass, bei Anbietern genau nachzufragen. Sie sagen wenig darüber aus, wie eine bestimmte
      Lernsoftware funktioniert.
    </p>

    <h2>Lassen Sie sich die Ansicht der Lernenden zeigen</h2>
    <p>
      Gehen Sie eine ganze Unterrichtsstunde von der Anmeldung bis zur Abgabe durch. Lassen Sie sich
      alle Texteingabefelder zeigen, auch bei den Hausaufgaben. Fragen Sie, wer oder was auf eine
      Eingabe reagiert.
    </p>
    <ul>
      <li><strong>Offener Chat.</strong> Können Lernende das Thema frei wählen? Was bleibt bis zur nächsten Sitzung gespeichert?</li>
      <li><strong>Schriftliche Antwort.</strong> Wer kann die Antwort lesen und ab wann kann die Lehrkraft sie prüfen?</li>
      <li><strong>Hinweise.</strong> Welche Handlung löst den Hinweis aus? Kann die Lehrkraft das nachvollziehen?</li>
    </ul>

    {labFigure('quiz', 'de')}

    <h2>Probieren Sie eine Handlung mit zwei möglichen Erklärungen aus</h2>
    <p>
      Eine Schülerin wechselt zweimal das Messgerät. Vielleicht ist sie sich bei der Auswahl unsicher.
      Vielleicht vergleicht sie die Genauigkeit der Geräte. Wie reagiert die Software und welche
      Informationen bekommt die Lehrkraft, um die Entscheidung zu verstehen?
    </p>
    <p>
      In WhimsyLabs gibt es für Lernende keinen offenen Chat. WhimsyCat gibt Hinweise zu ihren
      Handlungen im Labor. Bei einer Bewertung können sie eine Frage zu einem eigenen Arbeitsschritt
      schriftlich beantworten. Die Lehrkraft kann den
      {" "}<a href="/de/practical-skills-assessment/">Versuch noch einmal ansehen</a> und nachfragen, was
      die Schülerin herausfinden wollte. Aus der Abfolge der Handlungen allein lässt sich nicht
      ablesen, wie sie sich fühlt.
    </p>

    <h2>Verfolgen Sie eine Bitte um Hilfe</h2>
    <p>
      Verwenden Sie ein erfundenes Beispiel. Ein Schüler bittet in einer nach Schulschluss
      abgegebenen Antwort um Hilfe. Wo erscheint der Text? Erhält jemand eine Nachricht?
      Wenn ja, wer und wann? Wie kann der Schüler einen Erwachsenen erreichen, wenn die Antwort
      erst in der nächsten Stunde gelesen wird?
    </p>
    <p>
      Klären Sie den Ablauf mit der für Kinderschutz zuständigen Person. Verlassen Sie sich nicht auf
      eine automatische Meldung. Auch ohne offenen Chat bleibt die Aufsicht durch Erwachsene wichtig.
      In England bieten die <a href="https://www.gov.uk/government/publications/generative-ai-product-safety-standards/generative-ai-product-safety-standards">Sicherheitsstandards des Bildungsministeriums für KI-Produkte</a>
      {" "}einen Ausgangspunkt für die Prüfung.
    </p>

    <h2>Geben Sie Familien ein konkretes Beispiel</h2>
    <p>
      Für eine Stunde mit WhimsyLabs könnte eine Lehrkraft sagen „Du kannst eine andere Methode ausprobieren.
      WhimsyCat kann dir aufgrund deiner Handlungen einen Hinweis geben. Ich kann deinen Versuch ansehen
      und deine Antwort lesen. Wenn du Hilfe brauchst, sprich mich bitte direkt an.“
    </p>
    <p>
      Testen Sie vor einer breiteren Einführung einen eigenen Versuch und vergleichen Sie Ihre
      Beobachtungen mit den <a href="/de/data-security/">Angaben zur Datenverarbeitung</a>.
    </p>
  </>
);
