import { labFigure } from '../../labFigure';
import React from "react";

export const title = "Quelles questions poser sur les chatbots à l’école ?";
export const description =
  "Comparez le dialogue libre, la réponse écrite et les indices pendant un TP. Vérifiez qui peut intervenir si un élève demande de l’aide.";
export const keywords = [
  "chatbots à l’école",
  "IA en classe",
  "protection des élèves",
  "WhimsyCat",
  "travaux pratiques"
];

export const content = (
  <>
    <p>
      « Mon enfant peut-il parler à une IA pendant le cours de sciences ? » Pour répondre aux familles,
      il faut pouvoir montrer ce que voit l’élève. Peut-il engager une conversation, rédiger une
      réponse ou recevoir un indice quand il change d’instrument ?
    </p>
    <p>
      En janvier 2026, <a href="https://www.kentucky.gov/Pages/Activity-stream.aspx?n=AttorneyGeneral&prId=1857">le procureur général du Kentucky a annoncé une action en justice contre Character.AI</a>.
      La plainte concerne un agent conversationnel conçu pour tenir compagnie à ses utilisateurs.
      Les accusations formulées dans cette affaire invitent à poser des questions précises aux éditeurs
      de logiciels scolaires. Elles ne permettent pas de juger le fonctionnement d’un outil donné.
    </p>

    <h2>Demandez à voir l’écran de l’élève</h2>
    <p>
      Faites dérouler une séance entière, de la connexion à la remise du travail. Demandez à l’éditeur de
      montrer tous les endroits où l’élève peut saisir du texte, y compris pendant les devoirs à la maison.
    </p>
    <ul>
      <li><strong>Discussion libre.</strong> L’élève peut-il choisir le sujet ? Qu’est-ce qui est conservé d’une séance à l’autre ?</li>
      <li><strong>Réponse écrite.</strong> Qui peut la lire et à partir de quand ?</li>
      <li><strong>Indice.</strong> Quel geste déclenche l’aide ? L’enseignant peut-il le vérifier ?</li>
    </ul>

    {labFigure('quiz', 'fr')}

    <h2>Essayez un geste qui se prête à deux interprétations</h2>
    <p>
      Un élève change deux fois d’instrument de mesure. Hésite-t-il sur le matériel à choisir ?
      Compare-t-il la précision de deux instruments ? Observez la réaction du logiciel et demandez à
      l’éditeur ce que l’enseignant pourra vérifier.
    </p>
    <p>
      Dans WhimsyLabs, l’élève n’a pas accès à un chat libre. Les indications de WhimsyCat dépendent de
      ses gestes dans le laboratoire. Lors d’une évaluation, l’élève peut rédiger une réponse à une
      question liée à sa manipulation. L’enseignant peut
      <a href="/fr/practical-skills-assessment/"> revoir le déroulement du TP</a> et demander à l’élève
      d’expliquer son choix. La succession des gestes ne suffit pas à connaître son état émotionnel.
    </p>

    <h2>Suivez le parcours d’une demande d’aide</h2>
    <p>
      Utilisez un exemple fictif. Un élève demande de l’aide dans une réponse envoyée après les cours.
      Où apparaît son message ? Quelqu’un reçoit-il une alerte ? Si oui, qui et quand ?
      Si personne ne lit la réponse avant le prochain cours, comment l’élève peut-il joindre un adulte ?
    </p>
    <p>
      Vérifiez ce parcours avec la personne chargée de la protection des élèves. Ne présumez pas qu’une
      alerte sera envoyée. La surveillance des adultes reste nécessaire même sans discussion libre.
      En Angleterre, les <a href="https://www.gov.uk/government/publications/generative-ai-product-safety-standards/generative-ai-product-safety-standards">recommandations du ministère de l’Éducation sur la sécurité des produits d’IA</a>
      {" "}peuvent servir de point de départ.
    </p>

    <h2>Donnez aux familles un exemple concret</h2>
    <p>
      Pour présenter une séance WhimsyLabs, vous pourriez dire à la classe « Vous pouvez essayer une
      autre méthode. WhimsyCat peut vous donner un indice selon vos gestes. Je peux revoir votre
      manipulation et lire votre réponse. Si vous avez besoin d’aide, parlez-moi directement. »
    </p>
    <p>
      Avant de généraliser l’usage de l’outil, testez un TP de votre programme et confrontez ce que vous
      avez vu aux <a href="/fr/data-security/">informations sur le traitement des données</a>.
    </p>
  </>
);
