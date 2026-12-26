import { labFigure } from '../../labFigure';
import React from "react";
export const title = "Neue VR-Studie: Technologie ohne Pädagogik reicht nicht";
export const description = "Eine Studie in Frontiers in Virtual Reality begleitete den semesterlangen VR-Einsatz in der Neuroanatomie. Das Ergebnis? Die Lehrkraft verstand das Potenzial von VR, aber es fehlte ihr an pädagogischem Wissen. Hier erfahren Sie, was virtuelle Labore wirklich brauchen, um zu funktionieren.";
export const keywords = [
  "VR-MINT-Bildung",
  "Lernen mit Virtual Reality",
  "Forschung naturwissenschaftliche Bildung",
  "pädagogisches Scaffolding",
  "virtuelle Labore",
  "Bildungstechnologie",
  "TPACK-Modell",
  "Schülermotivation"
];
export const content = (
  <>
    <p>
      Die meiste Forschung zu Virtual Reality in der Bildung betrachtet kurze Phasen: hier eine 20-minütige Intervention, dort eine einstündige Sitzung. Diese Momentaufnahmen verraten uns, ob Schüler VR ansprechend finden (das tun sie meistens) und ob sie sich unmittelbar danach an Inhalte erinnern (das tun sie meistens). Aber was passiert, wenn VR Woche für Woche, ein ganzes Semester lang, zu einem regulären Bestandteil eines Kurses wird?
    </p>

    <p>
      Eine neue Studie, veröffentlicht in{" "}
      <a
        href="https://www.frontiersin.org/journals/virtual-reality/articles/10.3389/frvir.2026.1783834/full"
        target="_blank"
        rel="noopener noreferrer"
      >
        Frontiers in Virtual Reality
      </a>{" "}
      (<a href="https://doi.org/10.3389/frvir.2026.1783834" target="_blank" rel="noopener noreferrer">Wu, Klassen &amp; White, 2026</a>) beantwortet diese Frage mit einer semesterlangen ethnografischen Untersuchung von VR in der Neuroanatomie im Grundstudium. Die Ergebnisse sind aufschlussreich, und für alle, die Bildungstechnologie entwickeln oder kaufen, tragen sie eine wichtige Botschaft: <strong>beeindruckende Technologie allein reicht nicht aus</strong>.
    </p>

    <h2>Was die Forschenden tatsächlich getan haben</h2>

    <p>
      Anders als typische VR-Studien, die Vorher- und Nachher-Testergebnisse nach einer kurzen Sitzung messen, begleiteten Wu und Kollegen ein Semester lang einen Neuroanatomie-Kurs im Grundstudium an einer kalifornischen Universität. Die Studierenden nutzten in ihren Laborsitzungen regelmäßig VR-Headsets, um 3D-Hirnstrukturen zu erkunden, sie zu drehen, hineinzuzoomen und neuronale Bahnen aus Blickwinkeln zu betrachten, die mit physischen Modellen oder 2D-Diagrammen unmöglich sind.
    </p>

    <p>
      Die Forschenden nutzten zwei theoretische Rahmenmodelle, um das Beobachtete zu analysieren. Das erste, <strong>TPACK</strong> (Technological Pedagogical Content Knowledge), untersucht, was Lehrkräfte wissen und wie sie Technologie, Pädagogik und Fachinhalte integrieren. Das zweite, <strong>EVT</strong> (Expectancy-Value Theory), betrachtet die Schülermotivation: Erwarten die Schüler, erfolgreich zu sein? Sehen sie einen Wert in der Aufgabe? Welche Kosten (Aufwand, Frustration, Verwirrung) erleben sie?
    </p>

    <p>
      Die Kombination ist clever. TPACK sagt uns etwas über die Seite der Lehrkraft. EVT sagt uns etwas über die Seite der Schüler. Zusammen zeigen sie, ob die Umsetzung von VR in der Praxis tatsächlich funktioniert.
    </p>

    <h2>Die Lehrkraft verstand das Potenzial von VR. Aber nicht, wie man damit unterrichtet.</h2>

    <p>
      Hier wird es interessant. Die Lehrkraft in dieser Studie verfügte über starkes <strong>Technological Content Knowledge</strong>. Sie verstand, warum VR gut für die Neuroanatomie war: dreidimensionale Visualisierung komplexer Hirnstrukturen, die Möglichkeit, Modelle zu manipulieren und zu drehen, das Erkennen räumlicher Beziehungen, die flache Diagramme nicht vermitteln können. Das <em>Was</em> von VR war klar.
    </p>

    <p>
      Doch das <strong>Technological Pedagogical Knowledge</strong> der Lehrkraft war schwach. Sie verstand, was VR zeigen konnte. Sie verstand nicht, wie man damit unterrichtet. Es gab keine strukturierte Anleitung für die Schüler, wie sie die VR-Umgebung produktiv nutzen sollten. Es gab keine scaffoldeten Lernaktivitäten, die vom Einfachen zum Komplexen aufbauten. Die Annahme schien zu sein, dass die Technologie selbst das Unterrichten übernehmen würde.
    </p>

    <p>
      Diese Lücke, starkes TCK, aber schwaches TPK, tritt bei der Einführung von Bildungstechnologie häufig auf. Begeisterte Lehrkräfte erkennen das Potenzial eines neuen Werkzeugs. Sie verstehen seine Möglichkeiten. Doch diese Möglichkeiten in eine wirksame Pädagogik zu übersetzen, erfordert eine andere Art von Wissen, und dieses Wissen fehlt oft.
    </p>

    {labFigure('manual', 'de')}

    <h2>Die Schüler fühlten sich verloren, frustriert und unsicher, warum sie das taten</h2>

    <p>
      Die Erfahrung der Schüler spiegelte die TPK-Lücke der Lehrkraft wider. Mithilfe des EVT-Rahmenmodells stellten die Forschenden fest, dass die Schüler Folgendes erlebten:
    </p>

    <ul>
      <li><strong>Geringe Erfolgserwartungen</strong>: Die Schüler waren unsicher, ob sie mit VR erfolgreich sein konnten oder wie Erfolg überhaupt aussah</li>
      <li><strong>Unklarer Nutzwert</strong>: Warum nutzten sie VR anstelle traditioneller Methoden? Wie würde ihnen das als zukünftige Gesundheitsfachkräfte helfen?</li>
      <li><strong>Hohe „Kosten“</strong>: Der Aufwand, das VR-System zu erlernen, die kognitive Belastung beim Navigieren einer ungewohnten Oberfläche und die Frustration, wenn die Dinge nicht wie erwartet funktionierten</li>
    </ul>

    <p>
      Manche Schüler fanden VR durchaus ansprechend. Der intrinsische Interessenswert war da, zumindest anfangs. Doch dieses durch Neuheit angetriebene Interesse konnte die angesammelten Frustrationen nicht überwinden. Wenn Schüler nicht wissen, warum sie etwas tun, wenn die Erfolgskriterien vage sind und wenn die Oberfläche mehr Verwirrung als Klarheit schafft, liefert selbst beeindruckende Technologie kein Lernen.
    </p>

    <p>
      Die Forschenden beschreiben eine <strong>Diskrepanz zwischen den Annahmen der Lehrkraft und der Realität der Schüler</strong>. Die Lehrkraft ging davon aus, dass die Schüler intuitiv wissen würden, wie man mit VR lernt. Die Schüler brauchten viel mehr Anleitung, als sie erhielten.
    </p>

    <h2>Technologie ohne Pädagogik ist nur teure Hardware</h2>

    <p>
      Diese Studie reiht sich in eine wachsende Zahl von Belegen ein, dass Bildungstechnologie aufgrund ihres pädagogischen Designs erfolgreich ist oder scheitert, nicht aufgrund ihrer technischen Fähigkeiten. Sie können die ausgefeilteste VR-Hardware der Welt besitzen. Wenn Lehrkräfte nicht wissen, wie man damit unterrichtet, und wenn die Schüler kein angemessenes Scaffolding erhalten, wird die Technologie zu einer teuren Ablenkung statt zu einem Lernwerkzeug.
    </p>

    <p>
      Die Forschenden schlagen ein <strong>TPACK-EVT-Integrationsmodell</strong> vor, das das Wissen der Lehrkraft mit der Schülermotivation verbindet. Wenn Lehrkräfte über starkes Technological Pedagogical Knowledge verfügen, gestalten sie Aktivitäten, die den Schülern klare Erwartungen vermitteln (was die Erfolgserwartungen erhöht), explizite Verbindungen zu beruflichen Zielen herstellen (was den Nutzwert erhöht) und angemessene Unterstützungsstrukturen bieten (was die wahrgenommenen Kosten senkt). Die beiden Rahmenmodelle sind nicht unabhängig voneinander. Was Lehrkräfte wissen, prägt, wie Schüler Lerntechnologie erleben.
    </p>

    <h2>Wie WhimsyLabs die TPK-Lücke schließt</h2>

    <p>
      Wir lesen Forschung wie diese und denken: Genau deshalb haben wir WhimsyLabs so konzipiert, wie wir es getan haben. Wir wussten von Anfang an, dass es nicht ausreicht, Schulen virtuelle Laborsoftware zu geben. Die Software selbst musste die Pädagogik einbetten.
    </p>

    <p>
      Unser KI-Tutor, <strong>WhimsyCat</strong>, existiert speziell, um die TPK-Lücke zu schließen. Lehrkräfte, die WhimsyLabs nutzen, müssen nicht herausfinden, wie man mit virtuellen Laboren unterrichtet, weil das Scaffolding in die Erfahrung eingebaut ist. WhimsyCat bietet den Schülern Anleitung in Echtzeit: Es erklärt, was sie tun und warum, gibt ihnen Impulse, wenn sie nicht weiterkommen, stellt Fragen, die wissenschaftliches Denken entwickeln, und passt sich an das individuelle Tempo und den Grad der Verwirrung an.
    </p>

    <p>
      Dies adressiert direkt die EVT-Bedenken, die die Studie identifiziert hat:
    </p>

    <ul>
      <li><strong>Erfolgserwartungen</strong>: WhimsyCat sagt den Schülern, worauf sie hinarbeiten, und bestätigt, wenn sie auf dem richtigen Weg sind. Die Erfolgskriterien sind explizit, nicht vorausgesetzt.</li>
      <li><strong>Nutzwert</strong>: Experimente verbinden sich mit realen Anwendungen. Die Schüler verstehen, warum eine korrekte Pipettiertechnik wichtig ist. Sie begreifen, wie Titration mit pharmazeutischen Tests oder Umweltüberwachung zusammenhängt.</li>
      <li><strong>Kostenreduzierung</strong>: Die Oberfläche ist browserbasiert, läuft auf Chromebooks und erfordert keine Lernkurve für ein VR-Headset. Wenn Schüler Schwierigkeiten haben, bemerkt WhimsyCat dies und hilft sofort, anstatt die Frustration anwachsen zu lassen.</li>
    </ul>

    <p>
      Wir lösen auch das „semesterlange“ Problem, das die Studie hervorhebt. WhimsyLabs ist für den dauerhaften Einsatz konzipiert, nicht für einmalige Demos. Unsere <strong>prozessbasierte Bewertung</strong> erfasst, wie Schüler über mehrere Sitzungen hinweg arbeiten, und verfolgt die Entwicklung von Technik und experimentellem Denken im Zeitverlauf. Lehrkräfte erhalten Dashboards, die Lernverläufe zeigen, nicht nur Momentaufnahmen einzelner Sitzungen.
    </p>

    {labFigure('goggles', 'de')}

    <h2>Pädagogik zuerst, Technologie zweitrangig</h2>

    <p>
      Die Wu-Studie bekräftigt etwas, an das wir fest glauben: Technologie sollte der Pädagogik dienen, nicht umgekehrt. Für Schulen ist es verlockend, beeindruckende Hardware zu kaufen und anzunehmen, dass Lernen daraus folgen wird. So funktioniert es selten.
    </p>

    <p>
      Wenn Sie eine beliebige Bildungstechnologie bewerten, stellen Sie diese Fragen:
    </p>

    <ul>
      <li>Erfordert das Produkt, dass Lehrkräfte neues pädagogisches Wissen entwickeln? Oder bettet es diese Pädagogik in die Erfahrung ein?</li>
      <li>Bietet es Scaffolding für die Schüler? Oder geht es davon aus, dass die Schüler die Dinge selbst herausfinden?</li>
      <li>Reduziert es die kognitive Belastung und Frustration? Oder schafft es neue Barrieren?</li>
      <li>Kann es nachhaltig über ein Semester oder Jahr hinweg eingesetzt werden? Oder ist es eine Neuheit, deren Reiz verfliegt?</li>
    </ul>

    <p>
      VR und andere immersive Technologien haben echtes Potenzial für die naturwissenschaftliche Bildung. Die dreidimensionale Visualisierung von Molekülstrukturen, anatomischen Systemen und physikalischen Konzepten bietet Vorteile, die flache Bildschirme nicht erreichen können. Doch dieses Potenzial wird nur dann zu echtem Lernen, wenn die Technologie in ein durchdachtes pädagogisches Design eingebettet ist.
    </p>

    <h2>Von der Forschung zur Praxis</h2>

    <p>
      Studien wie diese sind wertvoll, weil sie über „Funktioniert VR?“ hinausgehen und zu „Wie und warum funktioniert oder scheitert VR?“ vordringen. Die kurzfristigen Interventionsstudien haben ihren Platz, aber sie übersehen die Komplexität, die bei dauerhaftem Einsatz entsteht. Schüler können Verwirrung für 30 Minuten ertragen. Wenn die Verwirrung wochenlang anhält, untergräbt sie Motivation und Lernen.
    </p>

    <p>
      Für Pädagogen und Verantwortliche, die virtuelle Laborsoftware in Betracht ziehen, bietet diese Forschung eine klare Warnung: Gehen Sie nicht davon aus, dass ausgefeilte Technologie automatisch ausgefeiltes Lernen hervorbringt. Fragen Sie Anbieter, wie ihre Produkte Lehrkräfte pädagogisch unterstützen. Fragen Sie, wie sie die Erfahrung der Schüler scaffolden. Fragen Sie, was passiert, wenn Schüler nicht weiterkommen oder verwirrt sind.
    </p>

    <p>
      Bei WhimsyLabs haben wir genau für diese Herausforderungen entworfen. WhimsyCat ist keine Dekoration. Es ist das pädagogische Scaffolding, das die Wu-Studie als unverzichtbar aufzeigt. Prozessbasierte Bewertung ist kein Marketing. Sie ist die Art und Weise, wie man bedeutungsvolles Lernen über ein ganzes akademisches Semester hinweg aufrechterhält, statt nur eine effektvolle Vorführung zu bieten.
    </p>

    <p>
      Technologie kann die naturwissenschaftliche Bildung verändern. Aber nur dann, wenn sie mit der passenden Pädagogik einhergeht.
    </p>

    <>
      <h2>Verwandte Artikel</h2>
      <ul>
        <li>
          <a href="/de/blog/oecd-ai-learning-paradox-virtual-labs/">
            Was gelingt der Klasse ohne Hinweise der KI?
          </a>
        </li>
        <li>
          <a href="/de/blog/edtech-critics-right-passive-learning-vs-active-labs/">
            Die Kritiker haben Recht: Die meiste EdTech ist nutzlos
          </a>
        </li>
        <li>
          <a href="/de/blog/ai-science-tutor-classroom-what-works/">
            KI-Naturwissenschafts-Tutoren: Was im Klassenzimmer wirklich funktioniert
          </a>
        </li>
      </ul>
    </>

    <div className="references-section">
      <h3>Referenzen</h3>
      <ul className="references-list">
        <li key="ref-1">
          Wu, X., Klassen, A., &amp; White, T. (2026). Understanding extended VR use in undergraduate STEM education: a focused ethnographic case study of neuroanatomy instruction.{" "}
          <em>Frontiers in Virtual Reality</em>.{" "}
          <a href="https://doi.org/10.3389/frvir.2026.1783834" target="_blank" rel="noopener noreferrer">
            https://doi.org/10.3389/frvir.2026.1783834
          </a>
        </li>
        <li key="ref-2">
          Mishra, P., &amp; Koehler, M. J. (2006). Technological pedagogical content knowledge: A framework for teacher knowledge.{" "}
          <em>Teachers College Record, 108</em>(6), 1017-1054.
        </li>
        <li key="ref-3">
          Eccles, J. S., &amp; Wigfield, A. (2002). Motivational beliefs, values, and goals.{" "}
          <em>Annual Review of Psychology, 53</em>(1), 109-132.
        </li>
      </ul>
    </div>
  </>
);
