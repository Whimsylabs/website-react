/**
 * Localized SEO metadata for grant pages, SINGLE SOURCE OF TRUTH.
 *
 * Used by both build.js (getPageMetadata) and scripts/metadata-injector.js
 * (getDefaultMetadata) so the two never drift apart. Each route has per-language
 * { title, description, keywords }.
 *
 * Constraints (enforced by validators):
 *  - title  <= 70 chars (validate-title-length), includes "| WhimsyLabs"
 *  - description >= 120 chars for en/es/fr/de (validate-meta-descriptions);
 *    Japanese (jp) is intentionally shorter, characters pack more meaning.
 *  - titles & descriptions must be unique across pages (validate-seo-uniqueness)
 */

const GRANT_META = {
  '/grants': {
    en: {
      title: 'School science funding and STEM grants | WhimsyLabs',
      description: 'Compare school science grants and budgets in the UK, with funding guides for the EU, US and Japan. Check deadlines, eligibility and which costs to confirm.',
      keywords: 'STEM grants, school funding, virtual lab grants, science education funding, VR lab funding',
    },
    es: {
      title: 'Ayudas para proyectos de ciencias en centros escolares | WhimsyLabs',
      description: 'Compara las ayudas para proyectos científicos escolares del Reino Unido y consulta las guías de la UE, EE. UU. y Japón. Revisa plazos, requisitos y gastos.',
      keywords: 'becas STEM, financiación escolar, laboratorios virtuales, ayudas educación científica',
    },
    fr: {
      title: 'Aides aux projets scientifiques à l’école | WhimsyLabs',
      description: 'Comparez les aides aux sciences à l’école au Royaume-Uni, dans l’UE, aux États-Unis et au Japon. Vérifiez les échéances, les critères et les dépenses admises.',
      keywords: 'subventions STEM, financement scolaire, laboratoires virtuels, financement éducation scientifique',
    },
    de: {
      title: 'MINT-Förderung für Schulen | WhimsyLabs',
      description: 'Vergleichen Sie Förderprogramme für den MINT-Unterricht im Vereinigten Königreich, in der EU, in den USA und Japan. Prüfen Sie Fristen und zulässige Ausgaben.',
      keywords: 'STEM-Förderung, Schulfinanzierung, virtuelle Labore, MINT Zuschüsse, Fördermittel Schule',
    },
    jp: {
      title: '学校向け理科教育の助成金と予算 | WhimsyLabs',
      description: '英国の学校向け理科教育助成金と予算制度を比較し、EU、米国、日本の支援制度も紹介します。申請期限や対象校、経費の確認にお役立てください。',
      keywords: 'STEM助成金, 学校資金, バーチャル実験室, 理科教育, 助成金 申請',
    },
  },

  '/grants/royal-society': {
    en: {
      title: 'Royal Society Partnership Grants 2027 | WhimsyLabs',
      description: 'Royal Society Partnership Grants reopen in February 2027. UK schools can plan a pupil-led investigation with a STEM professional and check the £3,000 limit.',
      keywords: 'Royal Society Partnership Grants, UK school grants, STEM funding UK, VR lab grants',
    },
    es: {
      title: 'Ayudas Royal Society Partnership Grants 2027 | WhimsyLabs',
      description: 'Las ayudas de la Royal Society vuelven en febrero de 2027. Los centros británicos pueden planear una investigación con un profesional STEM por hasta 3.000 £.',
      keywords: 'becas Royal Society, ayudas escolares Reino Unido, financiación STEM, laboratorios virtuales',
    },
    fr: {
      title: 'Aides Royal Society Partnership Grants 2027 | WhimsyLabs',
      description: 'Les aides de la Royal Society rouvrent en février 2027. Jusqu’à 3 000 £ pour les enquêtes menées par les élèves britanniques avec un scientifique.',
      keywords: 'subventions Royal Society, financement scolaire Royaume-Uni, financement STEM, laboratoires virtuels',
    },
    de: {
      title: 'Royal Society Partnership Grants 2027 für Schulen | WhimsyLabs',
      description: 'Die Royal Society öffnet im Februar 2027 die nächste Runde. Britische Schulen können mit einer MINT-Fachkraft ein Forschungsprojekt bis 3.000 £ planen.',
      keywords: 'Royal Society Partnership Grants, Schulförderung UK, STEM-Förderung, virtuelle Labore',
    },
    jp: {
      title: 'Royal Society連携助成金 2027年募集 | WhimsyLabs',
      description: 'Royal Societyの連携助成金は2027年2月に募集を再開します。英国の学校で生徒がSTEM専門家と進める探究活動が対象で、上限は3,000ポンドです。',
      keywords: 'Royal Society 助成金, 英国 学校助成金, STEM 資金, バーチャル実験室',
    },
  },

  '/grants/science-community': {
    en: {
      title: 'Royal Society Science Community Grant 2026 | WhimsyLabs',
      description: 'The Royal Society Science Community Grant closed on 27 February 2026. UK STEM organisations could seek up to £105,000 over three years for school networks.',
      keywords: 'Science Community Grant, Royal Society funding, school cluster STEM, long-term science grants',
    },
    es: {
      title: 'Science Community Grant 2026 de la Royal Society | WhimsyLabs',
      description: 'La convocatoria Science Community Grant cerró el 27 de febrero de 2026. Ofrecía hasta 105.000 £ en tres años a entidades STEM británicas para redes escolares.',
      keywords: 'Science Community Grant, financiación Royal Society, redes de colegios STEM, becas a largo plazo',
    },
    fr: {
      title: 'Aide Science Community Grant 2026 de la Royal Society | WhimsyLabs',
      description: 'L’appel de la Royal Society a pris fin le 27 février 2026. Il proposait aux organismes britanniques jusqu’à 105 000 £ sur trois ans pour des réseaux scolaires.',
      keywords: 'Science Community Grant, financement Royal Society, réseaux d’écoles STEM, subventions long terme',
    },
    de: {
      title: 'Science Community Grant 2026 der Royal Society | WhimsyLabs',
      description: 'Die Frist für den Science Community Grant endete am 27. Februar 2026. Britische MINT-Organisationen konnten bis zu 105.000 £ für drei Jahre beantragen.',
      keywords: 'Science Community Grant, Royal Society Förderung, Schulnetzwerke STEM, langfristige Förderung',
    },
    jp: {
      title: 'Royal SocietyのScience Community Grant 2026 | WhimsyLabs',
      description: 'Royal SocietyのScience Community Grantは2026年2月27日に締め切られました。学校ネットワークを支援する英国のSTEM団体が対象で、上限は3年間で105,000ポンドでした。',
      keywords: 'Science Community Grant, Royal Society 資金, 学校ネットワーク STEM, 長期助成金',
    },
  },

  '/grants/erasmus-plus': {
    en: {
      title: 'Erasmus+ KA220 school partnerships | WhimsyLabs',
      description: 'Planning an Erasmus+ KA220 school partnership? Check the call with your national agency, agree the project with partners and review costs before applying.',
      keywords: 'Erasmus+ grants, KA220 Cooperation Partnerships, EU education funding, STEM school funding',
    },
    es: {
      title: 'Asociaciones escolares Erasmus+ KA220 | WhimsyLabs',
      description: '¿Preparas un proyecto escolar Erasmus+ KA220? Consulta la convocatoria con tu agencia nacional, acuerda el proyecto con los socios y revisa los costes.',
      keywords: 'becas Erasmus+, KA220 cooperación, financiación educación UE, financiación STEM escolar',
    },
    fr: {
      title: 'Partenariats scolaires Erasmus+ KA220 | WhimsyLabs',
      description: 'Vous préparez un partenariat scolaire Erasmus+ KA220 ? Consultez votre agence nationale, définissez le projet avec vos partenaires et vérifiez les dépenses.',
      keywords: 'subventions Erasmus+, KA220 coopération, financement éducation UE, financement STEM',
    },
    de: {
      title: 'Erasmus+ KA220 für Schulpartnerschaften | WhimsyLabs',
      description: 'Planen Sie eine Schulpartnerschaft über Erasmus+ KA220? Prüfen Sie die Ausschreibung bei Ihrer Nationalen Agentur und klären Sie mit den Partnern die Kosten.',
      keywords: 'Erasmus+ Förderung, KA220 Kooperationspartnerschaften, EU Bildungsförderung, STEM Förderung',
    },
    jp: {
      title: 'Erasmus+ KA220の学校連携事業 | WhimsyLabs',
      description: 'Erasmus+ KA220の学校連携事業を計画する際は、各国の担当機関に募集要項を確認しましょう。連携先と活動内容や予算を相談する際の確認事項を紹介します。',
      keywords: 'Erasmus+ 助成金, KA220 協力, EU教育資金, STEM 学校資金',
    },
  },

  '/grants/japan-education': {
    en: {
      title: 'Science education funding in Japan | WhimsyLabs',
      description: 'Explore science education funding in Japan. Compare GIGA School provision with foundation grants and check each programme’s rules on equipment and software.',
      keywords: 'Japan education grants, MEXT GIGA School, Panasonic foundation, STEAM funding Japan, science software',
    },
    es: {
      title: 'Ayudas a la enseñanza de ciencias en Japón | WhimsyLabs',
      description: 'Consulta las ayudas para la enseñanza de ciencias en Japón. Compara GIGA School con las ayudas de fundaciones y revisa las condiciones para equipos y programas.',
      keywords: 'becas educación Japón, MEXT GIGA School, fundación Panasonic, financiación STEAM, software científico',
    },
    fr: {
      title: 'Aides à l’enseignement des sciences au Japon | WhimsyLabs',
      description: 'Découvrez les aides aux sciences à l’école au Japon. Comparez GIGA School et les fondations, puis vérifiez les règles sur le matériel et les logiciels.',
      keywords: 'subventions éducation Japon, MEXT GIGA School, fondation Panasonic, financement STEAM, logiciel scientifique',
    },
    de: {
      title: 'MINT-Förderung an Schulen in Japan | WhimsyLabs',
      description: 'Wie fördern japanische Schulen den MINT-Unterricht? Vergleichen Sie GIGA School und Stiftungen und prüfen Sie die Regeln für Geräte und Software.',
      keywords: 'Bildungsförderung Japan, MEXT GIGA School, Panasonic Stiftung, STEAM Förderung, Wissenschaftssoftware',
    },
    jp: {
      title: '日本の理科教育助成金とGIGAスクール構想 | WhimsyLabs',
      description: '日本の理科教育向け助成制度を紹介します。GIGAスクール構想による端末整備と財団の助成金を比較し、機器やソフトウェアが対象経費に含まれるか確認しましょう。',
      keywords: '日本 教育助成金, MEXT GIGAスクール, パナソニック教育財団, STEAM 資金, 理科ソフトウェア',
    },
  },

  '/grants/british-science-week': {
    en: {
      title: 'British Science Week 2027 Curiosity Grant | WhimsyLabs',
      description: 'Applications for the £600 British Science Week 2027 Curiosity Grant closed on 4 November 2026. Check eligible activities and the 31 July 2027 delivery deadline.',
      keywords: 'British Science Week 2027, Curiosity Grant, UK school science projects',
    },
    es: {
      title: 'Ayuda Curiosity Grant de British Science Week 2027 | WhimsyLabs',
      description: 'La convocatoria Curiosity Grant de 600 £ de British Science Week 2027 cerró el 4 de noviembre de 2026. El plazo de ejecución termina el 31 de julio de 2027.',
      keywords: 'British Science Week 2027, Curiosity Grant, proyectos científicos escolares',
    },
    fr: {
      title: 'Aide Curiosity Grant de la British Science Week 2027 | WhimsyLabs',
      description: 'British Science Week 2027 a clos les demandes de Curiosity Grant de 600 £ le 4 novembre 2026. Les activités doivent finir au plus tard le 31 juillet 2027.',
      keywords: 'British Science Week 2027, Curiosity Grant, projets scientifiques scolaires',
    },
    de: {
      title: 'British Science Week 2027 und der Curiosity Grant | WhimsyLabs',
      description: 'Die Frist für den Curiosity Grant über 600 £ zur British Science Week 2027 endete am 4. November 2026. Die Projekte laufen bis spätestens 31. Juli 2027.',
      keywords: 'British Science Week 2027, Curiosity Grant, MINT-Schulprojekte',
    },
    jp: {
      title: 'British Science Week 2027のCuriosity Grant | WhimsyLabs',
      description: 'British Science Week 2027のCuriosity Grant（600ポンド）は2026年11月4日に募集を締め切りました。活動の実施期限は2027年7月31日です。',
      keywords: 'British Science Week 2027, Curiosity Grant, 理科教育助成金',
    },
  },

  '/grants/armourers': {
    en: {
      title: 'Armourers and Brasiers school science grants | WhimsyLabs',
      description: 'Armourers and Brasiers science grants offer up to £600 for primary schools and £1,000 for secondary schools. Check the Trust’s next dates and permitted costs.',
      keywords: 'Armourers and Brasiers grant, practical science funding, UK school science grants, science equipment',
    },
    es: {
      title: 'Ayudas escolares de Armourers and Brasiers | WhimsyLabs',
      description: 'Armourers and Brasiers ofrece hasta 600 £ en primaria y 1.000 £ en secundaria para proyectos científicos. Consulta las próximas fechas y los gastos admisibles.',
      keywords: 'beca Armourers Brasiers, financiación ciencia práctica, becas ciencia Reino Unido, equipamiento',
    },
    fr: {
      title: 'Aides scolaires de la fondation Armourers and Brasiers | WhimsyLabs',
      description: 'Armourers and Brasiers propose jusqu’à 600 £ au primaire et 1 000 £ au secondaire pour les sciences. Vérifiez les prochaines dates et les dépenses admises.',
      keywords: 'subvention Armourers Brasiers, financement science pratique, subventions science Royaume-Uni',
    },
    de: {
      title: 'Schulförderung durch Armourers and Brasiers | WhimsyLabs',
      description: 'Armourers and Brasiers fördert Grundschulen mit bis zu 600 £ und Sekundarschulen mit bis zu 1.000 £. Prüfen Sie die nächsten Termine und förderfähigen Ausgaben.',
      keywords: 'Armourers Brasiers Förderung, praktische Wissenschaft, Schulförderung UK, Wissenschaftsausstattung',
    },
    jp: {
      title: 'Armourers and Brasiersの学校理科助成金 | WhimsyLabs',
      description: 'Armourers and Brasiersの理科助成金は初等学校で最大600ポンド、中等学校で最大1,000ポンドです。次回の募集時期と対象経費を確認しましょう。',
      keywords: 'Armourers Brasiers 助成金, 実践的理科 資金, 英国 学校 科学助成金, 理科設備',
    },
  },

  '/grants/uk-school-funding': {
    en: {
      title: 'Pupil premium and SEN budgets in England 2026/27 | WhimsyLabs',
      description: 'Check England’s 2026/27 pupil premium and notional SEN budget guidance for practical science. Required pupil premium statements are due by 31 December 2026.',
      keywords: 'Pupil premium, notional SEN budget, England, school science, 2026/27',
    },
    es: {
      title: 'Pupil Premium y presupuestos SEN en Inglaterra 2026/27 | WhimsyLabs',
      description: 'Pupil Premium y presupuesto SEN en Inglaterra en 2026/27. Los centros obligados deben publicar su estrategia a más tardar el 31 de diciembre de 2026.',
      keywords: 'Pupil Premium, presupuesto SEN, Inglaterra, ciencias, 2026/27',
    },
    fr: {
      title: 'Pupil Premium et budget SEN en Angleterre 2026/27 | WhimsyLabs',
      description: 'Pupil Premium et budget indicatif SEN en Angleterre pour 2026/27. Les écoles concernées publient leur stratégie au plus tard le 31 décembre 2026.',
      keywords: 'Pupil Premium, budget indicatif SEN, Angleterre, sciences, 2026/27',
    },
    de: {
      title: 'Pupil Premium und SEN-Budget in England 2026/27 | WhimsyLabs',
      description: 'Pupil Premium und das rechnerische SEN-Budget in England 2026/27. Schulen mit Berichtspflicht müssen ihre Förderstrategie bis 31. Dezember 2026 veröffentlichen.',
      keywords: 'Pupil Premium, SEN-Budget, England, MINT, 2026/27',
    },
    jp: {
      title: 'イングランドのPupil PremiumとSEN予算 2026/27年度 | WhimsyLabs',
      description: 'イングランドの2026/27年度のPupil Premiumと特別支援教育（SEN）の予算目安を解説します。対象校のPupil Premium活用方針の公表期限は2026年12月31日です。',
      keywords: 'Pupil Premium, SEN予算, イングランド, 理科教育, 2026/27年度',
    },
  },

  '/grants/us-education': {
    en: {
      title: 'US school funding with Title IV-A and DonorsChoose | WhimsyLabs',
      description: 'Explore Title IV-A and DonorsChoose for US school science projects. Check district rules, supplier requirements and software costs before making a request.',
      keywords: 'Title IV-A funding, DonorsChoose, US school grants, K-12 STEM funding, instructional software',
    },
    es: {
      title: 'Title IV-A y DonorsChoose para centros de EE. UU. | WhimsyLabs',
      description: 'Explora Title IV-A y DonorsChoose para proyectos de ciencias en EE. UU. Revisa las normas del distrito, los requisitos de proveedores y el coste del software.',
      keywords: 'financiación Título IV-A, DonorsChoose, becas escolares EE. UU., financiación STEM K-12',
    },
    fr: {
      title: 'Title IV-A et DonorsChoose pour les écoles américaines | WhimsyLabs',
      description: 'Explorez Title IV-A et DonorsChoose pour les sciences aux États-Unis. Vérifiez les règles du district, les fournisseurs autorisés et le coût des logiciels.',
      keywords: 'financement Title IV-A, DonorsChoose, subventions écoles États-Unis, financement STEM K-12',
    },
    de: {
      title: 'Title IV-A und DonorsChoose für US-Schulen | WhimsyLabs',
      description: 'Prüfen Sie Title IV-A und DonorsChoose für US-Schulprojekte. Klären Sie vorab die Regeln des Schulbezirks für Anbieter, digitale Lernmittel und Lizenzkosten.',
      keywords: 'Title IV-A Förderung, DonorsChoose, US Schulförderung, K-12 STEM Förderung, Lernsoftware',
    },
    jp: {
      title: '米国の学校向けTitle IV-AとDonorsChoose | WhimsyLabs',
      description: '米国の学校の理科プロジェクトに向けてTitle IV-AとDonorsChooseを紹介します。学区の規定や購入先の条件、ソフトウェア費用の扱いを申請前に確認しましょう。',
      keywords: 'Title IV-A 資金, DonorsChoose, 米国 学校助成金, K-12 STEM 資金, 教育ソフトウェア',
    },
  },

  '/grants/inclusive-mainstream-fund': {
    en: {
      title: 'Inclusive Mainstream Fund in England 2026/27 | WhimsyLabs',
      description: 'Check England’s Inclusive Mainstream Fund rules for 2026/27. Participating schools must publish their inclusion strategy and budgeted costs by 31 December 2026.',
      keywords: 'Inclusive Mainstream Fund, IMF schools, inclusion strategy, SEND funding, accessible practical science, inclusive practice fund',
    },
    es: {
      title: 'Inclusive Mainstream Fund en Inglaterra 2026/27 | WhimsyLabs',
      description: 'El Inclusive Mainstream Fund de Inglaterra exige a los centros participantes publicar su estrategia de inclusión a más tardar el 31 de diciembre de 2026.',
      keywords: 'Inclusive Mainstream Fund, fondo inclusión escuelas, financiación SEND, ciencia práctica accesible',
    },
    fr: {
      title: 'Inclusive Mainstream Fund en Angleterre 2026/27 | WhimsyLabs',
      description: 'Le fonds anglais Inclusive Mainstream Fund exige des écoles concernées la publication de leur stratégie d’inclusion au plus tard le 31 décembre 2026.',
      keywords: 'Inclusive Mainstream Fund, fonds inclusion écoles, financement SEND, sciences pratiques accessibles',
    },
    de: {
      title: 'Englands Inclusive Mainstream Fund 2026/27 | WhimsyLabs',
      description: 'Für Englands Inclusive Mainstream Fund 2026/27 müssen teilnehmende Schulen bis zum 31. Dezember 2026 ihre Inklusionsstrategie veröffentlichen.',
      keywords: 'Inclusive Mainstream Fund, Inklusionsförderung Schulen, SEND Förderung, barrierefreie Naturwissenschaft',
    },
    jp: {
      title: 'イングランドのInclusive Mainstream Fund 2026/27年度 | WhimsyLabs',
      description: 'イングランドのInclusive Mainstream Fundの2026/27年度の条件を紹介します。対象校は2026年12月31日までにインクルージョン戦略を公表する必要があります。',
      keywords: 'Inclusive Mainstream Fund, インクルーシブ教育 資金, SEND 支援, バリアフリー 理科実験',
    },
  },
};

/**
 * Return localized grant metadata for a route, or null if not a grant route.
 * @param {string} route - normalized route, no trailing slash, no lang prefix (e.g. /grants/royal-society)
 * @param {string} lang - en | es | fr | de | jp
 */
function getGrantMetadata(route, lang) {
  const entry = GRANT_META[route];
  if (!entry) return null;
  return entry[lang] || entry.en;
}

module.exports = { GRANT_META, getGrantMetadata };
