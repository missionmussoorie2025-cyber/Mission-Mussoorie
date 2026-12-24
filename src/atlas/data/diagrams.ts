export interface DiagramTakeaway {
  label: string;
  detail: string;
}

export interface DiagramPlateMeta {
  id: string;
  number: string;
  shortTitle: string;
  title: string;
  subtitle: string;
  syllabusTag: string;
  pyqTag: string;
  takeaways: [DiagramTakeaway, DiagramTakeaway, DiagramTakeaway];
}

export const SOFT_PALETTE = {
  paper: '#FAF7F0',
  panel: '#F5F2EA',
  panelBlue: '#F3F8FC',
  panelGreen: '#F3F9F5',
  panelAmber: '#FDF9EE',
  panelLavender: '#F6F4FB',
  panelRose: '#FCF4F4',
  border: '#D6CFC0',
  hairline: '#CBD5E1',
  ink: '#1E293B',
  inkSoft: '#475569',
  inkMuted: '#64748B',

  skyFill: '#E1EFFA',
  skyMid: '#B6D6EF',
  skyStroke: '#2B679B',
  skyText: '#1C476D',

  sageFill: '#E2F1E7',
  sageMid: '#B7DBC3',
  sageStroke: '#34734E',
  sageText: '#204A31',

  amberFill: '#FDECC8',
  amberMid: '#F4CE85',
  amberStroke: '#B4691E',
  amberText: '#78400D',

  coralFill: '#FBE5E3',
  coralMid: '#EEBFBC',
  coralStroke: '#A84441',
  coralText: '#732826',

  lavenderFill: '#ECE8F8',
  lavenderMid: '#CEC4EC',
  lavenderStroke: '#615091',
  lavenderText: '#403266',

  sandFill: '#F3ECE0',
  sandMid: '#DCD0BB',
  sandStroke: '#7B6648',
  sandText: '#4B3C28',

  nightFill: '#DCE3EE',
  nightMid: '#94A3B8',
  nightStroke: '#334155',
} as const;

export const PEN_PALETTE = {
  paper: '#FCFBF7',
  paperWarm: '#FAF7EE',
  paperRule: '#E5DEC9',
  ink: '#1E293B',
  inkSoft: '#334155',
  inkMuted: '#64748B',

  blue: '#1D4ED8',
  blueDark: '#1E3A8A',
  blueFill: '#DBEAFE',
  blueShade: '#93C5FD',

  red: '#DC2626',
  redDark: '#991B1B',
  redFill: '#FEE2E2',
  redShade: '#FCA5A5',

  green: '#15803D',
  greenDark: '#166534',
  greenFill: '#DCFCE7',
  greenShade: '#86EFAC',

  amber: '#D97706',
  amberDark: '#92400E',
  amberFill: '#FEF3C7',
  amberShade: '#FDE047',

  brown: '#7C4A2D',
  brownFill: '#F5E6D3',
  brownShade: '#D6B48F',

  purple: '#6D28D9',
  purpleDark: '#4C1D95',
  purpleFill: '#EDE9FE',
  purpleShade: '#C4B5FD',

  teal: '#0F766E',
  tealFill: '#CCFBF1',
  tealShade: '#5EEAD4',
} as const;

export const DIAGRAM_PLATES: DiagramPlateMeta[] = [
  {
    id: 'solar-system',
    number: '01',
    shortTitle: 'Solar System & Small Bodies',
    title: 'The Earth in the Solar System, Asteroid Belt & Comets',
    subtitle:
      'Orbital architecture comparing dense rocky inner planets, outer gas/ice giants, Goldilocks distance, and comet anatomy.',
    syllabusTag: 'GS-I · Physical Geography 1.1',
    pyqTag: 'UPSC Prelims 2011 Q86 · Mains 2024 GS3 Q16',
    takeaways: [
      {
        label: 'Goldilocks Zone',
        detail: '~150M km from Sun (~8+ min light travel) sustains liquid surface water.',
      },
      {
        label: 'Inner vs. Outer Planets',
        detail: '4 dense rocky terrestrial planets vs. 4 low-density Jovian gas/ice giants.',
      },
      {
        label: 'Asteroids vs. Comets',
        detail: 'Rocky asteroids orbit Mars–Jupiter; icy comets form glowing tails near Sun.',
      },
    ],
  },
  {
    id: 'geoid-shape',
    number: '02',
    shortTitle: 'Geoid Shape & Proofs',
    title: 'Shape & Size of the Earth: Oblate Geoid & Spherical Proofs',
    subtitle:
      'Rotational centrifugal bulging along the Equator versus polar flattening, plus empirical proofs of Earth’s curvature.',
    syllabusTag: 'GS-I · Physical Geography 1.1',
    pyqTag: 'NCERT Class VI · Geodesy Basics',
    takeaways: [
      {
        label: 'Equatorial Bulge',
        detail: 'Equatorial diameter (~12,756 km) exceeds polar diameter by ~43 km.',
      },
      {
        label: 'Centrifugal Driver',
        detail: 'Equator spins fastest (~1,670 km/h), pushing mass outward; zero at Poles.',
      },
      {
        label: 'Curvature Proofs',
        detail: 'Hull-first ship disappearance, round shadow on Moon, orbital photography.',
      },
    ],
  },
  {
    id: 'rotation-sidereal',
    number: '03',
    shortTitle: 'Rotation & Sidereal vs. Solar Day',
    title: 'Earth’s Rotation, Circle of Illumination & Sidereal vs. Solar Day',
    subtitle:
      'West-to-East axial spin, longitude time mapping (15° = 1 h), and the ~4-minute gap between sidereal and solar days.',
    syllabusTag: 'GS-I · Physical Geography 1.1',
    pyqTag: 'Time Zones · Rotational Momentum',
    takeaways: [
      {
        label: 'West-to-East Spin',
        detail: '360° in 24 h (15° = 1 h; 1° = 4 min); Sun appears to rise in the East.',
      },
      {
        label: 'Sidereal vs. Solar Day',
        detail: '23 h 56 m vs. 24 h 00 m: Earth moves ~1° in orbit, requiring +4 min turn.',
      },
      {
        label: 'Day-Length Drift',
        detail: 'Lunar tidal friction (+2 ms/century) and polar ice melt slightly slow spin.',
      },
    ],
  },
  {
    id: 'coriolis-winds',
    number: '04',
    shortTitle: 'Coriolis Force & Deflection',
    title: 'Effects of Rotation: Coriolis Force, Winds, Cyclones & Tides',
    subtitle:
      'Hemispheric deflection of moving air and ocean currents, velocity dependence, equatorial absence, and tidal bulges.',
    syllabusTag: 'GS-I · Climatology & Oceanography',
    pyqTag: 'UPSC Prelims 2024 Q14',
    takeaways: [
      {
        label: 'Hemispheric Rule',
        detail: 'Deflects moving fluids to the Right in North and Left in South.',
      },
      {
        label: 'Latitude & Speed Law',
        detail: 'Zero at Equator (no cyclones at 0°), max at Poles; rises with wind velocity.',
      },
      {
        label: 'Ocean & Tidal Coupling',
        detail: 'Shapes subtropical ocean gyres and drives twice-daily coastal high tides.',
      },
    ],
  },
  {
    id: 'orbit-perihelion',
    number: '05',
    shortTitle: 'Orbit, Perihelion & Aphelion',
    title: 'Revolution of the Earth: Elliptical Orbit, Perihelion & Leap Year',
    subtitle:
      'Annual orbital path at ~30 km/s showing closest (Jan 3) and farthest (July 4) positions—and why distance does not drive seasons.',
    syllabusTag: 'GS-I · Physical Geography 1.1',
    pyqTag: 'Prelims Trap · Orbital Mechanics',
    takeaways: [
      {
        label: 'Perihelion (~3 Jan)',
        detail: 'Closest approach (~147M km) occurs during Northern Hemisphere winter.',
      },
      {
        label: 'Aphelion (~4 July)',
        detail: 'Farthest point (~152M km) occurs during Northern Hemisphere summer.',
      },
      {
        label: '365¼-Day Leap Cycle',
        detail: 'Extra ¼ day per year accumulates to +1 calendar day on 29 February every 4 yrs.',
      },
    ],
  },
  {
    id: 'tilt-seasons',
    number: '06',
    shortTitle: 'Axial Tilt, Solstices & Equinoxes',
    title: '23.5° Axial Tilt, Axis Parallelism & Cycle of the Four Seasons',
    subtitle:
      'Heliocentric view across March 21, June 21, September 23, and December 22 showing overhead solar migration between Tropics.',
    syllabusTag: 'GS-I · Physical Geography 1.1',
    pyqTag: 'Indian Monsoon · Tropic of Cancer (8 States)',
    takeaways: [
      {
        label: 'Fixed Axial Tilt',
        detail: '23.5° from vertical (66.5° from orbit plane), pointing steadily toward Polaris.',
      },
      {
        label: 'Equinoxes (21 Mar / 23 Sep)',
        detail: 'Sun overhead at Equator (0°); ~12 h day and ~12 h night globally.',
      },
      {
        label: 'Solstices (21 Jun / 22 Dec)',
        detail: 'Sun overhead at 23.5°N (8 Indian states) in June and 23.5°S in December.',
      },
    ],
  },
  {
    id: 'day-length',
    number: '07',
    shortTitle: 'Day Length, Midnight Sun & Twilight',
    title: 'Latitudinal Daylight Gradient, Midnight Sun & Polar Twilight',
    subtitle:
      'Solstice illumination geometry from 90°S to 90°N, polar 6-month cycles, and why high latitudes experience longer twilight.',
    syllabusTag: 'GS-I · Physical Geography 1.1',
    pyqTag: 'UPSC Prelims 2024 Q15',
    takeaways: [
      {
        label: '21 June Daylight Rule',
        detail: 'Every latitude North of Equator receives >12 h sunlight (Cancer & Arctic Circle).',
      },
      {
        label: 'Midnight Sun (66.5°N)',
        detail: 'Arctic Circle = 90° − 23.5° tilt; continuous 24 h daylight around June 21.',
      },
      {
        label: 'Twilight Duration',
        detail: 'Low-angle Sun path near Poles prolongs dawn and dusk twilight transitions.',
      },
    ],
  },
  {
    id: 'moon-eclipses',
    number: '08',
    shortTitle: 'Moon, Eclipses, Optics & Surface Forces',
    title: 'Lunar Orbit, Solar/Lunar Eclipses, Optical Illusions & Earth Drivers',
    subtitle:
      '5° lunar orbital tilt preventing monthly eclipses, syzygy alignments, atmospheric optics, and 6 dynamic surface forces.',
    syllabusTag: 'GS-I · Astronomy & Geomorphology',
    pyqTag: 'UPSC Prelims 2013 Q89 & Q18',
    takeaways: [
      {
        label: '5° Tilt & Syzygy',
        detail: '27.3 d sidereal / 29.5 d phases; Solar (New Moon) & Lunar (Full Moon) eclipses.',
      },
      {
        label: 'Optical Illusions (Q89)',
        detail: 'Sun size at dusk, red color at dawn & twinkling stars are atmospheric optics.',
      },
      {
        label: '6 Dynamic Drivers (Q18)',
        detail: 'EM radiation, geothermal heat, gravity, plates, rotation & revolution all act.',
      },
    ],
  },
];
