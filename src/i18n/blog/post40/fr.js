import { labFigure } from '../../labFigure';
import React from "react";
export const title = "Évaluer les TP quand les étudiants utilisent l’IA";
export const description = "L’enquête HEPI 2026 porte sur l’IA à l’université au Royaume-Uni. Une relecture des gestes et une question ciblée aident à évaluer le travail pratique.";
export const keywords = [
  "IA dans l'éducation",
  "utilisation IA étudiants",
  "crise de l'évaluation",
  "évaluation basée sur les processus",
  "évaluation des gestes en TP",
  "évaluation laboratoire virtuel",
  "enquête HEPI IA 2026",
  "échecs détection IA"
];
export const content = (
  <>
    <p>Dans l’enquête HEPI 2026, 94 % des étudiants britanniques de premier cycle interrogés disent utiliser l’IA générative pour leurs travaux évalués (<a
        href="https://www.hepi.ac.uk/reports/student-generative-ai-survey-2026/"
        target="_blank"
        rel="noopener noreferrer"
      >
        HEPI, 2026
      </a>). Les usages sont variés.</p>

    <h2>Que montre réellement l'enquête HEPI ?</h2>

    <p>
      Le rapport HEPI, réalisé par Savanta en décembre 2025 auprès de 1 054 étudiants britanniques à temps plein, révèle une image plus nuancée que le titre ne le suggère. Oui, 94% utilisent l'IA pour les aider dans leurs travaux évalués. Mais "aider" couvre un large spectre : résumer des lectures denses, générer des ébauches de plans, expliquer des concepts difficiles et vérifier la grammaire. Seulement 12% déclarent inclure directement du texte généré par l'IA dans leurs soumissions, contre 8% l'année précédente.
    </p>

    <p>
      Les réponses qualitatives sont particulièrement révélatrices. Un étudiant a expliqué que "les outils d'IA m'ont permis de résumer rapidement des lectures denses et de générer des brouillons ou des plans pour les devoirs, économisant des heures de travail fastidieux et me permettant de me concentrer sur l'analyse critique et une compréhension plus profonde." Un autre a simplement admis : "Je n'utilise pas du tout mon cerveau." Les auteurs de HEPI notent le contraste frappant : "Il y a une différence entre un étudiant qui utilise l'IA pour faire avancer son apprentissage et un étudiant qui externalise son apprentissage à l'IA."
    </p>

    <p>
      Cette distinction compte. Le premier étudiant utilise l'IA comme échafaudage cognitif, libérant des ressources mentales pour une réflexion de niveau supérieur. Le second vit ce que l'OCDE appelle le "déchargement cognitif", laissant l'IA faire la réflexion et manquant la lutte nécessaire à un apprentissage authentique. Les deux comportements sont enregistrés comme "utilisation de l'IA", mais leurs implications éducatives sont opposées.
    </p>

    <h2>Pourquoi la détection ne peut pas résoudre ce problème</h2>

    <p>
      La réponse instinctive à l'augmentation de l'utilisation de l'IA est d'améliorer la détection. Si les étudiants utilisent l'IA de manière inappropriée, attrapez-les. Mais cette approche a échoué, échoue et continuera d'échouer pour des raisons maintenant bien documentées.
    </p>

    <p>
      Des analyses indépendantes ont révélé que les outils de détection d'IA produisent des taux de faux positifs entre 5% et 20%, ce qui signifie que le travail authentique des étudiants est régulièrement signalé comme généré par une machine (
      <a
        href="https://nmllplaw.com/blog/when-ai-gets-you-accused-what-to-do-if-your-school-says-you-used-chatgpt/"
        target="_blank"
        rel="noopener noreferrer"
      >
        Nesenoff &amp; Miltenberg, 2025
      </a>
      ). Les conséquences ne sont pas abstraites. En 2024, l'Australian Catholic University a faussement accusé environ 1 500 étudiants sur la base du détecteur d'IA de Turnitin. Des étudiants ont perdu des postes d'infirmiers diplômés. Les relevés de notes ont été marqués "résultats retenus" pendant des mois. Certains ont été forcés de remettre tout leur historique de navigation internet pour prouver leur innocence.
    </p>

    <p>
      Ces outils sont particulièrement peu fiables pour les locuteurs non natifs de l'anglais et les étudiants neurodivergents, dont les modèles d'écriture peuvent naturellement différer de ce que les algorithmes attendent de l'"écriture humaine". Un étudiant de la Yale School of Management a intenté un procès en 2025 alléguant une suspension injustifiée après que GPTZero ait signalé son examen, citant une discrimination contre les locuteurs non natifs de l'anglais. La course aux armements de la détection n'est pas seulement inefficace ; elle nuit activement aux étudiants qu'elle prétend protéger.
    </p>

    <p>
      Même lorsque la détection fonctionne, elle ne traite que le symptôme. Un étudiant qui échappe avec succès à la détection n'a toujours rien appris du devoir. Un étudiant qui est pris a été puni, mais la structure d'incitation sous-jacente reste inchangée. Tant que nous évaluons des résultats que l'IA peut produire, nous incitons les étudiants à utiliser l'IA pour les produire. La détection traite le comportement comme un échec moral alors qu'il s'agit en réalité d'une réponse rationnelle à des incitations mal alignées.
    </p>

    {labFigure('record', 'fr')}

    <h2>Le vrai problème : Évaluer des résultats qui ne nécessitent plus de réflexion humaine</h2>

    <p>
      La dissertation traditionnelle, le rapport de laboratoire, l'ensemble de problèmes : ces formats d'évaluation ont évolué quand les produire nécessitait un effort cognitif soutenu. Si vous vouliez un argument bien structuré sur la photosynthèse, vous deviez comprendre la photosynthèse. Si vous vouliez une analyse cohérente des résultats de titrage, vous deviez effectuer le titrage et réfléchir aux données. Le résultat servait de preuve raisonnable du processus.
    </p>

    <p>
      Cette corrélation s'est brisée. Un étudiant peut maintenant demander à une IA de générer une dissertation sophistiquée, complète avec des citations, en moins d'une minute. Il peut demander un rapport de laboratoire avec des observations plausibles, une analyse d'erreurs appropriée et des conclusions bien raisonnées sans toucher aucun équipement. Le résultat semble correct parce que l'IA peut synthétiser à quoi ressemblent les résultats corrects. Mais l'étudiant n'a développé aucune des compétences que le devoir était censé enseigner.
    </p>

    <p>
      Ce n'est pas un nouveau problème. Les étudiants ont toujours trouvé des moyens de raccourcir les évaluations : copier des années précédentes, diviser le travail entre groupes d'étude, acheter des dissertations en ligne. L'IA a simplement démocratisé le raccourci, le rendant accessible à tous plutôt qu'à ceux qui ont des ressources ou des connexions. L'échelle a changé, mais le problème sous-jacent, que nous évaluons des résultats détachés du processus, existe depuis des décennies.
    </p>

    <h2>Comment observer le geste technique ?</h2>

    <p>Un rapport peut décrire un titrage parfait. Pour comprendre comment l’étudiant a repéré le virage, revoyez les dernières gouttes. Discutez de la manière d’évaluer la démarche (<a
        href="https://www.oecd.org/en/publications/oecd-digital-education-outlook-2026_062a7394-en.html"
        target="_blank"
        rel="noopener noreferrer"
      >
        OCDE, 2026
      </a>).</p>
    <h2>Comment les laboratoires virtuels rendent possible l'évaluation des processus</h2>

    <p>Dans WhimsyLabs, l’enseignant peut revoir le TP, vérifier le choix du matériel et comparer les étapes à son barème.</p>

    <p>Deux étudiants relèvent le même volume. L’un a agité après chaque goutte. L’autre a fermé le robinet avant de mélanger. Demandez-leur ce qu’ils ont observé et ce qu’ils referaient.</p>

    <p>Une question porte sur les gestes de chaque étudiant. Comparez la note proposée à son explication. La décision finale revient à l’enseignant.</p>
    {labFigure('replay', 'fr')}

    <h2>La crise de l'évaluation est aussi une opportunité</h2>

    <p>
      L'enquête HEPI révèle quelque chose qui devrait préoccuper tout éducateur : près des deux tiers des étudiants (65%) disent que l'évaluation a considérablement changé en réponse à l'IA, et beaucoup articulent une anxiété concernant les fausses accusations de mauvaise conduite. Les étudiants vivent dans un environnement de surveillance où leur travail authentique pourrait être signalé comme frauduleux, tandis que le travail assisté par l'IA pourrait passer inaperçu. Les incitations sont perverses.
    </p>

    <p>
      Mais la même enquête montre une voie à suivre. Les étudiants voient massivement les compétences en IA comme essentielles, 68% croyant que ces capacités sont nécessaires pour prospérer dans le monde d'aujourd'hui. Ils n'essaient pas de tricher. Ils essaient de développer des compétences qu'ils perçoivent correctement comme importantes. Le problème est que les structures d'évaluation actuelles les obligent à choisir entre développer la littératie en IA et démontrer des connaissances disciplinaires, alors que les deux devraient être possibles simultanément.
    </p>

    <p>
      L'évaluation orientée processus résout cette tension. Quand nous évaluons comment les étudiants pensent plutôt que ce qu'ils produisent, l'IA devient un outil plutôt qu'une menace. Les étudiants peuvent utiliser l'IA pour résumer des lectures, générer des ébauches de plans ou vérifier leur raisonnement, tout en étant toujours évalués sur le travail cognitif qui compte : formuler des hypothèses, interpréter des données, s'adapter à des résultats inattendus et développer des compétences de laboratoire physiques qu'aucune IA ne peut reproduire.
    </p>

    <h2>Ce que cela signifie pour l'enseignement des sciences</h2>

    <p>Le replay montre les gestes dans la simulation. Il ne prouve ni l’identité de l’auteur ni l’absence d’aide. Pour évaluer le geste physique, observez aussi l’étudiant à la paillasse.</p>

    <p>
      Les auteurs de HEPI concluent que "les institutions ont un rôle crucial à jouer pour s'assurer que l'IA améliore l'apprentissage plutôt que de le diminuer." Ils recommandent une initiation structurée à l'IA, des changements de programmes pour enseigner explicitement les compétences en IA et des orientations claires spécifiques à l'évaluation. Tout cela est important. Mais le changement le plus fondamental requis est de repenser ce que nous évaluons en premier lieu.
    </p>

    <p>
      Après le cours, comparez quelques rapports aux journaux de manipulation. Quelles décisions auraient échappé à la seule lecture des rapports ?
    </p>

    <>
      <h2>Articles connexes</h2>
      <ul>
        <li>
          <a href="/fr/blog/oecd-process-oriented-assessment-validation/">
            L'OCDE dit : Évaluez le processus, pas le produit
          </a>
        </li>
        <li>
          <a href="/fr/blog/ai-text-grading-fails-process-assessment-works/">
            Pourquoi la notation de texte par IA échoue et l'évaluation des processus fonctionne
          </a>
        </li>
        <li>
          <a href="/fr/blog/process-based-lab-assessment-future/">
            Noter le processus, pas la réponse : L'avenir de l'évaluation en laboratoire
          </a>
        </li>
        <li>
          <a href="/fr/blog/ai-assessment-crisis-solution/">
            IA et la crise de l'évaluation : Une solution pratique
          </a>
        </li>
      </ul>
    </>

    <div className="references-section">
      <h3>Références</h3>
      <ul className="references-list">
        <li key="ref-1">
          Higher Education Policy Institute (HEPI). (2026). Student Generative AI Survey 2026. HEPI Report 199.{" "}
          <a href="https://www.hepi.ac.uk/reports/student-generative-ai-survey-2026/" target="_blank" rel="noopener noreferrer">
            https://www.hepi.ac.uk/reports/student-generative-ai-survey-2026/
          </a>
        </li>
        <li key="ref-2">
          Nesenoff &amp; Miltenberg LLP. (2025). When AI Gets You Accused: What to Do if Your School Says You Used ChatGPT.{" "}
          <a href="https://nmllplaw.com/blog/when-ai-gets-you-accused-what-to-do-if-your-school-says-you-used-chatgpt/" target="_blank" rel="noopener noreferrer">
            https://nmllplaw.com/blog/when-ai-gets-you-accused-what-to-do-if-your-school-says-you-used-chatgpt/
          </a>
        </li>
        <li key="ref-3">
          OCDE. (2026). OECD Digital Education Outlook 2026: Exploring Effective Uses of Generative AI in Education. OECD Publishing.{" "}
          <a href="https://www.oecd.org/en/publications/oecd-digital-education-outlook-2026_062a7394-en.html" target="_blank" rel="noopener noreferrer">
            https://www.oecd.org/en/publications/oecd-digital-education-outlook-2026_062a7394-en.html
          </a>
        </li>
      </ul>
    </div>
  </>
);
