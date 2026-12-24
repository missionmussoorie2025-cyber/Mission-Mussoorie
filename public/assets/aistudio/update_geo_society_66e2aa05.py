import json

# Full Detailed Note for Geography 1.1
earth_note = {
    "keyPoints": [
        "The Earth has two main motions: rotation on its axis and revolution around the Sun.",
        "Rotation takes about 24 hours (23h 56m 4s sidereal day) and causes day and night, polar flattening, and Coriolis deflection.",
        "Revolution takes about 365¼ days in an elliptical orbit. The extra quarter day adds up to a leap year every four years.",
        "The Earth's axis is tilted at 23.5° from the perpendicular to its orbit. This constant tilt, not the distance from the Sun, causes the seasons.",
        "The Earth is closest to the Sun at Perihelion (around 3 January, ~147M km) and farthest at Aphelion (around 4 July, ~152M km)."
    ],
    "prelimsBox": [
        "On 21 June (Summer Solstice), the Sun is overhead at the Tropic of Cancer (23.5° N). Places north of the Arctic Circle receive 24 hours of continuous daylight (Midnight Sun).",
        "The equator experiences approximately 12 hours of daylight and 12 hours of darkness every day throughout the entire year.",
        "The Coriolis force increases with wind speed and is proportional to the sine of the latitude: it is zero at the equator and maximal at the poles.",
        "Counter-intuitively, the Earth is closest to the Sun during the Northern Hemisphere winter (January 3 - Perihelion) and farthest during summer (July 4 - Aphelion).",
        "Axial parallelism means the Earth's tilted axis points continuously toward the North Star (Polaris) as it orbits the Sun.",
        "At the Equinoxes (March 21 and September 23), the circle of illumination passes directly through both poles, resulting in equal day and night worldwide."
    ],
    "sections": [
        {
            "title": "Earth's Rotation & Diurnal Effects",
            "paragraphs": [
                "The Earth rotates on its axis from West to East once every 23 hours, 56 minutes, and 4 seconds (sidereal day), rounded to 24 hours (solar day).",
                "Rotation produces the diurnal alternation of day and night, drives the Coriolis effect which deflects winds and ocean currents to the right in the Northern Hemisphere (Ferrel's Law), and causes centrifugal flattening at the poles (equatorial diameter is 43 km wider than polar diameter)."
            ]
        },
        {
            "title": "Elliptical Orbit & Seasons Mechanism",
            "paragraphs": [
                "The Earth revolves around the Sun in an elliptical path covering ~940 million km in 365.242 days at an average speed of ~29.8 km/s.",
                "Seasons are caused strictly by the 23.5° axial tilt and axial parallelism relative to the orbital plane, never by the changing distance between the Earth and Sun."
            ]
        }
    ]
}

# 10 Chapters and 39 Topics of Geography
geography_chapters = [
    {
        "title": "Fundamentals of Geography",
        "summary": "The Earth and its motions, lat-long coordinate systems, time zones, remote sensing, and GIS.",
        "color": "#2563EB",
        "hasDiagramAtlas": True,
        "topics": [
            {
                "title": "The Earth and its motions",
                "no": "1.1",
                "stage": "both",
                "url": "https://battleias.com/notes/upsc/geography/geography-the-earth-and-its-motions/",
                "diagramPlateIndex": 0,
                "detailedNote": earth_note,
                "highYieldPoints": [
                    "Rotation causes diurnal cycle, Coriolis deflection (zero at equator, max at poles), and oblate geoid flattening.",
                    "Revolution on a 23.5° tilted axis drives the cycle of seasons, solstices, and equinoxes.",
                    "Perihelion (~3 Jan, 147M km) vs Aphelion (~4 Jul, 152M km)."
                ],
                "prelimsTraps": [
                    "Equator receives 12h daylight year-round; day-length variance increases towards poles.",
                    "Seasons are caused by tilt, NOT by proximity to the Sun."
                ],
                "mainsAngle": "Explain the significance of axial tilt and revolution in determining latitudinal climate zones and agricultural seasons across India."
            },
            {
                "title": "Location, time and maps",
                "no": "1.2",
                "stage": "both",
                "url": "https://battleias.com/notes/upsc/geography/geography-location-time-and-maps/",
                "highYieldPoints": [
                    "Indian Standard Meridian at 82°30' E passes through Mirzapur (UP), MP, Chhattisgarh, Odisha, AP (IST = GMT + 5:30).",
                    "International Date Line deviates from 180° meridian at Bering Strait, Aleutian Islands, and Kiribati to keep administrative cohesion."
                ],
                "prelimsTraps": [
                    "Traveling East across IDL subtracts one day; traveling West adds one day.",
                    "IST meridian does not pass through Bihar, Jharkhand, or Telangana."
                ],
                "mainsAngle": "Examine the demand for dual time zones in India with reference to daylight saving and economic productivity in the Northeast."
            },
            {
                "title": "Remote sensing and GIS",
                "no": "1.3",
                "stage": "both",
                "url": "https://battleias.com/notes/upsc/geography/remote-sensing-and-gis/",
                "highYieldPoints": [
                    "Active vs Passive sensors, spectral bands, and ISRO's Cartosat, Resourcesat, and RISAT constellations.",
                    "Applications in urban master planning, flood forecasting, crop insurance (PMFBY), and mineral exploration."
                ],
                "prelimsTraps": [
                    "SAR (Synthetic Aperture Radar) can image through clouds and darkness, unlike optical sensors."
                ],
                "mainsAngle": "How has geospatial technology transformed disaster preparedness and agricultural governance under PM GatiShakti?"
            }
        ]
    },
    {
        "title": "Geomorphology",
        "summary": "Earth interior, plate tectonics, seismic discontinuities, volcanism, and landform evolution.",
        "color": "#1D4ED8",
        "topics": [
            { "title": "Interior and plates", "no": "2.1", "stage": "both", "url": "https://battleias.com/notes/upsc/geography/interior-and-plates/" },
            { "title": "Volcanoes, earthquakes and mountains", "no": "2.2", "stage": "both", "url": "https://battleias.com/notes/upsc/geography/volcanoes-earthquakes-and-mountains/" },
            { "title": "Rocks, weathering, rivers and glaciers", "no": "2.3", "stage": "both", "url": "https://battleias.com/notes/upsc/geography/rocks-weathering-rivers-and-glaciers/" },
            { "title": "Landforms made by wind, waves and groundwater", "no": "2.4", "stage": "both", "url": "https://battleias.com/notes/upsc/geography/landforms-made-by-wind-waves-and-groundwater/" }
        ]
    },
    {
        "title": "Climatology",
        "summary": "Atmospheric layers, heat budget, tri-cellular circulation, jet streams, and cyclones.",
        "color": "#2563EB",
        "topics": [
            { "title": "Atmosphere and heat", "no": "3.1", "stage": "both", "url": "https://battleias.com/notes/upsc/geography/atmosphere-and-heat/" },
            { "title": "Winds, air masses and cyclones", "no": "3.2", "stage": "both", "url": "https://battleias.com/notes/upsc/geography/winds-air-masses-and-cyclones/" },
            { "title": "Humidity, clouds and rainfall", "no": "3.3", "stage": "both", "url": "https://battleias.com/notes/upsc/geography/humidity-clouds-and-rainfall/" }
        ]
    },
    {
        "title": "Oceanography",
        "summary": "Ocean floor relief, thermohaline circulation, surface gyres, tides, and coral reefs.",
        "color": "#0284C7",
        "topics": [
            { "title": "Ocean floor, temperature and salinity", "no": "4.1", "stage": "both", "url": "https://battleias.com/notes/upsc/geography/ocean-floor-temperature-and-salinity/" },
            { "title": "Currents, waves and tides", "no": "4.2", "stage": "both", "url": "https://battleias.com/notes/upsc/geography/currents-waves-and-tides/" },
            { "title": "Coral reefs", "no": "4.3", "stage": "both", "url": "https://battleias.com/notes/upsc/geography/coral-reefs/" }
        ]
    },
    {
        "title": "Biogeography",
        "summary": "Ecosystems, terrestrial biomes, biodiversity hotspots, and global wildlife distribution.",
        "color": "#059669",
        "topics": [
            { "title": "Ecosystems, biomes and biodiversity", "no": "5.1", "stage": "both", "url": "https://battleias.com/notes/upsc/geography/ecosystems-biomes-and-biodiversity/" },
            { "title": "Forests, grasslands, deserts and tundra", "no": "5.2", "stage": "both", "url": "https://battleias.com/notes/upsc/geography/forests-grasslands-deserts-and-tundra/" },
            { "title": "Distribution of wildlife", "no": "5.3", "stage": "both", "url": "https://battleias.com/notes/upsc/geography/distribution-of-wildlife/" }
        ]
    },
    {
        "title": "World Geography",
        "summary": "Global landforms, seas, climate zones, critical geographical features, and natural resources.",
        "color": "#0891B2",
        "topics": [
            { "title": "Relief, rivers, lakes and deserts", "no": "6.1", "stage": "both", "url": "https://battleias.com/notes/upsc/geography/relief-rivers-lakes-and-deserts/" },
            { "title": "Seas, straits and regions", "no": "6.2", "stage": "both", "url": "https://battleias.com/notes/upsc/geography/seas-straits-and-regions/" },
            { "title": "World climate regions, vegetation and agriculture", "no": "6.3", "stage": "both", "url": "https://battleias.com/notes/upsc/geography/world-climate-regions-vegetation-and-agriculture/" },
            { "title": "Changes in Critical Geographical Features", "no": "6.4", "stage": "both", "url": "https://battleias.com/notes/upsc/geography/changes-in-critical-geographical-features/" },
            { "title": "Industrial Location Factors", "no": "6.5", "stage": "both", "url": "https://battleias.com/notes/upsc/geography/factors-of-industrial-location/" },
            { "title": "Distribution of Natural Resources in the World", "no": "6.6", "stage": "both", "url": "https://battleias.com/notes/upsc/geography/distribution-of-natural-resources-in-the-world/" }
        ]
    },
    {
        "title": "Indian Physical Geography",
        "summary": "Physiographic divisions, drainage systems, monsoon dynamics, and Indian soils.",
        "color": "#1E40AF",
        "topics": [
            { "title": "Structure, Himalaya, plains and desert", "no": "7.1", "stage": "both", "url": "https://battleias.com/notes/upsc/geography/structure-himalaya-plains-and-desert/" },
            { "title": "Peninsula, coasts, islands and rivers", "no": "7.2", "stage": "both", "url": "https://battleias.com/notes/upsc/geography/peninsula-coasts-islands-and-rivers/" },
            { "title": "Soils, climate and the monsoon", "no": "7.3", "stage": "both", "url": "https://battleias.com/notes/upsc/geography/soils-climate-and-the-monsoon/" },
            { "title": "Indian Monsoon: mechanism, seasons and climate of India", "no": "7.4", "stage": "both", "url": "https://battleias.com/notes/upsc/geography/indian-monsoon-mechanism-seasons-and-climate-of-india/" },
            { "title": "Drainage System of India: Himalayan and Peninsular rivers", "no": "7.5", "stage": "both", "url": "https://battleias.com/notes/upsc/geography/drainage-system-of-india-himalayan-and-peninsular-rivers/" },
            { "title": "Natural Vegetation of India: forest types and distribution", "no": "7.6", "stage": "both", "url": "https://battleias.com/notes/upsc/geography/natural-vegetation-of-india-forest-types-and-distribution/" }
        ]
    },
    {
        "title": "Indian Economic Geography",
        "summary": "Crops, irrigation, Green Revolution, critical minerals, and industrial corridors.",
        "color": "#D97706",
        "topics": [
            { "title": "Crops, irrigation and the Green Revolution", "no": "8.1", "stage": "both", "url": "https://battleias.com/notes/upsc/geography/crops-irrigation-and-the-green-revolution/" },
            { "title": "Minerals and energy", "no": "8.2", "stage": "both", "url": "https://battleias.com/notes/upsc/geography/minerals-and-energy/" },
            { "title": "Industries, their location and industrial corridors", "no": "8.3", "stage": "both", "url": "https://battleias.com/notes/upsc/geography/industries-their-location-and-industrial-corridors/" },
            { "title": "Interlinking of rivers in India", "no": "8.4", "stage": "both", "url": "https://battleias.com/notes/upsc/geography/interlinking-of-rivers-in-india/" }
        ]
    },
    {
        "title": "Human Geography",
        "summary": "Demographic transition, migration corridors, urbanisation, and regional planning.",
        "color": "#7C3AED",
        "topics": [
            { "title": "Population, transition and composition", "no": "9.1", "stage": "both", "url": "https://battleias.com/notes/upsc/geography/population-transition-and-composition/" },
            { "title": "Migration and settlements", "no": "9.2", "stage": "both", "url": "https://battleias.com/notes/upsc/geography/migration-and-settlements/" },
            { "title": "Urbanisation: growth, problems and smart cities", "no": "9.3", "stage": "both", "url": "https://battleias.com/notes/upsc/geography/urbanisation-growth-problems-and-smart-cities/" },
            { "title": "Regional Planning in India", "no": "9.4", "stage": "both", "url": "https://battleias.com/notes/upsc/geography/regional-planning-in-india/" }
        ]
    },
    {
        "title": "Disaster Geography",
        "summary": "Geological and meteorological hazards: quakes, tsunamis, cyclones, and landslides.",
        "color": "#DC2626",
        "topics": [
            { "title": "Earthquakes, tsunamis and cyclones", "no": "10.1", "stage": "both", "url": "https://battleias.com/notes/upsc/geography/earthquakes-tsunamis-and-cyclones/" },
            { "title": "Floods, drought and heat", "no": "10.2", "stage": "both", "url": "https://battleias.com/notes/upsc/geography/floods-drought-and-heat/" },
            { "title": "Landslides, avalanches, glacial floods and forest", "no": "10.3", "stage": "both", "url": "https://battleias.com/notes/upsc/geography/landslides-avalanches-glacial-floods-and-forest/" }
        ]
    }
]

# 8 Chapters and 26 Topics of Indian Society
society_chapters = [
    {
        "title": "Salient Features of Indian Society & Diversity",
        "summary": "Diversity across religion, language, regions, caste dynamics, family systems, and tribes.",
        "color": "#7C3AED",
        "topics": [
            {
                "title": "Diversity, religion, language and regions",
                "no": "1.1",
                "stage": "both",
                "url": "https://battleias.com/notes/upsc/indian-society/diversity-religion-language-and-regions/",
                "highYieldPoints": [
                    "Linguistic diversity: 22 Eighth Schedule languages, 6 Classical Languages (Tamil, Sanskrit, Kannada, Telugu, Malayalam, Odia).",
                    "Religious pluralism and syncretism (Bhakti-Sufi traditions, composite culture).",
                    "Regional identity assertions vs. national integration."
                ],
                "prelimsTraps": [
                    "Linguistic minority status under Articles 29-30 is determined on a state-by-state basis, not nationally (T.M.A. Pai case).",
                    "Classical language criteria requires recorded history of 1500-2000 years."
                ],
                "mainsAngle": "Analyze how regionalism represents both a democratic assertion of cultural autonomy and a potential challenge to cooperative federalism."
            },
            {
                "title": "Caste and family",
                "no": "1.2",
                "stage": "both",
                "url": "https://battleias.com/notes/upsc/indian-society/salient-features-of-indian-society-and-diversity-caste-and-family/",
                "highYieldPoints": [
                    "Sanskritization and dominant caste concepts (M.N. Srinivas).",
                    "Evolution from ritual purity/pollution to political pressure group.",
                    "Transition from traditional joint families to nuclear and dual-income urban families."
                ],
                "prelimsTraps": [
                    "Caste is not recognized in the Constitution as an absolute hierarchy; Articles 341 and 342A provide affirmative categories.",
                    "Sanskritization changes positional status, not structural hierarchy."
                ],
                "mainsAngle": "Critically examine whether caste in contemporary India is weakening under urbanization or being revitalized through democratic electoral competition."
            },
            {
                "title": "Tribes and religion",
                "no": "1.3",
                "stage": "both",
                "url": "https://battleias.com/notes/upsc/indian-society/salient-features-of-indian-society-and-diversity-tribes-and-religion/",
                "highYieldPoints": [
                    "75 Particularly Vulnerable Tribal Groups (PVTGs) across 18 states and 1 UT.",
                    "Fifth Schedule (Tribes Advisory Council) and Sixth Schedule (Autonomous District Councils).",
                    "Forest Rights Act 2006 (FRA) and PESA Act 1996 for tribal self-governance."
                ],
                "prelimsTraps": [
                    "Sixth Schedule ADCs hold legislative and judicial powers; Fifth Schedule TACs are advisory to the Governor.",
                    "PVTG criteria: declining population, pre-agricultural technology, low literacy, economic subsistence."
                ],
                "mainsAngle": "Evaluate the transformative impact of the PM-JANMAN initiative in bridging basic infrastructure deficits for PVTGs."
            }
        ]
    },
    {
        "title": "Role of Women & Women's Organisations",
        "summary": "Sex ratio trends, women's movements, labour force participation, and legal-constitutional safeguards.",
        "color": "#DB2777",
        "topics": [
            {
                "title": "Status and sex ratio",
                "no": "2.1",
                "stage": "both",
                "url": "https://battleias.com/notes/upsc/indian-society/role-of-women-and-women-s-organisations-status-and-sex-ratio/",
                "highYieldPoints": [
                    "Child Sex Ratio (CSR 0-6) at 918 (Census 2011) vs adult sex ratio improvements in NFHS-5 (1020).",
                    "Maternal Mortality Ratio (MMR) reduced to 97 per 100,000 live births (meeting SDG 3.1).",
                    "U-shaped Female Labour Force Participation Rate (FLFPR) with education and income."
                ],
                "prelimsTraps": [
                    "PCPNDT Act bans sex selection before and after conception and prohibits sex disclosure.",
                    "Census is de jure complete enumeration; NFHS is sample-based survey."
                ],
                "mainsAngle": "Examine the paradox of rising female education without corresponding rise in formal female labour force participation."
            },
            {
                "title": "Movements, issues and work",
                "no": "2.2",
                "stage": "both",
                "url": "https://battleias.com/notes/upsc/indian-society/role-of-women-and-women-s-organisations-movements-issues-and-work/",
                "highYieldPoints": [
                    "Historical evolution from 19th-century social reform to Gandhian mass mobilisation.",
                    "Grassroots movements: Chipko, Anti-Arrack movement, SEWA (Self Employed Women's Association).",
                    "106th Constitutional Amendment Act (Nari Shakti Vandan Adhiniyam) reserving 33% seats in Lok Sabha & Vidhan Sabhas."
                ],
                "prelimsTraps": [
                    "SEWA is legally registered as a central trade union, not simply an NGO.",
                    "73rd/74th amendments provide minimum 33% reservation, while 20+ states have increased it to 50%."
                ],
                "mainsAngle": "How can women-led Self-Help Groups (SHGs) under Deendayal Antyodaya Yojana be leveraged for rural enterprise?"
            },
            {
                "title": "Laws and schemes for empowerment",
                "no": "2.3",
                "stage": "both",
                "url": "https://battleias.com/notes/upsc/indian-society/role-of-women-and-women-s-organisations-laws-and-schemes/",
                "highYieldPoints": [
                    "Protection of Women from Domestic Violence Act (PWDVA) 2005.",
                    "POSH Act 2013 mandating Internal Complaints Committees (ICC) for 10+ employees.",
                    "Maternity Benefit Amendment Act 2017: 26 weeks paid leave."
                ],
                "prelimsTraps": [
                    "POSH Act mandates Local Committees (LC) at district level for informal/domestic workers.",
                    "Maternity leave for adopting/commissioning mothers is 12 weeks, not 26 weeks."
                ],
                "mainsAngle": "Assess the effectiveness of existing workplace safety and childcare laws in informal gig and domestic sectors."
            }
        ]
    },
    {
        "title": "Population & Associated Issues",
        "summary": "Demographic trends, TFR drop, ageing population, migration corridors, and Census 2027.",
        "color": "#4F46E5",
        "topics": [
            {
                "title": "Trends and transition",
                "no": "3.1",
                "stage": "both",
                "url": "https://battleias.com/notes/upsc/indian-society/population-and-associated-issues-trends-and-transition/",
                "highYieldPoints": [
                    "Total Fertility Rate (TFR) fell to 2.0 (NFHS-5), below 2.1 replacement level.",
                    "India entered Stage 3 of demographic transition (declining birth and death rates).",
                    "Regional divergence: South TFR ~1.4-1.7 vs Bihar (3.0), UP (2.4)."
                ],
                "prelimsTraps": [
                    "Replacement level fertility does not stop population growth immediately due to population momentum.",
                    "India officially surpassed China as world's most populous nation in 2023 (UN DESA)."
                ],
                "mainsAngle": "Discuss the implications of regional demographic divergence on federal fiscal devolution and upcoming parliamentary delimitation."
            },
            {
                "title": "Dividend, ageing and policy",
                "no": "3.2",
                "stage": "both",
                "url": "https://battleias.com/notes/upsc/indian-society/population-and-associated-issues-dividend-ageing-and-policy/",
                "highYieldPoints": [
                    "Median age ~28 years; demographic dividend window open until ~2047.",
                    "Silver economy: elderly population (60+) to reach ~20% by 2050 (UNFPA India Ageing Report).",
                    "SAGE portal, SACRED portal, and Maintenance and Welfare of Parents Act 2007."
                ],
                "prelimsTraps": [
                    "Maintenance tribunals under the 2007 Act can order children/relatives to pay monthly maintenance allowance.",
                    "Demographic dividend converts to economic growth only with quality skilling and healthcare."
                ],
                "mainsAngle": "What structural policy changes are required to convert India's demographic dividend into productivity while preparing for a senior-heavy society?"
            },
            {
                "title": "Migration: internal and international",
                "no": "3.3",
                "stage": "both",
                "url": "https://battleias.com/notes/upsc/indian-society/population-and-associated-issues-migration-internal-and-international/",
                "highYieldPoints": [
                    "45.6 crore internal migrants (Census 2011); marriage chief reason for females, economic livelihood for males.",
                    "One Nation One Ration Card (ONORC) ensuring portable food security.",
                    "Global remittances: India received over $125 billion (World Bank Migration and Development Brief)."
                ],
                "prelimsTraps": [
                    "Articles 19(1)(d) and 19(1)(e) guarantee freedom of movement and residence across India, subject to reasonable restrictions.",
                    "e-Shram portal maps unorganized and migrant workers for welfare delivery."
                ],
                "mainsAngle": "Examine the social security and housing vulnerabilities of circular migrant workers in Indian metropolitan agglomerations."
            },
            {
                "title": "Caste enumeration and Census 2027",
                "no": "3.4",
                "stage": "both",
                "url": "https://battleias.com/notes/upsc/indian-society/caste-enumeration-and-census-2027/",
                "highYieldPoints": [
                    "Last caste census was conducted in 1931 under British rule.",
                    "Socio-Economic and Caste Census (SECC) 2011; Bihar Caste Survey 2023.",
                    "Debate on 50% reservation ceiling (Indra Sawhney 1992) and sub-categorization of OBCs (Justice Rohini Commission)."
                ],
                "prelimsTraps": [
                    "Decennial Census is conducted under the Census Act 1948 by Registrar General & Census Commissioner under Ministry of Home Affairs.",
                    "SECC 2011 was not conducted under Census Act 1948."
                ],
                "mainsAngle": "Evaluate the administrative, social justice, and constitutional arguments regarding caste enumeration in the national Census."
            }
        ]
    },
    {
        "title": "Poverty & Developmental Issues",
        "summary": "Multidimensional poverty, inequality, pandemic exclusion, and Aspirational Districts Programme.",
        "color": "#059669",
        "topics": [
            { "title": "Concepts and measurement", "no": "4.1", "stage": "both", "url": "https://battleias.com/notes/upsc/indian-society/poverty-and-developmental-issues-concepts-and-measurement/" },
            { "title": "Inequality, COVID-19 and exclusion", "no": "4.2", "stage": "both", "url": "https://battleias.com/notes/upsc/indian-society/poverty-and-developmental-issues-inequality-covid-19-and-exclusion/" },
            { "title": "Regional disparity and Aspirational Districts", "no": "4.3", "stage": "both", "url": "https://battleias.com/notes/upsc/indian-society/poverty-and-developmental-issues-regional-disparity-and-aspirational/" }
        ]
    },
    {
        "title": "Urbanisation, Problems & Remedies",
        "summary": "Census towns, slums, urban floods, IT hubs, smart cities, and municipal governance.",
        "color": "#0891B2",
        "topics": [
            { "title": "Trends and social problems", "no": "5.1", "stage": "both", "url": "https://battleias.com/notes/upsc/indian-society/trends-and-social-problems/" },
            { "title": "Floods, IT hubs and transport", "no": "5.2", "stage": "both", "url": "https://battleias.com/notes/upsc/indian-society/urbanisation-problems-and-remedies-floods-it-hubs-and-transport/" },
            { "title": "Smart cities and governance", "no": "5.3", "stage": "both", "url": "https://battleias.com/notes/upsc/indian-society/urbanisation-problems-and-remedies-smart-cities-and-governance/" }
        ]
    },
    {
        "title": "Effects of Globalisation on Indian Society",
        "summary": "Cultural hybridity, glocalisation, changes in youth culture, family bonds, and the rural economy.",
        "color": "#9333EA",
        "topics": [
            { "title": "Culture and consumption", "no": "6.1", "stage": "both", "url": "https://battleias.com/notes/upsc/indian-society/effects-of-globalisation-on-indian-society-culture-and-consumption/" },
            { "title": "Family, youth, women and the elderly", "no": "6.2", "stage": "both", "url": "https://battleias.com/notes/upsc/indian-society/effects-of-globalisation-on-indian-society-family-youth-women/" },
            { "title": "Globalisation and the rural economy", "no": "6.3", "stage": "both", "url": "https://battleias.com/notes/upsc/indian-society/globalisation-and-the-rural-economy/" }
        ]
    },
    {
        "title": "Social Empowerment",
        "summary": "Affirmative action for SCs, STs, OBCs, minorities, transgender rights, and disability empowerment.",
        "color": "#2563EB",
        "topics": [
            { "title": "Meaning and Scheduled Castes", "no": "7.1", "stage": "both", "url": "https://battleias.com/notes/upsc/indian-society/social-empowerment-meaning-and-scheduled-castes/" },
            { "title": "STs, backward classes and minorities", "no": "7.2", "stage": "both", "url": "https://battleias.com/notes/upsc/indian-society/social-empowerment-sts-backward-classes-and-minorities/" },
            { "title": "Disability, transgender rights and review", "no": "7.3", "stage": "both", "url": "https://battleias.com/notes/upsc/indian-society/social-empowerment-disability-transgender-rights-and-review/" }
        ]
    },
    {
        "title": "Communalism, Regionalism & Secularism",
        "summary": "Roots of communalism, Indian secularism model, sons-of-the-soil politics, and unity in diversity.",
        "color": "#DC2626",
        "topics": [
            { "title": "Communalism and secularism", "no": "8.1", "stage": "both", "url": "https://battleias.com/notes/upsc/indian-society/communalism-and-secularism/" },
            { "title": "Regionalism and sons-of-the-soil politics", "no": "8.2", "stage": "both", "url": "https://battleias.com/notes/upsc/indian-society/regionalism-and-sons-of-the-soil-politics/" },
            { "title": "Unity in diversity and remedies", "no": "8.3", "stage": "both", "url": "https://battleias.com/notes/upsc/indian-society/communalism-regionalism-and-secularism-unity-in-diversity-and-remedies/" },
            { "title": "Caste and religion in Indian politics", "no": "8.4", "stage": "both", "url": "https://battleias.com/notes/upsc/indian-society/caste-and-religion-in-politics/" }
        ]
    }
]

# Generate replacement snippet
geo_ts = f"""  {{
    id: 'geography',
    paperId: 'gs1',
    paperLabel: 'GS Paper I',
    title: 'Geography',
    description: 'Land, climate, rivers, resources and where India’s people live.',
    chapterCount: 10,
    topicCount: 39,
    diagramCount: 8,
    theme: {{
      bgFrom: '#1B3D5C',
      bgVia: '#2B679B',
      bgTo: '#62A1C7',
      accent: '#9ED2EF',
      motifColor: '#DDF0FA',
    }},
    chapters: buildChapters('geography', {json.dumps(geography_chapters, indent=6)}),
  }},
  {{
    id: 'indian-society',
    paperId: 'gs1',
    paperLabel: 'GS Paper I',
    title: 'Indian Society',
    description: 'Diversity, family, caste, women, cities and social change.',
    chapterCount: 8,
    topicCount: 26,
    theme: {{
      bgFrom: '#244A47',
      bgVia: '#38726C',
      bgTo: '#6EA89F',
      accent: '#A9DDD4',
      motifColor: '#DDF4EF',
    }},
    chapters: buildChapters('indian-society', {json.dumps(society_chapters, indent=6)}),
  }},"""

with open('src/data/subjects.ts', 'r', encoding='utf-8') as f:
    orig = f.read()

# find where { id: 'geography' starts and where indian-society ends
start_marker = "id: 'geography',"
end_marker = "id: 'indian-polity',"

start_pos = orig.find(start_marker)
# find the '{' right before it
brace_pos = orig.rfind('{', 0, start_pos)
end_pos = orig.find(end_marker)
# find the '{' right before indian-polity
polity_brace = orig.rfind('{', 0, end_pos)

new_content = orig[:brace_pos] + geo_ts + "\n\n  // ================= GS PAPER II (3) =================\n  " + orig[polity_brace:]

with open('src/data/subjects.ts', 'w', encoding='utf-8') as f:
    f.write(new_content)

print('Updated Geography and Indian Society successfully!')
