import React from "react";

export const title = "Évaluer les TP à l’ère de l’IA | Webinaire Pearson";
export const description = "Le 26 février 2026, la Dre Marisa French a présenté l’évaluation des travaux pratiques de sciences en réalité virtuelle lors d’un webinaire Pearson.";
export const keywords = [
  "webinaire Pearson",
  "évaluation RV",
  "apprentissage immersif",
  "évaluation résistante à l'IA",
  "évaluation axée sur le processus",
  "enseignement des sciences",
  "laboratoires virtuels"
];

export const content = (
  <>
    <p>{description}</p>
    <h2>Deux élèves trouvent le même volume. Ont-ils suivi la même méthode ?</h2>
    <p>Une élève est passée au goutte-à-goutte dès le changement de couleur. Son camarade a dépassé le point de virage, l’a remarqué et a recommencé le dosage. Tous deux ont noté 24,6 ml. Que leur demanderiez-vous sur la précision et le choix de recommencer ?</p>
    <p>Pearson a présenté des recherches sur l’IA générative et l’évaluation. Nous avons étudié ce que révèle la suite des décisions prises au laboratoire virtuel. Ce dosage est un exemple pédagogique. <a href="https://plc.pearson.com/en-GB/news-and-insights/assessment-evolved-redefining-formative-assessment-in-a-generative-ai-era">Étude Pearson sur l’évaluation formative et l’IA ↗</a></p>
    <h2>Une activité de cinq minutes</h2>
    <p>Présentez d’abord les deux résultats identiques. Demandez à chacun de noter une conclusion possible et une question en suspens. Expliquez comment chaque élève a manipulé la burette. La classe rédige ensuite un commentaire pour chacun en citant le geste observé.</p>
    <p>Imaginez que le relevé s’arrête juste avant le second dosage. Cela prouve-t-il que l’élève a omis de répéter la mesure ? Gardez la question ouverte et demandez la seconde lecture.</p>
    <figure className="blog-image">
      <img
        src="/images/grading dashboard2.jpg"
        alt="Tableau de bord présentant une évaluation de travaux pratiques"
        style={{ width: '100%', maxWidth: '700px', margin: '0 auto 1.5rem', display: 'block', borderRadius: '8px' }}
      />
      <figcaption>Comparez la proposition aux gestes et réponses. Enregistrez un brouillon privé et choisissez quand le publier.</figcaption>
    </figure>
    <h2>Que peut vérifier le professeur aujourd’hui ?</h2>
    <p>Pour les épreuves compatibles, les règles du laboratoire proposent des notes à partir des traces enregistrées. L’IA peut rédiger des commentaires. Le professeur vérifie les traces, ajuste les notes et décide de la publication.</p>
    <p><a href="/fr/ai-grading/">Comment vérifier les notes de travaux pratiques →</a></p>
    <h2>S’agit-il d’une double correction ?</h2>
    <p>La double correction fait généralement intervenir deux correcteurs. WhimsyLabs propose une correction automatique révisée par le professeur. Il voit la proposition et décide de la note finale.</p>
    <p><a href="https://le.ac.uk/policies/regulations/senate-regulations/senate-regulation-7">Guide de notation de l’Université de Leicester</a></p>
    <p><a href="https://ofqual.blog.gov.uk/2026/01/14/using-ai-in-marking-why-technical-capability-fairness-and-transparency-all-matter/">Pourquoi Ofqual demande un jugement humain pour les examens à forts enjeux ↗</a></p>
    <div className="references-section">
      <h3>Références</h3>
      <ul className="references-list">
        <li key="ref-1">
          Alkouk, W.A., & Khlaif, Z.N. (2024). AI-resistant assessments in higher education: practical insights from faculty training workshops.
          <em> Frontiers in Education</em>, 9, 1499495.
          <a href="https://doi.org/10.3389/feduc.2024.1499495" target="_blank" rel="noopener noreferrer"> https://doi.org/10.3389/feduc.2024.1499495</a>
        </li>
        <li key="ref-2">
          Pearson (2025). Assessment Evolved: Redefining Formative Assessment in a Generative AI Era.
          <a href="https://plc.pearson.com/en-GB/news-and-insights/assessment-evolved-redefining-formative-assessment-in-a-generative-ai-era" target="_blank" rel="noopener noreferrer"> Pearson Insights</a>
        </li>
      </ul>
    </div>
  </>
);
