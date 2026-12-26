import React from "react";

export const title = "Sciences au GCSE, 20 % des points pour la pratique ?";
export const description =
  "En Angleterre, Ofqual propose de donner plus de poids aux compétences pratiques. Un titrage virtuel gratuit aide les élèves à expliquer une erreur de mesure.";
export const keywords = [
  "GCSE sciences",
  "réforme Ofqual",
  "compétences expérimentales",
  "titrage colorimétrique",
  "TP de chimie virtuel"
];

export const content = (
  <>
    <p>
      « Je verserais goutte à goutte pour avoir un résultat plus précis. »
    </p>
    <p>
      Combien de points accorderiez-vous à cette réponse ? L’élève se souvient de la consigne. Difficile de savoir s’il comprend ce qui se passe dans l’erlenmeyer quand il ne la suit pas.
    </p>

    <h2>Que changerait la proposition d’Ofqual ?</h2>
    <p>
      Le 30 novembre 2026, <a href="https://www.gov.uk/government/consultations/changes-to-gcses-from-2029/part-2-subject-specific-proposals">Ofqual, l’autorité chargée des examens en Angleterre, a proposé de relever de 15 % à 20 %</a> la part minimale des points consacrés aux compétences expérimentales au GCSE. La mesure concernerait les sciences combinées et les épreuves distinctes de biologie, de chimie et de physique. Les élèves obtiendraient toujours ces points en répondant à des questions d’examen. Après avoir observé un élève manier la burette, il faudrait donc encore l’aider à expliquer ses choix par écrit.
    </p>
    <p>
      La <a href="https://www.gov.uk/government/consultations/changes-to-gcses-from-2029">consultation se termine le 8 février 2027</a>. Les premiers élèves concernés commenceraient les nouveaux programmes en septembre 2029 et passeraient les épreuves en 2031. Les classes actuelles conservent leur programme.
    </p>
    <p>
      Pourquoi essayer dès maintenant un court exercice écrit ? Selon <a href="https://www.rsc.org/policy-and-campaigning/education/the-science-teaching-survey/2026/the-frequency-of-hands-on-practical-work-is-declining">l’enquête 2026 de la Royal Society of Chemistry</a>, la proportion de participants déclarant organiser des manipulations chaque semaine a baissé depuis 2025 dans toutes les tranches d’âge étudiées. Quand le temps à la paillasse est compté, autant interroger les élèves sur une erreur tant qu’ils ont encore la scène en tête.
    </p>

    <h2>Une bonne raison de ralentir</h2>
    <p>
      Avant de montrer le schéma, précisez que le premier titrage a nécessité environ 24,4 mL de base. À quel volume passer des ajouts de 1 mL au goutte-à-goutte ? Demandez à chacun de noter sa prévision.
    </p>
    <ol>
      <li><strong>Premier essai.</strong> Ajoutez 1,00 mL à la fois. À 24,00 mL la solution est incolore. L’ajout suivant lui donne une teinte rose soutenu. Pour quels volumes intermédiaires a-t-on pu observer la couleur ?</li>
      <li><strong>Second essai.</strong> Sur le papier, repartez de 24,00 mL. Comptez 0,05 mL par goutte. Combien de gouttes faut-il pour atteindre le premier rose pâle persistant du schéma ?</li>
    </ol>

    <img
      src="/images/titration-endpoint.svg"
      alt="Trois erlenmeyers du modèle avec une solution incolore à 24,00 mL, rose pâle à 24,35 mL et rose soutenu à 25,00 mL"
    />
    <p>
      Le second essai situe le virage à 24,35 mL. Quel volume a-t-on versé en trop au premier essai ? L’écart de 0,65 mL permet de préciser le sens et l’ampleur de l’erreur.
    </p>
    <p>
      Passez ensuite au <a href="/fr/students/titration/">titrage en 3D</a>. Cette fois, la burette contient de l’acide. Avant d’ouvrir le robinet, demandez aux élèves de prévoir le changement de couleur. Peuvent-ils agiter la fiole et s’arrêter dès que le rose disparaît ?
    </p>

    <h2>Une question à écrire au tableau</h2>
    <blockquote>Une élève retient 25,00 mL parce qu’elle voit mieux le rose soutenu. Expliquez l’effet de ce choix sur le volume relevé et proposez une modification du protocole pour limiter cette erreur.</blockquote>
    <p>
      Pour cet exercice, accordez un point si l’élève explique que l’ajout de base après le premier virage persistant conduit à surestimer le volume. Accordez un second point pour une amélioration adaptée, par exemple verser goutte à goutte près du virage et agiter après chaque goutte pour vérifier la couleur. « Être plus précis » ne dit pas au binôme suivant comment s’y prendre.
    </p>

    <h2><a href="/fr/practical-skills-assessment/#compare-attempts">Quel essai mérite les points ?</a></h2>
    <p>Deux élèves notent 24,8 mL. Évaluez le geste final et demandez à chacun de justifier la fermeture du robinet.</p>

    <h2>Retour à la paillasse</h2>
    <p>
      Gardez la séance de manipulation. Il faut de l’entraînement pour manier un vrai robinet, agiter un erlenmeyer et distinguer une nuance pâle. Le modèle permet de s’exercer à choisir le moment où ralentir.
    </p>
    <p>
      Ensuite, <a href="/fr/practical-skills-assessment/#compare-attempts">comparez les essais de deux élèves</a>. Ils ont relevé le même volume. Cachez les notes proposées et demandez quelle observation permettrait de conclure que chacun s’est arrêté à temps. Notre <a href="/fr/gcse-required-practicals/">guide des TP obligatoires du GCSE</a> aide à articuler cette discussion avec le travail en laboratoire.
    </p>
  </>
);
