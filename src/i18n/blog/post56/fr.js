import React from "react";

export const title = "Quand l’école interdit les chatbots, que fait WhimsyCat ?";
export const description =
  "Un élève peut-il discuter avec WhimsyCat ? Voyez comment ses gestes au laboratoire déclenchent des conseils et quelles fonctions examiner avec votre équipe.";
export const keywords = [
  "chatbots à l’école",
  "tuteur IA sans chat",
  "WhimsyCat",
  "IA générative en classe",
  "évaluation des travaux pratiques"
];

export const content = (
  <>
    <p>
      « Ma fille peut parler au chat ? »
    </p>
    <p>
      La question se comprend quand l’équipe de sciences envoie aux familles la photo d’un petit chat bleu présenté comme un tuteur doté d’intelligence artificielle. <strong>WhimsyCat n’a jamais proposé d’interface de dialogue aux élèves.</strong> Une élève modifie un réglage, effectue une mesure ou recommence une étape. WhimsyCat s’appuie sur ces gestes pour lui donner un indice si elle bloque. Elle ne peut pas engager de conversation avec lui.
    </p>

    <img
      src="/images/whimsycat-observing.jpg"
      alt="WhimsyCat observe la paillasse du laboratoire virtuel depuis une étagère près de la burette"
    />

    <h2>Que prévoit exactement le règlement ?</h2>
    <p>
      Le 8 décembre 2026, <a href="https://www.gov.uk/government/consultations/ai-chatbots-closing-gaps-and-updating-the-online-safety-acts-illegal-content-duties">le gouvernement britannique a ouvert une consultation</a> sur l’extension à d’autres services d’IA générative des obligations de l’Online Safety Act relatives aux contenus illicites. Ce projet concerne les fournisseurs. Il reste à vérifier quels usages l’établissement autorise en classe.
    </p>
    <p>
      <a href="https://www.nyc.gov/mayors-office/news/2026/09/mayor-mamdani-and-chancellor-samuels-put-students-first-with-nat">L’annonce de la ville de New York pour 2026-2027</a> illustre l’importance des mots employés. Les écoles publiques de la ville interdisent les agents conversationnels conçus pour tenir compagnie aux élèves, à tous les niveaux. La ville a aussi annoncé une suspension d’un an de l’IA générative destinée aux élèves du niveau 2-K à la 8e année, sauf exceptions précises. Cette seconde mesure dépasse le cadre du dialogue en ligne.
    </p>
    <p>
      Quand un fournisseur vous dit que son logiciel ne propose aucun chat, vous savez déjà quelque chose sur les possibilités de saisie. Demandez ensuite comment il produit ce qui s’affiche. Il peut générer un commentaire sans que l’élève ait rédigé la moindre consigne. Vérifiez que le règlement autorise cet usage avant de donner le travail.
    </p>

    <h2>Quel geste a suscité ce commentaire ?</h2>
    <p>
      Dans <a href="/fr/practical-skills-assessment/#sample-feedback">cet exemple de séance WhimsyLabs</a>, un élève mesurait la viscosité d’un liquide. Après avoir remplacé le mobile du viscosimètre, il s’est aperçu que l’ancien modèle était toujours sélectionné sur l’appareil. Il a corrigé le réglage et la mesure s’est stabilisée près de sa valeur initiale.
    </p>
    <p>
      À la seule lecture du résultat, on risque de manquer le moment le plus intéressant. L’élève a repéré un décalage entre le matériel et le réglage utilisé pour interpréter les mesures. WhimsyCat a relevé cette correction. À partir des mesures de pH du même élève, il lui a aussi demandé comment il préparerait la sonde avant de relever une valeur.
    </p>
    <p>
      Montrez ce dernier écran aux familles. L’élève réfléchit à son propre travail. Sa réponse fait partie du devoir et n’ouvre aucun fil de discussion.
    </p>

    <h2><a href="/fr/ai-grading/">Comment vérifier une note proposée par l’IA ?</a></h2>
    <p>Vérifiez le geste, comparez la note au barème et corrigez-la avant validation.</p>

    <h2>Cinq minutes à prévoir lors d’une démonstration</h2>
    <p>
      Pour découvrir <a href="/fr/features/">les fonctionnalités de WhimsyLabs</a> ou comparer des logiciels, demandez une démonstration avec un compte élève. Proposez une petite erreur à commettre et observez la suite.
    </p>
    <ol>
      <li><strong>Refaites le geste correctement.</strong> Qu’est-ce qui change dans le commentaire ? Pouvez-vous relier cette différence à un geste précis ?</li>
      <li><strong>Essayez de changer de sujet.</strong> Où l’élève peut-il parler ou écrire librement au tuteur ? Vérifiez aussi l’écran des résultats.</li>
      <li><strong>Passez du côté enseignant.</strong> Pouvez-vous revoir la décision et contester la note proposée ? Demandez ce qui est enregistré et qui y a accès.</li>
      <li><strong>Recommencez sans indices.</strong> Quelles fonctions utilisent encore l’IA une fois l’aide désactivée ?</li>
    </ol>
    <p>
      Le <a href="/fr/practical-skills-assessment/#assignment-modes">mode examen</a> de WhimsyLabs coupe les conseils pendant le TP. L’enseignant peut toujours examiner la démarche et les notes proposées. Si votre règlement couvre l’évaluation automatisée, pensez à la vérifier aussi.
    </p>
    <p>
      En équipe, consultez <a href="/fr/ai-assessment/">le fonctionnement de l’évaluation par WhimsyCat</a> et <a href="/fr/data-security/">les informations sur la protection des données</a>. Choisissez un commentaire et essayez de retrouver, chacun de votre côté, le geste qui l’explique.
    </p>
  </>
);