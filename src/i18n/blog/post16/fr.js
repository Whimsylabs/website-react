// French - Post 16: Why Other Virtual Labs Fail
import React from "react";

export const title = "Le rôle du moteur physique dans un laboratoire virtuel";
export const description = "Deux élèves relèvent le même volume. Comparez leurs gestes, revoyez le changement de couleur et choisissez la question à poser à chacun après le titrage.";
export const keywords = [
  "limites des laboratoires virtuels",
  "simulation par moteur physique",
  "données émergentes vs données préenregistrées",
  "laboratoire synthétique haute fidélité",
  "déficit de compétences STEM",
  "technologie d'apprentissage actif"
];

export const content = (
  <div>
    <figure className="blog-image">
      <img
        src="/images/whimsylabssquare.jpg"
        alt="Laboratoire virtuel WhimsyLabs montrant un microscope, pH-mètre, pompe à pipette, balance avec rein et bécher chauffé sur un bec Bunsen tandis que WhimsyCat observe d'en haut"
        style={{ width: '100%', maxWidth: '600px', margin: '0 auto 1.5rem', display: 'block', borderRadius: '8px' }}
      />
      <figcaption style={{ textAlign: 'center', fontStyle: 'italic', color: '#666', marginBottom: '1.5rem' }}>
        L'environnement de laboratoire virtuel de WhimsyLabs propulsé par la physique
      </figcaption>
    </figure>

    <p>Deux élèves relèvent 24,8 mL lors d’un titrage. Un erlenmeyer est rose pâle, l’autre rose foncé. Quel moment de chaque essai aimeriez-vous revoir avant de donner une note ?</p>

    <h2>Choisir les gestes à confier aux élèves</h2>

    <p>Une démonstration permet de présenter les graduations de la burette. Pour s’exercer, les élèves doivent décider quand ralentir le débit et quand s’arrêter. Choisissez les gestes à répéter et ceux à observer à la paillasse (<a
        href="https://pubs.acs.org/doi/10.1021/acs.jchemed.2c00710"
        target="_blank"
        rel="noopener noreferrer"
      >
        Accettone et al., 2023
      </a>).</p>

    <p>Dans le laboratoire ouvert de WhimsyLabs, la simulation réagit aux gestes des élèves. Que se passera-t-il si le robinet reste ouvert quand l’indicateur commence à virer ? Laissez la classe essayer et comparer le résultat à sa prédiction.</p>

    <h2>Faire deux essais avec le même échantillon</h2>

    <p>Gardez la même prise d’essai et la même concentration de base. Près du virage, ajoutez plusieurs gouttes à la fois. Au second essai, ajoutez une goutte à la fois en agitant entre les ajouts. Revoyez le changement de couleur. Qu’a pu observer chaque élève ? Un geste précis donne un point de départ à la discussion (<a
        href="https://link.springer.com/article/10.3758/s13423-012-0333-8"
        target="_blank"
        rel="noopener noreferrer"
      >
        Sigrist et al., 2013
      </a>).</p>

    <p>Modifiez ensuite la concentration de l’échantillon dans les réglages enseignant. Quelles comparaisons restent valables si les conditions de départ changent ?</p>

    <h2>Poser une question sur le déroulement</h2>

    <p>« Tu as fermé le robinet avant d’agiter. Comment vérifier si la goutte précédente suffisait ? » Une réponse utile décrit une observation, propose un changement et explique comment le tester.</p>

    <p>Une explication générale du titrage laisse une partie de la question en suspens. Le journal permet de discuter de la réponse avec l’élève. Il ne permet pas à lui seul de vérifier qui l’a rédigée ni d’exclure une aide extérieure.</p>

    <h2>Retour à la paillasse</h2>

    <p>Demandez aux élèves de choisir un changement pour leur essai suivant (<a
        href="https://www.tandfonline.com/doi/abs/10.1080/23735082.2015.1002195"
        target="_blank"
        rel="noopener noreferrer"
      >
        Kapur, 2015
      </a>). Au laboratoire, observez leur capacité à régler le débit, à agiter et à repérer le virage de façon autonome.</p>
    <h2>Articles Connexes</h2>
    <ul>
      <li>
        <a href="/fr/blog/physicality-in-virtual-labs/">
          L'Importance de la Physicalité dans les Laboratoires Virtuels : Un Pas
          Au-Delà des Simulations Traditionnelles
        </a>
      </li>
      <li>
        <a href="/fr/blog/science-real-time-physics-simulations-virtual-labs/">
          La Science Derrière les Simulations Physiques en Temps Réel dans les
          Laboratoires Virtuels
        </a>
      </li>
      <li>
        <a href="/fr/blog/sandbox-learning-revolution-stem-education/">
          La Révolution de l'Apprentissage Sandbox : Pourquoi la Liberté d'Échouer
          est Essentielle pour l'Éducation STEM
        </a>
      </li>
    </ul>

    <div className="references-section">
      <h3>Références</h3>
      <ul className="references-list">
        <li key="ref-1">
          Accettone, S. L., DeFrancesco, C., King, C. A., & Lariviere, M. K.
          (2023). Laboratory Skills Assignments as a Teaching Tool to Develop
          Undergraduate Chemistry Students' Conceptual Understanding of
          Practical Laboratory Skills.{" "}
          <em>Journal of Chemical Education, 100</em>
          (3), 1138-1148.
        </li>
        <li key="ref-2">
          Holmes, N. G., Wieman, C. E., & Bonn, D. A. (2015). Teaching critical
          thinking.{" "}
          <em>Proceedings of the National Academy of Sciences, 112</em>
          (36), 11199–11204.
        </li>
        <li key="ref-3">
          Kapur, M. (2015). Learning from productive failure.{" "}
          <em>Learning: Research and Practice, 1</em>(1), 51-65.
        </li>
        <li key="ref-4">
          Sigrist, R., Rauter, G., Riener, R., & Wolf, P. (2013). Augmented
          visual, auditory, haptic, and multimodal feedback in motor learning: A
          review. <em>Psychonomic Bulletin & Review, 20</em>, 21-53.
        </li>
      </ul>
    </div>
  </div>
);
