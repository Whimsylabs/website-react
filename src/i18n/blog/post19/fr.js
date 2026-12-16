// French - Post 19: OECD AI Learning Paradox
import React from "react";

export const title = "Que font les élèves sans les indices de l’IA ?";
export const description = "Une étude de maths distingue les exercices avec IA du travail autonome. En sciences, observez comment les élèves refont un titrage sans indices.";
export const keywords = [
  "OCDE éducation IA",
  "paradoxe d'apprentissage IA",
  "fausse maîtrise",
  "laboratoire virtuel",
  "apprentissage pratique",
  "éducation STEM",
  "IA dans les écoles",
  "compétences cognitives",
  "éducation scientifique"
];

export const content = (
  <div>
    <figure className="blog-image">
      <img
        src="https://res.cloudinary.com/dgrrhld5t/image/upload/v1770038801/lab_wide_senxx0.png"
        alt="Étudiants engagés dans un apprentissage pratique en laboratoire virtuel"
        style={{ width: '100%', maxWidth: '700px', margin: '0 auto 1.5rem', display: 'block', borderRadius: '8px' }}
      />
      <figcaption style={{ textAlign: 'center', fontStyle: 'italic', color: '#666', marginBottom: '1.5rem' }}>
        L'apprentissage pratique développe des compétences qui perdurent au-delà de l'assistant IA
      </figcaption>
    </figure>

    <p>Un élève résout un problème avec un indice. Qu’en sera-t-il sans aide ? Le rapport <a href="https://www.oecd.org/en/publications/oecd-digital-education-outlook-2026_062a7394-en.html" target="_blank" rel="noopener noreferrer">
        <em>Perspectives de l'Éducation Numérique de l'OCDE 2026</em>
      </a> de l’OCDE distingue les exercices guidés de l’évaluation en autonomie.</p>

    <h2>Deux formes d’aide</h2>

    <p>Dans <a href="https://www.pnas.org/doi/10.1073/pnas.2422633122" target="_blank" rel="noopener noreferrer">une étude de Bastani et ses collègues</a>, des lycéens en Turquie ont travaillé les mathématiques en trois groupes.</p>
    <ul>
      <li><strong>IA basée sur les réponses :</strong> Un chatbot fournissant des solutions directes aux problèmes</li>
      <li><strong>IA style tuteur :</strong> Un chatbot offrant des indices étape par étape plutôt que des réponses</li>
      <li><strong>Groupe témoin :</strong> Méthodes d'étude traditionnelles sans IA</li>
    </ul>
    <p>Pendant les exercices, le groupe GPT Base a obtenu 48 % de plus que le groupe témoin et le groupe GPT Tutor 127 % de plus.</p>

    <p>Lors de l’examen sans IA, le groupe GPT Base a obtenu 17 % de moins que le groupe témoin. La différence entre GPT Tutor et le groupe témoin n’était pas statistiquement significative.</p>

    <h2>Que vérifier en sciences ?</h2>

    <p>L’étude portait sur les mathématiques. En sciences, après un titrage guidé, les élèves savent-ils repérer le virage de façon autonome ?</p>
    <h2>Pourquoi l'Effort Compte dans l'Éducation Scientifique</h2>
    <p>
      Considérez ce qui se passe lorsqu'un étudiant apprend à faire un titrage dans un laboratoire de chimie. Il dépasse le point d'équivalence. La solution devient trop rose. Il doit recommencer.
    </p>
    <p>
      Cet échec est l'apprentissage.
    </p>
    <p>
      La coordination manuelle soigneuse requise pour contrôler une burette. L'attention visuelle nécessaire pour repérer le changement de couleur. La mémoire procédurale construite par la répétition. Rien de tout cela ne peut être acquis en lisant l'explication d'une IA sur le fonctionnement du titrage.
    </p>
    <p>
      Le rapport de l'OCDE inclut une phrase qui pourrait servir de manifeste pour l'éducation scientifique pratique :
    </p>
    <blockquote style={{ borderLeft: '4px solid #dabeff', paddingLeft: '1rem', margin: '1.5rem 0', fontStyle: 'italic' }}>
      "La lutte, la confusion et les progrès lents ne sont pas des défauts de l'éducation. Ils en sont l'objectif."
    </blockquote>

    <h2>Faire deux fois le même TP</h2>

    <p>Dans WhimsyLabs, choisissez ou adaptez un TP du programme. WhimsyCat peut guider les élèves en fonction de leurs gestes. Il n’y a pas de fenêtre de discussion libre.</p>

    <p>Demandez un deuxième essai en autonomie. Revoyez les dernières gouttes. Quel matériel ont-ils choisi ? Quand ont-ils ralenti le débit ? Qu’ont-ils vu après agitation ?</p>

    <h2>Évaluer la méthode</h2>

    <p>L’enseignant peut faire varier la concentration. Une question porte sur les gestes de chaque élève. Une réponse générale risque de manquer une observation importante, même si une aide extérieure reste possible.</p>

    <p>Comparez la note proposée à vos critères. En cas de doute, faites refaire le geste. L’enseignant décide de la note.</p>
    <h2>La Différence Entre Assistance et Remplacement</h2>
    <p>
      Toute l'IA éducative n'est pas problématique. Les propres recherches de l'OCDE montrent que le tutorat IA bien conçu, qui fournit des indices plutôt que des réponses, peut être véritablement bénéfique. La distinction clé est de savoir si la technologie <em>assiste</em> le travail cognitif ou le <em>remplace</em>.
    </p>
    <p>
      Demandez aux élèves de justifier leur prochaine décision avant de recevoir un autre indice. Quelle observation leur ferait changer d’avis ?
    </p>

    <h2>Ce Que les Écoles Devraient Demander Avant d'Adopter des Outils IA</h2>
    <p>
      Le rapport de l'OCDE soulève des questions importantes pour toute école envisageant des outils d'apprentissage améliorés par l'IA :
    </p>
    <ol>
      <li><strong>Cet outil exige-t-il que les étudiants réfléchissent, ou réfléchit-il pour eux ?</strong></li>
      <li><strong>Qu'advient-il des résultats d'apprentissage lorsque l'outil est retiré ?</strong></li>
      <li><strong>Cela développe-t-il des compétences transférables à des contextes réels ?</strong></li>
      <li><strong>Y a-t-il un effort productif, ou seulement des réponses soignées ?</strong></li>
    </ol>
    <p>
      Une démonstration peut présenter la méthode. Demandez ensuite aux élèves de choisir le matériel et de justifier leur choix.
    </p>

    <h2>Préparer les Étudiants pour un Monde avec l'IA</h2>
    <p>
      Voici l'ironie : les étudiants devront travailler aux côtés de l'IA tout au long de leur carrière. Mais pour utiliser l'IA efficacement, ils ont besoin de la compréhension fondamentale pour évaluer les résultats de l'IA, reconnaître les erreurs et savoir quand le jugement humain est requis.
    </p>
    <p>
      Vous ne pouvez pas évaluer de manière critique l'analyse chimique d'une IA si vous n'avez jamais développé votre propre compréhension de la chimie par la pratique concrète. L'OCDE appelle cela le besoin de "compétences hybrides humain-IA" : savoir quand utiliser l'IA et quand s'en éloigner.
    </p>
    <p>Demandez à la classe d’expliquer une décision prise en autonomie. Observez ce geste au prochain TP à la paillasse.</p>
    <p>
      Prêt à découvrir des laboratoires virtuels qui développent de vraies compétences ? <a href="/fr/contact/">Contactez-nous</a> pour expérimenter la différence WhimsyLabs.
    </p>

    <hr style={{ margin: '2rem 0', border: 'none', borderTop: '1px solid #ddd' }} />
    <p style={{ fontSize: '0.9rem', color: '#666' }}>
      <strong>Sources :</strong>
    </p>
    <ul style={{ fontSize: '0.9rem', color: '#666' }}>
      <li>
        <a href="https://www.oecd.org/en/publications/oecd-digital-education-outlook-2026_062a7394-en.html" target="_blank" rel="noopener noreferrer">
          Perspectives de l'Éducation Numérique de l'OCDE 2026
        </a>
      </li>
      <li>
        <a href="https://www.pnas.org/doi/10.1073/pnas.2422633122" target="_blank" rel="noopener noreferrer">
          Bastani, H. et al. (2025). « Generative AI without guardrails can harm learning: Evidence from high school mathematics. » PNAS.
        </a>
      </li>
      <li>
        <a href="https://knowledge.wharton.upenn.edu/article/without-guardrails-generative-ai-can-harm-education/" target="_blank" rel="noopener noreferrer">
          Knowledge@Wharton : « Without Guardrails, Generative AI Can Harm Education »
        </a>
      </li>
    </ul>
  </div>
);
