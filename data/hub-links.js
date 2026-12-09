// ENAC GSEA Global Student Hub — Central Links & Weekly Media Registry
// Update any URL below and run `npm run package` to update Moodle SCORM, ISO, DMG, and GitHub Pages.
window.GSEA_GLOBAL_DATA = {
  meta: {
    programmeTitle: 'ENAC GSEA Global Student Hub',
    department: 'Département LH / LAN',
    globalHubUrl: 'https://powerforcemotiondrive-pixel.github.io/GSEA_global/',
    teachersHubUrl: 'https://powerforcemotiondrive-pixel.github.io/GSEA_teachers/',
    moodleBaseUrl: 'https://e-campus.enac.fr/moodle/my/',
    groupFilterNote: 'Semester materials and track forums follow your official ENAC Moodle group enrollment.'
  },
  /* --- WEEKLY_MEDIA_START --- */
  weeklyNotice: {
    week: 'Week 47 • Notice',
    tag: 'Weekly Focus',
    headline: 'Oral Fluency & Formative Evaluation Preparation',
    statement: 'Check your semester timetable before class, review active vocabulary daily, and practice speaking tasks in pairs.'
  },
  news: {
    general: [
      {
        source: 'BBC TRAVEL',
        tag: 'Culture & Everyday English',
        title: "Top Five 'Chippies' in London",
        summary: 'An undercover reviewer rates traditional UK fish and chip shops, highlighting five classic London spots preserving local heritage.',
        url: 'https://www.bbc.com/travel/article/20261106-where-to-get-the-best-fish-and-chips-in-london'
      },
      {
        source: 'BBC WORLD NEWS',
        tag: 'Global News Portal',
        title: 'BBC News — International Headlines',
        summary: 'Follow daily international current affairs for B2/C1 class warm-ups, structured debate topics, and listening comprehension.',
        url: 'https://www.bbc.com/news/world'
      }
    ],
    aviation: [
      {
        source: 'BBC NEWS',
        tag: 'Aviation Safety',
        title: 'Spate of Bomb Threats Poses Serious Challenge to Airline Industry',
        summary: 'Civil aviation authorities and airlines respond to security disruptions, balancing operational safety protocols and schedule resilience.',
        url: 'https://www.bbc.com/news/articles/cv8ezz9yn6pyo'
      },
      {
        source: 'SKYBRARY / FLIGHT SAFETY',
        tag: 'Operational Reference',
        title: 'SKYbrary Aviation Safety Portal',
        summary: 'Explore real-world operational briefings on runway safety, human factors, weather hazards, and air-ground communication.',
        url: 'https://skybrary.aero/'
      }
    ]
  },
  films: [
    {
      badge: 'FRENCH CINEMA',
      title: 'Le Corset (Iron Boy) (2026)',
      credits: 'Dir. Louis Clichy • Beauce, France',
      desc: 'An 11-year-old boy in rural Beauce navigates scoliosis and medical isolation, finding his voice and connection through music.',
      url: 'https://www.imdb.com/title/tt36639956/'
    },
    {
      badge: 'BRITISH / AMERICAN CINEMA',
      title: 'Wild Horse Nine (2026)',
      credits: 'Dir. Martin McDonagh • Starring John Malkovich & Sam Rockwell',
      desc: 'A dark comedy crime thriller following an eccentric ensemble facing escalating tensions in a high-stakes standoff.',
      url: 'https://www.imdb.com/title/tt15799564/'
    },
    {
      badge: 'FRENCH / ITALIAN CINEMA',
      title: 'La Gradiva (2026)',
      credits: 'Dir. Marine Atlan • Starring Antonia Buresi & Colas Quignard',
      desc: 'A French-Italian coming-of-age drama following a graduating Paris class on a trip to Naples and Pompeii on the edge of adulthood.',
      url: 'https://www.imdb.com/title/tt36107185/'
    }
  ],
  /* --- WEEKLY_MEDIA_END --- */
  semesters: [
    {
      id: 's1',
      code: 'GSEA26A',
      title: 'Semester 1',
      tracks: 'AG (LV101E) & AT (LV121E)',
      summary: 'Module 1–3 foundations in General English communication and introductory Aeronautical / Technical English.',
      materialsUrl: 'https://powerforcemotiondrive-pixel.github.io/GSEA_semester_1/',
      materialsLabel: 'S1 Course Materials',
      adminUrl: 'https://powerforcemotiondrive-pixel.github.io/GSEA_semester_1/admin.html',
      adminLabel: 'S1 Course Admin & Rotas'
    },
    {
      id: 's2',
      code: 'GSEA25B',
      title: 'Semester 2',
      tracks: 'AG (LV102E) & AAS (LV122E)',
      summary: 'Continuation of General English communication alongside Aeronautical & Airside English (AAS) modules.',
      materialsUrl: 'https://powerforcemotiondrive-pixel.github.io/GSEA_Semester_2/',
      materialsLabel: 'S2 Course Materials',
      adminUrl: 'https://powerforcemotiondrive-pixel.github.io/GSEA_Semester_2/admin.html',
      adminLabel: 'S2 Course Admin & Rotas'
    },
    {
      id: 's3',
      code: 'GSEA25A',
      title: 'Semester 3',
      tracks: 'AT (LV125E — Technical English)',
      summary: 'Focused Technical English (AT) modules, live operational briefings, and practical workplace scenarios.',
      materialsUrl: 'https://powerforcemotiondrive-pixel.github.io/GSEA_semester_3/',
      materialsLabel: 'S3 Course Materials',
      adminUrl: 'https://powerforcemotiondrive-pixel.github.io/GSEA_semester_3/admin.html',
      adminLabel: 'S3 Course Admin & Rotas'
    },
    {
      id: 's4',
      code: 'GSEA24B',
      title: 'Semester 4',
      tracks: 'AP (Professional English)',
      summary: 'Advanced Professional English (AP) for workplace readiness, final oral evaluations, and mobility transition.',
      materialsUrl: 'https://e-campus.enac.fr/moodle/my/',
      materialsLabel: 'S4 Course Materials (eCampus)',
      adminUrl: 'https://e-campus.enac.fr/moodle/my/',
      adminLabel: 'S4 Admin & Schedule'
    }
  ],
  forums: [
    {
      id: 'forum-s1-ag',
      semester: 's1',
      badge: 'S1 • AG',
      title: 'Semester 1 — General English (AG) Forum',
      desc: 'Questions, announcements, and homework threads for Semester 1 AG.',
      url: 'https://e-campus.enac.fr/moodle/my/'
    },
    {
      id: 'forum-s1-at',
      semester: 's1',
      badge: 'S1 • AT',
      title: 'Semester 1 — Technical English (AT) Forum',
      desc: 'Technical module updates, briefing questions, and AT announcements.',
      url: 'https://e-campus.enac.fr/moodle/my/'
    },
    {
      id: 'forum-s2-ag',
      semester: 's2',
      badge: 'S2 • AG',
      title: 'Semester 2 — General English (AG) Forum',
      desc: 'General English discussions, class notes, and S2 AG deadlines.',
      url: 'https://e-campus.enac.fr/moodle/my/'
    },
    {
      id: 'forum-s2-aas',
      semester: 's2',
      badge: 'S2 • AAS',
      title: 'Semester 2 — AAS Forum',
      desc: 'Aeronautical & Airside English forum for Semester 2 groups.',
      url: 'https://e-campus.enac.fr/moodle/my/'
    },
    {
      id: 'forum-s3-at',
      semester: 's3',
      badge: 'S3 • AT',
      title: 'Semester 3 — Technical English (AT) Forum',
      desc: 'Technical English (AT) cohort forum, task support, and notices.',
      url: 'https://e-campus.enac.fr/moodle/my/'
    },
    {
      id: 'forum-s4-ap',
      semester: 's4',
      badge: 'S4 • AP',
      title: 'Semester 4 — Professional English (AP) Forum',
      desc: 'Professional English discussions, interviews, and AP preparation.',
      url: 'https://e-campus.enac.fr/moodle/my/'
    }
  ],
  selfStudy: [
    {
      id: 'ss-listening',
      tag: '270 AUDIO TASKS',
      title: 'Self-Study Listening (GSEA Audio Studio)',
      desc: 'Real ATC recordings, ICAO ground operations gap-fills, and 100 cockpit pilot calls with 0.85x speed control.',
      url: 'https://powerforcemotiondrive-pixel.github.io/GSEA_studio/',
      btnLabel: 'Launch Audio Studio'
    },
    {
      id: 'ss-aas-vocab',
      tag: '306 TERMS • 5 BLUEPRINTS',
      title: 'Self-Study AAS Vocabulary (Aero Lexis)',
      desc: 'Interactive technical vocabulary across 9 aviation domains, 5 engineering schematics, collocations, and timed exams.',
      url: 'https://powerforcemotiondrive-pixel.github.io/GSEA_aero_lexis/',
      btnLabel: 'Launch Aero Lexis'
    },
    {
      id: 'ss-ag-vocab',
      tag: 'B1–C1 FLUENCY',
      title: 'Self-Study AG Vocabulary',
      desc: 'Core General English vocabulary lists, phrasal expressions, and conversation strategies across S1–S2 topics.',
      url: 'https://e-campus.enac.fr/moodle/my/',
      btnLabel: 'Open AG Vocabulary'
    },
    {
      id: 'ss-toeic',
      tag: 'CERTIFICATION PREP',
      title: 'Self-Study TOEIC',
      desc: 'Timed Listening & Reading strategy sheets, grammar review, and official TOEIC test-taking preparation.',
      url: 'https://e-campus.enac.fr/moodle/my/',
      btnLabel: 'Open TOEIC Prep'
    },
    {
      id: 'ss-mtf',
      tag: 'OPERATIONAL PREP',
      title: 'Self-Study MTF',
      desc: 'Targeted practice materials and operational communication exercises for MTF requirements.',
      url: 'https://e-campus.enac.fr/moodle/my/',
      btnLabel: 'Open MTF Bay'
    }
  ],
  cultureExtra: [
    {
      badge: 'AUDIO & PODCASTS',
      title: 'BBC Global News & Learning English',
      credits: 'Daily 5–20 min episodes',
      desc: 'Short, natural listening routines to sharpen comprehension, rhythm, and real-world vocabulary outside class.',
      url: 'https://www.bbc.co.uk/learningenglish'
    }
  ],
  immersion: {
    tag: 'SPOKEN PRACTICE & MOBILITY',
    title: 'ENAC GSEA English Immersion Hub',
    description: 'Build everyday speaking confidence through ENAC English speaking workshops, peer conversation cafés, international mobility preparation, and self-guided immersion challenges.',
    highlights: [
      'Weekly Spoken Conversation Practice',
      'Peer Discussion & Role-Play',
      'European Mobility & Exchange Prep',
      '100% English Exposure Challenge'
    ],
    actions: [
      {
        label: 'Open Immersion Space (eCampus)',
        url: 'https://e-campus.enac.fr/moodle/my/',
        primary: true
      },
      {
        label: 'Launch Self-Study Listening Studio',
        url: 'https://powerforcemotiondrive-pixel.github.io/GSEA_studio/',
        primary: false
      },
      {
        label: 'Visit BBC Learning English',
        url: 'https://www.bbc.co.uk/learningenglish',
        primary: false
      }
    ]
  },
  documents: [
    {
      id: 'easa',
      category: 'EASA',
      tag: 'EASA EASY ACCESS RULES',
      title: 'EASA Regulatory Reference Library',
      description: 'Official European Union Aviation Safety Agency (EASA) Easy Access Rules PDFs hosted on the ENAC Document Repository.',
      items: [
        {
          code: 'REG. (EU) NO 139/2014',
          title: 'Easy Access Rules for Aerodromes',
          meta: 'Revision from April 2022 • 16.4 MB PDF',
          desc: 'Requirements and administrative procedures related to aerodromes, certification, operations, and safety compliance.',
          url: 'https://powerforcemotiondrive-pixel.github.io/ENAC_docs/EASA/EASA_EAR_Aerodromes_139-2014_Apr2022.pdf'
        },
        {
          code: 'ATM / ANS',
          title: 'Easy Access Rules for ATM/ANS',
          meta: 'PDF Reference • 17.1 MB PDF',
          desc: 'Common requirements for Air Traffic Management and Air Navigation Services providers and oversight.',
          url: 'https://powerforcemotiondrive-pixel.github.io/ENAC_docs/EASA/EASA_EAR_ATM-ANS.pdf'
        },
        {
          code: 'ATCO LICENSING',
          title: 'Easy Access Rules for Air Traffic Controllers’ Licensing & Certification',
          meta: 'November 2026 • 6.2 MB PDF',
          desc: 'Technical requirements and administrative procedures relating to air traffic controllers’ licences, ratings, and certificates.',
          url: 'https://powerforcemotiondrive-pixel.github.io/ENAC_docs/EASA/EASA_EAR_ATCO_Licensing_Certification_Nov2026.pdf'
        },
        {
          code: 'SERA',
          title: 'Easy Access Rules for Standardised European Rules of the Air (SERA)',
          meta: 'PDF Reference • 4.4 MB PDF',
          desc: 'Standardised European rules of the air and operational provisions regarding services and procedures in air navigation.',
          url: 'https://powerforcemotiondrive-pixel.github.io/ENAC_docs/EASA/EASA_EAR_SERA.pdf'
        },
        {
          code: 'REG. (EU) NO 376/2014',
          title: 'Easy Access Rules for Occurrence Reporting',
          meta: 'Revision from December 2022 • 2.0 MB PDF',
          desc: 'Reporting, analysis, and follow-up of occurrences in civil aviation safety management.',
          url: 'https://powerforcemotiondrive-pixel.github.io/ENAC_docs/EASA/EASA_EAR_Occurrence_Reporting_376-2014_Dec2022.pdf'
        }
      ]
    }
  ]
};
