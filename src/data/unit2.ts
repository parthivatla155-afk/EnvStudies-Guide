import { StudyQuestion } from './types';

export const UNIT_2_QUESTIONS: StudyQuestion[] = [
  {
    id: 'u2-q1',
    chapterId: 2,
    number: '2.1',
    type: 'short',
    marks: '5 Marks',
    priority: 'Essential',
    question:
      'Describe the four spheres of the Earth that supply natural resources and explain how they are linked.',
    pages: 'pp. 17–19',
    pdfPage: 45,
    quickSummary:
      'Mankind depends on the Atmosphere, Hydrosphere, Lithosphere, and Biosphere—interconnected through natural cycles such as the hydrological cycle.',
    sections: [
      {
        heading: 'Earth’s Four Spheres',
        table: {
          headers: ['Sphere', 'Key Characteristics', 'Resources Provided'],
          rows: [
            [
              'Atmosphere',
              'Troposphere (12 km breathable layer); Stratosphere (50 km, contains sulphate rain-forming layer & UV-absorbing ozone).',
              'Oxygen for respiration; CO₂ for plant photosynthesis; climate and rainfall regulation.',
            ],
            [
              'Hydrosphere',
              'Covers three-quarters of Earth’s surface; mostly saline ocean water, small fraction freshwater in rivers, lakes, glaciers, and aquifers.',
              'Drinking, washing, cooking, agriculture, industry, seafood/freshwater food, hydroelectric power.',
            ],
            [
              'Lithosphere',
              'Crust is 6–7 km thick under continents. Top elements: O (47%), Si (28%), Al (8%), Fe (5%), Na/Mg/K/Ca (4% each); ~200 mineral compounds.',
              'Soil for farming, stone/sand/gravel, micronutrients, soil microbes, industrial minerals, coal/oil/gas.',
            ],
            [
              'Biosphere',
              'Thin layer of air, water, soil, and living organisms interacting as one giant ecological system.',
              'Food from crops and livestock, wild food webs, biomass fuelwood, timber, and construction materials.',
            ],
          ],
        },
      },
      {
        heading: 'Linkage Between Spheres',
        paragraphs: [
          'Disturbing any one sphere affects all others. Through the hydrological cycle, water evaporates from the hydrosphere, forms clouds in the atmosphere, and falls as rain onto the lithosphere—providing moisture for life and eroding rock into soil over millions of years.',
        ],
      },
    ],
    keyTerms: ['Atmosphere', 'Hydrosphere', 'Lithosphere', 'Biosphere', 'Hydrological cycle'],
  },
  {
    id: 'u2-q2',
    chapterId: 2,
    number: '2.2',
    type: 'short',
    marks: '5 Marks',
    priority: 'High Yield',
    question:
      'Explain the problem of unequal consumption of natural resources between developed (“North”) and developing (“South”) nations. What is the Human Development Index?',
    pages: 'pp. 20–22',
    pdfPage: 48,
    quickSummary:
      'Developed nations consume up to 50× more resources per capita and generate >75% of industrial waste and greenhouse gases, while developing countries strain resources due to large populations.',
    sections: [
      {
        heading: 'North–South Disparity',
        bullets: [
          'Per Capita Gap: Developed (“North”) countries consume up to 50 times more resources per person than most developing (“South”) countries.',
          'Waste & Emissions: Advanced nations produce over 75% of global industrial waste and greenhouse gases.',
          'USA Benchmark: With just 4% of the world’s population, the USA consumes about 25% of the world’s resources.',
          'Diet Footprint: Animal-based diets require far more land for pasture than primarily vegetarian diets.',
        ],
      },
      {
        heading: 'Human Development Index (HDI) & Ecosystem Indicators',
        paragraphs: [
          'Sustainable human life is measured by three indicators collectively known as the Human Development Index (HDI): (1) Increased longevity, (2) Increase in knowledge, and (3) Enhancement of income.',
          'Quality of ecosystems is judged by a stabilized population, long-term biodiversity conservation, careful resource use, and prevention of pollution and degradation.',
        ],
      },
    ],
    keyTerms: ['North–South disparity', 'Per capita consumption', 'Human Development Index'],
  },
  {
    id: 'u2-q3',
    chapterId: 2,
    number: '2.3',
    type: 'essay',
    marks: '10–15 Marks',
    priority: 'Frequently Asked',
    question:
      'Discuss the functions of forests, causes of deforestation, and the impacts of timber extraction, mining, and dams on forests and tribal people. Write a note on Joint Forest Management (JFM).',
    pages: 'pp. 23–26',
    pdfPage: 51,
    quickSummary:
      'India has only ~12% forest cover against the ideal 33%. Forests safeguard watersheds, regulate climate, prevent erosion, and sustain millions of people. JFM restores forests by partnering with local communities.',
    sections: [
      {
        heading: 'Major Functions of Forests',
        bullets: [
          'Watershed Protection: Slow surface runoff, prevent flash floods and soil erosion, and prolong gradual runoff to cushion droughts.',
          'Atmospheric Regulation: Absorb solar heat via evapo-transpiration, maintain CO₂ levels, and moderate local climate.',
          'Erosion Control & Land Bank: Hold soil in place and maintain soil nutrients and structure.',
          'Consumptive (Local) Use: Food, fodder, fuelwood/charcoal, poles, timber, fiber, sericulture, apiculture (honey & pollination), and medicinal plants.',
          'Productive (Market) Use: Minor forest produce (fruits, gums, fibers) for tribal livelihoods and major timber for construction and paper pulp.',
        ],
      },
      {
        heading: 'Deforestation, Over-exploitation & Tribal Impact',
        bullets: [
          'Historical Decline: Scientists estimate India ideally needs 33% forest cover; only about 12% remains today.',
          'Timber, Mining & Dams: Forests often overlap mineral-rich belts and steep river valleys ideal for dams. Over-harvesting timber, open-cast mining, and reservoir submergence displace thousands of tribal people whose lives and cultures depend on forests.',
          'Conflict of Interest: Short-term economic gains from logging, mining, and irrigation frequently undermine long-term ecological stability.',
        ],
      },
      {
        heading: 'Joint Forest Management (JFM)',
        bullets: [
          'Origin: Began informally in 1972 in Midnapore District, West Bengal, recognizing that locals protect forests only when they receive economic benefits.',
          'Policy Framework: Strengthened by the National Forest Policy (1988), a 1990 resolution forming Village Forest Committees, and 2000 guidelines requiring at least 25% of forest revenue to go to communities.',
          'Scale (up to 2002): 63,618 JFM Committees managing over 140,953 sq. km across 27 Indian states. Community revenue share ranges from 25% (Kerala) to 50% (Gujarat, Maharashtra, Orissa, Tripura) to 100% (Andhra Pradesh).',
        ],
      },
    ],
    keyTerms: ['Deforestation', 'Watershed protection', 'Minor forest produce', 'JFM'],
    caseStudies: [
      {
        title: 'Joint Forest Management — Midnapore, West Bengal',
        location: 'West Bengal (1972)',
        summary:
          'A pioneering agreement between the Forest Department and local communities formed Forest Protection Committees to restore green cover, stop over-exploitation, and share forest revenues and NTFPs.',
      },
    ],
  },
  {
    id: 'u2-q4',
    chapterId: 2,
    number: '2.4',
    type: 'essay',
    marks: '10–15 Marks',
    priority: 'Frequently Asked',
    question:
      'Discuss global and Indian water usage, floods, droughts, water conflicts, and the benefits and problems of large dams. Suggest sustainable water management measures.',
    pages: 'pp. 26–30',
    pdfPage: 54,
    quickSummary:
      'Only 1% of Earth’s water is usable freshwater. India allocates 90% to agriculture, faces growing interstate disputes and water stress, and has built thousands of large dams that displace millions of people.',
    sections: [
      {
        heading: 'Freshwater Availability & Usage',
        bullets: [
          'Global Distribution: 70% of Earth’s surface is water, but only 3% is fresh water—2% locked in polar ice caps and only 1% usable in rivers, lakes, and subsoil aquifers.',
          'Global vs India Use: Globally, 70% agriculture / 25% industry / 5% domestic. In India, 90% agriculture / 7% industry / 3% domestic.',
          'Rising Stress: Annual withdrawals (~3,800 cu. km) have doubled in 50 years. Minimum need is 20–40 L/day (50 L covers drinking, sanitation, bathing, cooking). Water-short nations will rise from 31 to 48 by 2025; 4 billion people affected by 2050.',
        ],
      },
      {
        heading: 'Floods, Droughts & Water Conflicts',
        bullets: [
          'Floods: Deforestation in the Himalayas removes the “sponge” effect; rainwater rushes downhill carrying topsoil, silting riverbeds, and flooding the Ganges and Brahmaputra plains.',
          'Droughts: Monsoon failure combined with loss of forest cover prevents groundwater recharge. India uses Drought Prone Areas Development Programs to provide relief wages for roads, minor irrigation, and plantations.',
          'Conflicts: 100 countries share 13 major river basins (e.g., Ethiopia–Egypt on the Nile; India–Bangladesh Ganges agreement). Interstate disputes occur within India (e.g., Karnataka and Tamil Nadu over river waters).',
        ],
      },
      {
        heading: 'Large Dams: Benefits vs Problems',
        paragraphs: [
          'Over 45,000 large dams exist worldwide (China and India together hold ~57%), supporting 30–40% of irrigated farmland and 19% of global electricity.',
        ],
        bullets: [
          'Fragmentation and physical transformation of river ecosystems and migration routes.',
          'Displacement: In India, 16–18 million people have been displaced by dams—40–50% of them tribal people (though tribals form only 8% of the population).',
          'Waterlogging and salinisation of surrounding agricultural lands.',
          'Disruption of fishing, boat travel, and emission of greenhouse gases from rotting submerged vegetation.',
          'Seismic risk (e.g., concerns around Tehri Dam in the Himalayan foothills) and reservoir silting.',
        ],
      },
      {
        heading: 'Sustainable Water Management Measures',
        bullets: [
          'Favor many small reservoirs, micro-catchments, and wetland protection over mega-dams.',
          'Use afforestation, bunding, and nala plugs to recharge aquifers.',
          'Adopt drip irrigation, recycle treated municipal wastewater for agriculture, plug canal/pipe leaks, implement urban rainwater harvesting, and price water at its real value.',
        ],
      },
    ],
    keyTerms: ['Aquifers', 'Water stress', 'Drought prone areas', 'Sardar Sarovar', 'Drip irrigation'],
    caseStudies: [
      {
        title: 'Sardar Sarovar Project (Narmada)',
        location: 'Gujarat',
        summary:
          'The World Bank withdrew funding in 1993 following protests by displaced local and tribal people losing homelands and forest biodiversity while downstream rich farmers gained irrigation water.',
      },
      {
        title: 'Water Pollution — Narayani River',
        location: 'Nepal',
        summary:
          'Industrial effluent dumped by riverside factories endangered fish, dolphins, crocodiles, and aquatic biodiversity.',
      },
    ],
  },
  {
    id: 'u2-q5',
    chapterId: 2,
    number: '2.5',
    type: 'short',
    marks: '5 Marks',
    priority: 'High Yield',
    question:
      'Define mineral and ore. Outline the four stages of mining, key occupational health hazards, and the Sariska Tiger Reserve case study.',
    pages: 'pp. 30–31',
    pdfPage: 58,
    quickSummary:
      'Minerals are naturally occurring inorganic substances formed over millions of years. Mining proceeds through prospecting, exploration, development, and exploitation, posing severe ecological and worker hazards.',
    sections: [
      {
        heading: 'Definitions & Four Stages of Mining',
        paragraphs: [
          'A mineral is a naturally occurring substance of definite chemical composition and identifiable physical properties. An ore is a mineral or combination of minerals from which a useful substance (such as a metal) can be profitably extracted.',
        ],
        bullets: [
          '1. Prospecting: Searching for mineral deposits (now aided by GIS and geophysics).',
          '2. Exploration: Assessing the size, shape, location, and economic value of the deposit.',
          '3. Development: Preparing access to the deposit for extraction (surface/open-cut or underground/shaft mines).',
          '4. Exploitation: Extracting the minerals from the mines.',
        ],
      },
      {
        heading: 'Mine Safety & Environmental Impacts',
        bullets: [
          'Immediate Hazards: Rock/roof falls, flooding, poor ventilation, and explosions (higher in underground coal mines).',
          'Long-Term Occupational Hazards: Dust causes black lung (pneumoconiosis); incomplete dynamite blasts emit poisonous fumes; coal strata release methane; uranium mines expose workers to radiation.',
          'Environmental Degradation: Loss of productive land, industrial waste heaps, and air/water/soil pollution.',
        ],
      },
    ],
    keyTerms: ['Ore', 'Prospecting', 'Pneumoconiosis (black lung)', 'Open-cut mining'],
    caseStudies: [
      {
        title: 'Sariska Tiger Reserve Mining PIL',
        location: 'Rajasthan (1991)',
        summary:
          'When forest land was denotified for ~70 mines near Sariska, local citizens led by Rajendra Singh (Tarun Bharat Sangh) filed a Public Interest Litigation in the Supreme Court to stop mining.',
      },
    ],
  },
  {
    id: 'u2-q6',
    chapterId: 2,
    number: '2.6',
    type: 'essay',
    marks: '10 Marks',
    priority: 'High Yield',
    question:
      'Analyze world food problems, impacts of modern agriculture, loss of genetic diversity, and sustainable alternatives including Integrated Pest Management (IPM).',
    pages: 'pp. 32–35',
    pdfPage: 60,
    quickSummary:
      'Despite India’s Green Revolution, 64 of 105 developing nations lag in food growth and 18 million people die annually of starvation/malnutrition. Just 15 of 50,000 edible plants supply 90% of global food.',
    sections: [
      {
        heading: 'World Food Problems & Modern Agriculture Drawbacks',
        bullets: [
          'Population vs Supply: Food production lags behind population growth in 64 of 105 developing nations. Globally, ~18 million people (mostly children) die yearly from starvation or malnutrition.',
          'Soil & Land Loss: 5 to 7 million hectares of farmland are degraded every year from nutrient loss, chemical overuse, waterlogging, and salinisation.',
          'Monoculture Vulnerability: Growing a single commercial variety exposes entire harvests to pest outbreaks, unlike traditional multi-crop farming.',
          'Overfishing: FAO (1995) reported 44% of marine fisheries heavily exploited, 16% overexploited, 6% depleted (e.g., collapse of Canadian cod fishery in the 1990s).',
        ],
      },
      {
        heading: 'Loss of Genetic Diversity',
        paragraphs: [
          'Of 50,000 documented edible plant species worldwide, only 15 provide 90% of our food. India once grew 30,000 to 50,000 traditional rice varieties, most now lost to commercial hybrids. Up to 60,000 plant species (25% of world total) risk loss by 2025 unless wild relatives are preserved in-situ in Protected Areas and ex-situ in seed banks.',
        ],
      },
      {
        heading: 'Sustainable Alternatives & IPM',
        bullets: [
          'Second Green Revolution: Focus on soil organic matter, crop rotation, micro-watersheds, equity, and conserving wild crop relatives.',
          'Integrated Pest Management (IPM): Preserves natural pest predators, uses pest-resistant varieties, and cuts down chemical fertilizers and pesticides.',
          'Alternate Food & Drip Irrigation: Promoting under-utilized nutritious crops (e.g., Nagli in Western Ghats), seaweed, sustainable NTFPs, urban wastewater gardening (Calcutta lagoons), and water-saving drip irrigation.',
        ],
      },
    ],
    keyTerms: ['Food security', 'Monoculture', 'Integrated Pest Management', 'Genetic diversity', 'Second Green Revolution'],
    caseStudies: [
      {
        title: 'Drip Irrigation in Israel',
        location: 'Israel',
        summary:
          'Raised irrigation efficiency by 95%, allowing farmers to double food production over 20 years without increasing agricultural water use.',
      },
      {
        title: 'Calcutta Wastewater Lagoons',
        location: 'West Bengal',
        summary:
          'Traditional practice releasing municipal wastewater into lagoons for fish rearing while using the nutrient-rich water to irrigate vegetable gardens.',
      },
    ],
  },
  {
    id: 'u2-q7',
    chapterId: 2,
    number: '2.7',
    type: 'essay',
    marks: '12–15 Marks',
    priority: 'Frequently Asked',
    question:
      'Compare non-renewable, renewable, and nuclear energy sources. Explain solar, biomass/biogas, wind, hydroelectric, tidal/wave, and geothermal energy with Indian data.',
    pages: 'pp. 35–48',
    pdfPage: 63,
    quickSummary:
      'In India (2001), coal supplies 55% of commercial energy, oil 31%, natural gas 8%, hydro 5%, and nuclear 1%—while biomass accounts for ~40% of total primary energy. Clean renewables are vital to curb climate change.',
    sections: [
      {
        heading: 'Energy Profile & Non-Renewable Impacts',
        bullets: [
          'Consumption Gap: An average American uses 24 times more energy than an Indian (WRI, 1998). Between 1950 and 1990, global energy demand quadrupled.',
          'Coal: World’s single largest GHG contributor; emits SOx/NOx (acid rain), suspended particulate matter (SPM), and huge fly ash dumps.',
          'Oil & Natural Gas: Drilling/transport risks oil spills and fires; leaded petrol causes neuro damage; Delhi curbed smog by switching vehicles to CNG. About 65% of world oil reserves lie in the Middle East.',
        ],
      },
      {
        heading: 'Renewable & Alternate Energy Sources',
        table: {
          headers: ['Source', 'Key Mechanism / Facts', 'Indian Context & Impacts'],
          rows: [
            [
              'Hydroelectric Power',
              'Falling water turns turbines. Supplies 19% of global electricity. Low operating cost, long life.',
              'First Indian dams by Tatas in Western Ghats (Andhra, Shirowata, Valvan, Mulshi). Drawbacks: submergence, silting, displacement, seismic risks. Small hydro preferred.',
            ],
            [
              'Solar Energy (Thermal & PV)',
              'In 1 hour the sun delivers a year’s global energy. Passive solar, flat-plate collectors, solar cookers, PV silicon cells (no moving parts), mirror thermal.',
              'India has world’s largest solar cooker programme (~2 lakh families). Note: cadmium in some PV cells; requires battery storage.',
            ],
            [
              'Biomass & Biogas',
              'Stored solar energy burned directly, converted to liquid biofuels (ethanol/methanol/biodiesel), or anaerobic biogas (60% CH₄, 40% CO₂).',
              '1 ton food waste yields 85 cu. m. biogas; slurry is rich fertilizer. India NPBD: 2.18M families (1996) vs China’s 20M households.',
            ],
            [
              'Wind Power',
              'Power rises rapidly with height (+60% at 30m vs 10m). Turbines occupy <1% of farm land; rest usable for grazing/crops.',
              'Tamil Nadu wind farms produce 850 MW; India is the 3rd largest wind producer globally. Issues: bird kills, noise, intermittency.',
            ],
            [
              'Tidal, Wave & OTEC',
              'Barrages across estuaries harness incoming/outgoing tides; wave turbines and Ocean Thermal Energy Conversion (OTEC).',
              'Estuary barrages disrupt coastal ecosystems, bird nesting, navigation, and flush of river pollutants.',
            ],
            [
              'Geothermal Energy',
              'Heat from molten magma warms underground reservoirs pumped for space heating and power (Iceland, Japan, NZ).',
              'Nearly as cheap as hydro, but geothermal fluids contain corrosive/polluting minerals requiring treatment.',
            ],
          ],
        },
      },
      {
        heading: 'Nuclear Power',
        bullets: [
          'Principle: Splitting Uranium-235 atoms (fission, discovered by Hahn & Strassman, 1938). 1 kg of U-235 yields energy equivalent to burning 3,000 tons of coal.',
          'India’s Status: Pioneered by Dr. Homi Bhabha (BARC Mumbai). 10 reactors at 5 stations (Tarapur, Rajasthan, Tamil Nadu, UP, Gujarat) supply 2% of India’s electricity. Uranium mined in Bihar; thorium in Kerala & TN.',
          'Risks: Thermal wastewater, costly long-term radioactive waste disposal, plant decommissioning, and catastrophic accidents (Chernobyl, USSR; Three Mile Island, USA).',
        ],
      },
    ],
    keyTerms: ['Photovoltaic cells', 'Biogas', 'Hydroelectric power', 'U-235 fission', 'OTEC', 'CNG'],
    caseStudies: [
      {
        title: 'Exxon Valdez & Gulf War Oil Disasters',
        location: 'Alaska (1989) & Middle East',
        summary:
          'Exxon Valdez polluted vast Alaskan shorelines, killing wildlife. Gulf War fires wasted 5 million barrels of oil, sending >1 million tons of pollutants up to 3 km high—reaching as far as India.',
      },
      {
        title: 'Solar Innovations (Global)',
        location: 'France–UK / Mali / Germany–Japan',
        summary:
          '“The Solar Challenger” (16,000 PV cells) flew Paris to England in 1981; Mali built the world’s first solar hospital; Germany & Japan lead Building Integrated Photovoltaics (BIPV).',
      },
    ],
  },
  {
    id: 'u2-q8',
    chapterId: 2,
    number: '2.8',
    type: 'short',
    marks: '5 Marks',
    priority: 'High Yield',
    question:
      '“It is easier and cheaper to save energy than to generate it.” Support this with Indian industrial efficiency case studies and household actions.',
    pages: 'pp. 47–48, 51',
    pdfPage: 75,
    quickSummary:
      'Indian industries consume far more energy per tonne of steel and cement than global peers. Simple design upgrades and household habits cut electricity and fuel demand sharply.',
    sections: [
      {
        heading: 'Industrial Energy-Efficiency Benchmarks',
        table: {
          headers: ['Sector / Product', 'India / Old Tech', 'International / Efficient Benchmark'],
          rows: [
            ['Steel (per tonne)', '9.5 million kcal', 'Italy: 4.3 million kcal · Japan: 4.1 million kcal'],
            ['Cement (per tonne)', '> 2.0 million kcal', 'Germany: 0.82 million kcal · USA: 0.92 million kcal'],
            ['Car Bodies', 'Conventional steel', 'Aluminium/fiberglass/plastic: −15% weight, +6–8% fuel economy'],
            ['Lighting', '75 W incandescent bulb', '18 W CFL gives equivalent light'],
            ['Refrigerator (200 L)', '350 kWh / year', 'Improved Danish design: 90 kWh / year'],
          ],
        },
      },
      {
        heading: 'Household Energy-Saving Actions',
        bullets: [
          'Switch off lights, fans, TVs, and radios when not in use.',
          'Use tube lights (40 W matches a 100 W bulb) and keep bulbs clean—dust cuts light output by 20–30%.',
          'Use a pressure cooker (saves up to 75% cooking energy) and keep cooking vessels covered.',
        ],
      },
    ],
    keyTerms: ['Energy conservation', 'CFL', 'Fuel-efficient chulas', 'Pressure cooker'],
  },
  {
    id: 'u2-q9',
    chapterId: 2,
    number: '2.9',
    type: 'short',
    marks: '5 Marks',
    priority: 'High Yield',
    question:
      'Explain land degradation, soil erosion, waterlogging, and salinisation. Summarize the Punjab Selenium case study.',
    pages: 'pp. 48–50',
    pdfPage: 76,
    quickSummary:
      'About 5–7 million hectares of farmland degrade globally each year through erosion, over-irrigation salinisation, waterlogging, and chemical dumping.',
    sections: [
      {
        heading: 'Processes of Land Degradation',
        bullets: [
          'Soil Erosion: Removal of forest and grassland roots exposes topsoil to monsoon rain and wind—especially severe on steep Himalayan and Western Ghats slopes (Ecologically Sensitive Areas, ESAs).',
          'Salinisation: Over-irrigation causes evaporation that draws dissolved subsoil salts to the surface, rendering soil barren.',
          'Waterlogging: Excess irrigation water saturates the topsoil and suffocates crop roots.',
          'Toxic Waste: Dumping industrial or nuclear waste effectively turns renewable land into a non-renewable wasteland.',
        ],
      },
    ],
    keyTerms: ['Ecologically Sensitive Areas (ESAs)', 'Salinisation', 'Waterlogging', 'Selenium toxicity'],
    caseStudies: [
      {
        title: 'Selenium Toxicity — Punjab',
        location: 'Hoshiarpur & Nawanshahr (1981–82)',
        summary:
          'Farmers reported wheat crops turning white. Punjab Agricultural University found soluble selenium (brought to the surface by standing rice-irrigation water and left behind after evaporation) reaching 0.31–4.55 µg/kg—far above the 0.5 µg/kg toxic limit.',
      },
    ],
  },
  {
    id: 'u2-q10',
    chapterId: 2,
    number: '2.10',
    type: 'short',
    marks: '5 Marks',
    priority: 'Essential',
    question:
      'What is the role of an individual in conserving natural resources and promoting equitable use for sustainable lifestyles?',
    pages: 'pp. 50–51',
    pdfPage: 78,
    quickSummary:
      'Rapid population growth and affluent consumerism jointly drive resource depletion. Equitable distribution and mindful individual choices safeguard Earth’s life-support systems.',
    sections: [
      {
        heading: 'Two Guiding Questions for Individuals',
        bullets: [
          'What will we leave to our children? (Choosing long-term stewardship over short-term gain.)',
          'Is my material gain someone else’s loss? (Recognizing that greed and excess consumerism deprive vulnerable communities.)',
        ],
      },
      {
        heading: 'Equitable Use for Sustainable Lifestyles',
        paragraphs: [
          'Abiotic resources (soil, water, climate, sunlight) are unevenly distributed globally and within countries. A fair economic order must share benefits equitably among nations and compensate local communities who bear the costs when resources are extracted for distant cities.',
          'Cultivating love and reverence for nature—its wilderness, forests, rivers, and oceans—is the deepest motivator for adopting low-impact, sustainable lifestyles.',
        ],
      },
    ],
    keyTerms: ['Equitable use', 'Consumerism', 'Sustainable lifestyle'],
  },
];
