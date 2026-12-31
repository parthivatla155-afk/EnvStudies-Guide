import { StudyQuestion } from './types';

export const UNIT_4_QUESTIONS: StudyQuestion[] = [
  {
    id: 'u4-q1',
    chapterId: 4,
    number: '4.1',
    type: 'short',
    marks: '5 Marks',
    priority: 'Essential',
    question:
      'Define biodiversity. Distinguish between genetic, species, and ecosystem diversity with examples.',
    pages: 'pp. 82–83',
    pdfPage: 109,
    quickSummary:
      'Biodiversity encompasses differences in genes within a species, richness of plant and animal species, and variety of terrestrial and aquatic ecosystems. Scientists have documented about 1.8 million species globally.',
    sections: [
      {
        heading: 'Definition',
        paragraphs: [
          'Biological diversity (biodiversity) is the part of nature that includes the differences in genes among individuals of a species, the variety and richness of all plant and animal species at different scales in space (locally, regionally, nationally, and globally), and various types of terrestrial and aquatic ecosystems within a defined area.',
        ],
      },
      {
        heading: 'Three Levels of Biodiversity',
        table: {
          headers: ['Level', 'Meaning', 'Key Significance & Textbook Example'],
          rows: [
            [
              'Genetic Diversity',
              'Variations in genetic makeup among individuals of the same species.',
              'Vital for healthy breeding; reduced numbers cause inbreeding and extinction. Wild relatives form the “gene pool” used to breed stronger crops and livestock.',
            ],
            [
              'Species Diversity',
              'Number and variety of plant and animal species present in a region.',
              '~1.8 million described species globally. Natural tropical forests hold far higher species richness (and non-wood products) than monoculture timber plantations.',
            ],
            [
              'Ecosystem Diversity',
              'Organisation of species into distinct communities across varied habitats.',
              'Includes natural landscapes (forests, grasslands, deserts, rivers, seas) and modified systems (farmlands, pastures). Overuse degrades productivity.',
            ],
          ],
        },
      },
    ],
    keyTerms: ['Gene pool', 'Inbreeding', '1.8 million species', 'Monoculture plantations', 'Natural vs modified ecosystems'],
  },
  {
    id: 'u4-q2',
    chapterId: 4,
    number: '4.2',
    type: 'short',
    marks: '5 Marks',
    priority: 'Frequently Asked',
    question:
      'Outline the ten biogeographic zones of India.',
    pages: 'p. 84',
    pdfPage: 111,
    quickSummary:
      'Based on geography, climate, vegetation, and characteristic flora and fauna, India is classified into ten distinct biogeographic zones ranging from cold Trans-Himalayan Ladakh to tropical island and coastal belts.',
    sections: [
      {
        heading: 'India’s Ten Biogeographic Zones',
        bullets: [
          '1. Trans-Himalayan Region: Cold mountainous, snow-covered region of Ladakh.',
          '2. Himalayan Ranges & Valleys: Kashmir, Himachal Pradesh, Uttarakhand, Assam, and other North-Eastern States.',
          '3. Terai: The lowland belt where Himalayan rivers flow out into the plains.',
          '4. Gangetic & Brahmaputra Plains: Fertile alluvial plains of northern and eastern India.',
          '5. Thar Desert: Arid desert region of Rajasthan.',
          '6. Semi-arid Deccan Plateau: Grassland and scrubland region spanning Gujarat, Maharashtra, Andhra Pradesh, Karnataka, and Tamil Nadu.',
          '7. Northeast States of India: Exceptionally biodiverse forests and hills of the North-East.',
          '8. Western Ghats: Biodiversity-rich mountain chain across Maharashtra, Karnataka, and Kerala.',
          '9. Andaman and Nicobar Islands: Tropical island ecosystems with high endemism.',
          '10. Coastal Belt: Long western and eastern coastlines featuring sandy beaches, coastal forests, and mangrove deltas.',
        ],
      },
    ],
    keyTerms: ['Biogeographic zones', 'Trans-Himalayan Ladakh', 'Terai', 'Deccan Plateau', 'Western Ghats'],
  },
  {
    id: 'u4-q3',
    chapterId: 4,
    number: '4.3',
    type: 'essay',
    marks: '10–15 Marks',
    priority: 'Essential',
    question:
      'Explain the various values of biodiversity (consumptive, productive, social, ethical, aesthetic, and option). Include examples of modern plant-derived drugs.',
    pages: 'pp. 84–88',
    pdfPage: 111,
    quickSummary:
      'Beyond vital ecological services (climate regulation, soil formation, water balance), biodiversity delivers six core values—from direct subsistence and pharmaceutical prospecting to sacred traditions and future options.',
    sections: [
      {
        heading: 'Six Core Values of Biodiversity',
        table: {
          headers: ['Value', 'Definition & Significance', 'Examples'],
          rows: [
            [
              'Consumptive Use',
              'Direct local use of nature’s goods for daily subsistence (non-market).',
              'Timber, fuelwood, fodder, wild fruits, roots, medicinal plants, fish gathered by forest dwellers and fisherfolk.',
            ],
            [
              'Productive Use',
              'Marketable goods and genetic resources driving industry, agriculture, and pharmaceuticals.',
              'Biological prospecting for new drugs; wild relatives used in biotechnology; value of sustainable minor forest produce (MFP) > timber.',
            ],
            [
              'Social Value',
              'Livelihood, cultural, and religious importance maintained by “ecosystem people”.',
              'Traditional multi-crop farming acts as insurance against crop failure, unlike mechanized cash crops.',
            ],
            [
              'Ethical & Moral Value',
              'Belief in the sanctity and equal right to exist of all living forms.',
              'Sacred groves (“deorais”) preserved around temples and tribal sites functioning as gene banks of wild plants.',
            ],
            [
              'Aesthetic Value',
              'Beauty, wonder, and inspiration for art, literature, and tourism.',
              'Wildlife tourism, lion/elephant symbols, Tulsi at home doorsteps, Valmiki’s opening couplet on the crane.',
            ],
            [
              'Option Value',
              'Preserving species and traditional varieties to keep future possibilities open.',
              'Conserving wild relatives and local cultivars to breed disease-resistant crops or new medicines tomorrow.',
            ],
          ],
        },
      },
      {
        heading: 'Selected Modern Drugs Derived from Plant Sources (p. 87)',
        table: {
          caption: 'From The Diversity of Life by Edward O. Wilson (1993)',
          headers: ['Drug', 'Plant Source', 'Medical Use'],
          rows: [
            ['Atropine', 'Belladonna', 'Anticholinergic: reduces intestinal pain in diarrhoea.'],
            ['Bromelain', 'Pineapple', 'Controls tissue inflammation due to infection.'],
            ['Caffeine', 'Tea, Coffee', 'Central nervous system stimulant.'],
            ['Codeine / Morphine', 'Opium poppy', 'Analgesic: controls and reduces pain.'],
            ['Digitoxin', 'Common foxglove', 'Cardiac stimulant used in heart diseases.'],
            ['L-Dopa', 'Velvet bean', 'Controls Parkinson’s disease.'],
            ['Penicillin', 'Penicillium fungi', 'General antibiotic controlling bacterial infections.'],
            ['Quinine', 'Yellow cinchona', 'Antimalarial.'],
            ['Reserpine', 'Indian snakeroot', 'Reduces high blood pressure.'],
            ['Taxol', 'Pacific yew', 'Anticancer agent (ovarian cancer).'],
            ['Vinblastine / Vincristine', 'Rosy periwinkle (Vinca rosea / Sadaphali)', 'Anticancer agent: controls cancer in children (leukemia).'],
          ],
        },
      },
    ],
    keyTerms: ['Biological prospecting', 'Ecosystem people', 'Sacred groves (deorais)', 'Option value', 'Taxol & Vinblastine'],
  },
  {
    id: 'u4-q4',
    chapterId: 4,
    number: '4.4',
    type: 'essay',
    marks: '10–12 Marks',
    priority: 'High Yield',
    question:
      'Justify the statement: “India is a mega-diversity nation.” Include geological origins, global rankings, endemism, and agricultural diversity.',
    pages: 'pp. 88–90',
    pdfPage: 115,
    quickSummary:
      'Positioned at the junction of European, Far Eastern, and African evolutionary centres after splitting from Gondwanaland ~70 million years ago, India ranks among the world’s top 10–15 biologically rich nations with remarkable endemism and crop/livestock diversity.',
    sections: [
      {
        heading: 'Geological Origins & Global Position',
        paragraphs: [
          'Around 70 million years ago, India broke away from Gondwanaland (alongside Africa, Australia, and Antarctica) and drifted northward across the equator into the Eurasian landmass, closing the shallow Tethys Sea.',
          'Before the Himalayas formed, flora and fauna migrated from Europe and the Far East, followed by Ethiopian species from Africa. This convergence of three evolutionary centres produced India’s extraordinary biodiversity.',
          'India is a signatory to the World Heritage Convention (listing Manas, Kaziranga, Bharatpur, Nandadevi, and Sunderbans) and CITES (controlling trade in endangered species).',
        ],
      },
      {
        heading: 'India’s World Ranking & Documented Species (p. 89)',
        table: {
          headers: ['Group', 'World Ranking', 'Documented Species in India'],
          rows: [
            ['Mammals', '8th', '350'],
            ['Birds', '8th', '1,200'],
            ['Reptiles', '5th', '453'],
            ['Amphibia', '15th', '182'],
            ['Angiosperms (Flowering plants)', '15th–20th', '14,500'],
          ],
        },
      },
      {
        heading: 'Endemism, Flora, Fauna & Domestic Diversity',
        bullets: [
          'Overall Richness: 45,000 plant species (including 1,022 ferns and 1,082 orchids) and 50,000 known insect species (including 13,000 butterflies and moths).',
          'High Endemism: 18% of Indian plants (and one-third of flowering plants), 62% of amphibians, and 50% of 153 recorded lizards are endemic to India.',
          'Crop Cultivars: Historically 30,000 to 50,000 traditional rice varieties; gene banks hold over 34,000 cereals and 22,000 pulses. Highest diversity sits in the Western Ghats, Eastern Ghats, Northern Himalayas, and North-Eastern hills.',
          'Indigenous Livestock: 27 cattle breeds, 40 sheep breeds, 22 goat breeds, and 8 buffalo breeds developed over 2,000–3,000 years.',
        ],
      },
    ],
    keyTerms: ['Gondwanaland', 'Tethys Sea', 'Endemism', 'World Heritage Convention', 'CITES'],
  },
  {
    id: 'u4-q5',
    chapterId: 4,
    number: '4.5',
    type: 'short',
    marks: '5 Marks',
    priority: 'Essential',
    question:
      'What are biodiversity hotspots? Name India’s globally recognized hotspots and summarize the Kailadevi Wildlife Sanctuary case study.',
    pages: 'pp. 90–91',
    pdfPage: 117,
    quickSummary:
      'Of over 1,000 global ecoregions, 18 hotspots hold 50,000 endemic plant species (20% of global flora). India’s hotspots are the North-East, Western Ghats, Andaman & Nicobar Islands, and its coral reefs.',
    sections: [
      {
        heading: 'Global Hotspots Concept',
        paragraphs: [
          'Of more than 1,000 major ecoregions on Earth, 200 are recognized as the richest, rarest, and most distinctive (“Global 200”). An estimated 50,000 endemic plants—20% of all global plant life—occur in just 18 hotspots. Countries containing a high proportion of these hotspots are called megadiversity nations.',
        ],
      },
      {
        heading: 'India’s Biodiversity Hotspots',
        bullets: [
          'North-East India: Holds 85 out of 135 genera of land mammals in India (63%) and many endemic plants and animals.',
          'Western Ghats: Habitat for 1,500 endemic plant species and high concentrations of endemic amphibians and reptiles (especially snakes).',
          'Andaman & Nicobar Islands: Host 2,200 species of flowering plants, 120 ferns, and numerous island-endemic birds and animals.',
          'Coral Reefs: Found around Andaman & Nicobar, Lakshadweep, and the Gulfs of Gujarat and Tamil Nadu—nearly as species-rich as tropical evergreen forests.',
        ],
      },
    ],
    keyTerms: ['Global 200', '18 hotspots', 'Endemic species', 'Baragaon ki Panchayat', 'Forest Protection Committees'],
    caseStudies: [
      {
        title: 'Kailadevi Wildlife Sanctuary',
        location: 'Sawai Madhopur, Rajasthan',
        summary:
          'Initiated in 1983 across 674 sq km within Ranthambore Tiger Reserve. Facing pressure from migrant Rabari sheep herders (over 150,000 sheep), mining, and timber felling, local Meena and Gujjar villagers formed the “Baragaon ki Panchayat” (1990) and launched the “Bhed Bhagao Andolan”. With Forest Department support, Forest Protection Committees and Van Suraksha Samitis halted illegal felling and banned mining inside the sanctuary.',
      },
    ],
  },
  {
    id: 'u4-q6',
    chapterId: 4,
    number: '4.6',
    type: 'essay',
    marks: '10–15 Marks',
    priority: 'Frequently Asked',
    question:
      'Discuss the major threats to biodiversity—including habitat loss, invasive species, poaching, and human–wildlife conflicts. Illustrate coexistence using the Kokkare Bellur case study.',
    pages: 'pp. 91–93',
    pdfPage: 118,
    quickSummary:
      'Habitat destruction in tropical forests, wetlands, and coral reefs drives extinction rates of 10,000–20,000 species per year—thousands of times faster than natural background rates—compounded by invasive weeds, overharvesting, and commercial poaching.',
    sections: [
      {
        heading: 'Scale of Extinction Risk',
        paragraphs: [
          'Scientists estimate human activity could eliminate roughly 10 million species by 2050. About 25% of Earth’s species face extinction within 20–30 years at rates of 10,000–20,000 species per year—1,000 to 10,000 times faster than the natural rate.',
        ],
      },
      {
        heading: 'Major Threats to Biodiversity',
        bullets: [
          'Habitat Loss & Conversion: Deforestation, wetland drainage for agriculture, mangrove clearing for prawn farming, legalised encroachments, and conversion of grasslands to cropland or pastures.',
          'Monoculture Plantations: Replacing multi-storeyed natural forests with single-species teak or sal plantations destroys undergrowth biodiversity.',
          'Fires, Grazing & Fuelwood Lopping: Opening forest canopies alters micro-habitats; cattle trample seedlings; repeated grazer-lit fires cut plant diversity; unsustainable slash-and-burn (Himalayas) and “rab” wood-ash cultivation (Western Ghats) degrade forests.',
          'Exotic Invasive Weeds: Introduced species such as Eupatorium, Lantana, Water Hyacinth, and Congress grass (Parthenium) crowd out native undergrowth and disrupt insect and bird diversity.',
          'Overharvesting: Industrial trawling depletes fish stocks; turtles are massacred off the Orissa coast; rare whale sharks are killed off Gujarat.',
          'Poaching & Illegal Trade: Tiger skins and bones (Chinese medicine), elephant ivory, rhino horns, musk deer scent glands, bear gall bladders, corals/shells (Chennai & Kanyakumari beaches), and medicinal plants (Rauvolfia, Nuxvomica, Datura).',
        ],
      },
    ],
    keyTerms: ['Habitat fragmentation', 'Exotic weeds', 'Parthenium (Congress grass)', 'Poaching', 'Guano'],
    caseStudies: [
      {
        title: 'Kokkare Bellur — Coexistence Between Humans & Wildlife',
        location: 'Karnataka',
        summary:
          'One of only ten known breeding sites in India for the endangered spot-billed pelican. Every December, pelicans, painted storks, and ibises nest in tall tamarind trees at the centre of the village. Villagers protect the birds as bearers of good luck for rain and crops, digging pits beneath nests to harvest nitrate-rich droppings (guano) mixed with tank silt as valuable organic fertilizer.',
      },
    ],
  },
  {
    id: 'u4-q7',
    chapterId: 4,
    number: '4.7',
    type: 'short',
    marks: '5–8 Marks',
    priority: 'High Yield',
    question:
      'Distinguish between endangered and endemic species of India, giving key plant and animal examples from the textbook.',
    pages: 'pp. 94–103',
    pdfPage: 121,
    quickSummary:
      'Endangered species (categorized as Vulnerable, Rare, Indeterminate, or Threatened) face severe extinction risks from human actions; endemic species occur naturally only in India or specific localized habitats.',
    sections: [
      {
        heading: 'Notable Indian Flora',
        bullets: [
          'Key Ecological & Cultural Trees: Ficus (Peepal, Banyan — keystone species providing year-round berries pollinated by specific wasps), Neem (Azadirachta indica — natural insecticide), Tamarind, Mango, Sal, Teak, Babul, Zizyphus, Jamun, Tendu (young leaves used for bidis), Jackfruit, Flame of the Forest (Butea monosperma), Coral Tree (Erythrina), and Amla.',
          'Special & Rare Groups: Dipterocarps (Western Ghats/NE evergreen), Oak (Quercus — 30–40 Himalayan species), Pine (5 true species), Cycas (primitive gymnosperm, 5 species), Orchids (1,500 species in India, 700 in NE), Drosera (rare insectivorous plant), Lotus (national flower), Grasses, and Bamboo (flowers once after 2+ decades and dies).',
        ],
      },
      {
        heading: 'Notable Endangered & Endemic Fauna',
        table: {
          headers: ['Group', 'Examples & Restricted / Key Habitats'],
          rows: [
            [
              'Ungulates & Herbivores',
              'Hangul / Kashmir stag (Dachigam, endemic), Barasingha (Terai), Blackbuck (only true Indian antelope), Chausingha (four-horned antelope), Chinkara, Nilgai, Indian Wild Ass (Little Rann of Kutch, endemic), Nilgiri Tahr (Nilgiri/Annamalai hills), Rhino (Assam), Wild buffalo (Terai).',
            ],
            [
              'Predators & Primates',
              'Tiger, Asiatic lion (Gir Forest, Gujarat only), Snow leopard (Himalayas), Himalayan wolf, Lion-tailed macaque (southern Western Ghats), Golden langur (Manas River, Assam), Capped langur (NE), Nilgiri langur (southern Western Ghats).',
            ],
            [
              'Birds',
              'Great Indian Bustard, Floricans, Siberian crane (Bharatpur — critical), Hornbills, Vultures (sudden severe decline).',
            ],
            [
              'Reptiles & Fish',
              'Gharial (endemic to India, highly threatened), Star & Travancore tortoises, Olive Ridley & Flap-shell turtles, Mahseer (endangered freshwater fish).',
            ],
          ],
        },
      },
    ],
    keyTerms: ['Endangered vs endemic', 'Hangul', 'Indian Wild Ass', 'Asiatic Lion (Gir)', 'Gharial', 'Drosera'],
  },
  {
    id: 'u4-q8',
    chapterId: 4,
    number: '4.8',
    type: 'essay',
    marks: '10–15 Marks',
    priority: 'Essential',
    question:
      'Compare in-situ and ex-situ conservation of biodiversity. Describe India’s flagship conservation projects and Protected Area network with case studies.',
    pages: 'pp. 104–109',
    pdfPage: 131,
    quickSummary:
      'In-situ conservation protects species inside natural habitats (589 Protected Areas, Project Tiger, Project Elephant), while ex-situ conservation multiplies critically threatened species outside their habitats (zoos, botanical gardens, gene banks, seed movements).',
    sections: [
      {
        heading: 'In-Situ vs Ex-Situ Conservation',
        table: {
          headers: ['Feature', 'In-Situ Conservation', 'Ex-Situ Conservation'],
          rows: [
            [
              'Core Approach',
              'Protecting species inside their natural habitats along with intact ecosystems.',
              'Conserving critically threatened species outside natural habitats under artificial management.',
            ],
            [
              'Methods / Sites',
              'National Parks (89) & Wildlife Sanctuaries (500) = 589 PAs in 2004 (~5% of India’s land vs IUCN’s 10% target).',
              'Botanical gardens, modern zoological parks (captive breeding), gene banks & germplasm storage (34,000 cereals, 22,000 pulses).',
            ],
            [
              'Cost & Outcome',
              'More economical; preserves full ecological web from microbes to large mammals.',
              'Very expensive; vital last resort for species near extinction (pygmy hog in Guwahati Zoo, Manipur brow-antlered deer in Delhi Zoo). Successful breeding must lead to wild reintroduction.',
            ],
          ],
        },
      },
      {
        heading: 'Major Indian In-Situ Projects & Key Protected Areas',
        bullets: [
          'Project Tiger (1973, with WWF-I): Started with 9 reserves (16,339 sq km; 268 tigers in 1972). By 2001, expanded to 27 reserves covering 37,761 sq km (~1,500 tigers in 1997 across 23 reserves). Focused on whole-habitat protection.',
          'Crocodile Conservation (1975): Over 30 captive breeding centres successfully bred and restocked all three Indian crocodile species across 20 natural water bodies.',
          'Project Elephant (1992): Protects viable wild elephant populations and migration corridors across 12 States.',
          'Key PAs: Great Himalayan NP, Dachigam (Hangul), Kaziranga & Manas (rhino, pygmy hog, golden langur), Kanha (Barasingha), Bharatpur (waterbirds/Siberian crane), Desert NP (Great Indian Bustard), Ranthambore, Gir (Asiatic lion), Bhimashankar/Periyar/Silent Valley (Western Ghats), Bandipur/Mudumalai/Wayanad (Nilgiris), Chilka Lake, Sunderbans (mangroves), and Marine NP (Gujarat).',
        ],
      },
    ],
    keyTerms: ['In-situ conservation', 'Ex-situ conservation', 'Project Tiger', 'Operation Kachhapa', 'Gene banks', 'Beej Bachao Andolan'],
    caseStudies: [
      {
        title: 'Olive Ridley Turtles',
        location: 'Gahirmatha, Orissa',
        summary:
          'One of the world’s largest nesting sites (~200,000 turtles nested in March 1999; only 1 in 1,000 eggs reaches adulthood). Protected as Bhitarkanika Sanctuary (1974). The Orissa Marine Fisheries Regulation Act (1982) banned trawling within 10 km of the coast and mandated Turtle Excluder Devices (TEDs). In 2001, a 5-month ban extended to 20 km. Operation Kachhapa coordinates NGO, Forest Dept., WII, and Coast Guard protection.',
      },
      {
        title: 'Beej Bachao Andolan (Save the Seeds Movement)',
        location: 'Garhwal, Himalayan Foothills',
        summary:
          'Conserved hundreds of indigenous varieties of rice, rajma, pulses, millets, vegetables, spices, and herbs in local farmer fields. Strongly supported by women’s groups who valued traditional resilience and nutrition over Green Revolution cash crops.',
      },
    ],
  },
  {
    id: 'u4-q9',
    chapterId: 4,
    number: '4.9',
    type: 'short',
    marks: '5 Marks',
    priority: 'High Yield',
    question:
      'Write brief notes on: (a) Biological Prospecting, (b) Integrated Protected Area System (IPAS), and (c) Ficus as a Keystone Species.',
    pages: 'pp. 86, 95, 107',
    pdfPage: 113,
    quickSummary:
      'Three frequently tested short notes: searching wild biodiversity for pharmaceuticals, linking Protected Areas via corridors and community ecodevelopment, and the ecological role of Ficus trees.',
    sections: [
      {
        heading: '(a) Biological Prospecting (p. 86)',
        paragraphs: [
          'The systematic search by pharmaceutical, biotech, and agricultural industries for commercially valuable chemical compounds or genetic traits in wild plant, animal, and microbial species found in undisturbed forests.',
        ],
      },
      {
        heading: '(b) Integrated Protected Area System — IPAS (p. 107)',
        paragraphs: [
          'To meet long-term conservation goals (IUCN advises 10% of ecosystems, whereas India had 5% across 589 PAs in 2004), Protected Areas must represent every biogeographic zone, connect via wildlife corridors, reduce fringe pressure through buffer zones and ecodevelopment (alternate fuel, fodder, livelihood), and incorporate locally managed Community Conserved Areas.',
        ],
      },
      {
        heading: '(c) Ficus as a Keystone Species (p. 95)',
        paragraphs: [
          'Peepal, banyan, and other Ficus species bear nutritious berries throughout the year—even when no other trees fruit—sustaining numerous insects, birds, and mammals. Each species is pollinated by a specific wasp. Because losing them destabilizes entire food webs, Ficus trees are called keystone species and are traditionally revered and protected across India.',
        ],
      },
    ],
    keyTerms: ['Biological prospecting', 'IPAS', 'Wildlife corridors', 'Community Conserved Areas', 'Keystone species'],
  },
];
