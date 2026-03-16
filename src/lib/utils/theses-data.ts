export type ThesisCollection = {
  slug: string
  title: string
  count: number
  description: string
}

export type ThesisEntry = {
  slug: string
  title: string
  authors: string
  date: string
  type: 'Thesis/Dissertation'
  abstract: string
  tags: string
  detail?: ThesisDetail
}

export type ThesisDetail = {
  publicationDate: string
  documentType: string
  degreeName: string
  subjectCategories: string
  college: string
  departmentUnit: string
  thesisAdvisor: string
  defensePanelChair: string
  defensePanelMembers: string[]
  abstractSummary: string[]
  language: string
  format: string
  keywords: string
  recommendedCitation: string
  embargoPeriod: string
}

export function resolveThesisDetail(entry: ThesisEntry): ThesisDetail {
  if (entry.detail) {
    return entry.detail
  }

  return {
    publicationDate: entry.date,
    documentType: entry.type,
    degreeName: 'Not provided',
    subjectCategories: entry.tags,
    college: 'College of Education',
    departmentUnit: 'Not provided',
    thesisAdvisor: 'Not provided',
    defensePanelChair: 'Not provided',
    defensePanelMembers: ['Not provided'],
    abstractSummary: [entry.abstract],
    language: 'English',
    format: 'Electronic',
    keywords: entry.tags,
    recommendedCitation: `${entry.authors}. ${entry.title}`,
    embargoPeriod: 'None',
  }
}

export const thesisCollections: ThesisCollection[] = [
  {
    slug: 'department-of-secondary-education',
    title: 'Department of Secondary Education',
    count: 7,
    description: 'Theses and dissertations submitted to the Department of Secondary Education',
  },
  {
    slug: 'department-of-early-childhood-education',
    title: 'Department of Early Childhood Education',
    count: 4,
    description: 'Theses and dissertations submitted to the Department of Early Childhood Education',
  },
  {
    slug: 'department-of-elementary-education',
    title: 'Department of Elementary Education',
    count: 165,
    description: 'Theses and dissertations submitted to the Department of Elementary Education',
  },
  {
    slug: 'department-of-special-needs-education',
    title: 'Department of Special Needs Education',
    count: 51,
    description: 'Theses and dissertations submitted to the Department of Special Needs Education',
  },
  {
    slug: 'department-of-food-technology',
    title: 'Department of Food Technology',
    count: 202,
    description: 'Theses and dissertations submitted to the Department of Food Technology',
  },
  {
    slug: 'department-of-nutrition-and-dietetics',
    title: 'Department of Nutrition and Dietetics',
    count: 45,
    description: 'Theses and dissertations submitted to the Department of Dietetics',
  },
  {
    slug: 'department-of-library-and-information-sciences',
    title: 'Department of Library and Information Sciences',
    count: 74,
    description: 'Theses and dissertations submitted to the Department of Library and Information Sciences',
  },
]

export const sampleThesisEntries: ThesisEntry[] = [
  {
    slug: 'interreligious-dialogue-and-new-media',
    title: "Interreligious dialogue and new media - Toward a more inclusive and 'synodal' church",
    authors: 'Huang, Kailas Pavel Yang',
    date: 'April 2025',
    type: 'Thesis/Dissertation',
    abstract:
      "This research explores how the use of new media in Interreligious Dialogue (IRD) in Singapore can better foster inclusivity and synodality. IRD is crucial for Singapore's national identity, handling its diverse population. The government and religious leaders have made significant strides in this area, considering both the nation's progress. Inclusive practices are vital for Christians involved in IRD in Singapore, emphasizing on the one hand, the recognition of other paths to God in other religions, and on the other hand, the uniqueness of Christ as Savior.",
    tags: 'new media in religion, Synodal movement, Social media-religious aspects',
    detail: {
      publicationDate: '4-11-2024',
      documentType: 'Dissertation',
      degreeName: 'Doctor of Philosophy in Applied Theology',
      subjectCategories: 'Religion',
      college: 'College of Liberal Arts',
      departmentUnit: 'Theology and Religious Education',
      thesisAdvisor: 'Anges M. Brazal',
      defensePanelChair: 'Fides A. del Castillo',
      defensePanelMembers: ['Michael Campos', 'Delfo C. Canceran', 'Carolina C. Dionco', 'Paul Michael Hedges'],
      abstractSummary: [
        "This research explores how the use of new media in Interreligious Dialogue (IRD) in Singapore can better foster inclusivity and synodality. IRD is crucial for Singapore's national identity, bonding its diverse population. The government and religious leaders have made significant strides in this area, contributing to the nation's progress. Inclusive pluralism, in particular, is vital for Christians involved in IRD in Singapore, emphasizing on the one hand, the recognition of other paths to God in other religions, and on the other hand, the uniqueness of Christ as Savior.",
        'To attain its objective, the research first analyzes the extent of inclusivity and use of new media in IRD in Singapore. It focuses on organizations – such as Humanity Matters, Jamiyah Singapore, Hashpeace, Roses of Peace, Racial and Religious Harmony Circles, and the Inter-religious Organisation – representing different types of religious organizations based on actors involved and the context (local and international). The analysis shows their use of new media for participation on the informational, instrumental, representational, and transformative levels. However, there is still a lot of space to further develop the inclusivity of these groups.',
        'As a second step, the research examines two regional models – Taiwan and Malaysia’s Project Engage. It gleaned guidelines from these models and the synodal process toward greater inclusivity in the use of new media in IRD namely: 1) openness to all stakeholders; 2) need for a regulated space; 3) non-anonymity and accountability; 4) use of Pol.is; 5) “wise democracy” orientation; 6) adoption of top-down and bottom-up approaches; 7) transparency; 8) integration of discernment. The appropriation of these guidelines can contribute to a more inclusive and synodal IRD using new media in Singapore.',
      ],
      language: 'English',
      format: 'Electronic',
      keywords: 'Mass media in religion; Ecumenical movement; Social media—Religious aspects',
      recommendedCitation:
        'Tan Hwang Poh, K. (2024). Interreligious dialogue and new media - Toward a more inclusive and synodal church. Retrieved from https://animorepository.dlsu.edu.ph/etdd_tred/10',
      embargoPeriod: '4-17-2024',
    },
  },
  {
    slug: 'estimation-of-sediment-yield',
    title: 'Estimation of Sediment Yield and Identification of Erosion-susceptible Areas in the Pagsanjan Subbasin',
    authors: 'Magsuci, Gian David G.',
    date: 'June 2025',
    type: 'Thesis/Dissertation',
    abstract:
      'The Pagsanjan Subbasin is a major source of freshwater and sediment for Laguna Lake, a critical resource increasingly affected by land use changes and climate variability. This study utilized the Soil and Water Assessment Tool Plus (SWAT+) to estimate annual sediment yield, identify erosion-prone areas, and assess the impacts of land use and climate change scenarios. The model integrates digital spatial data on land cover, topography, soils, climate, and key hydraulic structures, including the Sapang River Irrigation Dam, Balanac Dam, and Lumot-Lumban PowerPlant Dam.',
    tags: 'hydrologic modeling, sediment yield, SWAT+, Pagsanjan subbasin',
  },
  {
    slug: 'probabilistic-approach-reliability-evaluation',
    title: 'A Probabilistic Approach in Reliability Evaluation of Generation System by Considering Variable Renewable Energy Generation as Negative Load with SevenStep Normal Probability Distribution',
    authors: 'Magdinayo, Edward Joseph H.',
    date: 'August 2025',
    type: 'Thesis/Dissertation',
    abstract:
      'Increasing penetration of variable renewable energy, aligned with the goals to utilize less fossil fuel to provide power to the system, prompt to revisit the adequacy of existing reserve margin to maintain the reliability of the power grid. This study proposes a probabilistic modeling and methodology for evaluating the reliability of a power grid with increasing penetration level of variable renewable energy, particularly solar and wind, has been formulated by considering the VRE hourly power output as negative load in seven-step normal probability distribution.',
    tags: 'Reliability evaluation, variable renewable energy, loss of load expectation, increasing VRE penetration',
  },
  {
    slug: 'adoptive-parents-pre-adoption-experiences',
    title: "Adaptive parent's pre-adoption experiences and influence of child's age upon adoption on post-adoption fulfillment of responsibilities",
    authors: 'Nicole Bianca A.',
    date: 'September 2025',
    type: 'Thesis/Dissertation',
    abstract:
      "With the increase in adoptive families in the Philippines, it is crucial to learn more about their experiences, especially with the search for local adoption studies. This study aimed to look into adoptive parents' experiences before and after adoption. Participants of this study were 1 Filipino adoptive parents from the National Capital Region (NCR) who legally adopted their child at least 6 months before joining the study. Upon adoption, the ages of their children ranged from less than 1 month to 1 year and 10 months old. Data was collected using semi-structured interviews and analyzed using thematic analysis. The family systems theory was also used to...",
    tags: 'Adoption-Philippines, Adaptive parents, Families-Philippines-Case studies, Family-psychological aspects-child-Philippines',
  },
  {
    slug: 'future-with-water-sensitivity',
    title: 'A future with water sensitivity: mitigating land subsidence by strengthening aquifer recharge through a water-sensitive landscape plan for the City of Meycauayan, Bulacan',
    authors: 'Ohale, Joanne Clarisse C.',
    date: 'May 2025',
    type: 'Thesis/Dissertation',
    abstract:
      "The rapid population growth in cities has driven urbanization and industrialization, leading to a surge of built infrastructure and a decline in open green spaces. This transformation disrupts natural environmental processes, particularly the hydrological cycle. The increase in impervious surfaces hastens the process of naturally recharging aquifers—one of the primary sources of groundwater. In the City of Meycauayan, Bulacan, Philippines, groundwater extraction poses a significant threat to water resources, exacerbating the occurrence of land subsidence. The city experiences one of the highest rates of subsidence in the country with a record of 5.50 cm...",
    tags: 'Groundwater recharge-Meycauayan (Bulacan); Landscape-Meycauayan (Bulacan)-Planning; Subsidence (Earth movement)-Meycauayan (Bulacan); Water-sensitive Urban Design (WSUD)',
  },
]
