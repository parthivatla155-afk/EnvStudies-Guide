import { StudyQuestion } from './types';

export const UNIT_3_QUESTIONS: StudyQuestion[] = [
  {
    id: 'u3-q1',
    chapterId: 3,
    number: '3.1',
    type: 'short',
    marks: '3–5 Marks',
    priority: 'Essential',
    question:
      'Define an ecosystem. Explain the hierarchy of biogeographical realms and Indian biogeographic regions, and identify fragile ecosystems.',
    pages: 'pp. 54–55',
    pdfPage: 81,
    quickSummary:
      'An ecosystem is a living community interacting with its non-living environment. Fragile ecosystems like mountains, islands, evergreen forests, and coral reefs are quickly damaged by human activity.',
    sections: [
      {
        heading: 'Definition',
        paragraphs: [
          'The living community of plants and animals in any area together with the non-living components of the environment such as soil, air, and water, constitute the ecosystem.',
        ],
      },
      {
        heading: 'Scales of Organization',
        bullets: [
          'Global Level: The biosphere (thin living skin of land, sea, and air).',
          'Sub-Global (Biogeographical Realms): Palaearctic (Eurasia), Oriental (South & SE Asia, incl. India), Nearctic (North America), Neotropical (South America), Ethiopian (Africa), and Australian realm.',
          'National Level (Biogeographic Regions): Himalayas, Gangetic Plains, Highlands of Central India, Western & Eastern Ghats, semi-arid western desert, Deccan Plateau, Coastal Belts, and Andaman & Nicobar Islands.',
        ],
      },
      {
        heading: 'Fragile Ecosystems',
        paragraphs: [
          'Mountain ecosystems (forest loss triggers erosion and altered rivers), island ecosystems (rapid extinction of unique species), evergreen forests, coral reefs, and rivers/wetlands are highly fragile and easily degraded.',
        ],
      },
    ],
    keyTerms: ['Ecosystem', 'Biosphere', 'Oriental realm', 'Fragile ecosystems'],
  },
  {
    id: 'u3-q2',
    chapterId: 3,
    number: '3.2',
    type: 'essay',
    marks: '10 Marks',
    priority: 'Frequently Asked',
    question:
      'Describe the structure and functions of an ecosystem. Explain the roles of producers, consumers, decomposers, keystone species, and endemic species.',
    pages: 'pp. 55–58',
    pdfPage: 82,
    quickSummary:
      'Ecosystems comprise six structural elements (inorganic, organic, climate, producers, phagotrophs, saprotrophs) and five functional processes (energy cycles, food chains, diversity links, nutrient cycles, evolution).',
    sections: [
      {
        heading: 'Structural vs Functional Aspects',
        table: {
          headers: ['Structural Aspects (6)', 'Functional Aspects (5)'],
          rows: [
            ['1. Inorganic aspects — C, N, CO₂, H₂O', '1. Energy cycles'],
            ['2. Organic compounds — Proteins, carbs, lipids (link abiotic & biotic)', '2. Food chains'],
            ['3. Climatic regimes — Temp, moisture, light, topography', '3. Diversity-interlinkages between organisms'],
            ['4. Producers — Plants', '4. Nutrient (biogeochemical) cycles'],
            ['5. Macro consumers — Phagotrophs (large animals)', '5. Evolution'],
            ['6. Micro consumers — Saprotrophs (absorbers, fungi)', '—'],
          ],
        },
      },
      {
        heading: 'Trophic Roles',
        bullets: [
          'Producers: Plants, algae, and seaweeds convert sunlight into organic matter through photosynthesis.',
          'Primary Consumers (Herbivores): Animals feeding directly on producers (insects, deer, elephants, blackbuck, small algae-eating fish).',
          'Secondary Consumers (Carnivores): Predators feeding on herbivores (tigers, leopards, jackals, foxes, carnivorous fish, whales).',
          'Decomposers / Detritivores: Worms, insects, bacteria, and fungi break dead organic matter into simple nutrients absorbed by plants—without them, all nutrients would stay locked in dead matter.',
          'Keystone & Endemic Species: Keystone species are vital organisms whose loss severely disrupts the whole ecosystem. Endemic species occur only in a few restricted locations and face permanent extinction if disturbed.',
        ],
      },
    ],
    keyTerms: ['Phagotrophs', 'Saprotrophs', 'Detritivores', 'Keystone species', 'Endemic species'],
  },
  {
    id: 'u3-q3',
    chapterId: 3,
    number: '3.3',
    type: 'essay',
    marks: '10–12 Marks',
    priority: 'High Yield',
    question:
      'Explain energy flow and the major biogeochemical cycles (Water, Carbon, Oxygen, Nitrogen, and Energy) in an ecosystem.',
    pages: 'pp. 58–62',
    pdfPage: 85,
    quickSummary:
      'Five tightly integrated cycles driven by solar energy recycle water, carbon, oxygen, nitrogen, and energy across abiotic and biotic components of every ecosystem.',
    sections: [
      {
        heading: 'The Five Interlinked Cycles',
        bullets: [
          'Water Cycle: Rainwater runs off to rivers/seas or percolates underground. Plants absorb soil water with nutrients and transpire vapor into clouds that condense and fall as rain. Pollution disrupts rainfall patterns, triggering droughts and El Niño storms.',
          'Carbon Cycle: Plants absorb atmospheric CO₂ during photosynthesis to build carbon-rich carbohydrates and release O₂. Herbivores eat plants; both plants and animals return CO₂ through respiration, wastes, and decay.',
          'Oxygen Cycle: Plants and animals consume O₂ for respiration, while plants replenish it via photosynthesis. Linked closely to the Carbon Cycle—deforestation gradually threatens atmospheric O₂ balance.',
          'Nitrogen Cycle: Soil worms, beetles, and ants break animal wastes and carcasses into fragments decomposed by bacteria and fungi. Nitrogen-fixing bacteria/fungi convert nitrogen into nitrates absorbed by plants to make proteins, transferring up food chains.',
          'Energy Cycle: Solar energy captured by producers flows through herbivores (used for metabolism, growth, reproduction) to carnivores, depicted as a tapering energy pyramid. Decomposers recycle dead tissues into soil nutrients.',
        ],
      },
      {
        heading: 'Integration of Cycles',
        paragraphs: [
          'These biogeochemical cycles operate continuously across adjacent ecosystems. If human activities push them beyond natural tolerance limits, the cycles break down and degrade Earth’s habitability.',
        ],
      },
    ],
    keyTerms: ['Biogeochemical cycles', 'Photosynthesis', 'Nitrogen-fixing bacteria', 'Energy pyramid'],
  },
  {
    id: 'u3-q4',
    chapterId: 3,
    number: '3.4',
    type: 'short',
    marks: '5 Marks',
    priority: 'Frequently Asked',
    question:
      'What is ecological succession? Explain pioneer, seral, and climax stages with an example.',
    pages: 'p. 62',
    pdfPage: 89,
    quickSummary:
      'Ecological succession is the orderly change in ecosystem communities over time, progressing from a pioneer stage through seral stages to a stable climax community.',
    sections: [
      {
        heading: 'Definition & Stages',
        paragraphs: [
          'Ecological succession is the process through which ecosystems change over a period of time—either seasonally or over several decades.',
        ],
        bullets: [
          'Pioneer Stage: The initial group of plants and animals colonizing an open or newly disturbed area.',
          'Seral Stages: A predictable sequence of transitional communities (e.g., cleared forest → grassland → shrubland → woodland).',
          'Climax Stage: The more or less stable mature community reached at the end of succession without human interference (e.g., forest).',
        ],
      },
      {
        heading: 'Seasonal Example: Pond Ecosystem',
        paragraphs: [
          'A seasonal pond cycles rapidly from a dry terrestrial bed to early colonization by small aquatic species after the monsoon, maturing into a rich aquatic ecosystem, and then reverting to a dry dormant stage in summer.',
        ],
      },
    ],
    keyTerms: ['Ecological succession', 'Pioneer stage', 'Seral stages', 'Climax stage'],
  },
  {
    id: 'u3-q5',
    chapterId: 3,
    number: '3.5',
    type: 'short',
    marks: '5 Marks',
    priority: 'Essential',
    question:
      'Explain food chains, food webs, and ecological pyramids (with terrestrial and aquatic examples).',
    pages: 'pp. 62–63',
    pdfPage: 89,
    quickSummary:
      'Food chains transfer energy across 4–5 trophic levels, losing much as heat at each link. Interconnected chains form food webs, while pyramids show decreasing biomass/energy from producers to apex predators.',
    sections: [
      {
        heading: 'Key Concepts',
        bullets: [
          'Food Chain: The transfer of energy from plants through a sequence of organisms eating and being eaten. Usually has only 4 to 5 links because a large share of energy is lost as heat at every step. Also includes detritus food chains (dead organic matter).',
          'Food Web: Interlocking food chains within an ecosystem. If species are lost due to human disruption, linkages snap and the entire web can break down.',
          'Ecological Pyramid: Each step of a food web is a trophic level. Level 1 = Producers (green plants / plankton); Level 2 = Primary consumers (herbivores / small fish); Level 3 = Secondary consumers (carnivores); Level 4 = Apex/secondary carnivores (e.g., humans, tigers).',
        ],
      },
      {
        heading: 'Textbook Pyramid Examples',
        bullets: [
          'Terrestrial Food Pyramid: Agriculture / fodder (producers) → Sheep (primary consumer) → Man (apex).',
          'Aquatic Food Pyramid: Plankton & microscopic producers → Fish → Man (apex).',
        ],
      },
    ],
    keyTerms: ['Food chain', 'Detritus chain', 'Food web', 'Trophic level', 'Ecological pyramid'],
  },
  {
    id: 'u3-q6',
    chapterId: 3,
    number: '3.6',
    type: 'short',
    marks: '3–5 Marks',
    priority: 'High Yield',
    question:
      'Differentiate between Direct Values and Indirect Values of ecosystem goods and services.',
    pages: 'p. 64',
    pdfPage: 91,
    quickSummary:
      'Direct values (consumptive and productive) are easily priced in economic terms, while indirect values (non-consumptive, option, existence) represent harder-to-quantify ecological and ethical benefits.',
    sections: [
      {
        heading: 'Classification of Ecosystem Values',
        table: {
          headers: ['Category', 'Sub-type', 'Meaning & Examples'],
          rows: [
            ['Direct Values', 'Consumptive Use Value', 'Non-market resources collected and used directly (fruit, fodder, firewood).'],
            ['Direct Values', 'Productive Use Value', 'Commercial goods sold in markets (timber, fish, medicinal plants).'],
            ['Indirect Values', 'Non-consumptive Use Value', 'Benefits without harvesting (scientific research, bird-watching, ecotourism).'],
            ['Indirect Values', 'Option Value', 'Keeping biodiversity intact to unlock future economic benefits.'],
            ['Indirect Values', 'Existence Value', 'Ethical and emotional value of knowing wildlife and nature exist.'],
          ],
        },
      },
    ],
    keyTerms: ['Consumptive value', 'Productive value', 'Non-consumptive value', 'Existence value'],
  },
  {
    id: 'u3-q7',
    chapterId: 3,
    number: '3.7',
    type: 'essay',
    marks: '10–12 Marks',
    priority: 'Frequently Asked',
    question:
      'Describe the major Forest Ecosystem types in India, their characteristic flora and fauna, threats, and conservation measures.',
    pages: 'pp. 65–70',
    pdfPage: 92,
    quickSummary:
      'Indian forests span Himalayan coniferous, evergreen, deciduous, thorn/scrub, and mangrove delta ecosystems. India’s forest cover fell from ~33% to ~11% over the last century.',
    sections: [
      {
        heading: 'Forest Types in India',
        table: {
          headers: ['Forest Type', 'Key Features & Flora', 'Common / Rare Fauna'],
          rows: [
            [
              'Himalayan Coniferous',
              'Cold mountain regions; needle-like leaves, sloping branches shed snow; gymnosperms (Pine, Deodar).',
              'Wild goats/sheep, Himalayan black bear. Rare: Snow leopard, Hangul, Musk deer.',
            ],
            [
              'Evergreen (Broadleaved)',
              'High rainfall (Western Ghats, NE India, Andaman & Nicobar); continuous closed canopy, orchids, ferns (Jamun, Ficus, Dipterocarpus).',
              'Tiger, leopard, sambar, Malabar pied hornbill. Rare: Pygmy hog, Rhino, Lion-tailed macaque.',
            ],
            [
              'Deciduous (Dry & Moist)',
              'Moderate seasonal rainfall; shed leaves in dry/winter season, regrow pre-monsoon (Teak, Ain, Sal).',
              'Tiger, chital, barking deer, hornbills, flycatchers.',
            ],
            [
              'Thorn & Scrub (Semi-arid)',
              'Low rainfall; sparse xerophytic trees with small/waxy leaves, deep roots, thorns (Babul, Ber, Neem).',
              'Blackbuck, chinkara, four-horned antelope. Rare: Wolf, Bustard, Florican.',
            ],
            [
              'Mangrove Delta',
              'Brackish coastal mudflats with breathing roots emerging from silt (Avicenia).',
              'Crocodile, shorebirds, fish, crustacea. Rare: Water monitor lizard.',
            ],
          ],
        },
      },
      {
        heading: 'Threats & Consequences of Disappearance',
        bullets: [
          'Estimated decline from 33% to 11% over the past century due to agriculture, urbanization, fuelwood, paper pulp, mining, and dams.',
          'Consequences: Tribal livelihood loss, fewer pollinators lowering crop yields, loss of groundwater storage, flash floods, muddy streams, soil erosion, and irreversible species extinction.',
          'Conservation: Use alternate energy instead of fuelwood, plant more trees than felled (afforestation), and protect natural forests inside National Parks and Wildlife Sanctuaries.',
        ],
      },
    ],
    keyTerms: ['Coniferous', 'Evergreen canopy', 'Deciduous', 'Xerophytic', 'Mangrove breathing roots'],
  },
  {
    id: 'u3-q8',
    chapterId: 3,
    number: '3.8',
    type: 'essay',
    marks: '10 Marks',
    priority: 'High Yield',
    question:
      'Discuss Grassland and Desert ecosystems in India—types, adaptations, threats, and conservation strategies.',
    pages: 'pp. 70–75',
    pdfPage: 97,
    quickSummary:
      'Grasslands (now only 3.7% permanent pastures) span Himalayan, Terai, semi-arid, and Shola types. Deserts like Thar, Ladakh, and Rann of Kutch support uniquely adapted fauna threatened by irrigation salinisation.',
    sections: [
      {
        heading: 'Grassland Types in India',
        bullets: [
          'Himalayan Pastures: High cold belt up to snowline; rich in flowering herbs and medicinal plants; wildlife migrates up in summer and down in winter.',
          'Terai Grasslands: South of Himalayan foothills; tall elephant grass (~5 m) interspersed with Sal forests and low-lying marshes.',
          'Semi-arid Grasslands: Western India, Central India, and Deccan scrublands; wolf, blackbuck, chinkara, bustards, floricans.',
          'Shola Grasslands: Patchwork of hillslope grasslands alongside forest streams in Western Ghats, Nilgiris, and Annamalai ranges.',
          'Threats & Conservation: Overgrazing, repeated summer fires, and conversion to sugarcane farms/industry. Cheetah is extinct in India; Wolf & Great Indian Bustard endangered. Conserve via rotational grazing, stall feeding, fire control, and grassland sanctuaries (avoid planting trees on natural grasslands).',
        ],
      },
      {
        heading: 'Desert & Semi-Arid Ecosystems',
        bullets: [
          'Distribution: Thar Desert (Rajasthan), Ladakh cold desert (Himalayas), Deccan semi-arid tracts, and Great & Little Rann of Kutch (salt marshes in monsoon; Great Rann is India’s only breeding colony of flamingos; Little Rann is the only home of the Indian wild ass).',
          'Threats: Excessive canal irrigation (e.g., Indira Gandhi Canal) causes rapid evaporation and soil salinisation; tube-wells lower water tables; salt works threaten Little Rann.',
          'Traditional Conservation: The Bishnois of Rajasthan have protected Khejdi trees and blackbuck antelopes for generations, even sacrificing their lives to prevent tree felling.',
        ],
      },
    ],
    keyTerms: ['Terai elephant grass', 'Shola grasslands', 'Rann of Kutch', 'Bishnoi tradition', 'Rotational grazing'],
  },
  {
    id: 'u3-q9',
    chapterId: 3,
    number: '3.9',
    type: 'essay',
    marks: '10–12 Marks',
    priority: 'Frequently Asked',
    question:
      'Classify aquatic ecosystems and explain Pond, Lake, Stream/River, Marine, and Seashore ecosystems. Discuss eutrophication, threats, and the Assam wetlands case study.',
    pages: 'pp. 75–80',
    pdfPage: 102,
    quickSummary:
      'Aquatic ecosystems divide into freshwater (flowing or still), brackish (deltas/mangroves), and saline marine ecosystems. Sewage and fertilizer runoff trigger eutrophication that suffocates aquatic life.',
    sections: [
      {
        heading: 'Classification of Aquatic Ecosystems',
        table: {
          headers: ['Freshwater — Flowing', 'Freshwater — Still', 'Brackish Water', 'Marine — Saline'],
          rows: [
            ['Streams, Rivers', 'Ponds, Wetlands, Lakes', 'Deltas (Sunderbans mangroves)', 'Coastal shallows, Coral reefs, Deep ocean'],
          ],
        },
      },
      {
        heading: 'Key Ecosystem Highlights',
        bullets: [
          'Pond Ecosystem: Simplest aquatic system; temporary (monsoon-only) vs permanent. Algae → microscopic animals → small fish → large fish → kingfishers/herons; detritus recycled by worms/snails.',
          'Lake Ecosystem: Giant permanent pond where phytoplankton drives energy transfer to zooplankton, fish, and benthic catfish; mud decomposition recycles CO₂ and nutrients.',
          'Streams & Rivers: Species adapt to flow speed, clarity, and bed type. Endangered Mahseer swims upstream to crystal-clear hill streams to breed.',
          'Marine & Coral Reefs: Rich coral reefs occur around Andaman & Nicobar and Gulf of Kutch (second only to tropical evergreen forests in richness). Mangrove loss sends silt that smothers coral.',
          'Seashore: Sandy, rocky, shell-covered, or muddy beaches hosting specialized crabs and probing shorebirds.',
        ],
      },
      {
        heading: 'Threats & Conservation',
        bullets: [
          'Eutrophication: Urban sewage and excess agricultural fertilizers overload water with nutrients; algal decay depletes dissolved oxygen, killing fish and crustacea.',
          'Other Threats: Industrial heavy metals/toxins, dams converting flowing rivers to static pools, overfishing with mechanized trawlers, and wetland drainage.',
          'Conservation: Prevent pollution at source, avoid damming every river, and notify threatened wetlands as Sanctuaries and National Parks.',
        ],
      },
    ],
    keyTerms: ['Eutrophication', 'Mahseer', 'Brackish water', 'Coral reefs', 'Wetland conservation'],
    caseStudies: [
      {
        title: 'Threats to Wetlands in Assam',
        location: 'Assam (ARSAC & ISRO SAC)',
        summary:
          'Nearly 40% of Assam’s wetlands (1,367 of 3,513) face severe threat from aquatic weeds and development. Despite potential to yield 5,000 tonnes of fish/ha/year, Assam must import ~20,000 tonnes of fish due to poor wetland management.',
      },
    ],
  },
];
