// Authentic Comprehensive Study Guide for UPSC CSE: Geography Topic 1.1
// "Fundamentals of Geography: The Earth and its motions"

export interface ChapterPyq {
  examYear: string;
  questionNumber: string;
  question: string;
  options?: string[];
  answer: string;
  explanation: string;
}

import { AncientDiagramId } from './ancientHistory/diagramIds';
import { MedievalDiagramId } from './medievalHistory/diagramIds';
import { ModernDiagramId } from './modernHistory/diagramIds';
import { ArtCultureDiagramId } from './artCulture/diagramIds';

export type GeoDiagramId =
  | 'equinox-solstice-dates'
  | 'spin-orbit-changes'
  | 'lat-long'
  | 'time-formula'
  | 'india-location-ist'
  | 'map-scales-projections'
  | 'rs-flow'
  | 'passive-active-resolutions'
  | 'rs-gis-gnss'
  | 'gnss-navic-gagan'
  | 'seismic-shadow-zones'
  | 'earth-interior-layers'
  | 'continental-drift-spreading'
  | 'plate-boundaries'
  | 'hotspots-indian-plate'
  | 'volcano-types'
  | 'intrusive-volcanic-india'
  | 'world-volcano-quake-belts'
  | 'mountain-types'
  | 'rock-cycle'
  | 'weathering-porosity'
  | 'erosion-agents'
  | 'glaciers-mass-movement'
  | 'desert-aeolian-landforms'
  | 'coastal-wave-landforms'
  | 'karst-groundwater-landforms';

export type CustomDiagramId =
  | GeoDiagramId
  | AncientDiagramId
  | MedievalDiagramId
  | ModernDiagramId
  | ArtCultureDiagramId;

export interface ChapterSection {
  id: string;
  title: string;
  quickAnswer: string;
  paragraphs: string[];
  bulletPoints?: string[];
  subheadings?: Array<{
    title: string;
    paragraphs: string[];
    bulletPoints?: string[];
  }>;
  table?: {
    caption?: string;
    headers: string[];
    rows: string[][];
  };
  pyq?: ChapterPyq;
  pyqs?: ChapterPyq[];
  diagramPlateIndex?: number;
  diagramTitle?: string;
  customDiagramId?: CustomDiagramId;
  diagramCaption?: string;
}

export interface PracticeMcq {
  id: string;
  qtext: string;
  options: Array<{ key: string; text: string }>;
  ans: string;
  explanation: string;
}

export interface Flashcard {
  id: string;
  front: string;
  back: string;
}

export interface FullChapterData {
  topicNo: string;
  topicTitle: string;
  chapterNo: number;
  chapterTitle: string;
  subjectTitle: string;
  stage: string;
  diagramCountLabel?: string;
  summary: string;
  keyPoints: string[];
  prelimsBox: {
    title: string;
    items: string[];
  };
  sections: ChapterSection[];
  examTips: {
    mainsTitle?: string;
    mainsAngle: string;
    mainsHighlights?: Array<{ label: string; text: string }>;
    connectTheDots: string[];
    commonMixups: string[];
  };
  faqs: Array<{ question: string; answer: string }>;
  mcqs: PracticeMcq[];
  mainsQuestion: {
    question: string;
    wordCount: number;
    framework: {
      intro: string;
      dimensions: Array<{ heading: string; points: string[] }>;
      diagramsToDraw: string[];
      conclusion: string;
    };
  };
  flashcards: Flashcard[];
}

export const EARTH_MOTIONS_CHAPTER: FullChapterData = {
  topicNo: "1.1",
  topicTitle: "The Earth in the solar system, shape, rotation, revolution, seasons",
  chapterNo: 1,
  chapterTitle: "Fundamentals of Geography",
  subjectTitle: "Geography",
  stage: "Prelims + Mains",
  diagramCountLabel: "10 Visual Plates & Pen Diagrams",
  summary: "The Earth spins and moves around the Sun at the same time, and these two motions shape our days, nights and seasons. This comprehensive master chapter integrates complete text notes with 10 pen-style visual diagrams & landscape plates, Prelims traps, authentic UPSC PYQs, interactive practice MCQs, and flashcards.",
  keyPoints: [
    "The Earth has two main motions: rotation on its axis (diurnal cycle) and revolution around the Sun (annual cycle).",
    "Rotation takes about 24 hours (23h 56m 4s sidereal day) and causes day and night. It also bends winds and ocean currents via the Coriolis force (Ferrel's Law).",
    "Revolution takes about 365¼ days along an elliptical orbit. The extra quarter day accumulates into a leap year every four years.",
    "The Earth's axis is tilted at 23.5° to the perpendicular of its orbital plane (66.5° to the plane itself). This tilt, together with parallelism of the axis and revolution, causes seasons.",
    "The Earth is closest to the Sun (perihelion ~147.1M km) around 3 January and farthest (aphelion ~152.1M km) around 4 July."
  ],
  prelimsBox: {
    title: "Prelims Box: High-Yield Facts & Direct Traps",
    items: [
      "On 21 June (Summer Solstice), all places north of the Equator (e.g. Tropic of Cancer, Arctic Circle) experience more than 12 hours of sunlight. The Arctic Circle has 24 hours of continuous daylight.",
      "The Equator receives approximately 12 hours of daylight throughout the entire year because the circle of illumination always bisects the Equator precisely.",
      "The Coriolis force increases with wind speed and latitude. It is maximum at the poles and zero at the Equator.",
      "Dynamic changes on Earth's surface are driven by all six forces (UPSC 2013 Prelims): electromagnetic radiation, geothermal energy, gravitational force, plate movements, rotation of the Earth, and revolution of the Earth.",
      "Comets have glowing tails directed away from the Sun due to solar wind radiation pressure; asteroids are rocky/metallic bodies found mostly between Mars and Jupiter.",
      "The Earth is nearest the Sun in January (147 million km), which coincides with the Northern Hemisphere winter—proving distance to the Sun does NOT dictate the seasons."
    ]
  },
  sections: [
    {
      id: "sec-solar-system",
      title: "1. The Earth in the solar system",
      quickAnswer: "The Earth is the third planet from the Sun and the fifth largest. It is the only known planet with liquid water on its surface and life.",
      paragraphs: [
        "The solar system formed about 4.6 billion years ago from a dense cloud of interstellar gas and dust. It has eight planets. Mercury, Venus, Earth and Mars are rocky inner planets (terrestrial planets), characterized by high density, metallic cores, and solid rocky crusts.",
        "Jupiter, Saturn, Uranus and Neptune are outer planets (Jovian planets or gas and ice giants), composed mostly of hydrogen, helium, ammonia, and methane, with lower densities and extensive ring and satellite systems.",
        "Between Mars and Jupiter lies the asteroid belt, containing rocky fragments left over from the early solar system. Further out, beyond Neptune, lies the Kuiper belt and the spherical Oort cloud, the primary reservoirs of comets.",
        "Venus rotates from east to west (retrograde rotation), unlike most planets which rotate west to east, and takes 243 Earth days to rotate on its axis—longer than its 225-day year. Earth has one natural satellite, the Moon, which tidally stabilizes Earth's axial tilt."
      ],
      bulletPoints: [
        "Inner Rocky Planets: Mercury, Venus, Earth, Mars (high density, silicates, metallic cores).",
        "Outer Giant Planets: Jupiter, Saturn, Uranus, Neptune (low density, thick gaseous atmospheres).",
        "Asteroid Belt: Between Mars (~1.5 AU) and Jupiter (~5.2 AU).",
        "Comets vs Asteroids: Comets are icy bodies from the Kuiper belt/Oort cloud that develop bright comas and tails when approaching the Sun."
      ],
      pyq: {
        examYear: "UPSC Prelims 2011",
        questionNumber: "Q86",
        question: "What is the difference between asteroids and comets?\n1. Asteroids are small rocky planetoids, while comets are formed of frozen gases held together by rocky and metallic material.\n2. Asteroids are found mostly between the orbits of Jupiter and Mars, while comets are found mostly between Venus and Mercury.\n3. Comets show a perceptible glowing tail, while asteroids do not.\nWhich of the statements given above is/are correct?",
        options: ["1 and 2 only", "1 and 3 only", "3 only", "1, 2 and 3"],
        answer: "b",
        explanation: "Statement 1 is correct (asteroids are rocky; comets are dirty snowballs of ices and dust). Statement 2 is incorrect because comets originate far beyond Neptune in the Kuiper Belt and Oort Cloud, not between Venus and Mercury. Statement 3 is correct (comet tails form as solar radiation sublimates ices into glowing gas). Thus (b) is correct."
      },
      diagramPlateIndex: 0,
      diagramTitle: "Plate 01: Solar System & Planetary Dynamics"
    },
    {
      id: "sec-shape-size",
      title: "2. Shape and size of the Earth",
      quickAnswer: "The Earth is not a perfect sphere. It is slightly flat at the poles and bulges at the equator. Its exact shape is called an oblate spheroid or geoid.",
      paragraphs: [
        "Because the Earth rotates rapidly on its axis, centrifugal force is highest at the Equator where linear velocity reaches ~1,670 km/h, while dropping to zero at the geographic poles. This outward inertia pulls the equatorial region outward into a bulge.",
        "The Earth's equatorial radius is approximately 6,378 km, while its polar radius is 6,357 km. The difference of about 21 km (or ~43 km in diameter) means the true geometric shape is an oblate spheroid.",
        "The true physical figure, taking into account irregular gravitational anomalies and ocean surface topography, is called the 'geoid' (literally 'Earth-shaped'). The geoid surface corresponds to mean sea level extended continuously across continents.",
        "Because of this bulge, a person weighs slightly more at the poles than at the Equator, since gravity varies inversely with the square of the distance from the Earth's center of mass (g = GM/r²)."
      ],
      bulletPoints: [
        "Equatorial Radius: 6,378 km | Polar Radius: 6,357 km (difference = 21 km).",
        "Equatorial Circumference: ~40,075 km | Meridional Circumference: ~40,008 km.",
        "Centrifugal Acceleration at Equator: a_c = ω² R ≈ 0.034 m/s² reducing effective gravity.",
        "Geoid Undulations: Range from -106 m (Indian Ocean Geoid Low south of Sri Lanka) to +85 m."
      ],
      diagramPlateIndex: 1,
      diagramTitle: "Plate 02: Oblate Geoid & Earth Dimensions"
    },
    {
      id: "sec-rotation",
      title: "3. Rotation of the Earth",
      quickAnswer: "Rotation is the Earth spinning on its axis from west to east. One complete turn takes 23 hours, 56 minutes and 4 seconds (sidereal day) and 24 hours (mean solar day).",
      paragraphs: [
        "The Earth rotates counter-clockwise when viewed from above the North Pole (West to East). Because of this eastward rotation, celestial bodies (Sun, Moon, stars) appear to rise in the east and set in the west.",
        "Linear velocity of rotation depends on latitude. At the Equator (0°), the velocity is maximum at ~1,670 km/h (464 m/s). At latitude 60°, velocity drops by half to ~835 km/h (since cos 60° = 0.5), and reaches exactly zero at the geographic poles.",
        "The Solar Day vs Sidereal Day: A sidereal day is the time Earth takes to complete one rotation relative to distant background stars (23h 56m 4.09s). During this rotation, Earth has also advanced ~1° along its orbit around the Sun. To bring the Sun back overhead to the same meridian, Earth must rotate an extra ~1° (taking approximately 3 minutes and 56 seconds). This creates the standard 24-hour Solar Day.",
        "The Circle of Illumination is the great circle boundary that divides the daylight hemisphere from the nighttime hemisphere. Because Earth is spherical, exactly 50% of the globe is illuminated at any given moment (excluding slight atmospheric refraction)."
      ],
      bulletPoints: [
        "Rotation Direction: West to East (counter-clockwise viewed from Polaris).",
        "Linear Velocity: V = 1670 × cos(φ) km/h.",
        "Solar Day (24h) = Sidereal Day (23h 56m 4s) + ~4 minutes orbital compensation.",
        "Circle of Illumination: Cuts the Equator in half every single day of the year."
      ],
      diagramPlateIndex: 2,
      diagramTitle: "Plate 03: Earth Rotation & Diurnal Cycle"
    },
    {
      id: "sec-coriolis",
      title: "4. Effects of rotation: day, night and the Coriolis force",
      quickAnswer: "Rotation causes day and night, the daily temperature cycle, tidal cycles, and the Coriolis force which deflects all moving fluids across Earth's surface.",
      paragraphs: [
        "Ferrel's Law states that any moving body (air masses, ocean currents, long-range projectiles) in the Northern Hemisphere is deflected to its right, and in the Southern Hemisphere to its left, relative to its path of motion.",
        "The Coriolis acceleration is expressed mathematically as a_cor = 2Ωv sin φ, where Ω is Earth's angular velocity (7.292 × 10⁻⁵ rad/s), v is velocity of the moving object, and φ is the latitude.",
        "Key Characteristics of Coriolis Force: (1) It is zero at the Equator (sin 0° = 0), which is why tropical cyclones cannot form within 0°–5° of the Equator. (2) It reaches its maximum at the geographic poles (sin 90° = 1). (3) It acts perpendicular to the direction of velocity, altering only direction, never speed.",
        "Influence on Weather: Coriolis force balances pressure gradient forces to create geostrophic winds. In the Northern Hemisphere, winds circulate anticlockwise around low-pressure systems (cyclones) and clockwise around high-pressure systems (anticyclones). In the Southern Hemisphere, the directions are reversed."
      ],
      bulletPoints: [
        "Formula: F_c = 2 m Ω v sin φ.",
        "Northern Hemisphere: Deflected to the RIGHT | Southern Hemisphere: Deflected to the LEFT.",
        "Equator: Zero Coriolis -> No tropical cyclones can develop near the Equator.",
        "Poles: Maximum Coriolis deflection.",
        "Planetary Wind Belts: Produces Northeast and Southeast Trade Winds, Westerlies, and Polar Easterlies."
      ],
      pyq: {
        examYear: "UPSC Prelims 2024",
        questionNumber: "Q14",
        question: "With reference to 'Coriolis force', which of the following statements is/are correct?\n1. It increases with increase in wind velocity.\n2. It is maximum at the poles and is absent at the equator.\nSelect the answer using the code given below:",
        options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
        answer: "c",
        explanation: "Both statements are correct. The Coriolis acceleration equation is 2Ωv sin φ. Therefore, as wind velocity (v) increases, Coriolis force increases proportionally. Furthermore, since sin 0° = 0 and sin 90° = 1, it is absent at the equator and attains maximum value at the poles."
      },
      diagramPlateIndex: 3,
      diagramTitle: "Plate 04: Coriolis Deflection & Ferrel's Law"
    },
    {
      id: "sec-revolution",
      title: "5. Revolution of the Earth and its orbit",
      quickAnswer: "Revolution is the Earth's movement around the Sun in a slightly elliptical orbit. One complete revolution takes 365 days, 5 hours, 48 minutes and 46 seconds (365.2422 days).",
      paragraphs: [
        "The Earth moves along its orbit at an average speed of 29.8 km/s (~107,000 km/h). The orbit is not a circle but an ellipse with a low eccentricity (e = 0.0167), conforming to Kepler's First Law.",
        "Perihelion occurs around January 3 each year, when Earth is closest to the Sun at approximately 147.1 million km. Aphelion occurs around July 4, when Earth is farthest at approximately 152.1 million km.",
        "Distance vs Insolation Trap: Earth receives about 7% more solar radiation at perihelion in January than at aphelion in July. However, January is the peak of winter in the Northern Hemisphere. This proves conclusively that seasons are NOT caused by Earth's varying distance from the Sun.",
        "The Northern Hemisphere winter is slightly milder and shorter (by ~7 days) than the Southern Hemisphere winter because Earth moves faster near perihelion (Kepler's Second Law: sweeping equal areas in equal times)."
      ],
      bulletPoints: [
        "Orbital Period: 365 days 5 hr 48 min 46 sec (~365¼ days).",
        "Average Speed: 29.8 km/s (107,200 km/h).",
        "Perihelion (Jan 3): 147.1 million km (closest).",
        "Aphelion (July 4): 152.1 million km (farthest).",
        "Solar Constant: ~1,361 W/m² (varies by ~7% between perihelion and aphelion)."
      ],
      diagramPlateIndex: 4,
      diagramTitle: "Plate 05: Earth Revolution, Orbit & Aphelion/Perihelion"
    },
    {
      id: "sec-tilt-seasons",
      title: "6. Axial tilt and why seasons happen",
      quickAnswer: "Seasons are caused by the Earth's axial tilt of 23.5° combined with parallelism of the axis and revolution around the Sun.",
      paragraphs: [
        "Earth's rotational axis is tilted at an angle of 23.5° away from the perpendicular to the orbital plane (ecliptic), or 66.5° to the plane itself. Throughout its revolution, the axis maintains 'parallelism of the axis'—always pointing in the exact same direction in interstellar space (toward Polaris, the North Star).",
        "Because of this fixed orientation, for half of the year (March to September), the Northern Hemisphere is tilted toward the Sun and receives direct solar rays, while the Southern Hemisphere is tilted away. For the other half of the year (September to March), the Southern Hemisphere tilts toward the Sun.",
        "Two Main Determinants of Seasonal Heat: (1) Angle of Incidence: Vertical or high-angle rays concentrate solar energy over a smaller surface area with minimal atmospheric absorption. Oblique rays spread the same energy across a larger area and pass through a longer atmospheric column. (2) Duration of Daylight: Longer daylight hours allow greater heat accumulation than nighttime radiation loss."
      ],
      bulletPoints: [
        "Axial Tilt: 23° 26' (~23.5°) from perpendicular; 66.5° from orbital plane.",
        "Parallelism of the Axis: Polarity remains constant toward Polaris throughout orbit.",
        "Direct Rays: High angle of incidence = concentrated heating + shorter atmospheric path.",
        "Oblique Rays: Low angle of incidence = dispersed insolation + greater reflection and scattering."
      ],
      diagramPlateIndex: 5,
      diagramTitle: "Plate 06: 23.5° Axial Tilt, Solstices & Equinoxes"
    },
    {
      id: "sec-equinoxes-solstices",
      title: "7. Equinoxes and solstices",
      quickAnswer: "Equinoxes occur when the Sun is overhead at the Equator (equal day and night). Solstices occur when the Sun reaches its maximum northern or southern declination at the Tropics.",
      paragraphs: [
        "Summer Solstice (21 June): The Northern Hemisphere is tilted at its maximum toward the Sun. The subsolar point lies directly on the Tropic of Cancer (23.5° N). It is the longest day and shortest night of the year in the Northern Hemisphere. Places above the Arctic Circle (66.5° N) experience 24 hours of continuous daylight (Midnight Sun).",
        "Winter Solstice (22 December): The Southern Hemisphere is tilted at its maximum toward the Sun. The subsolar point lies directly on the Tropic of Capricorn (23.5° S). The Northern Hemisphere experiences its shortest day and longest night. Places above the Arctic Circle experience 24 hours of polar night.",
        "Spring (Vernal) Equinox (21 March) & Autumnal Equinox (23 September): Neither hemisphere is tilted toward or away from the Sun. The subsolar point is precisely over the Equator (0°). Every latitude on Earth experiences 12 hours of day and 12 hours of night."
      ],
      table: {
        caption: "Key Solar Cardinal Dates and Planetary Phenomena",
        headers: ["Date", "Event", "Subsolar Point", "Northern Hemisphere", "Southern Hemisphere"],
        rows: [
          ["21 March", "Vernal Equinox", "Equator (0°)", "Equal day/night (12h), Spring begins", "Equal day/night (12h), Autumn begins"],
          ["21 June", "Summer Solstice", "Tropic of Cancer (23.5° N)", "Longest day, shortest night, Summer begins", "Shortest day, longest night, Winter begins"],
          ["23 September", "Autumnal Equinox", "Equator (0°)", "Equal day/night (12h), Autumn begins", "Equal day/night (12h), Spring begins"],
          ["22 December", "Winter Solstice", "Tropic of Capricorn (23.5° S)", "Shortest day, longest night, Winter begins", "Longest day, shortest night, Summer begins"]
        ]
      },
      customDiagramId: "equinox-solstice-dates",
      diagramTitle: "Figure 1.1I: Four Cardinal Solar Dates (Equinoxes & Solstices)",
      diagramCaption: "Subsolar track between Tropics, June 21 daylight >12h north of Equator, and polar day/night.",
      pyq: {
        examYear: "UPSC Prelims 2024",
        questionNumber: "Q15",
        question: "On June 21 every year, which of the following latitude(s) experience(s) a sunlight of more than 12 hours?\n1. Equator\n2. Tropic of Cancer\n3. Tropic of Capricorn\n4. Arctic Circle\nSelect the correct answer using the code given below:",
        options: ["1 and 4", "2 and 3", "3 and 4", "2 and 4"],
        answer: "d",
        explanation: "On June 21 (Summer Solstice), the subsolar point is over the Tropic of Cancer (23.5° N). Every point north of the Equator experiences daylight of more than 12 hours. The Tropic of Cancer receives ~13.5 hours of daylight, and the Arctic Circle receives 24 hours of continuous daylight. The Equator experiences exactly 12 hours, while the Tropic of Capricorn (Southern Hemisphere) experiences less than 12 hours. Thus 2 and 4 (d) is correct."
      }
    },
    {
      id: "sec-day-length",
      title: "8. Day length at different latitudes",
      quickAnswer: "Day length variation increases with distance from the Equator. At the Equator day length is 12 hours all year; at the poles it varies from 24 hours of daylight to 24 hours of darkness.",
      paragraphs: [
        "The Circle of Illumination bisects all latitude parallels unequally, except for the Equator. Because the Equator is always cut into two equal 180° halves, equatorial regions experience approximately 12 hours of day and 12 hours of night throughout all 365 days of the year.",
        "As one moves toward the poles, the seasonal inequality between day and night intensifies. At latitude 45° N, summer days reach ~15.5 hours. At the Arctic Circle (66.5° N), day length reaches 24 hours on June 21. At the North Pole (90° N), the Sun remains above the horizon continuously for six months (from March 21 to September 23).",
        "Civil, Nautical and Astronomical Twilight: Twilight is the period of diffused light before sunrise and after sunset, caused by atmospheric scattering and reflection while the Sun is below the horizon. Twilight lasts much longer at high latitudes because the Sun sets at an oblique angle, taking longer to drop 18° below the horizon, whereas at the Equator the Sun drops almost vertically, causing rapid onset of darkness."
      ],
      bulletPoints: [
        "Equator (0°): Constant 12h daylight year-round.",
        "Tropics (23.5°): ~13.5 hours on summer solstice; ~10.5 hours on winter solstice.",
        "Polar Circles (66.5°): 24h continuous daylight (summer solstice); 24h continuous darkness (winter solstice).",
        "Geographic Poles (90°): 6 months continuous daylight; 6 months continuous night.",
        "Twilight: Briefest at Equator (vertical solar descent); prolonged at high latitudes (oblique path)."
      ],
      diagramPlateIndex: 6,
      diagramTitle: "Plate 07: Latitudinal Insolation & Day-Length Variations"
    },
    {
      id: "sec-moon-eclipses",
      title: "9. The Moon, eclipses and the sky",
      quickAnswer: "The Moon revolves around Earth in 27.3 days (sidereal month) and 29.5 days (synodic month). Eclipses occur during syzygy when Sun, Earth and Moon align in a straight line.",
      paragraphs: [
        "The Moon's orbit is tilted at about 5.14° relative to the ecliptic (Earth's orbital plane). Eclipses can only occur when the Moon crosses the ecliptic plane at one of two intersection points called nodes during Syzygy (linear alignment of the three bodies).",
        "Solar Eclipse: Occurs during a New Moon when the Moon passes directly between the Sun and Earth, casting its shadow upon Earth's surface. Observers within the narrow dark central shadow (umbra) witness a Total Solar Eclipse; observers in the outer shadow (penumbra) witness a Partial Solar Eclipse. If the Moon is near apogee (farthest from Earth), the umbra does not reach Earth, producing an Annular Eclipse ('ring of fire').",
        "Lunar Eclipse: Occurs during a Full Moon when Earth passes directly between the Sun and Moon, casting Earth's shadow onto the Moon. Earth's shadow is much larger than the Moon, allowing total lunar eclipses to last up to 1 hour and 40 minutes and be visible from the entire night hemisphere. Rayleigh scattering of sunlight through Earth's atmosphere filters blue light and bends red rays into the shadow, making the eclipsed Moon appear copper-red ('Blood Moon').",
        "Tides: Tidal forces are caused by differential gravitational pull of the Moon and Sun. During Syzygy (New Moon and Full Moon), solar and lunar gravitational pulls combine to produce Spring Tides (highest high tides and lowest low tides). During Quadrature (first and third quarters, when Sun and Moon are at 90°), their pulls partially cancel, causing Neap Tides (minimal tidal range)."
      ],
      bulletPoints: [
        "Orbital Inclination: 5.14° tilt prevents eclipses from happening every single month.",
        "Solar Eclipse: Sun - Moon - Earth alignment at NEW MOON.",
        "Lunar Eclipse: Sun - Earth - Moon alignment at FULL MOON.",
        "Syzygy -> Spring Tides (maximum amplitude: +20% higher than average).",
        "Quadrature (90° angle) -> Neap Tides (minimum amplitude: 20% lower than average)."
      ],
      diagramPlateIndex: 7,
      diagramTitle: "Plate 08: Moon Phases, Lunar & Solar Eclipses & Tides"
    },
    {
      id: "sec-climate-surface",
      title: "10. How the Earth's motions shape its surface and climate",
      quickAnswer: "Earth's motions dictate planetary wind belts, ocean gyres, seasonal monsoons, and weathering rates, working alongside internal tectonic forces to shape the surface.",
      paragraphs: [
        "Unequal latitudinal heating driven by Earth's sphericity and axial tilt creates the global heat engine. Surplus heat in the tropics is transferred toward deficit polar regions through atmospheric circulation cells (Hadley, Ferrel, and Polar cells) and wind-driven ocean currents (gyres).",
        "The seasonal migration of the thermal equator and Inter-Tropical Convergence Zone (ITCZ) northwards in July and southwards in January governs global monsoon regimes, including the critical Indian Summer Monsoon.",
        "Dynamic Surface Changes: In UPSC CSE Prelims 2013 (Q18), UPSC asked which forces bring dynamic changes on the surface of the Earth. All six forces play vital roles: (1) Electromagnetic radiation provides weathering and water cycle energy; (2) Geothermal energy drives endogenic volcanism and mantle convection; (3) Gravitational force causes mass wasting and isostasy; (4) Plate movements build mountains; (5) Rotation generates Coriolis force and diurnal thermal expansion/contraction; (6) Revolution dictates seasonal freeze-thaw and precipitation regimes."
      ],
      customDiagramId: "spin-orbit-changes",
      diagramTitle: "Figure 1.1J: Six Planetary & Orbital Drivers of Surface Change",
      diagramCaption: "How solar radiation, geothermal heat, gravity, plate tectonics, rotation & revolution act together.",
      pyq: {
        examYear: "UPSC Prelims 2013",
        questionNumber: "Q18",
        question: "Consider the following:\n1. Electromagnetic radiation\n2. Geothermal energy\n3. Gravitational force\n4. Plate movements\n5. Rotation of the earth\n6. Revolution of the earth\nWhich of the above are responsible for bringing dynamic changes on the surface of the earth?",
        options: ["1, 2, 3 and 4 only", "1, 3, 5 and 6 only", "2, 4, 5 and 6 only", "1, 2, 3, 4, 5 and 6"],
        answer: "d",
        explanation: "All six factors bring dynamic changes to Earth's surface. Electromagnetic radiation fuels exogenic weathering and precipitation; geothermal energy drives endogenic plate tectonics; gravity powers mass movements and rivers; plate movements build topography; rotation deflects winds and tides; revolution drives cyclic seasonal weathering."
      }
    },
    {
      id: "sec-exam-tips",
      title: "11. Exam tips and common mix-ups",
      quickAnswer: "Master the fundamental physical distinctions: rotation creates day/night and Coriolis; axial tilt + revolution creates seasons.",
      paragraphs: [
        "Common Mix-Up 1: Attributing seasons to the distance between the Earth and the Sun. Perihelion is in January (Northern Hemisphere winter) and Aphelion is in July (Northern Hemisphere summer). Distance has a secondary 7% effect on solar intensity but does NOT cause seasons.",
        "Common Mix-Up 2: Confusing Coriolis deflection direction. Always remember Ferrel's Law: face the direction in which the wind is blowing; deflection is to the RIGHT in the Northern Hemisphere and to the LEFT in the Southern Hemisphere.",
        "Common Mix-Up 3: Day length on equinoxes. While textbooks state 12 hours everywhere, atmospheric refraction and the Sun's angular diameter mean daylight actually exceeds darkness by ~8 to 14 minutes on the true astronomical equinox.",
        "Common Mix-Up 4: Believing the circle of illumination rotates with the Earth. The circle of illumination remains fixed relative to the Sun; the Earth rotates beneath it."
      ],
      bulletPoints: [
        "Rotation -> Diurnal cycle, Coriolis deflection, tidal frequency, local time meridians.",
        "Revolution + Tilt -> Seasonal progression, variable day length, shifting ITCZ and wind belts.",
        "Equator -> Constant 12h daylight, zero Coriolis force, maximal linear speed (1,670 km/h).",
        "Poles -> 6 months day/night, maximum Coriolis force, zero linear speed."
      ]
    },
    {
      id: "sec-faqs",
      title: "12. Earth and its motions: FAQs",
      quickAnswer: "Concise answers to high-frequency conceptual questions for revision.",
      paragraphs: [
        "Q1: What is the rotation of the Earth?\nA: The spinning of the Earth on its axis from west to east. One full turn takes approximately 23 hours 56 minutes (sidereal day) or 24 hours (solar day), producing day and night and generating the Coriolis force.",
        "Q2: What is the revolution of the Earth?\nA: The movement of the Earth around the Sun along an elliptical orbit. One full revolution takes 365.25 days at an average orbital velocity of 29.8 km/s.",
        "Q3: Why do we have seasons?\nA: Seasons are caused by the Earth's 23.5° axial tilt and the parallelism of the axis as Earth revolves around the Sun. This alters the sun's angle of incidence and day length across hemispheres.",
        "Q4: When is the Earth closest to the Sun?\nA: At Perihelion, around January 3 each year, at a distance of ~147.1 million km. It is farthest at Aphelion around July 4 (~152.1 million km).",
        "Q5: What is an equinox?\nA: An equinox occurs twice a year (around March 21 and September 23) when the Sun is directly overhead at the Equator, resulting in approximately equal day and night (12 hours) worldwide."
      ]
    }
  ],
  examTips: {
    mainsAngle: "In GS Paper 1, questions frequently connect physical motions with climatic consequences (e.g. 'How does the axial tilt and revolution of Earth determine global climatic belts and seasonal monsoons?'). Always illustrate answers with clean schematic diagrams: 23.5° tilt with subsolar point, or tri-cellular circulation cells.",
    connectTheDots: [
      "Climatology: Coriolis force dictates geostrophic winds, cyclones, and trade wind belts.",
      "Oceanography: Rotation and Coriolis deflection govern oceanic gyres (clockwise in NH, counter-clockwise in SH) and coastal upwelling.",
      "Biogeography: Seasonal daylight shifts determine photoperiodism, bird migrations, and deciduous leaf shedding.",
      "Astronomy: Tidal friction is gradually slowing Earth's rotation by ~1.7 milliseconds per century."
    ],
    commonMixups: [
      "Perihelion is in January, yet it is winter in the North. Distance does NOT dictate seasons.",
      "Coriolis force alters WIND DIRECTION, never wind speed.",
      "The circle of illumination does not tilt; Earth tilts within its orbit relative to incoming parallel rays."
    ]
  },
  faqs: [
    {
      question: "What is the rotation of the Earth?",
      answer: "The spinning of the Earth on its axis from west to east. One full turn takes about 24 hours and causes day and night, generates the Coriolis force, and establishes local time meridians."
    },
    {
      question: "What is the revolution of the Earth?",
      answer: "The movement of the Earth around the Sun in an elliptical orbit. One trip takes about 365¼ days at an average orbital speed of 29.8 km/s."
    },
    {
      question: "Why do we have seasons on Earth?",
      answer: "Seasons occur because Earth's axis is tilted at 23.5° relative to the perpendicular of its orbital plane. As Earth revolves around the Sun with this fixed tilt, each hemisphere alternately tilts towards and away from the Sun, varying both solar incidence angle and daylight duration."
    },
    {
      question: "When is the Earth closest to the Sun?",
      answer: "Around 3 January each year, a position known as Perihelion (~147.1 million km). Earth is farthest at Aphelion around 4 July (~152.1 million km)."
    },
    {
      question: "What is an equinox?",
      answer: "A date when the Sun is directly overhead at the Equator (around 21 March and 23 September). On these days, the circle of illumination passes directly through both geographic poles, producing approximately 12 hours of day and 12 hours of night at all latitudes."
    }
  ],
  mcqs: [
    {
      id: "bnq-1",
      qtext: "The 'circle of illumination' refers to the",
      options: [
        { key: "A", text: "line dividing the day half of the Earth from the night half" },
        { key: "B", text: "Equator, which divides the Earth into two equal hemispheres" },
        { key: "C", text: "Arctic Circle, beyond which there is continuous daylight in summer" },
        { key: "D", text: "path traced by the Earth as it moves around the Sun" }
      ],
      ans: "A",
      explanation: "Because the Earth is a sphere, only half of it faces the Sun at any time. The boundary between the lit half and the dark half is the circle of illumination. As the Earth rotates, places move across this circle, producing day and night. (NCERT Class VI, Motions of the Earth)."
    },
    {
      id: "bnq-2",
      qtext: "Consider the following statements:\n1. The inner planets, Mercury, Venus, Earth and Mars, are made up mainly of rock and metal and are denser than the outer planets.\n2. The asteroid belt lies between the orbits of Mars and Jupiter.\nWhich of the statements given above is/are correct?",
      options: [
        { key: "A", text: "1 only" },
        { key: "B", text: "2 only" },
        { key: "C", text: "Both 1 and 2" },
        { key: "D", text: "Neither 1 nor 2" }
      ],
      ans: "C",
      explanation: "Both statements are correct. The four inner planets are terrestrial planets formed close to the Sun where volatile gases were blown away by intense solar winds, leaving dense rocky and metallic cores. The asteroid belt is located between the orbits of Mars (~1.5 AU) and Jupiter (~5.2 AU)."
    },
    {
      id: "bnq-3",
      qtext: "Consider the following phenomena:\n1. Occurrence of day and night\n2. Deflection of winds and ocean currents\n3. Change of seasons\n4. Difference in local time between places on different meridians\nHow many of the above are consequences of the Earth's rotation on its axis?",
      options: [
        { key: "A", text: "Only one" },
        { key: "B", text: "Only two" },
        { key: "C", text: "Only three" },
        { key: "D", text: "All four" }
      ],
      ans: "C",
      explanation: "Statements 1, 2, and 4 are direct consequences of rotation on its axis. Statement 3 (change of seasons) is caused by the axial tilt combined with the REVOLUTION of the Earth around the Sun, not rotation alone. Thus only three phenomena (1, 2, 4) are rotational consequences."
    },
    {
      id: "bnq-4",
      qtext: "Consider the following statements:\nStatement-I: The Earth's equatorial diameter is greater than its polar diameter.\nStatement-II: The centrifugal effect of the Earth's rotation is greatest at the Equator.",
      options: [
        { key: "A", text: "Both Statement-I and Statement-II are correct and Statement-II is the correct explanation for Statement-I" },
        { key: "B", text: "Both Statement-I and Statement-II are correct and Statement-II is NOT the correct explanation for Statement-I" },
        { key: "C", text: "Statement-I is correct but Statement-II is incorrect" },
        { key: "D", text: "Statement-I is incorrect but Statement-II is correct" }
      ],
      ans: "A",
      explanation: "Statement-I is correct: the equatorial diameter (~12,756 km) exceeds the polar diameter (~12,714 km) by ~43 km. Statement-II is correct: rotation speed is highest at the equator (~1,670 km/h), generating the maximum centrifugal force which bulges the equator and flattens the poles over geological time. Statement-II is the precise physical cause of Statement-I."
    },
    {
      id: "bnq-5",
      qtext: "Consider the following statements:\n1. The Earth is nearest to the Sun (perihelion) in early January.\n2. The Earth is farthest from the Sun (aphelion) in early July.\n3. The seasons on the Earth are caused mainly by the changing distance between the Earth and the Sun.\nWhich of the statements given above is/are correct?",
      options: [
        { key: "A", text: "1 only" },
        { key: "B", text: "1 and 2 only" },
        { key: "C", text: "2 and 3 only" },
        { key: "D", text: "1, 2 and 3" }
      ],
      ans: "B",
      explanation: "Statements 1 and 2 are correct (Perihelion around Jan 3; Aphelion around July 4). Statement 3 is incorrect: seasons are caused by the 23.5° axial tilt and revolution, not distance. If distance caused seasons, the entire globe would experience summer in January and winter in July, whereas seasons are opposite in the two hemispheres."
    },
    {
      id: "bnq-6",
      qtext: "Consider the following statements about the planet Venus:\n1. It rotates on its axis from east to west, the opposite direction to most planets.\n2. It takes longer to complete one rotation on its axis than to complete one revolution around the Sun.\n3. It has no natural satellite.\nWhich of the statements given above are correct?",
      options: [
        { key: "A", text: "1 and 2 only" },
        { key: "B", text: "2 and 3 only" },
        { key: "C", text: "1 and 3 only" },
        { key: "D", text: "1, 2 and 3" }
      ],
      ans: "D",
      explanation: "All three statements are correct. Venus exhibits retrograde rotation (east to west). Its rotational period is 243 Earth days, which is longer than its orbital revolution period of 225 Earth days. Both Mercury and Venus have zero moons (natural satellites)."
    },
    {
      id: "bnq-7",
      qtext: "Consider the following statements:\n1. Tidal friction caused mainly by the Moon is very gradually lengthening the Earth's day.\n2. When polar ice melts and the water spreads towards the Equator, the Earth's rotation slows slightly, lengthening the day.\nWhich of the statements given above is/are correct?",
      options: [
        { key: "A", text: "1 only" },
        { key: "B", text: "2 only" },
        { key: "C", text: "Both 1 and 2" },
        { key: "D", text: "Neither 1 nor 2" }
      ],
      ans: "C",
      explanation: "Both statements are correct. Statement 1: Tidal drag from lunar and solar gravitational pull dissipates rotational energy, lengthening the day by ~1.7 milliseconds per century. Statement 2: Conservation of angular momentum (L = Iω). When polar ice melts, mass redistributes toward the equator, increasing Earth's moment of inertia (I), which forces angular velocity (ω) to decrease and lengthens the day."
    },
    {
      id: "bnq-8",
      qtext: "The time taken by the Earth to rotate once relative to the distant stars (the sidereal day) is about 4 minutes shorter than the solar day of 24 hours. This is because",
      options: [
        { key: "A", text: "the Earth's axis of rotation is tilted at 23.5° to its orbital plane" },
        { key: "B", text: "the Earth is moving along its orbit around the Sun while it rotates" },
        { key: "C", text: "the Moon's gravitational pull exerts a braking effect on rotation" },
        { key: "D", text: "atmospheric refraction advances sunrise and delays sunset" }
      ],
      ans: "B",
      explanation: "As the Earth completes one 360° rotation relative to the stars (~23 hours 56 minutes), it has also moved approximately 1° forward along its orbit around the Sun. To bring the Sun back directly overhead at the same meridian, Earth must rotate an additional ~1°, which takes ~3 minutes and 56 seconds. Hence the mean solar day is 24 hours."
    }
  ],
  mainsQuestion: {
    question: "Explain the mechanism of rotation and revolution of the Earth and analyze how axial tilt and orbital dynamics govern global climatic zones and seasonal variations. (150 words / 10 marks)",
    wordCount: 150,
    framework: {
      intro: "The Earth exhibits dual synchronized planetary motions—diurnal rotation on its 23.5° tilted axis and annual revolution along an elliptical orbit around the Sun—which together form the physical basis for terrestrial photoperiodism, atmospheric dynamics, and climatic zonation.",
      dimensions: [
        {
          heading: "Rotational Mechanics & Coriolis Dynamics",
          points: [
            "West-to-east spin (24h solar day) generates diurnal thermal cycles.",
            "Differential linear velocity (1670 km/h at equator to 0 km/h at poles) produces the Coriolis force (2Ωv sin φ).",
            "Deflects winds via Ferrel's Law, establishing the tri-cellular circulation (Hadley, Ferrel, Polar cells) and ocean gyres."
          ]
        },
        {
          heading: "Axial Tilt & Seasonal Progression",
          points: [
            "Constant 23.5° obliquity with parallelism of axis shifts the subsolar point between 23.5°N (Cancer) and 23.5°S (Capricorn).",
            "Controls the angle of solar incidence and duration of insolation, alternating summer and winter solstices and spring/autumn equinoxes.",
            "Drives seasonal migration of the thermal equator and ITCZ, triggering monsoonal reversals and shifting pressure belts."
          ]
        }
      ],
      diagramsToDraw: [
        "Schematic of 23.5° axial tilt showing solstices (June 21 & Dec 22) and equinoxes (March 21 & Sept 23).",
        "Circle of illumination intersecting Equator (12h) vs Arctic Circle (24h polar day/night)."
      ],
      conclusion: "Thus, orbital mechanics synthesize endogenic and exogenic planetary processes, dictating agricultural calendars, biogeographical realms, and global atmospheric heat redistribution."
    }
  },
  flashcards: [
    {
      id: "fc-1",
      front: "Why is the Earth's equatorial radius longer than its polar radius?",
      back: "The centrifugal force of Earth's rapid rotation (~1,670 km/h at the Equator) bulges the equatorial crust outward, creating an oblate spheroid with an equatorial radius 21 km greater than its polar radius (6,378 km vs 6,357 km)."
    },
    {
      id: "fc-2",
      front: "Which six forces shape the Earth's surface dynamically (UPSC 2013 Prelims)?",
      back: "All six forces: (1) Electromagnetic radiation, (2) Geothermal energy, (3) Gravitational force, (4) Plate movements, (5) Rotation of the Earth, and (6) Revolution of the Earth."
    },
    {
      id: "fc-3",
      front: "What is the direction and velocity profile of Earth's rotation?",
      back: "Rotates from West to East (counter-clockwise viewed from Polaris). Linear velocity is maximum at the Equator (~1,670 km/h), decreases by cos(φ), and drops to exactly 0 at the geographic poles."
    },
    {
      id: "fc-4",
      front: "When do Perihelion and Aphelion occur and what are their distances?",
      back: "Perihelion (closest: ~147.1 million km) occurs around January 3. Aphelion (farthest: ~152.1 million km) occurs around July 4. Distance variation is ~3% and does NOT cause the seasons."
    },
    {
      id: "fc-5",
      front: "What causes seasonal variation in day length and climate?",
      back: "The 23.5° axial tilt combined with the revolution around the Sun and parallelism of the axis. When a hemisphere tilts towards the Sun, days are longer and solar rays are more direct."
    },
    {
      id: "fc-6",
      front: "Where is the subsolar point (overhead Sun) on June 21 and December 22?",
      back: "June 21 (Summer Solstice): Tropic of Cancer (23.5° N). December 22 (Winter Solstice): Tropic of Capricorn (23.5° S). Equinoxes: Equator (0°)."
    },
    {
      id: "fc-7",
      front: "What is the daylight duration at the Arctic Circle on June 21?",
      back: "24 hours continuous daylight (the Midnight Sun), whereas the Antarctic Circle experiences 24 hours of polar night."
    }
  ]
};
