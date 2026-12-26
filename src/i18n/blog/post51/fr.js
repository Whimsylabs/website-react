import { labFigure } from '../../labFigure';
import React from "react";
export const title = "Laboratoires virtuels pour écoles en ligne : sciences à distance";
export const description =
  "Les écoles en ligne enseignent bien toutes les matières, sauf une. Regard honnête sur la façon dont l'enseignement à distance assure les travaux pratiques de sciences, et sur ce qui fonctionne vraiment.";
export const keywords = [
  "école en ligne sciences",
  "travaux pratiques à distance",
  "laboratoire virtuel enseignement à distance",
  "accréditation enseignement en ligne",
  "instruction en famille sciences",
  "sciences expérimentales à distance",
  "lycée en ligne sciences",
  "logiciel de laboratoire virtuel"
];
export const content = (
  <>
    <p>
      Les écoles en ligne sont devenues, sans bruit, une composante ordinaire du système éducatif britannique. Le ministère de l'Éducation du Royaume-Uni a créé l'Online Education Accreditation Scheme en réponse directe à la vitesse de croissance du secteur, et sa publication statistique de janvier 2026 a enregistré une nouvelle hausse de l'instruction en famille en Angleterre (
      <a
        href="https://explore-education-statistics.service.gov.uk/find-statistics/elective-home-education"
        target="_blank"
        rel="noopener noreferrer"
      >
        DfE, 2026
      </a>
      ). Les établissements accrédités enseignent aujourd'hui l'intégralité du programme britannique à des dizaines de milliers d'élèves, dont certains se trouvent dans un autre hémisphère que leurs professeurs.
    </p>

    <p>
      Ces écoles font l'essentiel au moins aussi bien qu'un établissement physique, et certaines choses mieux. L'enseignement en direct en petits groupes, la souplesse des emplois du temps et une accessibilité réelle pour les élèves qui ne peuvent pas se rendre dans un bâtiment sont de véritables atouts. Puis viennent les sciences, et le modèle se heurte à un mur qu'aucune qualité d'enseignement ne permet de franchir : à un moment donné, l'élève doit manipuler du matériel.
    </p>

    {labFigure('bench', 'fr')}

    <h2>Pourquoi les travaux pratiques sont-ils le point le plus difficile de la scolarité en ligne ?</h2>

    <p>
      Parce que la science expérimentale n'est pas un corpus de connaissances. C'est un ensemble de compétences physiques. Un élève peut apprendre ce qu'est un dosage dans un manuel, dans une vidéo ou avec un excellent professeur en visioconférence. Rien de tout cela ne lui apprend à contrôler un robinet d'une main tout en agitant un erlenmeyer de l'autre, à lire un ménisque à hauteur des yeux, ou à remarquer que le virage de couleur qu'il vient d'obtenir est arrivé une goutte trop tard.
    </p>

    <p>
      Toutes les autres matières d'une école en ligne se dégradent élégamment à distance. L'histoire perd une salle de séminaire. Les mathématiques perdent un tableau. Les sciences perdent le mode d'apprentissage tout entier qui les distingue de la simple lecture sur la science. C'est pourquoi l'offre de travaux pratiques est la question que les familles posent le plus souvent aux écoles en ligne, et celle à laquelle il est le plus difficile de répondre honnêtement.
    </p>

    <h2>Que font aujourd'hui les écoles en ligne pour les travaux pratiques ?</h2>

    <p>
      Quatre approches sont couramment employées, et chacune résout une partie du problème.
    </p>

    <p>
      <strong>Sessions en présentiel ou chez un partenaire.</strong> Les élèves se déplacent jusqu'à un laboratoire physique, souvent dans un établissement ou une université partenaire, pour un bloc concentré de travail à la paillasse. C'est la seule option qui offre une expérience manipulatoire authentique et, pour cette raison, elle constitue l'ossature de toute offre sérieuse de sciences en ligne. Ses limites sont géographiques et financières. Une école dont les élèves sont répartis sur plusieurs fuseaux horaires ne peut pas les réunir tous devant la même paillasse, et les familles qui ont choisi l'enseignement en ligne pour des raisons d'accessibilité ou de santé sont souvent celles qui peuvent le moins voyager.
    </p>

    <p>
      <strong>Kits de manipulation à domicile.</strong> Envoyer du matériel aux élèves fonctionne pour un sous-ensemble d'expériences réellement utile, en particulier en biologie et en chimie à faible risque. Cela échoue dès qu'il faut une hotte aspirante, une alimentation secteur, une centrifugeuse, des substances réglementées ou une surveillance adulte qu'un parent ne peut raisonnablement pas assurer. Les frais d'expédition et les douanes internationales compliquent encore les choses pour une cohorte mondiale.
    </p>

    <p>
      <strong>Vidéo de démonstration.</strong> Économique, sûre et accessible à tous en même temps. Elle est aussi passive. Regarder un technicien expérimenté réaliser une distillation sans faute apprend à l'élève à quoi ressemble la réussite, et presque rien sur la manière d'y parvenir. Nous avons déjà écrit sur les raisons pour lesquelles{" "}
      <a href="/fr/blog/edtech-critics-right-passive-learning-vs-active-labs/">la plupart des edtech échouent parce qu'elles sont passives</a>, et la vidéo de démonstration en est l'exemple le plus net en sciences.
    </p>

    <p>
      <strong>Simulation.</strong> Le candidat évident, et celui dont la qualité varie le plus violemment. Une simulation en clics qui conduit l'élève le long d'un parcours figé et bloque les mauvais choix tient davantage de la vidéo interactive que du laboratoire. Une simulation pilotée par la physique, où le matériel se comporte selon les lois physiques, est tout autre chose.
    </p>

    <h2>Que doit faire un laboratoire virtuel pour remplacer une paillasse ?</h2>

    <p>
      Si la simulation doit porter un poids réel dans une école en ligne plutôt que d'orner la brochure, elle doit franchir quatre barres que la plupart des plateformes n'atteignent pas.
    </p>

    <p>
      <strong>Elle doit modéliser la physique, pas enchaîner des animations.</strong> L'apprentissage dans un travail pratique naît du lien causal entre ce que vous avez fait et ce qui s'est produit. Si verser l'acide trop vite produit un message d'erreur plutôt qu'un dépassement du point d'équivalence, ce lien est rompu et l'élève a appris à suivre des consignes plutôt qu'à mener une expérience. Finkelstein et ses collègues ont montré que les simulations fondées sur la physique amélioraient la compréhension conceptuelle nettement plus que des animations simplifiées, et les travaux de Kapur sur l'échec productif suggèrent que laisser les élèves se tromper d'abord peut surpasser sensiblement l'instruction directe seule.
    </p>

    <p>
      <strong>Elle doit évaluer ce que l'élève a fait, pas ce qu'il a tapé.</strong> Une école en ligne ne peut pas placer un professeur derrière l'épaule de chaque élève. Si la plateforme n'enregistre que les réponses finales, l'établissement ne dispose d'aucune preuve de compétence pratique, c'est-à-dire précisément de la preuve dont il a le plus besoin. Une plateforme qui enregistre la manipulation, l'enchaînement, les comportements de sécurité et la technique donne à l'établissement ce qu'une école physique tient pour acquis : l'observation de l'élève à la paillasse par son professeur.
    </p>

    <p>
      <strong>Elle doit fonctionner avec ce que la famille possède déjà.</strong> Les élèves des écoles en ligne travaillent sur du matériel domestique et une connexion domestique. Une plateforme qui suppose un PC de jeu ou un casque de réalité virtuelle exclut exactement les élèves que l'établissement existe pour servir. Fonctionner dans le navigateur d'un Chromebook modeste n'est pas ici un compromis, c'est l'exigence de base.
    </p>

    <p>
      <strong>Elle doit fonctionner en asynchrone.</strong> Une école qui articule des emplois du temps britanniques, moyen-orientaux et sud-est asiatiques a des élèves au travail à toute heure. Un travail pratique qui exige la présence d'un professeur en temps réel est un travail pratique auquel une partie de la cohorte n'a pas accès.
    </p>

    {labFigure('flasks', 'fr')}

    <h2>Les travaux pratiques simulés satisfont-ils les organismes de certification ?</h2>

    <p>
      C'est ici que les écoles en ligne méritent une réponse franche plutôt qu'un argumentaire commercial, alors voici la nôtre : <strong>en partie, et cela dépend de la qualification.</strong> Tout fournisseur qui vous affirme que la simulation satisfait toutes les exigences pratiques n'a pas lu les référentiels.
    </p>

    <p>
      Pour le Practical Endorsement du A-level, les élèves doivent démontrer les Common Practical Assessment Criteria par un travail manipulatoire observé par un enseignant. La simulation ne s'y substitue pas, et nous ne prétendrons pas le contraire. Ce qu'elle fait, c'est garantir que, lorsque l'élève accède à une vraie paillasse, le temps limité dont il dispose soit consacré à la technique plutôt qu'aux explications, parce que le protocole et les risques lui sont déjà familiers.
    </p>

    <p>
      Pour les travaux pratiques obligatoires du GCSE, l'évaluation est écrite et les référentiels exigent que les élèves aient effectivement réalisé le travail pratique. Chaque établissement doit vérifier la position de son propre organisme, mais l'intérêt concret de la simulation ici est que les élèves abordent les questions écrites avec une expérience réelle du matériel et de ses modes de défaillance, et non avec un protocole appris par cœur.
    </p>

    <p>
      Pour le Diplôme de l'IB, le tableau est nettement plus ouvert. La Scientific Investigation, l'évaluation interne qui compte pour 20% de la note de la matière, autorise explicitement des investigations bâties sur des bases de données, de la modélisation, de la simulation, ou un mélange de tout cela aux côtés du travail manipulatoire. Une école en ligne proposant l'IB peut donc utiliser la simulation comme une voie à part entière pour l'évaluation interne, et non comme un contournement, ce dont nous avons parlé séparément dans{" "}
      <a href="/fr/blog/ib-diploma-science-practicals-virtual-labs/">notre guide des sciences de l'IB en ligne</a>.
    </p>

    <h2>À quoi ressemble concrètement une bonne offre ?</h2>

    <p>
      Les écoles en ligne qui s'en sortent le mieux ne choisissent pas entre les quatre approches ci-dessus. Elles les enchaînent. La simulation absorbe le volume, parce qu'elle est la seule option accessible à tous les élèves, dans tous les fuseaux horaires, à toute heure. Les kits à domicile couvrent les expériences qui voyagent vraiment. Le temps de paillasse en présentiel est réservé à ce qui ne peut se produire qu'à la paillasse, et il est programmé après le travail de simulation et non avant, afin que des heures de laboratoire rares et coûteuses soient consacrées au geste technique plutôt qu'aux consignes de sécurité et aux démonstrations.
    </p>

    <p>
      Cette inversion est ce que la plupart des établissements manquent, et il vaut la peine de le dire clairement : l'intérêt d'une bonne simulation pour une école en ligne ne tient pas seulement au fait qu'elle remplace le temps de paillasse que l'établissement ne peut pas offrir. Il tient à ce qu'elle rend le temps de paillasse que l'établissement <em>peut</em> offrir plusieurs fois plus précieux.
    </p>

    <h2>La place de WhimsyLabs</h2>

    <p>
      Nous avons construit WhimsyLabs autour d'un moteur physique plutôt que d'un script, afin que les élèves puissent combiner n'importe quel réactif avec n'importe quel matériel et obtenir les conséquences que leur technique a méritées. Cela fonctionne dans le navigateur, sur les Chromebooks, Mac et PC que les familles possèdent déjà, la réalité virtuelle restant une amélioration facultative et non une condition. L'évaluation repose sur ce que l'élève a physiquement fait dans le laboratoire : une école en ligne obtient ainsi des preuves enregistrées de la compétence pratique d'élèves qu'elle ne voit jamais à une paillasse. Et parce que WhimsyCat, notre tuteur, déduit la compréhension des actions et non d'une fenêtre de discussion, il accompagne un élève qui travaille seul à minuit à Kuala Lumpur sans que personne n'ait besoin d'être éveillé au Royaume-Uni.
    </p>

    <p>
      Rien de tout cela ne supprime l'intérêt d'une expérience de laboratoire réelle là où un établissement peut la proposer. Cela signifie simplement que les travaux pratiques d'aucun élève ne dépendent de sa capacité à s'y rendre.
    </p>

    <>
      <h2>Articles liés</h2>
      <ul>
        <li>
          <a href="/fr/blog/flipped-practical-preloading-lab-skills/">
            Le TP inversé : arriver à la paillasse déjà compétent
          </a>
        </li>
        <li>
          <a href="/fr/blog/ib-diploma-science-practicals-virtual-labs/">
            Sciences de l'IB en ligne : simulation et Scientific Investigation
          </a>
        </li>
        <li>
          <a href="/fr/blog/physicality-in-virtual-labs/">
            La physicalité dans les laboratoires virtuels : au-delà des simulations classiques
          </a>
        </li>
        <li>
          <a href="/fr/blog/how-to-choose-virtual-lab-software-school/">
            Logiciels de laboratoire virtuel pour le secondaire : guide d'achat
          </a>
        </li>
      </ul>
    </>

    <div className="references-section">
      <h3>Références</h3>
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
