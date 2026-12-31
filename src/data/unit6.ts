import { StudyQuestion } from './types';

export const UNIT_6_QUESTIONS: StudyQuestion[] = [
  {
    id: 'u6-q1',
    chapterId: 6,
    number: '6.1',
    type: 'essay',
    marks: '10 Marks',
    priority: 'Essential',
    question:
      'Explain the shift from unsustainable to sustainable development and examine urban problems related to energy, including embodied energy.',
    pages: 'pp. 165–168',
    pdfPage: 241,
    quickSummary:
      'Sustainable development meets present needs without compromising future generations’ ability to meet their own (Rio 1992). Cities drive massive energy demand through high-embodied-energy materials, glass high-rises, urban heat islands, and private vehicle dependence.',
    sections: [
      {
        heading: 'From Unsustainable to Sustainable Development',
        paragraphs: [
          'By the 1970s, planners recognized that economic growth alone worsens pollution, widens gaps between “haves” and “have-nots”, and degrades quality of life. At the 1972 Stockholm Conference, Indira Gandhi stated that “poverty was the greatest polluter”—highlighting distinct environmental challenges in rich vs developing nations.',
          'Mahatma Gandhi championed village-scale sanitation, recycling, and living simply, capturing the core maxim that the Earth can support people’s “needs but not their greed”.',
          'At the 1992 Rio Conference (UNCED), world nations endorsed Sustainable Development: “development that meets the needs of the present without compromising the ability of future generations to meet their own needs.” It demands honest Environmental Impact Assessments (EIAs) before approving dams, mines, roads, or industries.',
        ],
      },
      {
        heading: 'Urban Problems Related to Energy (pp. 167–168)',
        bullets: [
          'Embodied Energy: Energy consumed to extract, refine, fabricate, and transport urban materials—iron, glass, aluminium, steel, cement, marble, and burnt bricks—is far higher than traditional wood and brick homes.',
          'Glass Architecture & Cooling: Glass-covered high-rises trap solar heat via the greenhouse effect inside hot Indian cities, demanding massive central air-conditioning and lifts.',
          'Urban Heat Islands: Urban residential and commercial buildings account for roughly 35% of USA greenhouse gas emissions, creating localized pockets of high heat.',
          'Private Transport: Inefficient or overcrowded public transit pushes middle-income residents toward private cars and two-wheelers, causing congestion, fuel waste, CO, and particulate pollution.',
        ],
      },
    ],
    keyTerms: ['Sustainable development', 'Rio 1992 (UNCED)', 'Embodied energy', 'Heat islands', 'Stockholm 1972'],
  },
  {
    id: 'u6-q2',
    chapterId: 6,
    number: '6.2',
    type: 'essay',
    marks: '10–15 Marks',
    priority: 'Essential',
    question:
      'Discuss water conservation, rainwater harvesting, and watershed management with reference to Pani Panchayat and traditional systems of Mewar, Rajasthan.',
    pages: 'pp. 168–171',
    pdfPage: 244,
    quickSummary:
      'Canals and pipes lose nearly 50% of water in transit, making demand-side conservation vital. Rooftop rainwater harvesting, traditional tanks (talabs/jheels), and ridge-to-valley watershed care restore water tables and double or multiply farm yields.',
    sections: [
      {
        heading: 'Water Conservation & Rainwater Harvesting',
        bullets: [
          'Traditional vs Modern: Forgotten small percolation tanks (“jheels”) and village “talabs” were replaced by large dams feeding water-intensive cash crops like sugarcane, causing waterlogging and salinization.',
          'Efficiency Measures: Drip irrigation delivers water straight to plant roots; fixing leaky pipes reduces ~50% transit loss.',
          'Rooftop Rainwater Harvesting (RWH): Either stores clean, covered tank water (preventing algae/pathogens) for post-monsoon drinking—crucial in arid regions—or channels roof runoff into the ground to recharge wells and subsoil aquifers.',
        ],
      },
      {
        heading: 'Principles of Watershed Management (p. 171)',
        bullets: [
          'Manages a single river basin or valley as an integrated unit from source to outlet.',
          'Begins with local community participation to control degraded sites.',
          'Constructs contour trenches and mounds along hill slopes, grows local grasses/shrubs/trees, replaces free grazing with stall feeding, and builds “nala” plugs and small check dams to keep streams flowing year-round.',
        ],
      },
    ],
    keyTerms: ['Drip irrigation', 'Rooftop RWH', 'Pani Panchayat', 'Mewar talabs', 'Saza kuva', 'Nala plugs'],
    caseStudies: [
      {
        title: 'Pani Panchayat',
        location: 'Mahur village, Pune District, Maharashtra',
        summary:
          'Launched by Vilasrao Salunkhe on 16 ha of barren temple land: 9.6 ha brought under irrigation, 2.4 ha afforested, and 4 ha turned into percolation tanks with wells and field bunds. Yield jumped to 200 quintals of grain on 24 acres—compared to just 10 quintals on 40 acres nearby.',
      },
      {
        title: 'Traditional Water Harvesting of Mewar',
        location: 'Udaipur / Mewar Region, Rajasthan',
        summary:
          'Features six systems: Medhbandi (hill-slope stone embankments), Naada/bandha (phased stone check dams trapping silt), Hembar (temporary seasonal stream dams), Chak (pastureland enclosed by a “kot” wall with trenches), Talab (reservoirs sized talai <5 bighas, bandh/talab, and sagar/samand), and Saza kuva (70,000 jointly owned open dug wells irrigating 80% of Udaipur).',
      },
    ],
  },
  {
    id: 'u6-q3',
    chapterId: 6,
    number: '6.3',
    type: 'short',
    marks: '5–8 Marks',
    priority: 'High Yield',
    question:
      'Examine the problems and concerns surrounding resettlement and rehabilitation (R&R) of displaced people with textbook case studies.',
    pages: 'pp. 172–173',
    pdfPage: 248,
    quickSummary:
      'Dams, mines, expressways, and Protected Areas uproot lakhs of people—disproportionately tribal communities—causing deep psychological trauma, loss of livelihoods, poor alternate wasteland plots, and tension with host communities.',
    sections: [
      {
        heading: 'Core R&R Challenges',
        bullets: [
          'Cultural & Psychological Trauma: Forcible removal severs tribal and rural families from ancestral homelands and traditional resource bases.',
          'Scarcity of Good Land: In densely populated India, fertile arable replacement land is rarely available; displaced people are frequently offered unusable wasteland.',
          'Inadequate Rehabilitation & Host Conflict: Land alone is insufficient—livelihoods, services, and community cohesion must be rebuilt, while incoming populations also strain host communities’ resources.',
          'Voluntary Relocation Delays: Conversely, communities near gir lions asking to move to safer farmland have waited decades without suitable sites.',
        ],
      },
    ],
    keyTerms: ['Resettlement & Rehabilitation', 'Psychological trauma', 'Tehri Dam', 'Jarawa tribe', 'Host-community conflict'],
    caseStudies: [
      {
        title: 'Tehri Dam Project',
        location: 'Outer Himalayas, Uttarakhand (formerly UP)',
        summary:
          'Sanctioned in 1972; designed to submerge Tehri town and nearly 100 villages, uprooting nearly one lakh people with limited alternative land and prolonged public opposition.',
      },
      {
        title: 'Indigenous Dispossession — Jarawa Tribe',
        location: 'Andaman & Nicobar Islands',
        summary:
          'Loss of customary land rights threatens the survival of the Jarawa tribe, pushing them away from traditional lifestyles and contributing to rapid population decline.',
      },
    ],
  },
  {
    id: 'u6-q4',
    chapterId: 6,
    number: '6.4',
    type: 'essay',
    marks: '10–15 Marks',
    priority: 'Frequently Asked',
    question:
      'Discuss environmental ethics, Anil Agarwal’s eight propositions, equity issues (North–South, urban–rural, gender, intergenerational), and India’s conservation traditions including the Chipko Movement.',
    pages: 'pp. 173–181',
    pdfPage: 249,
    quickSummary:
      'Environmental ethics asks how resources should be fairly shared among rich and poor, women and men, present and future generations, and other species—grounded in Indian traditions of Ahimsa, sacred trees, Tagore’s Shantiniketan, and the Chipko Movement.',
    sections: [
      {
        heading: 'Anil Agarwal’s Eight Propositions (1985 State of India’s Environment, pp. 173–174)',
        bullets: [
          '1. Environmental destruction is largely caused by consumption of the rich.',
          '2. The worst sufferers of environmental degradation are the poor.',
          '3. Even afforestation (“recreating nature”) shifts nature away from the poor toward the rich.',
          '4. Among the poor, marginalized cultures and especially women suffer worst.',
          '5. True economic and social development requires a holistic view of society and nature.',
          '6. Protecting the Gross Nature Product must become the highest priority.',
          '7. Gross Nature Product recovers only by reversing alienation between people and common property resources (CPRs).',
          '8. Rural sustainable development fails without sustainable urban development.',
        ],
      },
      {
        heading: 'Dimensions of Equity & Rights',
        bullets: [
          'North–South & Urban–Rural Disparity: Rich Northern nations import cheap raw materials from the resource-rich South; expanding cities deplete rural commons for food and fuelwood at low prices.',
          'Gender Equity: Rural women toil 10–12 hours daily collecting fuel, fodder, and water and cooking in smoky kitchens, yet men control village commons decisions and girls receive less education.',
          'Intergenerational Equity & Animal Rights: Present generations hold the Earth “as trustees” for unborn generations. Gandhi taught humans are “trustees of the lower animal kingdom”—animal cruelty is ethically no different from human cruelty.',
          'Indian Traditional Ethos: Karma, Ahimsa (Hindu, Buddhist, Jain thought), sacred trees (Ficus religiosa/peepal, banyan, Tulsi, mango, Mahua/Madhuca indica), and animal vahans (elephant, rat, eagle, lion, blackbuck, cow). Rabindranath Tagore started Vriksha ropan at Shantiniketan in 1928.',
        ],
      },
    ],
    keyTerms: ['Gross Nature Product', 'Common Property Resources', 'Gender equity', 'Intergenerational trusteeship', 'Chipko Movement', 'Vriksha ropan'],
    caseStudies: [
      {
        title: 'The Chipko Movement',
        location: 'Rajasthan (Bishnois) → Uttarakhand & Garhwal (1970s)',
        summary:
          'Inspired by Amrita Devi and 300 Bishnois who hugged khejri trees in Rajasthan ~300 years ago to stop royal felling. Revived in the 1970s by hill women—supported by Sunderlal Bahuguna, Chandi Prasad Bhatt, and inspired by Miraben—to halt commercial timber felling and protect vital forest soils, fuel, fodder, and mountain watersheds.',
      },
    ],
  },
  {
    id: 'u6-q5',
    chapterId: 6,
    number: '6.5',
    type: 'essay',
    marks: '10–15 Marks',
    priority: 'Essential',
    question:
      'Analyze the major global environmental crises: climate change, global warming, acid rain, ozone layer depletion, and nuclear accidents/holocaust.',
    pages: 'pp. 182–186',
    pdfPage: 258,
    quickSummary:
      'Rising greenhouse gases (+31% CO₂) warm the planet and raise sea levels; SO₂/NOx emissions produce acid rain; CFCs thin the stratospheric ozone shield; and nuclear disasters (Chernobyl, Hiroshima & Nagasaki) cause multi-generational fallout.',
    sections: [
      {
        heading: 'Global Crises Overview',
        table: {
          headers: ['Crisis', 'Causes & Key Textbook Data', 'Major Impacts & Solutions'],
          rows: [
            [
              'Climate Change',
              'Avg surface temp rose 0.6°±0.2°C last century; 1998 warmest year, 1990s warmest decade. IPCC projects +1.4°–5.8°C (1995 box: 3.5–10°C) & sea level +9–88 cm by 2100.',
              'Floods/droughts, salt intrusion (>50% live within 60 km of coast), vector-borne diseases (malaria/dengue). Pacific coral bleaching (1997 El Niño: 10% dead, 30% serious, 30% degraded); UK butterflies arriving 15–25 days to 1 month early.',
            ],
            [
              'Global Warming',
              '75% solar energy absorbed; greenhouse gases keep Earth at 15°C vs −18°C (+33°C buffer). CO₂ rose 31% since pre-industrial times.',
              'Extreme weather & rising seas; international climate conventions remain insufficient without sharper cuts.',
            ],
            [
              'Acid Rain',
              'SO₂ & NOx from fossil fuels form sulfuric & nitric acid. US coal plants = ~70% SO₂; Canada industry = 61% SO₂.',
              'Clams/mayflies die at pH 6.0; leaches toxic aluminium/mercury; corrodes Taj Mahal & Parthenon. Fixes: limestone scrubbers, catalytic converters, liming acidic soil.',
            ],
            [
              'Ozone Depletion',
              'Stratospheric O₃ (20–50 km) absorbs UV; destroyed by chlorine/bromine from CFCs, halocarbons & N₂O.',
              'Skin cancer, cataracts, crop & plankton loss. Montreal Protocol (1987) targeted CFC ban by 2000; slow recovery over ~50 years.',
            ],
            [
              'Nuclear Disasters & Holocaust',
              'Chernobyl (1986, USSR) reactor fire/explosion; Hiroshima & Nagasaki atomic bombs (1945, WWII).',
              'Chernobyl: 3 immediate + 28 radiation deaths, 259 hospitalized, 1.35 lakh evacuated immediately + 1.5 lakh by 1991 (~6.5 lakh affected); Normandy leukemia risk. Hiroshima/Nagasaki: enduring cancer & genetic mutations.',
            ],
          ],
        },
      },
    ],
    keyTerms: ['IPCC (+1.4°–5.8°C)', 'El Niño coral bleaching', 'Greenhouse buffer (+33°C)', 'Liming', 'Montreal Protocol 1987', 'Hiroshima & Nagasaki'],
  },
  {
    id: 'u6-q6',
    chapterId: 6,
    number: '6.6',
    type: 'short',
    marks: '5 Marks',
    priority: 'High Yield',
    question:
      'What is wasteland reclamation? Classify wastelands by reclaimability and summarize the Nagchaund village (Tehri) case study.',
    pages: 'pp. 187–189',
    pdfPage: 263,
    quickSummary:
      'Eroded or saline/alkaline lands are classified as easily reclaimable (agriculture), reclaimable with difficulty (agro-forestry), or reclaimable with extreme difficulty (forestry/ecosystems). Local Panchayats, soil labs, and indigenous species ensure success.',
    sections: [
      {
        heading: 'Three Classes of Wasteland',
        bullets: [
          '1. Easily Reclaimable (Agriculture): Saline/alkaline soil flushed and leached, amended with gypsum, urea, potash, and compost.',
          '2. Reclaimable with Difficulty (Agro-forestry): Integrated tree-planting with crops or livestock on the same plot.',
          '3. Reclaimable with Extreme Difficulty (Forestry / Natural Ecosystems): Uses indigenous trees (not just exotic Eucalyptus/Prosopis) planted with original soil, gypsum, and manure.',
        ],
      },
      {
        heading: 'Key Components of Successful Reclamation',
        paragraphs: [
          'Micro-level plot surveys with Panchayats, BDOs, Revenue officials, and NGOs; identifying root causes; demonstrating improved methods and credit access for small/landless farmers; involving women; soil testing; and waterlogging control.',
        ],
      },
    ],
    keyTerms: ['Agro-forestry', 'Gypsum & leaching', 'Indigenous species', 'Micro-level survey'],
    caseStudies: [
      {
        title: 'Nagchaund Village Micro-Watershed',
        location: 'Tehri District, Uttarakhand (formerly UP)',
        summary:
          'Retired soldier Soban Singh Bhandari (returned 1987, became pradhan) mobilized villagers under Jawahar Rozgar Yojana and a 1990 Forest Dept. program on 30 ha of barren community land. Controlled grazing and fuel/fodder plantations recharged water sources; fodder sales to neighbouring villages funded ongoing maintenance.',
      },
    ],
  },
  {
    id: 'u6-q7',
    chapterId: 6,
    number: '6.7',
    type: 'short',
    marks: '5 Marks',
    priority: 'Frequently Asked',
    question:
      'How does consumerism accelerate waste generation? Explain the 3Rs principle in strict priority order with Indian initiatives.',
    pages: 'pp. 189–193',
    pdfPage: 265,
    quickSummary:
      'Industrialized nations make up 20% of world population yet consume 80% of resources and produce 80% of waste. The 3Rs must be practiced strictly in order: Reduce first, Reuse second, and Recycle last.',
    sections: [
      {
        heading: 'Consumerism & Obsolescence',
        bullets: [
          'Disproportionate Footprint: Rich industrialized countries (20% population) use 80% of resources, create 80% of waste, and discard 200 billion disposable cans, bottles, cartons, and cups annually.',
          'Planned & Psychological Obsolescence: Advertising encourages buying beyond real need, pushing durable repairable items out in favour of short-lived single-use products.',
        ],
      },
      {
        heading: 'The 3Rs Principle (Strict Priority Order, p. 192)',
        table: {
          headers: ['Priority', 'Action', 'Why This Order Matters'],
          rows: [
            ['1st (Best)', 'Reduce', 'Minimizes waste at source and eases pressure on finite resources (e.g., reject excessive packaging, use cloth/jute bags).'],
            ['2nd', 'Reuse', 'Uses an item again in its current form without spending energy to remanufacture it (e.g., donate clothes, reuse rinse water).'],
            ['3rd (Last)', 'Recycle', 'Converts waste into a new product (e.g., glass cullet, scrap metal, bagasse for paper) but still requires energy and processing.'],
          ],
        },
      },
    ],
    keyTerms: ['20% / 80% disparity', 'Psychological obsolescence', 'Reduce–Reuse–Recycle order', 'Plastic to Oil'],
    caseStudies: [
      {
        title: 'Himachal Pradesh Polythene Regulation',
        location: 'Himachal Pradesh',
        summary:
          'First Indian state to regulate plastic manufacture/use and propose a ban on all types of polythene packing.',
      },
      {
        title: 'Plastic-to-Oil Conversion',
        location: 'IOCL & DST, India',
        summary:
          'Indian Oil Corporation Limited and the Department of Science & Technology partnered to build India’s first plant converting waste plastic into petrol, diesel, and LPG.',
      },
    ],
  },
  {
    id: 'u6-q8',
    chapterId: 6,
    number: '6.8',
    type: 'essay',
    marks: '10–15 Marks',
    priority: 'Essential',
    question:
      'Summarize the five major environmental Acts of India—their objectives, powers, and penalties.',
    pages: 'pp. 193–200',
    pdfPage: 269,
    quickSummary:
      'India’s legal backbone comprises the Environment (Protection) Act (1986), Air Act (1981), Water Act (1974), Wildlife Protection Act (1972, amended 2002), and Forest Conservation Act (1980, amended 1988).',
    sections: [
      {
        heading: 'Comparison of India’s Five Major Environmental Acts',
        table: {
          headers: ['Act (Year)', 'Core Objective & Key Provisions', 'Penalties'],
          rows: [
            [
              'Environment (Protection) Act, 1986',
              'Umbrella legislation implementing the 1972 Stockholm proclamation; closes gaps across regulatory agencies, oversees hazardous safety, and empowers rapid emergency response.',
              'Confers overarching punitive and restrictive powers to halt harmful activities.',
            ],
            [
              'Air (Prevention & Control of Pollution) Act, 1981',
              'Establishes Central & State PCBs; empowers States to declare air pollution control areas, inspect plants, set emission limits, and regulate vehicles.',
              'Up to 3 months imprisonment or ₹10,000 fine (or both) + ₹5,000/day continuing offence.',
            ],
            [
              'Water (Prevention & Control of Pollution) Act, 1974',
              'Maintains and restores wholesomeness of water; creates Central & State PCBs and testing labs; permits sampling, inspection, and disposal standards.',
              'Up to 3 months or ₹10,000 (or both) + ₹5,000/day continuing; repeat offence: 2–7 years + fine.',
            ],
            [
              'Wildlife Protection Act, 1972 (amended 2002)',
              'Notifies National Parks & Sanctuaries; bans hunting of Schedules I–IV animals and protects Schedule VI plants. 2002 amendment adds Community Reserves & fish.',
              'General: up to 3 yrs / ₹25,000. Schedule I / Part II Sch II: 1–6 yrs + ₹25,000 (repeat: 2–6 yrs + ₹10,000).',
            ],
            [
              'Forest Conservation Act, 1980 (amended 1988)',
              'Follows Indian Forest Act 1927 & Policy 1952. Bars de-reserving forests for non-forest use without prior Central Govt. approval. 1992 73rd/74th Amendments empower panchayats.',
              'Reserved/Protected Forest offences: up to 6 months imprisonment or ₹500 fine (or both).',
            ],
          ],
        },
      },
    ],
    keyTerms: ['EPA 1986', 'Air Act 1981', 'Water Act 1974', 'Wildlife Protection Act 1972/2002', 'Forest Conservation Act 1980/1988'],
  },
  {
    id: 'u6-q9',
    chapterId: 6,
    number: '6.9',
    type: 'short',
    marks: '5–8 Marks',
    priority: 'High Yield',
    question:
      'What is an Environmental Impact Assessment (EIA)? Discuss enforcement challenges, public hearings, and citizens’ actions (Narmada & Silent Valley).',
    pages: 'pp. 201–203',
    pdfPage: 277,
    quickSummary:
      'Under EPA 1986, MoEF mandates EIAs for 30 listed industries (greenfield and brownfield) plus local Public Hearings (since 1997). Weaknesses include proponent-funded bias, sketchy biodiversity data, and ignored local voices—often challenged via PILs.',
    sections: [
      {
        heading: 'EIA Process & Key Weaknesses',
        bullets: [
          'Scope: Required for 30 MoEF-listed industries across physical, biological, and social parameters for both new (“greenfield”) and expanding (“brownfield”) projects.',
          'Public Hearing (1997): SPCB advertises venue/date in vernacular press; an Executive Summary (Environmental Impact Statement / EIS) is kept open for public reading, and meeting minutes go to MoEF.',
          'Enforcement Weaknesses: Frequently biased because project proponents fund the assessment; biodiversity is reduced to mere species lists without population counts; equity and local voices are overlooked; corruption weakens policing.',
          'Citizen Actions: Reporting violations, joining NGOs (WWF-I, BEAG, BNHS), peaceful protests (“rasta rokos”, “dharnas”), and filing Public Interest Litigations (PILs) in the Supreme Court.',
        ],
      },
    ],
    keyTerms: ['EIA & EIS', 'Greenfield vs brownfield', 'Public Hearing (1997)', 'PIL', 'Silent Valley 1984'],
    caseStudies: [
      {
        title: 'The Narmada Issue (NBA)',
        location: 'Narmada River Valley',
        summary:
          'The Narmada Bachao Andolan challenged large dams on equity and displacement grounds—noting that Sardar Sarovar Dam alone would drown 37,000 ha of fertile land and displace 200,000 adivasis.',
      },
      {
        title: 'Silent Valley Movement',
        location: 'Kerala, Southern Western Ghats',
        summary:
          'A proposed 1970s hydroelectric project threatening unique tropical biodiversity was halted by sustained citizen, NGO, and scientist lobbying; the area became a National Park in 1984.',
      },
    ],
  },
  {
    id: 'u6-q10',
    chapterId: 6,
    number: '6.10',
    type: 'short',
    marks: '5 Marks',
    priority: 'Frequently Asked',
    question:
      'List the eleven key dates in the Environmental Calendar and their historical significance.',
    pages: 'pp. 204–205',
    pdfPage: 280,
    quickSummary:
      'Annual environmental observances from World Wetland Day (Feb 2) to Wildlife Week (Oct 1–7) anchor college and community awareness campaigns.',
    sections: [
      {
        heading: 'Environmental Calendar of Activities',
        table: {
          headers: ['Date', 'Observance', 'Significance / Origin'],
          rows: [
            ['February 2', 'World Wetland Day', 'Marks the Ramsar Convention on Wetlands signed in Iran (1971).'],
            ['March 21', 'World Forestry Day', 'Raises awareness about rapid forest loss through plantation drives.'],
            ['April 7', 'World Health Day', 'Founding of the World Health Organization (WHO) in 1948.'],
            ['April 18', 'World Heritage Day', 'Protects cultural monuments, forts, museums, and heritage sites.'],
            ['April 22', 'Earth Day', 'First observed in the USA (1970) to highlight human impacts on Earth.'],
            ['June 5', 'World Environment Day', 'Anniversary of the 1972 Stockholm Conference on Human Environment.'],
            ['June 11', 'World Population Day', 'Explores links between population growth and environmental stress.'],
            ['August 6', 'Hiroshima Day', 'Commemorates atomic bombing; prompts debate on Bhopal & Chernobyl.'],
            ['September 16', 'World Ozone Day', 'Marks the Montreal Protocol signed in 1987 against ozone-depleting gases.'],
            ['September 28', 'Green Consumer Day', 'Campaigns against excessive packaging and wasteful consumption.'],
            ['October 1–7', 'Wildlife Week', 'State Forest Dept. events highlighting India’s plants and animal life.'],
          ],
        },
      },
    ],
    keyTerms: ['Ramsar 1971', 'Earth Day 1970', 'Stockholm 1972', 'Montreal Protocol 1987', 'Wildlife Week'],
  },
];
