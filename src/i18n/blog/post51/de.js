import { labFigure } from '../../labFigure';
import React from "react";
export const title = "Virtuelle Labore für Online-Schulen: Praktika auf Distanz";
export const description =
  "Online-Schulen unterrichten jedes Fach gut, nur eines nicht. Eine ehrliche Bestandsaufnahme, wie Fernschulen naturwissenschaftliche Praktika lösen und was wirklich funktioniert.";
export const keywords = [
  "Online-Schule Naturwissenschaften",
  "Praktika im Fernunterricht",
  "virtuelles Labor Online-Schule",
  "Akkreditierung Online-Unterricht",
  "Hausunterricht Naturwissenschaften",
  "naturwissenschaftliche Experimente digital",
  "Fernschule Chemie Praktikum",
  "virtuelle Laborsoftware"
];
export const content = (
  <>
    <p>
      Online-Schulen sind still und leise zu einem normalen Bestandteil des britischen Bildungswesens geworden. Das britische Bildungsministerium hat das Online Education Accreditation Scheme als direkte Reaktion auf das rasante Wachstum des Sektors eingeführt, und seine Statistikveröffentlichung vom Januar 2026 verzeichnete einen weiteren Anstieg des selbst gewählten Hausunterrichts in England (
      <a
        href="https://explore-education-statistics.service.gov.uk/find-statistics/elective-home-education"
        target="_blank"
        rel="noopener noreferrer"
      >
        DfE, 2026
      </a>
      ). Akkreditierte Anbieter unterrichten heute den vollständigen britischen Lehrplan für Zehntausende Schülerinnen und Schüler, von denen manche auf einer anderen Erdhalbkugel sitzen als ihre Lehrkräfte.
    </p>

    <p>
      Diese Schulen erledigen das meiste mindestens so gut wie eine Präsenzschule, manches sogar besser. Live-Unterricht in kleinen Gruppen, flexible Stundenpläne und echte Zugänglichkeit für Lernende, die kein Schulgebäude betreten können, sind reale Stärken. Dann kommen die Naturwissenschaften, und das Modell stößt an eine Wand, über die auch der beste Unterricht nicht hinweghilft: Irgendwann muss eine Schülerin oder ein Schüler Geräte in die Hand nehmen.
    </p>

    {labFigure('bench', 'de')}

    <h2>Warum sind Praktika der schwierigste Teil des Online-Unterrichts?</h2>

    <p>
      Weil experimentelle Naturwissenschaft kein Wissensbestand ist. Sie ist ein Bündel körperlicher Fertigkeiten. Man kann aus einem Lehrbuch, aus einem Video oder von einer hervorragenden Lehrkraft im Videocall lernen, was eine Titration ist. Nichts davon lehrt, mit einer Hand den Hahn zu regeln, während die andere den Kolben schwenkt, den Meniskus auf Augenhöhe abzulesen oder zu bemerken, dass der eben erreichte Farbumschlag einen Tropfen zu spät kam.
    </p>

    <p>
      Jedes andere Fach an einer Online-Schule verliert auf Distanz nur an Rand. Geschichte verliert den Seminarraum. Mathematik verliert die Tafel. Die Naturwissenschaften verlieren genau jene Lernform, die sie vom bloßen Lesen über Naturwissenschaft unterscheidet. Deshalb ist das Praktikumsangebot die Frage, die interessierte Eltern Online-Schulen am häufigsten stellen, und zugleich diejenige, auf die eine ehrliche Antwort am schwersten fällt.
    </p>

    <h2>Wie lösen Online-Schulen Praktika derzeit?</h2>

    <p>
      Vier Ansätze sind gebräuchlich, und jeder löst einen Teil des Problems.
    </p>

    <p>
      <strong>Präsenzblöcke an Partnerstandorten.</strong> Lernende reisen zu einem realen Labor, oft an einer Partnerschule oder Universität, für einen konzentrierten Block Laborarbeit. Das ist die einzige Option, die echte praktische Erfahrung liefert, und genau deshalb ist sie das Rückgrat fast jedes ernsthaften naturwissenschaftlichen Online-Angebots. Ihre Grenzen sind geografisch und finanziell. Eine Schule mit Lernenden über mehrere Zeitzonen hinweg kann sie nicht alle an dieselbe Laborbank holen, und Familien, die sich aus Gründen der Zugänglichkeit oder Gesundheit für Online-Bildung entschieden haben, sind häufig genau diejenigen, die am wenigsten reisen können.
    </p>

    <p>
      <strong>Experimentierkoffer für zu Hause.</strong> Geräte zu verschicken funktioniert für eine wirklich brauchbare Teilmenge von Experimenten, besonders in der Biologie und in der risikoarmen Chemie. Es scheitert an allem, wofür ein Abzug, ein Netzanschluss, eine Zentrifuge, regulierte Substanzen oder eine Aufsicht nötig sind, die Eltern nicht sinnvoll leisten können. Versandkosten und internationale Zollverfahren erschweren es bei einer weltweit verteilten Lerngruppe zusätzlich.
    </p>

    <p>
      <strong>Demonstrationsvideo.</strong> Günstig, sicher und für alle gleichzeitig verfügbar. Es ist aber auch passiv. Einer erfahrenen Fachkraft bei einer makellosen Destillation zuzusehen zeigt Lernenden, wie Erfolg aussieht, und fast nichts darüber, wie man ihn erreicht. Wir haben bereits darüber geschrieben, warum{" "}
      <a href="/de/blog/edtech-critics-right-passive-learning-vs-active-labs/">die meisten Bildungstechnologien an ihrer Passivität scheitern</a>, und das Demonstrationsvideo ist dafür in den Naturwissenschaften das deutlichste Beispiel.
    </p>

    <p>
      <strong>Simulation.</strong> Der naheliegende Kandidat, und derjenige, bei dem die Qualität am stärksten schwankt. Eine Klick-Simulation, die Lernende auf einem festen Pfad entlangführt und falsche Entscheidungen blockiert, ist einem interaktiven Video näher als einem Labor. Eine physikgetriebene Simulation, in der sich Geräte nach den Gesetzen der Physik verhalten, ist etwas völlig anderes.
    </p>

    <h2>Was muss ein virtuelles Labor leisten, um eine Laborbank zu ersetzen?</h2>

    <p>
      Wenn Simulation an einer Online-Schule echtes Gewicht tragen und nicht bloß den Prospekt schmücken soll, muss sie vier Hürden nehmen, an denen die meisten Plattformen scheitern.
    </p>

    <p>
      <strong>Sie muss Physik modellieren, nicht Animationen aneinanderreihen.</strong> Der Lerngewinn eines Praktikums entsteht aus der kausalen Verbindung zwischen dem, was man getan hat, und dem, was daraufhin geschah. Wenn zu schnell zugegebene Säure eine Fehlermeldung erzeugt statt eines Überschreitens des Äquivalenzpunkts, ist diese Verbindung durchtrennt, und die Lernenden haben gelernt, Anweisungen zu befolgen, statt zu experimentieren. Finkelstein und Kolleginnen und Kollegen fanden, dass physikbasierte Simulationen das konzeptuelle Verständnis deutlich stärker verbesserten als vereinfachte Animationen, und Kapurs Arbeiten zum produktiven Scheitern legen nahe, dass Lernende zunächst irren zu lassen die reine direkte Instruktion erheblich übertreffen kann.
    </p>

    <p>
      <strong>Sie muss bewerten, was die Lernenden getan haben, nicht was sie getippt haben.</strong> Eine Online-Schule kann nicht hinter jeder Schülerin und jedem Schüler eine Lehrkraft postieren. Erfasst die Plattform nur Endergebnisse, hat die Schule überhaupt keinen Beleg für praktische Kompetenz, also genau den Beleg, den sie am dringendsten braucht. Eine Plattform, die Handhabung, Reihenfolge, Sicherheitsverhalten und Technik aufzeichnet, gibt der Schule etwas, das eine Präsenzschule als selbstverständlich voraussetzt: die Beobachtung der Lernenden an der Laborbank durch eine Lehrkraft.
    </p>

    <p>
      <strong>Sie muss auf der Technik laufen, die die Familie schon besitzt.</strong> Lernende an Online-Schulen arbeiten mit privater Hardware über private Internetanschlüsse. Eine Plattform, die einen Gaming-PC oder ein VR-Headset voraussetzt, schließt genau die Lernenden aus, für die die Schule existiert. Browserbetrieb auf einem bescheidenen Chromebook ist hier kein Zugeständnis, sondern die Grundanforderung.
    </p>

    <p>
      <strong>Sie muss asynchron funktionieren.</strong> Eine Schule, die Stundenpläne für Großbritannien, den Nahen Osten und Südostasien bedient, hat zu jeder Tages- und Nachtzeit arbeitende Lernende. Praktische Arbeit, die eine Lehrkraft in Echtzeit erfordert, ist praktische Arbeit, zu der ein Teil der Lerngruppe keinen Zugang hat.
    </p>

    {labFigure('flasks', 'de')}

    <h2>Erfüllen simulierte Praktika die Anforderungen der Prüfungsanbieter?</h2>

    <p>
      Hier verdienen Online-Schulen eine klare Antwort statt eines Verkaufsgesprächs, also hier ist unsere: <strong>teilweise, und es hängt vom Abschluss ab.</strong> Jeder Anbieter, der behauptet, Simulation erfülle sämtliche Praktikumsanforderungen, hat die Prüfungsvorgaben nicht gelesen.
    </p>

    <p>
      Für das Practical Endorsement des A-level müssen Lernende die Common Practical Assessment Criteria in praktischer Arbeit unter Beobachtung einer Lehrkraft nachweisen. Simulation ersetzt das nicht, und wir würden das auch nicht behaupten. Was sie leistet, ist sicherzustellen, dass die knappe Zeit an einer echten Laborbank für Technik verwendet wird und nicht für Erklärungen, weil Ablauf und Gefahren bereits vertraut sind.
    </p>

    <p>
      Für die vorgeschriebenen GCSE-Praktika erfolgt die Bewertung schriftlich, und die Vorgaben verlangen, dass die Lernenden die praktische Arbeit tatsächlich durchgeführt haben. Schulen sollten die Position ihres eigenen Prüfungsanbieters prüfen, doch der praktische Wert der Simulation liegt hier darin, dass Lernende die schriftlichen Fragen mit echter Erfahrung der Geräte und ihrer Fehlerquellen angehen statt mit einer auswendig gelernten Vorschrift.
    </p>

    <p>
      Beim IB-Diplom ist das Bild deutlich offener. Die Scientific Investigation, die interne Bewertung im Wert von 20% der Fachnote, erlaubt ausdrücklich Untersuchungen auf Basis von Datenbanken, Modellierung, Simulation oder einer Mischung daraus neben praktischer Arbeit. Eine Online-Schule mit IB-Programm kann Simulation daher als vollwertigen Weg durch die interne Bewertung nutzen statt als Notlösung, worüber wir gesondert in{" "}
      <a href="/de/blog/ib-diploma-science-practicals-virtual-labs/">unserem Leitfaden zu IB-Naturwissenschaften online</a> geschrieben haben.
    </p>

    <h2>Wie sieht ein wirklich gutes Angebot aus?</h2>

    <p>
      Die Online-Schulen, die das am besten lösen, wählen nicht zwischen den vier Ansätzen. Sie ordnen sie in eine Abfolge. Die Simulation trägt das Volumen, weil sie als Einzige jeder Schülerin und jedem Schüler in jeder Zeitzone zu jeder Stunde offensteht. Experimentierkoffer decken die Versuche ab, die sich wirklich verschicken lassen. Präsenzzeit im Labor bleibt dem vorbehalten, was nur im Labor geschehen kann, und sie wird nach der Simulationsarbeit angesetzt und nicht davor, damit knappe und teure Laborstunden für praktische Technik genutzt werden statt für Sicherheitsbelehrungen und Vorführungen.
    </p>

    <p>
      Diese Umkehrung übersehen die meisten Schulen, und sie gehört klar ausgesprochen: Der Wert einer guten Simulation für eine Online-Schule liegt nicht nur darin, dass sie Laborzeit ersetzt, die die Schule nicht bieten kann. Er liegt darin, dass sie die Laborzeit, die die Schule <em>doch</em> bieten kann, um ein Vielfaches wertvoller macht.
    </p>

    <h2>Wo WhimsyLabs hineinpasst</h2>

    <p>
      Wir haben WhimsyLabs um eine Physik-Engine herum gebaut und nicht um ein Skript, sodass Lernende jedes Reagenz mit jedem Gerät kombinieren können und genau die Folgen erhalten, die ihre Arbeitsweise verdient hat. Es läuft im Browser auf den Chromebooks, Macs und PCs, die Familien ohnehin besitzen, VR ist eine optionale Erweiterung und keine Voraussetzung. Die Bewertung stützt sich darauf, was Lernende im Labor körperlich getan haben, sodass eine Online-Schule dokumentierte Belege praktischer Kompetenz für Lernende erhält, die sie nie an einer Laborbank sieht. Und weil WhimsyCat, unser Tutor, Verständnis aus Handlungen ableitet statt aus einem Chatfenster, begleitet er eine Schülerin, die um Mitternacht allein in Kuala Lumpur arbeitet, ohne dass in Großbritannien jemand wach sein muss.
    </p>

    <p>
      Nichts davon entkräftet das Argument für echte Laborerfahrung dort, wo eine Schule sie anbieten kann. Es bedeutet aber, dass die praktische naturwissenschaftliche Bildung keiner Schülerin und keines Schülers davon abhängt, ein Labor erreichen zu können.
    </p>

    <>
      <h2>Verwandte Artikel</h2>
      <ul>
        <li>
          <a href="/de/blog/flipped-practical-preloading-lab-skills/">
            Das umgedrehte Praktikum: schon kompetent an der Laborbank ankommen
          </a>
        </li>
        <li>
          <a href="/de/blog/ib-diploma-science-practicals-virtual-labs/">
            IB-Naturwissenschaften online: Simulation und Scientific Investigation
          </a>
        </li>
        <li>
          <a href="/de/blog/physicality-in-virtual-labs/">
            Physikalität in virtuellen Laboren: jenseits klassischer Simulationen
          </a>
        </li>
        <li>
          <a href="/de/blog/how-to-choose-virtual-lab-software-school/">
            Virtuelle Laborsoftware für weiterführende Schulen: ein Einkaufsleitfaden
          </a>
        </li>
      </ul>
    </>

    <div className="references-section">
      <h3>Quellen</h3>
      <ul className="references-list">
        <li key="ref-1">
          Department for Education. (2026). Elective home education statistics, England.{" "}
          <a href="https://explore-education-statistics.service.gov.uk/find-statistics/elective-home-education" target="_blank" rel="noopener noreferrer">
            https://explore-education-statistics.service.gov.uk/find-statistics/elective-home-education
          </a>
        </li>
        <li key="ref-2">
          Department for Education. Online Education Accreditation Scheme.{" "}
          <a href="https://www.gov.uk/government/publications/online-education-accreditation-scheme" target="_blank" rel="noopener noreferrer">
            https://www.gov.uk/government/publications/online-education-accreditation-scheme
          </a>
        </li>
        <li key="ref-3">
          International Baccalaureate Organization. Diploma Programme sciences guide: the scientific investigation.{" "}
          <a href="https://www.ibo.org/programmes/diploma-programme/curriculum/sciences/" target="_blank" rel="noopener noreferrer">
            https://www.ibo.org/programmes/diploma-programme/curriculum/sciences/
          </a>
        </li>
        <li key="ref-4">
          Finkelstein, N. D., et al. (2010). When learning about the real world is better done virtually. Physical Review Special Topics: Physics Education Research.
        </li>
        <li key="ref-5">
          Kapur, M. (2015). Learning from productive failure. Learning: Research and Practice, 1(1), 51&ndash;65.
        </li>
      </ul>
    </div>
  </>
);
