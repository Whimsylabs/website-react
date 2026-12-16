// Dates reflect the linked funder guidance. Review when the next call opens.
export const reviewed = '12 December 2026';

export const projectFunds = [
  {
    id: 'bluespark',
    name: 'BlueSpark Foundation',
    country: 'England',
    amount: 'Applications online',
    description: 'Up to £5,000 for a specific project with young people aged 5–22. Many awards are under £2,000. The next review is in February 2027.',
    purpose: 'A project lead resident in England can submit a costed plan for equipment, services or experiences. Show which part of the project depends on this funding. General running costs and staff training are excluded. Ask about any project-specific software before including it.',
    rules: 'https://www.bluesparkfoundation.org.uk/grant-policy/',
    link: 'https://www.bluesparkfoundation.org.uk/applying-for-a-grant/',
    action: 'Check the application form'
  },
  {
    id: 'crest',
    name: 'CREST Engage',
    country: 'UK',
    amount: 'Reopens January 2027',
    description: 'The Engage Grant offers £350 towards running CREST projects and up to £350 in award fees. Engage Simply CREST covers award fees only.',
    purpose: 'Check the criteria for UK non-selective, state-funded schools, including thresholds for economic disadvantage or ethnic minority representation, or a remote and rural location. Plan for pupils underrepresented in STEM. Project costs can include materials, equipment or teacher development. The fee voucher only pays for CREST Awards.',
    link: 'https://www.crestawards.org/engage/funding/',
    action: 'Check the CREST criteria'
  },
  {
    id: 'rsc-outreach',
    closed: true,
    name: 'Royal Society of Chemistry Outreach Fund',
    country: 'UK and Ireland',
    amount: '2026 round closed',
    description: 'The RSC plans to publish dates in January 2027. Look here for chemistry outreach with a community audience, such as an event linking local chemists and pupils.',
    purpose: 'Applicants must be 18 or over and meet the UK or Republic of Ireland residency or organisation requirements. Chemistry must be central to the activity. Check the new call for permitted project costs before budgeting for a resource.',
    link: 'https://www.rsc.org/funding-and-support/funding/outreach-fund/',
    action: 'Read the outreach guidance'
  }
];

export const grants = {
  'uk-school-funding': {
    name: 'Pupil premium and SEN support',
    country: 'England',
    amount: 'School budgets · 2026/27',
    description: 'Could diagnostic assessment help pupils who have missed practical work? Discuss the evidence with your pupil premium lead and SENCO.',
    timing: 'Schools that must publish a pupil premium strategy statement for 2026/27 have until 31 December 2026. This is a reporting date. Schools already receive allocations.',
    eligibility: 'Start with the attainment needs of disadvantaged pupils in your school. A whole-class approach can benefit other pupils too. Agree the evidence you will collect with the person responsible for the strategy.',
    costs: 'DfE guidance lists software supporting diagnostic assessment as an example of technology for high-quality teaching. An activity funded through pupil premium must fit the relevant evidence requirements. The school decides if a particular purchase fits.',
    exclusions: 'The notional SEN budget is part of mainstream school funding. It is a guide to provision for additional needs, with no fixed entitlement for an individual pupil. Discuss support with the SENCO before making a spending commitment.',
    example: 'Try a practical with pupils who missed the last lab session. Use the replay to find one step to reteach. At the next bench session, check who can carry out that step independently. Compare this with your existing support.',
    sources: [
      ['DfE guidance on teaching technology', 'https://www.gov.uk/government/publications/pupil-premium/using-pupil-premium-guidance-for-school-leaders'],
      ['Pupil premium grant conditions', 'https://www.gov.uk/government/publications/pupil-premium-allocations-and-conditions-of-grant-2026-to-2027/pupil-premium-conditions-of-grant-for-the-2026-to-2027-financial-year'],
      ['Notional SEN budget guidance', 'https://www.gov.uk/government/publications/pre-16-schools-funding-local-authority-guidance-for-2026-to-2027/the-notional-sen-budget-for-mainstream-schools-operational-guidance-2026-to-2027']
    ]
  },
  'inclusive-mainstream-fund': {
    name: 'Inclusive Mainstream Fund',
    country: 'England',
    amount: 'School allocation · 2026/27',
    description: 'Use the school’s inclusion strategy to assess a new way of removing a specific barrier to practical science.',
    timing: 'Participating schools must publish their 2026/27 inclusion strategy statement by 31 December 2026. Check the allocation with school leaders and record the intended benefit and budget.',
    eligibility: 'The fund is allocated to eligible mainstream settings in England. Identify a barrier to participation and align the proposed activity with at least one of the seven DfE principles of inclusion.',
    costs: 'DfE examples include adapting carefully chosen technology and developing staff expertise in adaptive teaching. Explain the evidence for the approach and how it will improve participation in practical work.',
    exclusions: 'The conditions exclude normal running costs, subsidising existing provision, unrelated staff time and capital works. An accessibility feature alone does not establish eligibility for a licence.',
    example: 'If a busy practical makes it hard to follow the sequence, let pupils rehearse a measurement at their own pace. Ask them which steps became easier, then check whether they participate more independently at the bench.',
    sources: [
      ['DfE grant conditions', 'https://www.gov.uk/government/publications/inclusive-mainstream-fund-2026-to-2027/inclusive-mainstream-fund-for-schools-conditions-of-grant-2026-to-2027'],
      ['Examples for schools', 'https://www.gov.uk/government/publications/inclusive-mainstream-fund-support-for-school-leaders/inclusive-mainstream-fund-best-practice-for-schools']
    ]
  },
  'royal-society': {
    name: 'Royal Society Partnership Grants',
    country: 'UK',
    amount: 'Reopens February 2027',
    description: 'Up to £3,000 for a new investigation led by pupils with a practising STEM professional. The school starts the application.',
    timing: 'The 2026 round closed on 30 November. The Royal Society expects three submission windows in 2027, ending in late April, early July and late November. Check its calendar for the separate first-stage cutoffs.',
    eligibility: 'A school or college working with pupils aged 5–18 needs an eligible lead STEM professional in industry or academia. Choose a new hands-on investigation of one to six terms that depends on the grant.',
    costs: 'Most of the budget should buy equipment essential to the investigation. The rules allow limited spending on travel for the STEM partner, teacher cover and an event to share results. Explain the role of each item.',
    exclusions: 'You cannot buy from your STEM partner or give them a commercial benefit. Routine department costs and pre-packaged workshops are excluded. Seek a ruling on any project-specific software or hardware before committing.',
    example: 'How does the location of a solar panel affect its output across our school site? Pupils could design the measurements, rehearse connecting a meter and gather their own readings outdoors with advice from a local engineer.',
    sources: [
      ['Royal Society funding calendar', 'https://royalsociety.org/grants/partnership-grants/'],
      ['Eligibility and spending rules', 'https://royalsociety.org/grants/partnership-grants/eligibility/'],
      ['Application stages', 'https://royalsociety.org/grants/partnership-grants/application/']
    ]
  },
  armourers: {
    name: 'Armourers and Brasiers science grants',
    country: 'UK',
    amount: 'Next dates unconfirmed',
    description: 'Up to £1,000 for secondary schools and £600 for primary schools for practical science. Applications usually open in July.',
    timing: 'The Trust asks schools to check back for the next application period. No 2027 deadline is listed. Prepare a costed plan while you wait.',
    eligibility: 'Primary and secondary schools can propose practical science projects. Use the application information for your school phase and check the current requirements directly with the Trust.',
    costs: 'The Trust lists equipment, science enrichment projects and participation in events or competitions. Explain what pupils will make, measure or test with each resource.',
    exclusions: 'The published summary gives no specific approval for software subscriptions. If a digital resource is essential to your project, confirm that cost with the Trust and price it separately.',
    example: 'Ask pupils how they could identify an unknown material from its density. Start with a virtual stone, then plan a set of real measurements using balances and measuring cylinders. Budget for the kit your department lacks.',
    sources: [
      ['School science grants', 'https://www.armourershall.co.uk/funding-grants/support-science-schools'],
      ['Secondary application updates', 'https://www.armourershall.co.uk/funding-grants/science-schools/secondary-school-science-grant-application-form']
    ]
  },
  'british-science-week': {
    closed: true,
    name: 'British Science Week funding',
    country: 'UK',
    amount: '2027 applications closed',
    description: 'The £600 Curiosity Grant was the new option for secondary schools. The British Science Association has replaced the old Kick Start grants.',
    timing: 'Applications closed on 4 November 2026. Applicants should hear by 14 December. Successful schools can begin once funding arrives and must finish by 31 July 2027. British Science Week runs from 5 to 14 March.',
    eligibility: 'Schools in challenging circumstances could submit one application. The fund prioritised activities engaging underrepresented groups in research and innovation, especially pupils aged 11 and above.',
    costs: 'Examples include pupil-led investigations and work with researchers. For school links with industry or universities, support could include training, travel or teacher cover.',
    exclusions: 'The rules exclude prizes, large equipment such as tablets or microscopes, routine running costs and completed activities. Check with the funder before changing an approved budget or adding software.',
    example: 'Run a free circuit challenge on a projector. Ask groups to predict what happens when one lamp is disconnected, test both layouts, then design a circuit that lets someone turn either lamp off independently.',
    sources: [
      ['Curiosity Grant guidance', 'https://www.britishscienceweek.org/grants/new-school-funding-2027/curiosity-grant/'],
      ['New school schemes and free resources', 'https://www.britishscienceweek.org/grants/new-school-funding-2027/']
    ]
  },
  'science-community': {
    closed: true,
    name: 'Royal Society Science Community Grant',
    country: 'UK',
    amount: 'Closed February 2026',
    description: 'Up to £105,000 over three years for UK STEM organisations supporting at least 25 schools or colleges. Individual departments can explore joining a network.',
    timing: 'The application deadline was 27 February 2026. The Royal Society lists the call as closed. If your school wants to get involved, approach a local STEM organisation about existing work.',
    eligibility: 'Lead applicants were UK STEM institutions or organisations with an established record of working with schools and STEM professionals. Teams needed capacity for at least 25 schools or colleges over three years.',
    costs: 'The published examples include equipment for small investigations, school travel and cover, training and travel for STEM professionals, coordination and evaluation.',
    exclusions: 'Direct staffing costs are excluded. There is no individual school software allowance. Ask the grant holder to check the terms of any proposed purchase with the Royal Society.',
    example: 'Could several schools compare the efficiency of their lighting? Agree a common investigation with a local engineer, pilot the measurements in one class and share the method across the network.',
    sources: [
      ['Royal Society scheme and status', 'https://www.royalsociety.org/grants/science-community-grant/']
    ]
  }
};
