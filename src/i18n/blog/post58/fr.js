import React from "react";

export const title = "Les sciences de PISA 2025 à la lumière de deux lampes";
export const description =
  "À partir de PISA 2025, proposez un circuit virtuel gratuit à vos élèves. Faites tester une prédiction et justifier le résultat par un tracé sur papier.";
export const keywords = [
  "sciences PISA 2025",
  "éducation STEM UNESCO",
  "circuits en série et en dérivation",
  "raisonnement scientifique",
  "cours de physique"
];

export const content = (
  <>
    <p>
      Vous débranchez la lampe A. La lampe B reste allumée. Un élève s’exclame « Je le savais ! B est plus près de la pile. »
    </p>
    <p>
      Il avait vu juste sur le résultat. Que lui demanderiez-vous de dessiner maintenant ?
    </p>

    <h2>Une idée de séance issue des échanges sur PISA</h2>
    <p>
      En septembre, l’OCDE a annoncé que <a href="https://www.oecd.org/en/publications/pisa-2025-results-volume-i_73451bc5-en/full-report/executive-summary_3701b0ef.html">près de trois élèves sur quatre avaient atteint au moins le niveau de base en sciences dans PISA 2025</a>. À ce niveau, les jeunes de 15 ans savent mobiliser des connaissances familières pour expliquer un phénomène et interpréter des données simples. Ce chiffre nous apprend peu de choses sur l’élève qui avait prévu que B resterait allumée.
    </p>
    <p>
      La première rencontre du <a href="https://www.unesco.org/en/articles/unesco-launches-webinar-series-stem-education-policies">nouveau cycle de l’UNESCO sur l’éducation aux STEM</a> offre une piste. Dans son compte rendu de novembre consacré à la Finlande et à l’Irlande, l’UNESCO relate comment la Dre Pinar Arpacay a utilisé des expériences pour amener les élèves à prévoir, à tester puis à expliquer. Voici notre adaptation pour un cours d’électricité. Un vidéoprojecteur et une feuille par élève suffisent.
    </p>

    <h2>Deux prévisions avant de toucher aux fils</h2>
    <p>
      Montrez les deux circuits. Demandez à chacun de masquer le symbole de A sur chaque schéma en imaginant une coupure à cet endroit. Laissez trente secondes pour décider individuellement si B s’allumera dans chaque cas. À côté de chaque prévision, chacun ajoute une justification, même un simple trait de crayon.
    </p>

    <img
      src="/images/two-lamp-circuits.svg"
      alt="Les lampes A et B en série puis en dérivation. Sur le second schéma, X est sur le fil commun et Y sur la branche de A."
    />
    <p>
      Ouvrez le <a href="/fr/students/circuits/">défi gratuit sur les circuits en série et en dérivation</a>. Débranchez A dans le montage en série. Passez au montage en dérivation et débranchez de nouveau A. Les élèves notent uniquement ce qui arrive à B, sans effacer leurs prévisions.
    </p>

    <h2>Quel chemin le courant peut-il emprunter ?</h2>
    <p>
      En série, B s’éteint. En dérivation, B reste allumée. Si quelqu’un répond « parce que c’est en dérivation », donnez-lui un crayon. Demandez-lui de relier une borne de la pile à l’autre en passant par B sans franchir la coupure.
    </p>
    <p>
      Ce tracé est la preuve recherchée. Un élève qui s’arrête à B a trouvé le chemin aller. Invitez-le à compléter le retour. Celui qui passe par la lampe manquante vient de vous montrer exactement par où reprendre la discussion.
    </p>
    <p>
      Revenez à l’idée de distance. Redessinez le montage en dérivation en éloignant B de la pile sur la feuille et en rapprochant A. Gardez les mêmes connexions. Demandez à l’élève de retracer la boucle. Qu’est-ce qui a changé quand vous avez déplacé le symbole ?
    </p>

    <h2><a href="/fr/physics/">Pourquoi la lampe B reste-t-elle allumée ?</a></h2>
    <p>En parallèle, B conserve un circuit fermé avec le générateur quand on enlève A. En série, la seule boucle est ouverte.</p>

    <h2>Une dernière question</h2>
    <blockquote>Les deux lampes sont branchées en dérivation. Tu peux placer un seul interrupteur en X ou en Y. Où le placerais-tu pour éteindre les deux lampes ? Montre pourquoi l’autre emplacement ne convient pas.</blockquote>
    <p>
      En X, l’ouverture de l’interrupteur coupe le trajet commun aux deux lampes. En Y, seule la branche de A est coupée. La boucle de B reste fermée. Faites tracer les deux parcours et échanger les feuilles. Un camarade doit pouvoir vérifier la réponse en suivant les traits.
    </p>
    <p>
      Le défi comprend des notes pédagogiques à imprimer. Pour prolonger la séance, découvrez <a href="/fr/physics/">les circuits du laboratoire de physique WhimsyLabs</a>. Par deux, les élèves imaginent un montage permettant d’éteindre chaque lampe indépendamment. Avant de le réaliser, quelle observation leur prouverait que leur montage ne fonctionne pas comme prévu ?
    </p>
  </>
);