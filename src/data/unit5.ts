import { StudyQuestion } from './types';

export const UNIT_5_QUESTIONS: StudyQuestion[] = [
  {
    id: 'u5-q1',
    chapterId: 5,
    number: '5.1',
    type: 'short',
    marks: '5 Marks',
    priority: 'Essential',
    question:
      'Define pollution and pollutants. Classify pollutants ecologically and distinguish between primary and secondary air pollutants.',
    pages: 'pp. 112–115',
    pdfPage: 138,
    quickSummary:
      'Pollution is undesirable environmental change harming plants, animals, and humans. An average person inhales ~12 kg of air daily (12–15× food intake). Pollutants are grouped by persistence (degradable, persistent, non-degradable) and origin (primary vs secondary).',
    sections: [
      {
        heading: 'Definitions',
        paragraphs: [
          'Pollution is the effect of undesirable changes in our surroundings that have harmful effects on plants, animals, and human beings—usually when short-term economic gains override long-term ecological benefits.',
          'Pollutants are solid, liquid, or gaseous substances present in higher-than-normal abundance due to human activity that harm the environment. Because an average human requires about 12 kg of air each day (12–15 times the weight of food consumed), even small concentrations of air pollutants pose serious risks.',
        ],
      },
      {
        heading: 'Ecological Classification of Pollutants (p. 113)',
        bullets: [
          'Degradable / Non-persistent: Rapidly broken down by natural processes (e.g., domestic sewage, discarded vegetables).',
          'Slowly Degradable / Persistent: Remain unchanged for decades or longer (e.g., DDT, most plastics).',
          'Non-degradable: Cannot be broken down naturally and accumulate continuously (e.g., toxic metals such as lead and mercury).',
        ],
      },
      {
        heading: 'Primary vs Secondary Air Pollutants (p. 115)',
        table: {
          headers: ['Type', 'Formation', 'Examples'],
          rows: [
            [
              'Primary Pollutants',
              'Emitted directly from identifiable natural or human sources; 5 main types cause ~90% of global air pollution.',
              'CO, CO₂, nitrogen oxides (NOx), sulfur oxides (SOx), VOCs (hydrocarbons), and suspended particulate matter (SPM).',
            ],
            [
              'Secondary Pollutants',
              'Formed in the atmosphere when primary pollutants undergo chemical reactions.',
              'Sulfuric acid, nitric acid, carbonic acid, and ground-level ozone.',
            ],
          ],
        },
      },
    ],
    keyTerms: ['Non-persistent vs persistent', 'Non-degradable', 'Primary pollutants', 'Secondary pollutants', '12 kg air/day'],
  },
  {
    id: 'u5-q2',
    chapterId: 5,
    number: '5.2',
    type: 'essay',
    marks: '10–15 Marks',
    priority: 'Essential',
    question:
      'Describe the structure of the atmosphere and the causes, effects, and control measures of air pollution, including acid deposition, ozone depletion, Indian standards, and major historical incidents.',
    pages: 'pp. 113–123',
    pdfPage: 139,
    quickSummary:
      'Air pollution occurs mainly in the troposphere, causing smog, acid rain, ozone depletion, and climate warming. Major tragedies include the London Smog (1952) and Bhopal Gas Tragedy (1984). India regulates air via the Air Act (1981), EPA (1986), and CPCB ambient standards.',
    sections: [
      {
        heading: 'Structure of the Atmosphere (p. 114)',
        bullets: [
          'Troposphere: Innermost layer extending 17 km at the equator and 8 km at the poles; holds ~75% of air mass and drives weather and air pollution.',
          'Stratosphere: 17–48 km altitude; contains ~1,000× more ozone and ~1,000× less water vapour than the troposphere; absorbs ~99% of harmful UV radiation.',
          'Mesosphere: Temperature falls with altitude down to −110°C at its top.',
          'Thermosphere: Outer ionized layer where temperatures rise again.',
        ],
      },
      {
        heading: 'Key Phenomena & Historical Milestones',
        bullets: [
          'Historical Landmarks: King Edward I’s 1273 coal law; Peppered moth industrial melanism (19th century); Los Angeles photochemical smog; London Smog (1952 — >4,000 deaths in 5 days under temperature inversion).',
          'Acid Deposition (Acid Rain): SO₂ and NOx form nitric/sulfuric acid falling as wet or dry deposition. Harmful below pH 5.1 (terrestrial) and pH 5.5 (aquatic), damaging foliage, depleting soil calcium/magnesium, and corroding monuments.',
          'Ozone Depletion: Column ozone measured in Dobson Units (100 DU = 1 mm pure O₃). The Ozone Hole gained global attention in 1985. CFCs (and even more destructive bromine-containing halons) take 5–15 years to reach the stratosphere, releasing chlorine under UV light—especially over Antarctic ice crystals. India signed the Montreal Protocol in 1992.',
          'Global Warming: CO₂, CH₄, NOx, water vapour, and CFCs trap outgoing infrared radiation. A 3 m sea-level rise would submerge the Maldives; melting Alaskan permafrost could release vast methane stores.',
        ],
      },
      {
        heading: 'CPCB Ambient Air Quality Standards in India (p. 123)',
        table: {
          headers: ['Area Category', 'SPM (µg/m³)', 'SO₂ (µg/m³)', 'CO (µg/m³)', 'NOx (µg/m³)'],
          rows: [
            ['Industrial & mixed use', '500', '120', '5,000', '120'],
            ['Residential & rural', '200', '80', '2,000', '80'],
            ['Sensitive', '100', '3', '1,000', '30'],
          ],
        },
      },
      {
        heading: 'Control Measures & Indian Policy',
        bullets: [
          'Technical Controls: Scrubbers, electrostatic precipitators, dry/wet collectors, filters, tall stacks, proper site selection, and cleaner raw materials.',
          'Monitoring & Law: NEERI and CPCB’s National Ambient Air Quality Monitoring (NAAQM, 1985). CPCB Parivesh (Jan 2003) ranked Ahmedabad worst for PM10/RSPM (followed by Kanpur, Solapur, Lucknow; 14 of 29 cities critical). Enforced via the Air Act (1981), EPA (1986), and Motor Vehicles Act amended 1989 (emission norms in 1990/1991/2000).',
        ],
      },
    ],
    keyTerms: ['Troposphere & Stratosphere', 'London Smog 1952', 'Dobson Units', 'Montreal Protocol', 'Marble Cancer'],
    caseStudies: [
      {
        title: 'Bhopal Gas Tragedy (Dec 3, 1984)',
        location: 'Bhopal, Madhya Pradesh',
        summary:
          'Accidental release of toxic methyl isocyanate (MIC) gas from Union Carbide’s pesticide plant caused catastrophic human health and soil impacts, prompting India to enact the stricter Environment (Protection) Act in 1986.',
      },
      {
        title: 'Taj Mahal “Marble Cancer”',
        location: 'Agra, Uttar Pradesh',
        summary:
          'Sulfur dioxide and SPM corroded and blackened the Taj Mahal’s marble surface. Following M.C. Mehta’s 1984 PIL, the Supreme Court ordered 292 nearby industries (12 years later) to adopt pollution controls, switch to natural gas, shut down, or relocate.',
      },
    ],
  },
  {
    id: 'u5-q3',
    chapterId: 5,
    number: '5.3',
    type: 'essay',
    marks: '10–15 Marks',
    priority: 'Essential',
    question:
      'Explain the major classes of water pollutants, BOD, eutrophication, and DDT biomagnification. Discuss groundwater arsenic poisoning and India’s river cleanup programmes.',
    pages: 'pp. 123–130',
    pdfPage: 149,
    quickSummary:
      'Only 0.003% of Earth’s water is easily usable fresh water. Sewage and municipal effluents account for 75% of India’s river pollution load; industrial/non-point sources make up 25%. Cleanup plans include GAP (1985), GAP II (1991), and NRCP (1995).',
    sections: [
      {
        heading: 'Freshwater Availability & Source Types',
        paragraphs: [
          'Of Earth’s water, 97% is salty ocean water and 3% is fresh water; 2.997% is locked in ice caps and glaciers. Only 0.003% is easily usable (equivalent to 0.003 litres in a 100-litre supply).',
          'Pollution enters from point sources (definite discharge pipes) or non-point sources (diffuse agricultural runoff, acid rain).',
        ],
      },
      {
        heading: 'Eight Classes of Water Pollutants',
        bullets: [
          '1. Disease-causing Agents (Pathogens): Coliform bacteria (Escherichia coli, Streptococcus faecalis), viruses, protozoa, and worms from untreated sewage.',
          '2. Oxygen-Depleting Wastes: Organic wastes broken down by aerobic bacteria, raising Biological Oxygen Demand (BOD). Depleted oxygen causes fish kills and foul anaerobic decay.',
          '3. Inorganic Plant Nutrients: Nitrates and phosphates triggering excessive algal blooms (eutrophication), clogging intakes, and depleting oxygen upon decay.',
          '4. Water-Soluble Inorganic Chemicals: Acids, salts, mercury, and lead that poison drinking water and corrode equipment.',
          '5. Organic Chemicals: Oil, plastics, pesticides, solvents, and detergents from improper industrial handling.',
          '6. Sediments / Suspended Matter: Eroded soil blocking sunlight, disrupting photosynthesis, and smothering fish spawning beds.',
          '7. Radioactive Isotopes: Concentrating through food chains to cause cancer, birth defects, and genetic damage.',
          '8. Thermal & Oil Pollution: Heated power-plant discharge (≥15°C hotter) reduces dissolved oxygen; street runoff, tanker ballasting, and spills contaminate waters.',
        ],
      },
      {
        heading: 'DDT Biomagnification Across an Aquatic Food Chain (p. 126)',
        table: {
          headers: ['Trophic Level', 'DDT Concentration (ppm)'],
          rows: [
            ['Zooplankton', '0.01 ppm'],
            ['Shrimp', '1.0 ppm'],
            ['Fish', '2.0 ppm'],
            ['Large fish', '20.0 ppm'],
            ['Man (top consumer)', '40.0 ppm'],
          ],
        },
      },
      {
        heading: 'India’s Rivers & Control Measures',
        bullets: [
          'River Cleanup Programmes: Ganga Action Plan (GAP, 1985); GAP Phase II (1991, adding Yamuna Action Plan, Gomti, and Damodar Action Plans); National River Conservation Plan (NRCP, 1995; Rs. 772.08 crore covering 18 rivers, 10 states, and 46 towns). Key drawbacks: erratic power, poor operational funding, and unaddressed agricultural runoff.',
          'Controls: Effluent treatment plants (ETPs) allowing water reuse, and Thermax’s Root Zone Process using oxygen-pumping wetland reed beds whose root microbes oxidize wastewater impurities.',
        ],
      },
    ],
    keyTerms: ['BOD', 'Eutrophication', 'Biomagnification', 'Arsenicosis', 'GAP & NRCP', 'Root Zone Process'],
    caseStudies: [
      {
        title: 'Exxon Valdez Oil Spill (March 24, 1989)',
        location: 'Prince William Sound, Alaska',
        summary:
          'Oiled over 1,600 km of shoreline, killing 300,000–645,000 seabirds. Cleanup cost $2.2 billion plus $1 billion in fines/damages ($8.5B total)—whereas fitting a double hull would have cost $22.5 million.',
      },
      {
        title: 'Groundwater Arsenic Poisoning',
        location: '24-Parganas, West Bengal',
        summary:
          'First identified by Dr. K.C. Saha (Dec 1983, 63 patients initially misdiagnosed as leprosy). Two theories exist: natural Himalayan alluvial mud (BGS) vs man-made pyrite oxidation in the Vadose zone due to intensive tubewell pumping (20–100 m depth). Progresses from diffuse melanosis to spotted melanosis, leucomelanosis, nodules, gangrene, and skin cancer.',
      },
    ],
  },
  {
    id: 'u5-q4',
    chapterId: 5,
    number: '5.4',
    type: 'essay',
    marks: '10 Marks',
    priority: 'High Yield',
    question:
      'Describe soil horizons, causes of soil degradation, and conservation techniques. Discuss pesticide problems and sustainable alternatives including IPM.',
    pages: 'pp. 131–135',
    pdfPage: 157,
    quickSummary:
      'Forming one inch of topsoil takes 200–1,000 years. Conservation integrates area treatment and drainage-line treatment. Excess fertilizers, persistent pesticides like DDT, salinization, and waterlogging degrade farmland—making organic methods and IPM essential.',
    sections: [
      {
        heading: 'Soil Profile Horizons (p. 131)',
        bullets: [
          'O Horizon: Surface litter of freshly fallen and partially decomposed leaves, twigs, and organic matter (brown or black).',
          'A Horizon: Topsoil combining humus and minerals; dark, loose, rich in roots, microbes, and earthworms.',
          'B Horizon (Subsoil): Less organic matter and fewer organisms than the A horizon.',
          'C Horizon: Weathered parent rock with no organic material; sets soil pH and water retention capacity.',
        ],
      },
      {
        heading: 'Soil Conservation Treatments (pp. 132–133)',
        table: {
          headers: ['Strategy', 'Techniques', 'Effect'],
          rows: [
            [
              'Area Treatment (land)',
              'Vegetative cover, continuous contour trenches, continuous contour benches (CCBs on steep slopes), gradonies, ridge-to-valley sequencing.',
              'Reduces raindrop impact, boosts infiltration, stores surplus runoff, and protects lower catchments.',
            ],
            [
              'Drainage Line Treatment (nalas)',
              'Live check dams, stone bunds, earthen checkbunds, gabion structures (with ferrocement barriers), underground bandharas.',
              'Plugs gullies early, slows runoff velocity, traps silt, and recharges groundwater using low-cost local materials.',
            ],
          ],
        },
      },
      {
        heading: 'Fertilizers, Pesticides & Alternatives',
        bullets: [
          'Fertilizers: Contribute ~25% of global crop yield by restoring macronutrients (N, P, K) and micronutrients (boron, zinc, manganese).',
          'Pesticide Hazards: DDT has a half-life of 10–15 years in temperate regions (vs ~6 months in tropics). Leads to bioaccumulation, biomagnification, eggshell thinning in birds, pest resistance, and loss of natural predators.',
          'Salinization & Waterlogging: Evaporation leaves dissolved salts in topsoil while poor drainage lifts saline groundwater into plant roots.',
          'Sustainable Alternatives: Organic agriculture, crop residue incorporation, crop rotation, and Integrated Pest Management (IPM) using biopesticides such as Bacillus thuringiensis (Bt), neem (Azadirachta indica), and Trichogramma.',
        ],
      },
    ],
    keyTerms: ['Soil horizons', 'Contour trenches & CCBs', 'Gabion structure', 'DDT half-life', 'IPM & Bt'],
  },
  {
    id: 'u5-q5',
    chapterId: 5,
    number: '5.5',
    type: 'essay',
    marks: '10–12 Marks',
    priority: 'High Yield',
    question:
      'Discuss the causes, effects, and control measures of marine pollution, detailing the stages of sewage treatment and tanker oil-spill prevention.',
    pages: 'pp. 135–140',
    pdfPage: 161,
    quickSummary:
      'Sewage, agricultural runoff, dredging spoils, shipping accidents, and offshore drilling mud (70–80% oil) degrade marine waters. Dissolved oxygen below 1.5 mg/L creates anoxic zones. Control relies on primary, secondary, and advanced sewage treatment plus improved tanker deballasting.',
    sections: [
      {
        heading: 'Causes & Anoxic Zones',
        paragraphs: [
          'Major marine pollution sources include direct coastal sewage pipes, agricultural fertilizers and pesticides, road oil carried by stormwater, ship accidents and heavy-metal dredging spoils, and offshore drilling muds containing 70–80% oil.',
          'When heavy sewage exhausts dissolved oxygen below 1.5 mg/L, anaerobic bacteria dominate, emitting toxic hydrogen sulphide, ammonia, and methane to form a foul-smelling anoxic zone.',
        ],
      },
      {
        heading: 'Stages of Sewage Treatment (pp. 137–138)',
        table: {
          headers: ['Stage', 'Processes Used', 'Pollutant Removal & Notes'],
          rows: [
            [
              'Primary Treatment',
              'Parallel bar screens (2–7 cm), comminutor, grit chamber, primary settling tank + chlorination.',
              'Physical separation; removes ~35% of BOD and 60% of suspended solids.',
            ],
            [
              'Secondary Treatment',
              'Trickling filters (rock beds), activated sludge process (anaerobic digester producing 60% methane gas), or oxidation ponds (1–2 m deep).',
              'Biological oxidation; removes ≥85% of BOD. Activated sludge takes less space and yields usable manure/fuel.',
            ],
            [
              'Advanced Treatment',
              'Specialized chemical and physical tertiary processes.',
              'Removes excess nitrates and phosphates to prevent eutrophication; expensive, hence rarely used.',
            ],
          ],
        },
      },
      {
        heading: 'Oil Pollution Controls & Ecological Effects',
        bullets: [
          'Tanker Deballasting Controls: Load-on-top (washing retained until oil separates to slop tank), crude oil washing (jets of crude oil remove clingage), and segregated ballast tanks on modern tankers.',
          'Spill Cleanup: Chemical dispersants (emulsification), continuous-belt slick-lickers, and high-pressure steam/hosing for rocky shores.',
          'Effects: Red tides (phytoplankton blooms clogging fish gills), oil slicks harming salt marshes and mangroves, loss of waterproof air insulation in seabird plumage (drowning, hypothermia, organ failure from preening), and seafood tainting.',
        ],
      },
    ],
    keyTerms: ['Anoxic zone (<1.5 mg/L)', 'Activated sludge', 'Load-on-top', 'Slick-lickers', 'Red tides'],
  },
  {
    id: 'u5-q6',
    chapterId: 5,
    number: '5.6',
    type: 'short',
    marks: '5–8 Marks',
    priority: 'Frequently Asked',
    question:
      'What is noise pollution? Outline its physical and mental health effects, CPCB ambient noise limits, and four fundamental control techniques.',
    pages: 'pp. 140–142',
    pdfPage: 166,
    quickSummary:
      'Noise is unwanted sound measured in decibels (dB). Prolonged exposure above 80 dBA causes temporary (TTS) or permanent (NIPTS) hearing loss; 150 dBA ruptures the eardrum. Firecrackers are legally capped at 125 dB.',
    sections: [
      {
        heading: 'Health Effects & Firecracker Limit',
        bullets: [
          'Physical Effects: Temporary Threshold Shift (TTS — recovers within a month) vs Noise-Induced Permanent Threshold Shift (NIPTS — irreversible; e.g., 95 dBA for 8 hrs/day over 10 years causes ~15 dBA loss; 150 dBA ruptures the eardrum). Also raises blood pressure and alters pulse rates.',
          'Mental & Safety Effects: Irritability, anxiety, stress, mental fatigue, poor comprehension among schoolchildren near busy roads, and masking of industrial warning signals.',
          'Firecracker Rule: Permitted limit is 125 dB under the Environment (Protection) Second Amendment Rules, 1999.',
        ],
      },
      {
        heading: 'Permitted Ambient Noise Levels & Safe Duration (p. 141)',
        table: {
          headers: ['Zone', 'Day-time (dB)', 'Night-time (dB)'],
          rows: [
            ['Silent Zone', '50', '40'],
            ['Residential Zone', '55', '45'],
            ['Commercial Zone', '65', '55'],
            ['Industrial Zone', '70', '70'],
          ],
        },
      },
      {
        heading: 'Safe Continuous Exposure & Four Control Methods',
        bullets: [
          'Safe Limits: 8 hrs at 90 dBA; 4 hrs at 93 dBA; 2 hrs at 96 dBA; 1 hr at 99 dBA; 15 min at 105 dBA; 30 sec at 120 dBA.',
          'Four Fundamental Controls: (1) Reduce noise at the source (mufflers, acoustic enclosures, maintenance), (2) Block the path (highway barriers, tree belts, absorptive interiors), (3) Increase path length/distance (zoning ordinances), and (4) Protect the recipient (earplugs/earmuffs cut up to 40 dBA).',
        ],
      },
    ],
    keyTerms: ['Decibel (dB)', 'TTS vs NIPTS', '125 dB firecracker limit', 'Silent Zone 50/40 dB'],
  },
  {
    id: 'u5-q7',
    chapterId: 5,
    number: '5.7',
    type: 'short',
    marks: '5–8 Marks',
    priority: 'High Yield',
    question:
      'Write short notes on (a) Thermal pollution and (b) Nuclear hazards, highlighting the Chernobyl disaster.',
    pages: 'pp. 142–145',
    pdfPage: 168,
    quickSummary:
      'Power-plant cooling water (≥15°C warmer) cuts dissolved oxygen and eliminates tropical marine species above 37°C. Nuclear fission generates ~17% of world electricity, but radioactive spent fuel and disasters like Chernobyl (1986) cause lasting cancers and genetic harm.',
    sections: [
      {
        heading: '(a) Thermal Pollution (pp. 142–143)',
        bullets: [
          'Source: Heated cooling water returned to rivers or lakes from steam turbines, typically at least 15°C warmer than ambient water.',
          'Effects: Lower oxygen solubility, faster fish metabolism, sudden thermal shocks on plant shutdown, and loss of tropical marine animals (most cannot tolerate +2–3°C; sponges, molluscs, crustaceans eliminated above 37°C).',
          'Controls: Shallow cooling ponds and evaporative cooling towers (dissipating heat ~100 m up, though both lose water to evaporation).',
        ],
      },
      {
        heading: '(b) Nuclear Fuel Cycle & Hazards (pp. 143–145)',
        bullets: [
          'Fuel Processing: Low-grade ore (0.2% U) → milled to yellow cake (70–90% U) → enriched from 0.7% to 3% U-235 → metal fuel rods (~3-year life). Spent rods remain highly radioactive (~1% U-235 and ~1% plutonium).',
          'Biological Effects: Ionizing radiation mutates reproductive cells (birth defects) and somatic tissues (leukemia, breast cancer, and thyroid cancer in children).',
        ],
      },
    ],
    keyTerms: ['Cooling ponds & towers', 'Yellow cake', 'Enrichment (0.7%→3%)', 'Chernobyl 1986', 'Thyroid cancer'],
    caseStudies: [
      {
        title: 'Chernobyl Nuclear Disaster (April 25, 1986)',
        location: 'Station-4, Ukraine (near Belarus border)',
        summary:
          'During a delayed turbine-coasting test, xenon gas built up; operators withdrew all control rods and shut off emergency alarms. Core deformation prevented re-insertion, spiking power 2,000× in 4.5 seconds and blowing off the 1,000-tonne concrete roof. It took 10 days to control. 116,000 people were evacuated (24,000 high dose), driving a sharp rise in childhood thyroid cancer.',
      },
    ],
  },
  {
    id: 'u5-q8',
    chapterId: 5,
    number: '5.8',
    type: 'essay',
    marks: '10–15 Marks',
    priority: 'Essential',
    question:
      'Explain integrated solid waste management (MSW), vermicomposting, and the characteristics and health risks of hazardous wastes (with the Minamata case study).',
    pages: 'pp. 145–150',
    pdfPage: 171,
    quickSummary:
      'An integrated MSW strategy prioritizes source reduction, then recycling, and finally safe disposal (sanitary landfills or incineration). Hazardous wastes exhibit toxicity, reactivity, ignitability, corrosivity, infectivity, or radioactivity—exemplified by mercury poisoning at Minamata Bay.',
    sections: [
      {
        heading: 'Municipal Solid Waste (MSW) Strategy',
        paragraphs: [
          'MSW covers non-hazardous urban wet garbage (food scraps) and dry garbage (paper, plastic, glass, metals), excluding industrial process waste, C&D debris, sewage sludge, mining, and agricultural waste.',
        ],
        bullets: [
          '1. Source Reduction: Minimize packaging, avoid single-use bags/disposables, and reuse materials on site.',
          '2. Recycling: 1 ton of recycled paper saves ~17 trees; cullet cuts energy for new glass by 50%. Challenges include sorting mixed plastics and the high cost of paper collection/sorting/transport (~90% of recycling cost).',
          '3. Sanitary Landfill: Selected/lined site, daily compaction, and daily soil cover. Needs leachate liners and methane venting (methane is explosive at 5–15% in air).',
          '4. Incineration: Controlled oxidation at ~815°C for ~1 hour; reduces volume by ~90% and weight by ~75%, but generates toxic bottom/fly ash containing heavy metals.',
        ],
      },
      {
        heading: 'Vermicomposting Steps (p. 148)',
        paragraphs: [
          'Dig a pit ~0.5 m² and 1 m deep, line with straw/dried leaves, add daily organic waste and a worm culture, sprinkle soil/leaves daily, water 1–2 times weekly, and turn every 15 days. Nutrient-rich compost is ready in ~45 days.',
        ],
      },
      {
        heading: 'Hazardous Waste Characteristics & Toxins (pp. 148–150)',
        bullets: [
          'Six Traits: Toxic (acute/chronic, carcinogenic/mutagenic), Reactive (explosive with air/water/shock), Ignitable (burns below 60°C), Corrosive (acids/bases), Infectious (medical waste), and Radioactive (nuclear waste).',
          'Key Toxins: Lead (damages RBCs & nerves), Mercury (cumulative brain poison), PCBs (accumulate in liver/kidneys; reproductive failure), and Vinyl chloride (deafness, vision/circulation issues, bone deformities, birth defects).',
        ],
      },
    ],
    keyTerms: ['Sanitary landfill', 'Incineration (815°C)', 'Methane (5–15%)', 'Vermicomposting', 'PCBs & Vinyl chloride', 'Minamata Disease'],
    caseStudies: [
      {
        title: 'Minamata Disease (Mercury Poisoning)',
        location: 'Minamata Bay, Japan',
        summary:
          'A plastics plant dumped inorganic mercury used to produce vinyl chloride into the bay. Bottom microorganisms converted it to toxic organic mercury, which entered fish tissues and poisoned residents—killing adults and causing congenital defects in newborn infants.',
      },
    ],
  },
  {
    id: 'u5-q9',
    chapterId: 5,
    number: '5.9',
    type: 'case-study',
    marks: '5–8 Marks',
    priority: 'High Yield',
    question:
      'Summarize three Indian pollution case studies from the textbook: groundwater fluoride, pesticides in bottled water, and the Damodar River.',
    pages: 'pp. 153–155',
    pdfPage: 179,
    quickSummary:
      'India faces severe localized crises from deep-borewell fluoride leaching (19 states), pesticide residues in bottled water (spurring 2004 PFA limits), and heavy coal/oil pollution in the 563 km Damodar River.',
    sections: [
      {
        heading: 'Key Indian Case Studies',
        bullets: [
          'Groundwater Fluoride (19 States): Subsidized diesel/electric borewells in the 1970s–80s over-extracted deep bedrock aquifers. 96–99% of ingested fluoride binds to bones, causing dental, skeletal (permanent deformities), and non-skeletal fluorosis. Defluoridation plants serve only as stop-gaps.',
          'Pesticides in Bottled Water (Delhi, 2002): CSE’s Pollution Monitoring Lab analysed 17 bottled brands (July–Dec 2002) and found lindane, DDT, Malathion, and Chlorpyrifos exceeding European (EEC) limits. Led to the July 18, 2003 PFA Rules amendment (effective Jan 1, 2004): max 0.0001 mg/L individual and 0.0005 mg/L total pesticide residues.',
          'Damodar River (563 km): Originates near Chandwa (Chhotanagpur hills, Jharkhand/Bihar); flows through India’s richest coal belt (60% of national coal), 7 thermal plants, washeries, and coke ovens. On April 2, 1990, Bokaro Steel Plant spilled 200,000 L of furnace oil—contaminating water 40–80× above the 0.03 mg/L limit for 5 million people over a week. Targeted by the Damodar Action Plan.',
        ],
      },
    ],
    keyTerms: ['Fluorosis', 'CSE PML 2002', 'PFA Rules 2004 (0.0001 mg/L)', 'Damodar River', 'Bokaro oil spill 1990'],
  },
  {
    id: 'u5-q10',
    chapterId: 5,
    number: '5.10',
    type: 'essay',
    marks: '10–15 Marks',
    priority: 'Frequently Asked',
    question:
      'Describe India’s shift from post-disaster management to proactive disaster mitigation, and outline mitigation measures for floods, earthquakes, cyclones, and landslides.',
    pages: 'pp. 156–161',
    pdfPage: 182,
    quickSummary:
      '22 of India’s 36 states and UTs are disaster-prone. Modern policy emphasizes pre-disaster mitigation—GIS risk mapping, remote sensing (ISRO), NDMC coordination, land-use zoning, and hazard-resistant buildings—tailored to each hazard.',
    sections: [
      {
        heading: 'Core Pillars of Proactive Mitigation (pp. 157–159)',
        bullets: [
          'Risk Assessment & Vulnerability Analysis using GIS maps.',
          'Applied Research & Technology Transfer: ISRO remote sensing, satellites, GPS, and simulation exercises.',
          'Public Awareness, Training & Institutional Capacity: Establishing a permanent National Disaster Management Center (NDMC).',
          'Financial Incentives & Insurance: Covering lives, homes, livestock, and crops; enforcing special building codes.',
          'Land-Use Planning & Retrofitting: Protecting wetlands as flood buffers, hazard-resistant construction, and structural reinforcement (buttresses, anchored frames, elevated electrical gear).',
        ],
      },
      {
        heading: 'Hazard-Specific Profile & Mitigation Measures (pp. 159–161)',
        table: {
          headers: ['Hazard', 'Indian Exposure', 'Key Mitigation Measures'],
          rows: [
            [
              'Floods',
              '40M ha flood-prone; 75% annual rain in 3–4 monsoon months; Ganga–Brahmaputra–Meghna carries 60% flow (only 18% stored vs 82% runoff).',
              'Structural (reservoirs, embankments, drainage, anti-erosion) & Non-structural (floodplain zoning, maintaining wetlands, forecasting, flood insurance).',
            ],
            [
              'Earthquakes',
              '50–60% of India seismically vulnerable (mainly Himalayan & sub-Himalayan zones).',
              'Hazard-resistant design & retrofitting; community-based rehabilitation partnering with NGOs (SEWA/IFAD lessons after Jan 26, 2001 Gujarat quake).',
            ],
            [
              'Cyclones',
              '5,700 km coastline; ~80% hit east coast; 5–6 cyclones/yr (Apr–May, Oct–Dec).',
              'Early warning systems, amateur radio backup, tree shelter belts, community cyclone shelters, permanent wind-proof housing, no residential/industrial building within 5 km (major sites beyond 10 km).',
            ],
            [
              'Landslides',
              'Frequent in Himalayas (worsened by construction & deforestation).',
              'Drainage control, bamboo check dams, terracing, jute/coir netting, grass planting, dry masonry/retaining walls, halting deforestation & boosting afforestation.',
            ],
          ],
        },
      },
    ],
    keyTerms: ['Disaster mitigation', 'GIS & ISRO', 'NDMC', 'Gujarat Earthquake 2001', '5 km / 10 km coastal setback'],
  },
];
