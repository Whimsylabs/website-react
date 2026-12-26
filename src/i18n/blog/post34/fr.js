import { labFigure } from '../../labFigure';
import React from "react";
export const title = "Étude VR : la technologie sans pédagogie ne suffit pas";
export const description = "Une étude de Frontiers in Virtual Reality a suivi l'usage de la VR sur tout un semestre en neuroanatomie. Le constat ? Les enseignants comprenaient le potentiel de la VR mais manquaient de savoir pédagogique. Voici ce dont les laboratoires virtuels ont vraiment besoin pour fonctionner.";
export const keywords = [
  "éducation STEM en VR",
  "apprentissage en réalité virtuelle",
  "recherche en éducation scientifique",
  "étayage pédagogique",
  "laboratoires virtuels",
  "technologie éducative",
  "cadre TPACK",
  "motivation des étudiants"
];
export const content = (
  <>
    <p>
      La plupart des recherches sur la réalité virtuelle dans l'éducation portent sur de courtes salves : une intervention de 20 minutes ici, une séance d'une heure là. Ces instantanés nous disent si les étudiants trouvent la VR engageante (c'est généralement le cas) et s'ils retiennent le contenu juste après (c'est généralement le cas). Mais que se passe-t-il quand la VR devient une partie régulière d'un cours, semaine après semaine, pendant tout un semestre ?
    </p>

    <p>
      Une nouvelle étude publiée dans{" "}
      <a
        href="https://www.frontiersin.org/journals/virtual-reality/articles/10.3389/frvir.2026.1783834/full"
        target="_blank"
        rel="noopener noreferrer"
      >
        Frontiers in Virtual Reality
      </a>{" "}
      (<a href="https://doi.org/10.3389/frvir.2026.1783834" target="_blank" rel="noopener noreferrer">Wu, Klassen &amp; White, 2026</a>) répond à cette question avec une étude ethnographique sur tout un semestre de la VR en neuroanatomie de premier cycle. Les résultats sont éclairants, et pour quiconque conçoit ou achète des technologies éducatives, ils portent un message important : <strong>disposer d'une technologie impressionnante ne suffit pas</strong>.
    </p>

    <h2>Ce que les chercheurs ont réellement fait</h2>

    <p>
      Contrairement aux études VR typiques qui mesurent les scores avant et après un test à la suite d'une brève séance, Wu et ses collègues se sont immergés dans un cours de neuroanatomie de premier cycle d'une université californienne pendant tout un semestre. Les étudiants utilisaient régulièrement des casques VR dans leurs séances de laboratoire pour explorer des structures cérébrales en 3D, les faire pivoter, zoomer, examiner les voies neurales sous des angles impossibles avec des modèles physiques ou des diagrammes en 2D.
    </p>

    <p>
      Les chercheurs ont utilisé deux cadres théoriques pour analyser leurs observations. Le premier, <strong>TPACK</strong> (Technological Pedagogical Content Knowledge), examine ce que les enseignants savent et comment ils intègrent technologie, pédagogie et matière. Le second, <strong>EVT</strong> (Expectancy-Value Theory), s'intéresse à la motivation des étudiants : s'attendent-ils à réussir ? Voient-ils de la valeur dans la tâche ? Quels coûts (effort, frustration, confusion) éprouvent-ils ?
    </p>

    <p>
      La combinaison est astucieuse. TPACK nous renseigne sur le versant enseignant. EVT nous renseigne sur le versant étudiant. Ensemble, ils révèlent si la mise en œuvre de la VR fonctionne réellement dans la pratique.
    </p>

    <h2>L'enseignant comprenait le potentiel de la VR. Mais pas comment enseigner avec.</h2>

    <p>
      C'est ici que les choses deviennent intéressantes. L'enseignant de cette étude possédait de solides <strong>connaissances technologiques du contenu</strong> (Technological Content Knowledge). Il comprenait pourquoi la VR était bénéfique pour la neuroanatomie : visualisation tridimensionnelle de structures cérébrales complexes, capacité de manipuler et de faire pivoter les modèles, perception de relations spatiales que des diagrammes plats ne peuvent transmettre. Le <em>quoi</em> de la VR était clair.
    </p>

    <p>
      Mais les <strong>connaissances pédagogiques technologiques</strong> (Technological Pedagogical Knowledge) de l'enseignant étaient faibles. Il comprenait ce que la VR pouvait montrer. Il ne comprenait pas comment enseigner avec. Il n'y avait aucune orientation structurée pour aider les étudiants à utiliser l'environnement VR de façon productive. Il n'y avait aucune activité d'apprentissage étayée allant du simple au complexe. L'hypothèse semblait être que la technologie elle-même ferait l'enseignement.
    </p>

    <p>
      Cet écart, un TCK solide mais un TPK faible, apparaît fréquemment dans l'adoption des technologies éducatives. Des enseignants enthousiastes voient le potentiel d'un nouvel outil. Ils en comprennent les capacités. Mais traduire ces capacités en une pédagogie efficace requiert un autre type de savoir, et ce savoir fait souvent défaut.
    </p>

    {labFigure('manual', 'fr')}

    <h2>Les étudiants se sentaient perdus, frustrés et incertains de la raison de tout cela</h2>

    <p>
      L'expérience des étudiants reflétait l'écart de TPK de l'enseignant. À l'aide du cadre EVT, les chercheurs ont constaté que les étudiants éprouvaient :
    </p>

    <ul>
      <li><strong>De faibles croyances d'attente</strong> : les étudiants n'étaient pas sûrs de pouvoir réussir avec la VR, ni même de ce à quoi la réussite ressemblait</li>
      <li><strong>Une valeur d'utilité floue</strong> : pourquoi utilisaient-ils la VR plutôt que des méthodes traditionnelles ? En quoi cela les aiderait-il en tant que futurs professionnels de santé ?</li>
      <li><strong>Un « coût » élevé</strong> : l'effort requis pour apprendre le système VR, la charge cognitive liée à la navigation dans une interface peu familière, et la frustration quand les choses ne fonctionnaient pas comme prévu</li>
    </ul>

    <p>
      Certains étudiants ont bien trouvé la VR engageante. La valeur d'intérêt intrinsèque était présente, du moins au départ. Mais cet intérêt porté par la nouveauté ne pouvait surmonter les frustrations accumulées. Quand les étudiants ne savent pas pourquoi ils font quelque chose, quand les critères de réussite sont vagues, et quand l'interface crée plus de confusion que de clarté, même une technologie impressionnante ne parvient pas à produire de l'apprentissage.
    </p>

    <p>
      Les chercheurs décrivent un <strong>désalignement entre les hypothèses de l'enseignant et la réalité des étudiants</strong>. L'enseignant supposait que les étudiants sauraient intuitivement comment apprendre à partir de la VR. Les étudiants avaient besoin de bien plus d'orientation qu'ils n'en ont reçu.
    </p>

    <h2>La technologie sans pédagogie n'est que du matériel coûteux</h2>

    <p>
      Cette étude rejoint un ensemble croissant de preuves selon lesquelles la technologie éducative réussit ou échoue en fonction de sa conception pédagogique, et non de ses capacités techniques. Vous pouvez disposer du matériel VR le plus sophistiqué au monde. Si les enseignants ne savent pas comment enseigner avec, et si les étudiants ne reçoivent pas un étayage adéquat, la technologie devient une distraction coûteuse plutôt qu'un outil d'apprentissage.
    </p>

    <p>
      Les chercheurs proposent un <strong>cadre d'intégration TPACK-EVT</strong> qui relie le savoir de l'enseignant à la motivation des étudiants. Lorsque les enseignants possèdent de solides connaissances pédagogiques technologiques, ils conçoivent des activités qui donnent aux étudiants des attentes claires (renforçant les croyances d'attente), des liens explicites avec les objectifs de carrière (renforçant la valeur d'utilité), et des structures de soutien appropriées (réduisant le coût perçu). Les deux cadres ne sont pas indépendants. Ce que les enseignants savent façonne la manière dont les étudiants vivent la technologie d'apprentissage.
    </p>

    <h2>Comment WhimsyLabs comble l'écart de TPK</h2>

    <p>
      Nous lisons des recherches comme celle-ci et nous nous disons : c'est exactement pour cette raison que nous avons conçu WhimsyLabs comme nous l'avons fait. Nous savions dès le départ que fournir aux écoles un logiciel de laboratoire virtuel ne suffisait pas. Le logiciel lui-même devait intégrer la pédagogie.
    </p>

    <p>
      Notre tuteur IA, <strong>WhimsyCat</strong>, existe spécifiquement pour combler l'écart de TPK. Les enseignants qui utilisent WhimsyLabs n'ont pas besoin de comprendre comment enseigner avec des laboratoires virtuels, car l'étayage est intégré à l'expérience. WhimsyCat fournit aux étudiants une orientation en temps réel : il explique ce qu'ils font et pourquoi, les relance quand ils sont bloqués, pose des questions qui développent la pensée scientifique, et s'adapte au rythme et au niveau de confusion de chacun.
    </p>

    <p>
      Cela répond directement aux préoccupations EVT identifiées par l'étude :
    </p>

    <ul>
      <li><strong>Croyances d'attente</strong> : WhimsyCat dit aux étudiants vers quoi ils travaillent et confirme quand ils sont sur la bonne voie. Les critères de réussite sont explicites, et non supposés.</li>
      <li><strong>Valeur d'utilité</strong> : les expériences sont reliées à des applications du monde réel. Les étudiants voient pourquoi une bonne technique de pipetage compte. Ils comprennent en quoi le titrage se rapporte aux essais pharmaceutiques ou à la surveillance environnementale.</li>
      <li><strong>Réduction du coût</strong> : l'interface fonctionne dans le navigateur, tourne sur des Chromebooks et n'exige aucune courbe d'apprentissage liée au casque VR. Quand les étudiants peinent, WhimsyCat le remarque et les aide immédiatement plutôt que de laisser la frustration s'accumuler.</li>
    </ul>

    <p>
      Nous traitons également le problème du « semestre entier » que l'étude met en lumière. WhimsyLabs est conçu pour un usage durable, pas pour des démonstrations ponctuelles. Notre <strong>évaluation fondée sur le processus</strong> capture la façon dont les étudiants travaillent au fil de multiples séances, en suivant le développement de la technique et de la pensée expérimentale dans le temps. Les enseignants obtiennent des tableaux de bord montrant les trajectoires d'apprentissage, et pas seulement des instantanés d'une seule séance.
    </p>

    {labFigure('goggles', 'fr')}

    <h2>La pédagogie d'abord, la technologie ensuite</h2>

    <p>
      L'étude de Wu renforce une conviction que nous partageons fortement : la technologie doit servir la pédagogie, et non l'inverse. Il est tentant pour les écoles d'acheter du matériel impressionnant en supposant que l'apprentissage suivra. Cela fonctionne rarement ainsi.
    </p>

    <p>
      Pour évaluer toute technologie éducative, posez-vous ces questions :
    </p>

    <ul>
      <li>Le produit exige-t-il des enseignants qu'ils développent de nouvelles connaissances pédagogiques ? Ou intègre-t-il cette pédagogie dans l'expérience ?</li>
      <li>Fournit-il un étayage aux étudiants ? Ou suppose-t-il que les étudiants se débrouilleront seuls ?</li>
      <li>Réduit-il la charge cognitive et la frustration ? Ou ajoute-t-il de nouvelles barrières ?</li>
      <li>Peut-il être utilisé de façon durable sur tout un trimestre ou une année ? Ou est-ce une nouveauté dont l'attrait s'estompe ?</li>
    </ul>

    <p>
      La VR et d'autres technologies immersives ont un potentiel réel pour l'éducation scientifique. La visualisation tridimensionnelle de structures moléculaires, de systèmes anatomiques et de concepts physiques offre des avantages que les écrans plats ne peuvent égaler. Mais ce potentiel ne se transforme en apprentissage réel que lorsque la technologie est enveloppée d'une conception pédagogique réfléchie.
    </p>

    <h2>De la recherche à la pratique</h2>

    <p>
      Des études comme celle-ci sont précieuses parce qu'elles dépassent la question « la VR fonctionne-t-elle ? » pour aborder « comment et pourquoi la VR fonctionne-t-elle ou échoue-t-elle ? » Les études d'interventions à court terme ont leur place, mais elles manquent les complexités qui émergent d'un usage prolongé. Les étudiants peuvent tolérer la confusion pendant 30 minutes. Quand la confusion persiste des semaines durant, elle mine la motivation et l'apprentissage.
    </p>

    <p>
      Pour les éducateurs et les administrateurs qui envisagent un logiciel de laboratoire virtuel, cette recherche offre un avertissement clair : ne supposez pas qu'une technologie sophistiquée produit automatiquement un apprentissage sophistiqué. Demandez aux fournisseurs comment leurs produits soutiennent les enseignants sur le plan pédagogique. Demandez comment ils étayent l'expérience des étudiants. Demandez ce qui se passe quand les étudiants sont bloqués ou désorientés.
    </p>

    <p>
      Chez WhimsyLabs, nous avons conçu nos produits pour relever précisément ces défis. WhimsyCat n'est pas un ornement. C'est l'étayage pédagogique que l'étude de Wu montre comme essentiel. L'évaluation fondée sur le processus n'est pas du marketing. C'est ainsi que l'on soutient un apprentissage véritable sur tout un trimestre académique plutôt que par une simple démonstration tape-à-l'œil.
    </p>

    <p>
      La technologie peut transformer l'éducation scientifique. Mais seulement lorsqu'elle s'accompagne de la pédagogie qui va avec.
    </p>

    <>
      <h2>Articles connexes</h2>
      <ul>
        <li>
          <a href="/fr/blog/oecd-ai-learning-paradox-virtual-labs/">
            Que font les élèves sans les indices de l’IA ?
          </a>
        </li>
        <li>
          <a href="/fr/blog/edtech-critics-right-passive-learning-vs-active-labs/">
            Les critiques ont raison : la plupart des EdTech sont inutiles
          </a>
        </li>
        <li>
          <a href="/fr/blog/ai-science-tutor-classroom-what-works/">
            Tuteurs IA en sciences : ce qui fonctionne vraiment en classe
          </a>
        </li>
      </ul>
    </>

    <div className="references-section">
      <h3>Références</h3>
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
