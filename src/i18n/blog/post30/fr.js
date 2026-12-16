import React from "react";

export const title = "Chiffrer un essai de laboratoire virtuel en classe";
export const description = "Calculez le coût d’un TP, comparez budget scolaire et subventions, puis définissez les observations qui justifieraient une licence de laboratoire virtuel.";
export const keywords = [
  "financement de l'éducation scientifique",
  "subventions scolaires",
  "technologie éducative accessible",
  "EdTech premium",
  "subventions WhimsyLabs",
  "équité éducative"
];

export const content = (
  <>
    <figure className="blog-image">
      <img
        src="/images/kids_judge_bett.png"
        alt="Étudiants de diverses écoles utilisant le laboratoire scientifique virtuel WhimsyLabs"
        style={{ width: '100%', maxWidth: '700px', margin: '0 auto 1.5rem', display: 'block', borderRadius: '8px' }}
      />
      <figcaption style={{ textAlign: 'center', fontStyle: 'italic', color: '#666', marginBottom: '1.5rem' }}>
        Technologie éducative scientifique premium, accessible grâce au financement par subventions
      </figcaption>
    </figure>

    <p>Avant le premier titrage, faut-il acheter des burettes, prévoir une séance supplémentaire ou proposer un entraînement virtuel ? Repérez les élèves qui ont le moins de chances de pratiquer. Consultez <a href="https://www.nfer.ac.uk/publications/science-education-2019/" target="_blank" rel="noopener noreferrer">le rapport du NFER</a>.</p>

    <h2>Chiffrer une séance</h2>

    <p>Faites un essai avec une classe. Réservez des postes à l’école aux élèves sans ordinateur à la maison. Relevez le temps de préparation du matériel et de correction. Les collègues pourraient-ils refaire la séance au prochain trimestre (<a href="https://doi.org/10.1007/s10956-020-09862-4" target="_blank" rel="noopener noreferrer">recherche sur les technologies éducatives</a>) ?</p>

    <p>Demandez un devis pour le groupe. Toutes les formules de WhimsyLabs incluent l’accès sur ordinateur et la réalité virtuelle en classe. Les devoirs sur ordinateur sont disponibles. Chiffrez séparément les casques, le nettoyage, le rangement, le personnel et le renouvellement.</p>

    <h2>Vérifier le budget à mobiliser</h2>

    <p>Pour une licence d’établissement, consultez le responsable du budget. Une aide à un projet peut avoir des règles plus strictes. Décrivez la recherche et vérifiez chaque dépense avant de déposer le dossier.</p>

    <p>Les <a href="/blog/royal-society-partnership-grants-vr-science-labs/">Aides de la Royal Society pour les écoles en 2027</a> soutiennent des recherches avec un professionnel scientifique. La subvention ne peut pas servir à acheter des articles au partenaire scientifique. Vérifiez le règlement avant de prévoir un logiciel ou de désigner un partenaire.</p>

    <h2>Qu’est-ce qui justifierait une licence ?</h2>

    <p>Gardez la même prise d’essai pour deux titrages. Demandez aux élèves de ralentir le débit près du virage et de justifier leur arrêt. Dans WhimsyLabs, revoyez les gestes ensemble et comparez la note proposée à votre barème.</p>

    <p>À la paillasse, savent-ils régler le robinet et repérer le virage sans aide ? Consultez <a href="https://doi.org/10.1103/PhysRevSTPER.6.020108" target="_blank" rel="noopener noreferrer">l’étude sur les simulations</a> et relevez vos propres observations. Qui a eu besoin d’aide ? Que changeriez-vous ?</p>

    <h2>Fixer une date de décision</h2>

    <p>Faites examiner le service par votre délégué à la protection des données avant l’essai. Décidez qui étudiera les résultats et le renouvellement. Si l’aide dure un an, combien coûtera une nouvelle séance ?</p>

    <p>Consultez <a href="/fr/grants/">le guide du financement scolaire</a> pour vérifier les échéances et les exclusions. En cas de doute, demandez au financeur une confirmation écrite.</p>

    <div className="references-section">
      <h3>Références</h3>
      <ul className="references-list">
        <li key="ref-1">
          Finkelstein, N. D., Adams, W. K., Keller, C. J., Kohl, P. B., Perkins, K. K., Podolefsky, N. S., & Reid, S. (2010). When learning about the real world is better done virtually: A study of substituting computer simulations for laboratory equipment.
          <em> Physical Review Special Topics - Physics Education Research</em>, 6(1), 020108.
          <a href="https://doi.org/10.1103/PhysRevSTPER.6.020108" target="_blank" rel="noopener noreferrer"> https://doi.org/10.1103/PhysRevSTPER.6.020108</a>
        </li>
        <li key="ref-2">
          National Foundation for Educational Research. (2019). Science Education in Schools.
          <a href="https://www.nfer.ac.uk/publications/science-education-2019/" target="_blank" rel="noopener noreferrer"> https://www.nfer.ac.uk/publications/science-education-2019/</a>
        </li>
        <li key="ref-3">
          Srisawasdi, N., & Panjaburee, P. (2020). Implementation of Game-transformed Inquiry-based Learning to Promote the Understanding of and Motivation to Learn Chemistry.
          <em> Journal of Science Education and Technology</em>, 29, 152-164.
          <a href="https://doi.org/10.1007/s10956-020-09862-4" target="_blank" rel="noopener noreferrer"> https://doi.org/10.1007/s10956-020-09862-4</a>
        </li>
      </ul>
    </div>

    <h2>Lectures complémentaires</h2>
    <ul>
      <li><a href="/blog/royal-society-partnership-grants-vr-science-labs/">Aides de la Royal Society pour les écoles en 2027</a></li>
      <li><a href="/fr/blog/virtual-labs-vs-physical-labs-cost-benefit-analysis/">Laboratoires virtuels vs laboratoires physiques : La vraie comparaison des coûts</a></li>
      <li><a href="/fr/blog/whimsycat-ai-tutor-transforming-science-education/">Découvrez WhimsyCat : Le tuteur IA qui comprend vraiment les sciences</a></li>
      <li><a href="/fr/blog/edtech-vendor-security-questions-powerschool/">10 questions à poser aux fournisseurs EdTech sur la sécurité des données</a></li>
    </ul>
  </>
);
