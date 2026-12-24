import React from 'react';
import indiaMapData from '@svg-maps/india';
import {
  geoAzimuthalEqualArea,
  geoConicEqualArea,
  geoEquirectangular,
  geoGraticule,
  geoMercator,
  geoNaturalEarth1,
  geoOrthographic,
  geoPath,
  GeoPermissibleObjects,
} from 'd3-geo';
import { feature } from 'topojson-client';
import countries110m from 'world-atlas/countries-110m.json';
import land110m from 'world-atlas/land-110m.json';
import { PEN_PALETTE as C } from '../../data/diagrams';

/* ============================================================================
 * 1. OUTSOURCED OFFICIAL INDIA MAP (@svg-maps/india — 0..611.86 × 0..695.70)
 * Includes complete Jammu & Kashmir + Ladakh northern crown, NE states,
 * Lakshadweep & Andaman-Nicobar Islands.
 * ============================================================================ */
export const INDIA_VIEWBOX_W = 611.86;
export const INDIA_VIEWBOX_H = 695.7;

const INDIA_LON_MIN = 68.12;
const INDIA_LON_MAX = 97.42;
const INDIA_LAT_MIN = 6.75;
const INDIA_LAT_MAX = 37.1;

function mercY(latDeg: number): number {
  const rad = (latDeg * Math.PI) / 180;
  return Math.log(Math.tan(Math.PI / 4 + rad / 2));
}

const MERC_TOP = mercY(INDIA_LAT_MAX);
const MERC_BOT = mercY(INDIA_LAT_MIN);

/**
 * Exact Web Mercator projection matching @svg-maps/india (sub-pixel accuracy).
 */
export function projectIndia(lat: number, lon: number): { x: number; y: number } {
  const x = ((lon - INDIA_LON_MIN) / (INDIA_LON_MAX - INDIA_LON_MIN)) * INDIA_VIEWBOX_W;
  const y = ((MERC_TOP - mercY(lat)) / (MERC_TOP - MERC_BOT)) * INDIA_VIEWBOX_H;
  return { x, y };
}

export const INDIA_ANCHORS = {
  indiraCol: projectIndia(37.1, 76.8),
  kanyakumari: projectIndia(8.08, 77.54),
  indiraPoint: projectIndia(6.75, 93.83),
  guharMoti: projectIndia(23.71, 68.12),
  kibithu: projectIndia(28.27, 97.42),
  mirzapur: projectIndia(25.15, 82.57),
  delhi: projectIndia(28.65, 77.21),
  bengaluru: projectIndia(12.97, 77.59),
  portBlair: projectIndia(11.62, 92.73),
  barrenIsland: projectIndia(12.28, 93.86),
  narcondam: projectIndia(13.43, 94.28),
  dhinodhar: projectIndia(23.45, 69.34),
  tosham: projectIndia(28.87, 75.91),
  koyna: projectIndia(17.4, 73.75),
  chilika: projectIndia(19.72, 85.32),
  pulicat: projectIndia(13.56, 80.17),
  vembanad: projectIndia(9.6, 76.42),
  siachen: projectIndia(35.42, 77.11),
  nubra: projectIndia(34.68, 77.56),
  leh: projectIndia(34.15, 77.58),
  gangotri: projectIndia(30.92, 79.08),
  kremLiatPrah: projectIndia(25.32, 92.37),
  mawmluh: projectIndia(25.26, 91.71),
  borra: projectIndia(18.28, 83.04),
  kotumsar: projectIndia(18.87, 81.93),
  sundarbans: projectIndia(21.95, 88.9),
  narmadaMouth: projectIndia(21.65, 72.55),
  thar: projectIndia(26.92, 70.91),
};

interface IndiaSvgMapProps {
  fill?: string;
  stroke?: string;
  strokeWidth?: number;
  stateStroke?: string;
  stateStrokeWidth?: number;
  showStates?: boolean;
  highlightStates?: Record<string, { fill: string; stroke?: string }>;
  strokeDasharray?: string;
  showIstLine?: boolean;
  showTropicLine?: boolean;
  excludeIds?: string[];
}

export const IndiaSvgMap: React.FC<IndiaSvgMapProps> = ({
  fill = C.greenFill,
  stroke = C.ink,
  strokeWidth = 1.6,
  stateStroke = '#94A3B8',
  stateStrokeWidth = 0.75,
  showStates = true,
  highlightStates,
  strokeDasharray,
  showIstLine = false,
  showTropicLine = false,
  excludeIds,
}) => {
  const istX = projectIndia(22, 82.5).x;
  const tropicY = projectIndia(23.5, 78).y;

  const locations = (
    indiaMapData as unknown as {
      locations: Array<{ id: string; name?: string; path: string }>;
    }
  ).locations;

  return (
    <g>
      {locations.map((loc) => {
        if (excludeIds && excludeIds.includes(loc.id)) return null;
        const hl = highlightStates?.[loc.id];
        return (
          <path
            key={loc.id}
            d={loc.path}
            fill={hl?.fill ?? fill}
            stroke={hl?.stroke ?? (showStates ? stateStroke : stroke)}
            strokeWidth={showStates ? stateStrokeWidth : strokeWidth}
            strokeLinejoin="round"
            strokeLinecap="round"
            strokeDasharray={strokeDasharray}
          />
        );
      })}
      {/* Crisp outer silhouette pass over internal borders when showStates is true */}
      {showStates &&
        locations.map((loc) => {
          if (excludeIds && excludeIds.includes(loc.id)) return null;
          return (
            <path
              key={`${loc.id}-rim`}
              d={loc.path}
              fill="none"
              stroke={stroke}
              strokeWidth={strokeWidth}
              strokeLinejoin="round"
              strokeLinecap="round"
              strokeDasharray={strokeDasharray}
              opacity={0.75}
            />
          );
        })}

      {showIstLine && (
        <line
          x1={istX}
          y1={40}
          x2={istX}
          y2={615}
          stroke={C.red}
          strokeWidth={3.6}
          strokeLinecap="round"
        />
      )}
      {showTropicLine && (
        <line
          x1={-15}
          y1={tropicY}
          x2={628}
          y2={tropicY}
          stroke={C.greenDark}
          strokeWidth={3}
          strokeDasharray="10 6"
          strokeLinecap="round"
        />
      )}
    </g>
  );
};

/* ============================================================================
 * 2. OUTSOURCED WORLD & REGIONAL CARTOGRAPHY (d3-geo + world-atlas 110m)
 * ============================================================================ */
// TopoJSON geometries resolved once at module initialization
const LAND_GEO = feature(
  land110m as unknown as Parameters<typeof feature>[0],
  (land110m as unknown as { objects: { land: Parameters<typeof feature>[1] } }).objects.land,
) as unknown as GeoPermissibleObjects;

const COUNTRIES_FC = feature(
  countries110m as unknown as Parameters<typeof feature>[0],
  (countries110m as unknown as { objects: { countries: Parameters<typeof feature>[1] } }).objects
    .countries,
) as unknown as {
  type: 'FeatureCollection';
  features: Array<{ id?: string; properties?: { name?: string }; geometry: unknown }>;
};

const GRATICULE = geoGraticule().step([30, 30])();

function findCountry(nameMatch: RegExp): GeoPermissibleObjects | null {
  const f = COUNTRIES_FC.features.find((c) => c.properties?.name && nameMatch.test(c.properties.name));
  return (f as unknown as GeoPermissibleObjects) || null;
}

const GREENLAND_GEO = findCountry(/^Greenland$/i);
const AFRICA_ISO_NAMES =
  /^(Algeria|Angola|Benin|Botswana|Burkina Faso|Burundi|Cameroon|Central African Rep\.|Chad|Congo|Côte d'Ivoire|Dem\. Rep\. Congo|Djibouti|Egypt|Eq\. Guinea|Eritrea|Ethiopia|Gabon|Gambia|Ghana|Guinea|Guinea-Bissau|Kenya|Lesotho|Liberia|Libya|Madagascar|Malawi|Mali|Mauritania|Morocco|Mozambique|Namibia|Niger|Nigeria|Rwanda|Senegal|Sierra Leone|Somalia|Somaliland|South Africa|S\. Sudan|Sudan|Swaziland|eSwatini|Tanzania|Togo|Tunisia|Uganda|W\. Sahara|Zambia|Zimbabwe)$/i;
const AFRICA_FC = {
  type: 'FeatureCollection',
  features: COUNTRIES_FC.features.filter(
    (c) => c.properties?.name && AFRICA_ISO_NAMES.test(c.properties.name),
  ),
} as unknown as GeoPermissibleObjects;

const SOUTH_AMERICA_NAMES =
  /^(Argentina|Bolivia|Brazil|Chile|Colombia|Ecuador|Falkland Is\.|Guyana|Paraguay|Peru|Suriname|Uruguay|Venezuela)$/i;
const SOUTH_AMERICA_FC = {
  type: 'FeatureCollection',
  features: COUNTRIES_FC.features.filter(
    (c) => c.properties?.name && SOUTH_AMERICA_NAMES.test(c.properties.name),
  ),
} as unknown as GeoPermissibleObjects;

const AUSTRALIA_GEO = findCountry(/^Australia$/i);
const MADAGASCAR_GEO = findCountry(/^Madagascar$/i);
const ANTARCTICA_GEO = findCountry(/^Antarctica$/i);
const NORTH_AMERICA_NAMES =
  /^(United States of America|Canada|Mexico|Greenland|Cuba|Guatemala|Honduras|Nicaragua|Costa Rica|Panama|Haiti|Dominican Rep\.|Belize|El Salvador)$/i;
const NORTH_AMERICA_FC = {
  type: 'FeatureCollection',
  features: COUNTRIES_FC.features.filter(
    (c) => c.properties?.name && NORTH_AMERICA_NAMES.test(c.properties.name),
  ),
} as unknown as GeoPermissibleObjects;

/* ---------- Prebuilt World Map Projections ---------- */
export type FlatMapPreset =
  | 'pacific-belts'
  | 'pacific-idl'
  | 'mercator-sample'
  | 'conic-sample'
  | 'azimuthal-polar'
  | 'indian-ocean-gondwana'
  | 'deserts-world';

function buildFlatProjection(preset: FlatMapPreset) {
  switch (preset) {
    case 'pacific-belts':
      return geoNaturalEarth1().rotate([-160, 0]).fitExtent(
        [
          [8, 8],
          [646, 302],
        ],
        LAND_GEO,
      );
    case 'pacific-idl':
      return geoEquirectangular().rotate([-175, 0]).fitExtent(
        [
          [6, 6],
          [654, 164],
        ],
        LAND_GEO,
      );
    case 'mercator-sample':
      return geoMercator()
        .center([0, 22])
        .scale(26)
        .translate([95, 76]);
    case 'conic-sample':
      return geoConicEqualArea()
        .parallels([20, 55])
        .rotate([-15, 0])
        .center([0, 42])
        .scale(68)
        .translate([115, 62]);
    case 'azimuthal-polar':
      return geoAzimuthalEqualArea()
        .rotate([0, -90])
        .clipAngle(90)
        .scale(52)
        .translate([110, 62]);
    case 'indian-ocean-gondwana':
      return geoNaturalEarth1()
        .rotate([-65, 5])
        .scale(155)
        .translate([275, 195]);
    case 'deserts-world':
      return geoNaturalEarth1().fitExtent(
        [
          [6, 6],
          [534, 174],
        ],
        LAND_GEO,
      );
  }
}

const FLAT_CACHE = {
  'pacific-belts': (() => {
    const p = buildFlatProjection('pacific-belts');
    const gen = geoPath(p);
    return { proj: p, landPath: gen(LAND_GEO) || '', gratPath: gen(GRATICULE) || '' };
  })(),
  'pacific-idl': (() => {
    const p = buildFlatProjection('pacific-idl');
    const gen = geoPath(p);
    return { proj: p, landPath: gen(LAND_GEO) || '', gratPath: gen(GRATICULE) || '' };
  })(),
  'mercator-sample': (() => {
    const p = buildFlatProjection('mercator-sample');
    const gen = geoPath(p);
    return {
      proj: p,
      landPath: gen(LAND_GEO) || '',
      gratPath: gen(GRATICULE) || '',
      greenlandPath: GREENLAND_GEO ? gen(GREENLAND_GEO) || '' : '',
      africaPath: gen(AFRICA_FC) || '',
    };
  })(),
  'conic-sample': (() => {
    const p = buildFlatProjection('conic-sample');
    const gen = geoPath(p);
    return { proj: p, landPath: gen(LAND_GEO) || '', gratPath: gen(GRATICULE) || '' };
  })(),
  'azimuthal-polar': (() => {
    const p = buildFlatProjection('azimuthal-polar');
    const gen = geoPath(p);
    return { proj: p, landPath: gen(LAND_GEO) || '', gratPath: gen(GRATICULE) || '' };
  })(),
  'indian-ocean-gondwana': (() => {
    const p = buildFlatProjection('indian-ocean-gondwana');
    const gen = geoPath(p);
    return {
      proj: p,
      landPath: gen(LAND_GEO) || '',
      gratPath: gen(GRATICULE) || '',
      africaPath: gen(AFRICA_FC) || '',
      madagascarPath: MADAGASCAR_GEO ? gen(MADAGASCAR_GEO) || '' : '',
      australiaPath: AUSTRALIA_GEO ? gen(AUSTRALIA_GEO) || '' : '',
    };
  })(),
  'deserts-world': (() => {
    const p = buildFlatProjection('deserts-world');
    const gen = geoPath(p);
    return { proj: p, landPath: gen(LAND_GEO) || '', gratPath: gen(GRATICULE) || '' };
  })(),
};

export function projectFlatMap(
  preset: FlatMapPreset,
  lat: number,
  lon: number,
): [number, number] | null {
  const pt = FLAT_CACHE[preset].proj([lon, lat]);
  return pt ? [pt[0], pt[1]] : null;
}

export function flatMapPath(preset: FlatMapPreset): (typeof FLAT_CACHE)[FlatMapPreset] {
  return FLAT_CACHE[preset];
}

/* ---------- Continental Jigsaw Pieces (for Pangaea & Jig-Saw Fit) ---------- */
export const DRIFT_PIECES = (() => {
  const p = geoNaturalEarth1().scale(72).translate([0, 0]);
  const makeCentered = (obj: GeoPermissibleObjects | null, lon: number, lat: number) => {
    if (!obj) return '';
    const loc = geoAzimuthalEqualArea()
      .rotate([-lon, -lat])
      .scale(74)
      .translate([0, 0]);
    return geoPath(loc)(obj) || '';
  };
  void p;
  return {
    southAmerica: makeCentered(SOUTH_AMERICA_FC, -60, -16),
    africa: makeCentered(AFRICA_FC, 18, 4),
    australia: makeCentered(AUSTRALIA_GEO, 134, -25),
    antarctica: makeCentered(ANTARCTICA_GEO, 0, -90),
    northAmerica: makeCentered(NORTH_AMERICA_FC, -98, 42),
    madagascar: makeCentered(MADAGASCAR_GEO, 47, -19),
  };
})();

/* ---------- Reusable Real Orthographic Earth Globe ---------- */
interface WorldGlobeProps {
  cx: number;
  cy: number;
  r: number;
  rotateLon?: number;
  rotateLat?: number;
  tiltDeg?: number;
  oceanFill?: string;
  landFill?: string;
  landStroke?: string;
  showGraticule?: boolean;
  nightSide?: 'right' | 'left' | 'none';
  clipId: string;
}

export const WorldGlobe: React.FC<WorldGlobeProps> = ({
  cx,
  cy,
  r,
  rotateLon = -76,
  rotateLat = -18,
  tiltDeg = 0,
  oceanFill = 'url(#earth-soft)',
  landFill = 'url(#land-green)',
  landStroke = C.greenDark,
  showGraticule = true,
  nightSide = 'none',
  clipId,
}) => {
  const proj = geoOrthographic()
    .rotate([rotateLon, rotateLat, tiltDeg])
    .translate([cx, cy])
    .scale(r)
    .clipAngle(90);
  const pathGen = geoPath(proj);
  const landD = pathGen(LAND_GEO) || '';
  const gratD = showGraticule ? pathGen(GRATICULE) || '' : '';

  return (
    <g>
      <defs>
        <clipPath id={clipId}>
          <circle cx={cx} cy={cy} r={r} />
        </clipPath>
      </defs>
      <circle cx={cx} cy={cy} r={r} fill={oceanFill} />
      <g clipPath={`url(#${clipId})`}>
        {gratD && (
          <path
            d={gratD}
            fill="none"
            stroke="#64748B"
            strokeWidth="0.65"
            strokeDasharray="2 2"
            opacity="0.45"
          />
        )}
        <path
          d={landD}
          fill={landFill}
          stroke={landStroke}
          strokeWidth="1.05"
          strokeLinejoin="round"
        />
        {nightSide === 'right' && (
          <path
            d={`M ${cx} ${cy - r} A ${r} ${r} 0 0 1 ${cx} ${cy + r} Z`}
            fill="#0F172A"
            opacity="0.62"
          />
        )}
        {nightSide === 'left' && (
          <path
            d={`M ${cx} ${cy - r} A ${r} ${r} 0 0 0 ${cx} ${cy + r} Z`}
            fill="#0F172A"
            opacity="0.62"
          />
        )}
      </g>
      <circle cx={cx} cy={cy} r={r} fill="none" stroke={C.ink} strokeWidth="1.9" />
    </g>
  );
};

/* ---------- Parameterized World/Eurasian Base Map for History Routes ---------- */
export type WorldRegionPreset =
  | 'cape-india-route'
  | 'global-revolutionaries'
  | 'ina-east-asia'
  | 'nam-afro-eurasia';

export function buildWorldHistoryProjection(
  preset: WorldRegionPreset,
  boxW: number,
  boxH: number,
) {
  switch (preset) {
    case 'cape-india-route':
      return geoMercator()
        .center([36, -4])
        .scale(boxW * 0.34)
        .translate([boxW * 0.48, boxH * 0.49]);
    case 'global-revolutionaries':
      return geoNaturalEarth1()
        .center([10, 22])
        .scale(boxW * 0.21)
        .translate([boxW * 0.49, boxH * 0.56]);
    case 'ina-east-asia':
      return geoMercator()
        .center([96, 18])
        .scale(boxW * 0.46)
        .translate([boxW * 0.52, boxH * 0.52]);
    case 'nam-afro-eurasia':
      return geoNaturalEarth1()
        .center([44, 24])
        .scale(boxW * 0.31)
        .translate([boxW * 0.5, boxH * 0.52]);
  }
}

export const WorldHistoryMapLayer: React.FC<{
  preset: WorldRegionPreset;
  boxW: number;
  boxH: number;
  clipId: string;
}> = ({ preset, boxW, boxH, clipId }) => {
  const proj = buildWorldHistoryProjection(preset, boxW, boxH);
  const pathGen = geoPath(proj);
  const landD = pathGen(LAND_GEO) || '';
  const indiaGeo = findCountry(/^India$/i);
  const indiaD = indiaGeo ? pathGen(indiaGeo) || '' : '';
  const gratD = pathGen(GRATICULE) || '';

  return (
    <g>
      <defs>
        <clipPath id={clipId}>
          <rect x={0} y={0} width={boxW} height={boxH} rx="6" />
        </clipPath>
      </defs>
      <rect x={0} y={0} width={boxW} height={boxH} rx="6" fill="#EBF5FD" />
      <g clipPath={`url(#${clipId})`}>
        {gratD && (
          <path
            d={gratD}
            fill="none"
            stroke="#94A3B8"
            strokeWidth="0.6"
            strokeDasharray="3 3"
            opacity="0.45"
          />
        )}
        <path
          d={landD}
          fill="#EFECE2"
          stroke="#64748B"
          strokeWidth="0.95"
          strokeLinejoin="round"
        />
        {indiaD && (
          <path
            d={indiaD}
            fill="#FDE68A"
            stroke="#B45309"
            strokeWidth="1.25"
            strokeLinejoin="round"
          />
        )}
      </g>
      <rect
        x={0}
        y={0}
        width={boxW}
        height={boxH}
        rx="6"
        fill="none"
        stroke="#475569"
        strokeWidth="1.4"
      />
    </g>
  );
};

