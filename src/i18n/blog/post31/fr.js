import { labFigure } from '../../labFigure';
import React from "react";

export const title = "IA scolaire au Royaume-Uni et les 49 millions de livres";
export const description = "Les 49 millions de livres concernent plusieurs investissements dans la connexion des écoles et le développement de l’IA. Quel effet pour les cours de sciences ?";
export const keywords = [
  "financement éducation IA Royaume-Uni 2026",
  "investissement gouvernemental EdTech",
  "IA dans les écoles britanniques",
  "programme TechFirst",
  "outils de notation IA",
  "subventions technologie éducative"
];

export const content = (
  <div>
    <p>Les 49 millions de livres regroupent plusieurs annonces. Il ne s’agit pas d’un fonds unique pour les abonnements à des outils d’IA.</p>
    <h2>Connexion et développement</h2>
    <p>Le gouvernement a annoncé 45 millions de livres pour la connexion des établissements. Un projet antérieur prévoyait trois millions pour les données éducatives et un million pour les développeurs.</p>
    <ul>
      <li><a href="https://www.gov.uk/government/news/no-child-left-behind-in-plans-to-narrow-the-digital-divide-in-education">Department for Education · £45m</a></li>
      <li><a href="https://www.gov.uk/government/speeches/minister-morgans-geis-speech">Department for Education · £3m + £1m</a></li>
    </ul>
    <p><a href="https://www.gov.uk/government/publications/skills-england-annual-skills-report-and-sectoral-skills-needs-assessments-2026/skills-england-annual-skills-report-2026">TechFirst</a> soutient les compétences numériques. Avant tout achat, vérifiez les activités admises, les bénéficiaires et les règles de passation de marché.</p>
    <h2>Un essai en classe</h2>
    <p>Comparez votre évaluation habituelle d’un titrage avec la relecture des gestes à l’écran. À effectif égal, examinez le temps, le coût et la qualité des retours.</p>
    <p><a href="/fr/grants/">Guide du financement scolaire</a></p>

    {labFigure('replay', 'fr')}

    <h2>Articles connexes</h2>
    <ul>
      <li>
        <a href="/fr/blog/ai-assessment-crisis-solution/">
          Évaluation par IA : Comment la technologie répond à la crise de la notation
        </a>
      </li>
      <li>
        <a href="/fr/blog/ai-science-tutor-classroom-what-works/">
          Tuteurs de sciences par IA en classe : Qu'est-ce qui fonctionne vraiment ?
        </a>
      </li>
      <li>
        <a href="/fr/blog/premium-science-education-accessible-grants/">
          Chiffrer un essai de laboratoire virtuel en classe
        </a>
      </li>
    </ul>
  </div>
);
