import { ChapterMeta } from './types';

export const PDF_PATH = '/assets/aistudio/Environmental_Studies_Book_da55b35d.pdf';

export const CHAPTERS: ChapterMeta[] = [
  {
    id: 1,
    unitLabel: 'Unit 1',
    title: 'The Multidisciplinary Nature of Environmental Studies',
    shortTitle: 'Multidisciplinary Nature',
    bookPages: 'pp. 1–13',
    pdfStartPage: 30,
    lectures: 2,
    overview:
      'Foundations of environmental studies as an applied multidisciplinary science, core values of nature, public awareness, and key Indian institutions and environmentalists.',
    topics: [
      'Definition, Scope & Importance',
      'Renewable vs Non-renewable',
      'Values of Nature',
      'Need for Public Awareness',
      'Institutions in Environment',
      'People in Environment',
    ],
  },
  {
    id: 2,
    unitLabel: 'Unit 2',
    title: 'Natural Resources',
    shortTitle: 'Natural Resources',
    bookPages: 'pp. 15–51',
    pdfStartPage: 43,
    lectures: 8,
    overview:
      'Earth’s four spheres and the use, over-exploitation, conflicts, and sustainable management of forest, water, mineral, food, energy, and land resources.',
    topics: [
      'Forest Resources & JFM',
      'Water Resources & Dams',
      'Mineral Resources & Mining',
      'Food Resources & IPM',
      'Energy Resources & Conservation',
      'Land Degradation & Equity',
    ],
  },
  {
    id: 3,
    unitLabel: 'Unit 3',
    title: 'Ecosystems',
    shortTitle: 'Ecosystems',
    bookPages: 'pp. 53–80',
    pdfStartPage: 80,
    lectures: 6,
    overview:
      'Structure and function of ecosystems, energy flow, biogeochemical cycles, ecological succession, food webs, and major terrestrial and aquatic biomes of India.',
    topics: [
      'Structure & Functions',
      'Biogeochemical Cycles',
      'Ecological Succession',
      'Food Chains & Pyramids',
      'Forest, Grassland & Desert',
      'Aquatic Ecosystems',
    ],
  },
  {
    id: 4,
    unitLabel: 'Unit 4',
    title: 'Biodiversity',
    shortTitle: 'Biodiversity',
    bookPages: 'pp. 81–109',
    pdfStartPage: 108,
    lectures: 8,
    overview:
      'Genetic, species, and ecosystem diversity, India’s 10 biogeographic zones, biodiversity values and hotspots, threats, endemic species, and in-situ vs ex-situ conservation.',
    topics: [
      'Genetic, Species & Ecosystem',
      '10 Biogeographic Zones',
      'Values & Plant Drugs',
      'Mega-diversity & Hotspots',
      'Threats & Endemic Species',
      'In-situ & Ex-situ Conservation',
    ],
  },
  {
    id: 5,
    unitLabel: 'Unit 5',
    title: 'Pollution',
    shortTitle: 'Pollution',
    bookPages: 'pp. 111–161',
    pdfStartPage: 137,
    lectures: 8,
    overview:
      'Causes, effects, and control measures for air, water, soil, marine, noise, thermal, and nuclear pollution, solid waste management, Indian case studies, and disaster management.',
    topics: [
      'Air, Smog & Ozone',
      'Water, BOD & Arsenic',
      'Soil & Pesticides',
      'Marine & Sewage Treatment',
      'Noise, Thermal & Nuclear',
      'Solid Waste & Disasters',
    ],
  },
  {
    id: 6,
    unitLabel: 'Unit 6',
    title: 'Social Issues and the Environment',
    shortTitle: 'Social Issues',
    bookPages: 'pp. 163–211',
    pdfStartPage: 239,
    lectures: 7,
    overview:
      'Sustainable development, rainwater harvesting, watershed management, resettlement, environmental ethics, global climate crises, India’s five environmental Acts, EIA, and public awareness.',
    topics: [
      'Sustainable Development',
      'Rainwater & Watersheds',
      'Resettlement & Ethics',
      'Global Warming & Acid Rain',
      'Environmental Acts & EIA',
      'Environmental Calendar',
    ],
  },
];
