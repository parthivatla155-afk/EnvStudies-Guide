import { StudyQuestion } from './types';

export const UNIT_1_QUESTIONS: StudyQuestion[] = [
  {
    id: 'u1-q1',
    chapterId: 1,
    number: '1.1',
    type: 'short',
    marks: '2–5 Marks',
    priority: 'Essential',
    question:
      'Define Environmental Studies. Why is it called a multidisciplinary and applied science?',
    pages: 'p. 3',
    pdfPage: 32,
    quickSummary:
      'Environmental studies examines every issue that affects an organism, combining natural sciences, engineering, and social studies to build sustainable solutions on finite resources.',
    sections: [
      {
        heading: 'Definition',
        paragraphs: [
          'Environmental studies deals with every issue that affects an organism. It is essentially a multidisciplinary approach that brings about an appreciation of our natural world and human impacts on its integrity.',
          'It is regarded as an applied science because it seeks practical answers to making human civilization sustainable on the Earth’s finite resources.',
        ],
      },
      {
        heading: 'Multidisciplinary Components',
        paragraphs: [
          'Because environmental problems span both natural systems and human societies, the subject integrates knowledge from both Science and Social Studies:',
        ],
        bullets: [
          'Natural Sciences: Biology, geology, chemistry, and physics explain living organisms, earth processes, pollutants, and energy.',
          'Technical & Quantitative Fields: Engineering, statistics, and computer science support pollution control, modeling, and monitoring.',
          'Social Sciences & Humanities: Sociology, health, anthropology, economics, and philosophy address human behavior, livelihoods, policy, and ethics.',
        ],
      },
    ],
    keyTerms: ['Multidisciplinary approach', 'Applied science', 'Finite resources', 'Sustainability'],
  },
  {
    id: 'u1-q2',
    chapterId: 1,
    number: '1.2',
    type: 'essay',
    marks: '10–15 Marks',
    priority: 'High Yield',
    question:
      'Discuss the scope and importance of Environmental Studies in modern society, highlighting the different values of nature.',
    pages: 'pp. 3–8',
    pdfPage: 32,
    quickSummary:
      'Even city dwellers rely on surrounding natural ecosystems for food, water, air, and raw materials. Nature provides productive, aesthetic/recreational, and option values essential for long-term survival.',
    sections: [
      {
        heading: 'Scope of Environmental Studies',
        bullets: [
          'Everyday Linkage: Even urban residents living in heavily modified landscapes depend on nearby villages and natural ecosystems (forests, grasslands, rivers, seashores) for water, food, fuel wood, fodder, and fish.',
          'Resource Awareness: Modern industrial development and intensive agriculture consume vast quantities of water, minerals, petroleum, and wood. The scope includes tracing resources to their origins and curbing wasteful patterns.',
          'Three Goals of Study: (1) Clarifying modern concepts like biodiversity conservation and equitable resource use; (2) Shifting perceptions through practical observation and self-learning; and (3) Triggering pro-environmental daily action.',
        ],
      },
      {
        heading: 'Importance in Modern Society',
        bullets: [
          'Limited Natural Resources: Air, water, soil, minerals, oil, and products from forests, grasslands, oceans, and agriculture are life-support systems. Population growth and rising consumption shrink this finite resource base.',
          'Waste and Health Impacts: Non-biodegradable plastics, wasted water and food, industrial solid wastes, liquid effluents, and toxic gases exceed nature’s self-cleaning capacity—causing respiratory illnesses, gastrointestinal diseases, and cancer.',
          'Shared Responsibility: Governments alone cannot safeguard the environment; every individual must adopt sustainable habits in daily life.',
        ],
      },
      {
        heading: 'Core Values of Nature',
        table: {
          headers: ['Value Type', 'Description', 'Textbook Examples'],
          rows: [
            [
              'Productive Value',
              'Complex chemicals in wild species serve as raw materials for medicines, biotechnology, and industry.',
              'Pollination of fruit and vegetable crops by insects, bats, and birds living in intact forests.',
            ],
            [
              'Aesthetic / Recreational Value',
              'Natural beauty enlivens human existence, fosters reverence, and supports physical and mental health.',
              'National Parks, wildlife tourism, urban green spaces, botanical gardens, zoos, and nature trails.',
            ],
            [
              'Option Value',
              'Choosing to use resources sustainably today so their goods and services remain available for future generations.',
              'Protecting forests, wetlands, and biodiversity rather than exhausting them for short-term gains.',
            ],
          ],
        },
      },
    ],
    keyTerms: ['Life-support systems', 'Productive value', 'Aesthetic value', 'Option value'],
  },
  {
    id: 'u1-q3',
    chapterId: 1,
    number: '1.3',
    type: 'short',
    marks: '5 Marks',
    priority: 'Frequently Asked',
    question:
      'Differentiate between renewable and non-renewable resources with examples. Explain the “money in a bank” analogy of sustainable utilization.',
    pages: 'pp. 3–4',
    pdfPage: 32,
    quickSummary:
      'Non-renewable resources like minerals and oil are exhausted once extracted, while renewable resources like timber and water regenerate—unless used faster than nature replaces them.',
    sections: [
      {
        heading: 'Comparison: Renewable vs Non-Renewable Resources',
        table: {
          headers: ['Feature', 'Renewable Resources', 'Non-Renewable Resources'],
          rows: [
            [
              'Regeneration',
              'Can be regenerated by natural processes such as regrowth or rainfall.',
              'Cannot be replaced once exhausted; formed over geological timescales.',
            ],
            [
              'Examples',
              'Timber, firewood, fresh water, soil, fish.',
              'Minerals, petroleum products, oil, coal.',
            ],
            [
              'Risk of Depletion',
              'Depleted if consumed faster than natural replenishment (e.g., over-felling forests causes monsoon floods and dry rivers).',
              'Inevitably exhausted if extracted continuously without regard for future generations.',
            ],
          ],
        },
      },
      {
        heading: 'The Bank Analogy of Sustainable Utilization',
        paragraphs: [
          'Our natural resources can be compared to money kept in a bank. If we spend rapidly and consume the capital itself, the balance eventually falls to zero. On the other hand, if we live only on the interest generated, the resource base can sustain us over the long term. This principle is called sustainable utilization or sustainable development.',
        ],
      },
    ],
    keyTerms: ['Renewable resources', 'Non-renewable resources', 'Sustainable utilization', 'Bank capital analogy'],
  },
  {
    id: 'u1-q4',
    chapterId: 1,
    number: '1.4',
    type: 'short',
    marks: '5 Marks',
    priority: 'High Yield',
    question:
      'Why is public awareness necessary to protect the environment? List practical steps students can take.',
    pages: 'pp. 8–9',
    pdfPage: 37,
    quickSummary:
      'Prevention of environmental degradation is far more economically viable than cleanup. Mass awareness builds civic responsibility and democratic pressure for green policies.',
    sections: [
      {
        heading: 'Need for Public Awareness',
        bullets: [
          'Government Limitation: No government can clean up all pollution if citizens continuously degrade air, water, and land.',
          'Prevention is Better than Cure: Avoiding environmental harm in daily life costs far less than remediating damaged ecosystems.',
          'Democratic Influence: Newspapers, radio, television, and NGOs shape public opinion. In a democracy, politicians respond positively to strongly supported citizen conservation movements.',
          'Watchdog Role: Informed citizens can reduce waste and report polluting activities to authorities.',
        ],
      },
      {
        heading: 'Suggested Activities for Concerned Students',
        bullets: [
          'Join nature conservation groups such as WWF-I or BNHS.',
          'Read environmental publications such as Down to Earth, BNHS Hornbill, and Sanctuary magazine.',
          'Practice the 3Rs (Reduce, Reuse, Recycle), save water and paper, and minimize single-use plastics.',
          'Join tree-saving, recycling, and nature trek initiatives; buy eco-friendly products.',
          'Observe good civic sense (no littering, spitting, smoking, or open defecation in public places).',
          'Participate in World Environment Day and Wildlife Week events and visit local Parks or Sanctuaries.',
        ],
      },
    ],
    keyTerms: ['Mass media', '3Rs principle', 'Civic sense', 'Watchdog role'],
  },
  {
    id: 'u1-q5',
    chapterId: 1,
    number: '1.5',
    type: 'essay',
    marks: '10–12 Marks',
    priority: 'Frequently Asked',
    question:
      'Write a note on prominent governmental and non-governmental Institutions in Environment in India.',
    pages: 'pp. 9–11',
    pdfPage: 38,
    quickSummary:
      'India hosts historic research NGOs (BNHS, WWF-I, CSE, Kalpavriksh), education centres (CEE, CPR EEC, BVIEER, UKSN), and premier government survey/research bodies (WII, SACON, BSI, ZSI).',
    sections: [
      {
        heading: 'Key Environmental Institutions in India',
        table: {
          headers: ['Institution (Location)', 'Est. / Type', 'Major Contributions'],
          rows: [
            [
              'Bombay Natural History Society (BNHS), Mumbai',
              '1883 · NGO',
              'India’s oldest conservation research NGO; publishes Hornbill & Journal on Natural History; helped frame wildlife laws; led “Save the Silent Valley” campaign. Associated with Dr. Salim Ali.',
            ],
            [
              'WWF-India (WWF-I), New Delhi',
              '1969 · NGO',
              'Started in Mumbai, headquartered in Delhi; runs Nature Clubs of India for schoolchildren and acts as a policy think tank and lobby.',
            ],
            [
              'Centre for Science and Environment (CSE), New Delhi',
              'NGO',
              'Published the landmark Citizen’s Report on “State of India’s Environment”; publishes the fortnightly magazine Down to Earth; runs workshops and campaigns.',
            ],
            [
              'CPR Environmental Education Centre, Madras',
              '1988 · Centre',
              'Spreads environmental awareness among NGOs, teachers, women, youth, and children; focuses on wildlife and biodiversity.',
            ],
            [
              'Centre for Environment Education (CEE), Ahmedabad',
              '1989 · Centre',
              'Develops educational materials and trains educators through its Training in Environment Education (TEE) programme.',
            ],
            [
              'BVIEER, Pune',
              'University Institute',
              'Part of Bharati Vidyapeeth; offers PhD, MSc, BSc, and in-service diploma; outreach to 135+ schools; authored this UGC undergraduate textbook.',
            ],
            [
              'Uttarakhand Seva Nidhi (UKSN), Almora',
              'Nodal Agency',
              'Supports NGOs and trains village schoolteachers across ~500 schools using locale-specific Environment Education Workbooks.',
            ],
            [
              'Kalpavriksh, Pune',
              'NGO',
              'Works in education, lobbying, direct action, and litigation; developed India’s National Biodiversity Strategy and Action Plan (2003).',
            ],
            [
              'SACON, Coimbatore',
              '1990 · Independent',
              'Salim Ali Centre for Ornithology and Natural History; evolved from a BNHS wing into an independent field research institution.',
            ],
            [
              'Wildlife Institute of India (WII), Dehradun',
              '1982 · Govt.',
              'Trains forest officers and wildlife managers; published “Planning A Wildlife Protected Area Network for India” (Rodgers & Panwar, 1988); runs an EIA cell.',
            ],
            [
              'Botanical Survey of India (BSI), Calcutta',
              '1890 (reopened 1954) · Govt.',
              'Surveys India’s plant resources across 9 regional centres.',
            ],
            [
              'Zoological Survey of India (ZSI), Calcutta',
              '1916 · Govt.',
              'Systematic survey of fauna; holds over 1 million type specimens (one of Asia’s largest collections); operates 16 regional centres.',
            ],
          ],
        },
      },
    ],
    keyTerms: ['BNHS', 'CSE', 'Down to Earth', 'WII Dehradun', 'BSI & ZSI', 'Kalpavriksh'],
  },
  {
    id: 'u1-q6',
    chapterId: 1,
    number: '1.6',
    type: 'essay',
    marks: '10 Marks',
    priority: 'High Yield',
    question:
      'Describe the contributions of notable international thinkers and Indian environmentalists (“People in Environment”).',
    pages: 'pp. 12–13',
    pdfPage: 41,
    quickSummary:
      'Global thinkers from Darwin and Rachel Carson to EO Wilson shaped ecology and policy, while Indian leaders including Salim Ali, Indira Gandhi, MC Mehta, and Sunderlal Bahuguna drove landmark laws and grassroots movements.',
    sections: [
      {
        heading: 'International Environmental Thinkers',
        bullets: [
          'Charles Darwin: Author of Origin of Species; revealed the close evolutionary relationship between species and habitats (Alfred Wallace reached similar conclusions).',
          'Ralph Emerson (1840s): Warned of the dangers of unchecked commerce to the natural environment.',
          'Henry Thoreau (1860s): Advocated preserving wilderness after living in the wild for a year.',
          'John Muir: Saved ancient giant sequoia trees in California and founded the Sierra Club in the 1890s.',
          'Aldo Leopold (1920s): US forest official who designed early wilderness conservation and wildlife management policies.',
          'Rachel Carson (1960s): Wrote Silent Spring, alerting the world to the dangers of pesticides and sparking policy reforms.',
          'EO Wilson: Entomologist who wrote Diversity of Life (1993), emphasizing biodiversity as key to human survival.',
        ],
      },
      {
        heading: 'Indian Environmentalists & Leaders',
        bullets: [
          'Salim Ali: Renowned ornithologist synonymous with BNHS; author of Book of Indian Birds and autobiography Fall of a Sparrow.',
          'Indira Gandhi: As Prime Minister, expanded Protected Areas from 65 to 298, oversaw the Wildlife Protection Act, and championed India’s role in CITES.',
          'SP Godrej: Leading wildlife conservation advocate (10 awards; Padma Bhushan 1999).',
          'MS Swaminathan: Foremost agricultural scientist promoting crop cultivar and wild biodiversity conservation; founded MSSRF in Chennai.',
          'Madhav Gadgil: Ecologist pioneering Community Biodiversity Registers and sacred grove conservation.',
          'MC Mehta: India’s most famous environmental lawyer; filed PILs since 1984 leading to Supreme Court orders to protect the Taj Mahal, clean the Ganga, ban intensive coastal shrimp farming, and mandate environmental education.',
          'Anil Agarwal: Journalist who wrote the first State of India’s Environment report (1982) and founded CSE.',
          'Medha Patkar: Champion of tribal communities affected by large dams on the Narmada river.',
          'Sunderlal Bahuguna: Leader of the Chipko Movement and long-running protest against the Tehri Dam in the Garhwal Hills (walked over 20,000 km).',
        ],
      },
    ],
    keyTerms: ['Silent Spring', 'Diversity of Life', 'Salim Ali', 'MC Mehta', 'Chipko Movement'],
  },
  {
    id: 'u1-q7',
    chapterId: 1,
    number: '1.7',
    type: 'short',
    marks: '3–5 Marks',
    priority: 'Essential',
    question:
      'What cultural and traditional roots of environmental respect exist in India? Mention Emperor Ashoka’s contribution.',
    pages: 'p. 3',
    pdfPage: 32,
    quickSummary:
      'Most traditional societies revere nature as “Mother Nature” and safeguard resources through cultural practices. Emperor Ashoka’s 4th-century BC edict proclaimed that all life forms are vital for well-being.',
    sections: [
      {
        heading: 'Traditional Ethos of Conservation',
        paragraphs: [
          'Because human survival depends directly on intact natural systems, most traditional societies refer to the environment as “Mother Nature” and follow cultural norms that protect vital resources.',
          'Respect for nature and all living creatures is deeply embedded in Indian traditions. As early as the Fourth Century BC, Emperor Ashoka’s edict proclaimed that all forms of life are important for human well-being.',
          'Over the last 200 years, however, modern industrial societies assumed technology alone could resolve resource scarcity—leading to rapid economic growth accompanied by widespread environmental degradation.',
        ],
      },
    ],
    keyTerms: ['Mother Nature', 'Emperor Ashoka’s edict', 'Traditional conservation'],
  },
];
