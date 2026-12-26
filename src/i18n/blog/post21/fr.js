import { labFigure } from '../../labFigure';
import React from "react";

export const title = "Aides de la Royal Society pour les écoles en 2027";
export const description = "Les candidatures reprendront en février 2027. Préparez un projet scientifique mené par les élèves et vérifiez les dépenses admissibles avec votre partenaire.";
export const keywords = "Royal Society Partnership Grants, STEM, Aides de la Royal Society pour les écoles en 2027";

export const content = (
  <>
    <p>La session 2026 a pris fin le 30 novembre. Les candidatures reprendront en février 2027. Les échéances prévues sont fin avril, début juillet et fin novembre. Vérifiez la date de la première étape.</p>
    <p><a href="https://royalsociety.org/grants/partnership-grants/">Calendrier de la Royal Society</a></p>
    <h2>Quelle question poser aux élèves ?</h2>
    <p>Comment la position d’un panneau solaire influe-t-elle sur sa production dans la cour ? Les élèves peuvent tester un circuit à l’écran, puis relever les mesures sur plusieurs sites. Avec un ingénieur, déterminez les variables à contrôler pendant un trimestre.</p>
    <div style={{ maxWidth: '700px', margin: '2rem auto' }}>
      <iframe
        src="https://www.youtube-nocookie.com/embed/fQdEVO7fmsI"
        title="Démonstration de WhimsyLabs" loading="lazy"
        style={{ width: '100%', aspectRatio: '16 / 9', border: 0, borderRadius: '8px' }}
        allowFullScreen
      />
    </div>
    {labFigure('lamps', 'fr')}

    <h2>Préparer le partenariat</h2>
    <p>Un établissement britannique accueillant des élèves de 5 à 18 ans dépose la demande. Les élèves mènent une nouvelle recherche sur un à six trimestres avec un professionnel des sciences ou des techniques en activité et admissible.</p>
    <p>Jusqu’à 3 000 £ sont prévus principalement pour le matériel indispensable. Les frais courants et les achats auprès du partenaire sont exclus. Le partenaire ne peut tirer de bénéfice commercial du projet. Vérifiez les dépenses de réalité virtuelle ou de logiciels avec la Royal Society.</p>
    <ul>
      <li><a href="https://royalsociety.org/grants/partnership-grants/eligibility/">Conditions et dépenses</a></li>
      <li><a href="/fr/grants/royal-society/">Guide pour les établissements</a></li>
    </ul>
  </>
);
