import React from 'react';
import { CustomDiagramId, GeoDiagramId } from '../../data/earthMotionsChapter';
import {
  DiagramEquinoxSolsticeDates,
  DiagramIndiaLocationIst,
  DiagramLatLongGrid,
  DiagramMapScalesProjections,
  DiagramSpinOrbitChanges,
  DiagramTimeCalculation,
} from './Ch1ExtraAndLocDiagrams';
import {
  DiagramGisLayersAndGnss,
  DiagramGnssNavicGagan,
  DiagramPassiveActiveResolutions,
  DiagramRemoteSensingFlow,
} from './Ch1RsGisDiagrams';
import {
  CH2_DIAGRAM_META,
  CH2_RENDERERS,
  Ch2DiagramId,
} from './Ch2TopicDiagrams';
import {
  ANCIENT_DIAGRAM_META,
  ANCIENT_RENDERERS,
} from './AncientHistoryDiagrams';
import {
  MEDIEVAL_DIAGRAM_META,
  MEDIEVAL_RENDERERS,
} from './MedievalHistoryDiagrams';
import {
  MODERN_DIAGRAM_META,
  MODERN_RENDERERS,
} from './ModernHistoryDiagrams';
import {
  ART_CULTURE_DIAGRAM_META,
  ART_CULTURE_RENDERERS,
} from './ArtCultureDiagrams';

interface CustomDiagramMeta {
  code: string;
  title: string;
  subtitle: string;
  syllabusTag: string;
  examRef: string;
  takeaways: Array<{ label: string; detail: string }>;
}

type Ch1DiagramId = Exclude<GeoDiagramId, Ch2DiagramId>;

const CH1_DIAGRAM_META: Record<Ch1DiagramId, CustomDiagramMeta> = {
  'equinox-solstice-dates': {
    code: 'FIG 1.1I',
    title: 'Four Cardinal Solar Dates: Equinoxes & Solstices Around the Orbit',
    subtitle:
      'Orbital map of 21 March, 21 June (Summer Solstice), 23 September, and 22 December (Winter Solstice) with daylight lengths & subsolar tracks.',
    syllabusTag: 'GS-I · Fundamentals of Geography 1.1',
    examRef: 'UPSC Prelims 2024 Q15 · Cardinal Dates',
    takeaways: [
      {
        label: '21 June Daylight Rule',
        detail: 'Sun over Tropic of Cancer (23.5° N); ALL latitudes north of Equator receive >12 hours light.',
      },
      {
        label: 'Equinoxes (21 Mar / 23 Sep)',
        detail: 'Subsolar point at 0° Equator; ~12h day & 12h night everywhere worldwide.',
      },
      {
        label: '22 Dec Winter Solstice',
        detail: 'Sun vertical at 23.5° S (Capricorn); Southern Hemisphere summer; Arctic in 24h polar night.',
      },
    ],
  },
  'spin-orbit-changes': {
    code: 'FIG 1.1J',
    title: 'Six Planetary & Orbital Drivers of Dynamic Earth Surface Changes',
    subtitle:
      'How solar radiation, geothermal heat, gravity, plate movements, rotation & revolution work together to sculpt climate and relief.',
    syllabusTag: 'GS-I · Fundamentals of Geography 1.1',
    examRef: 'UPSC Prelims 2013 Q18 · Mains Heat Engine',
    takeaways: [
      {
        label: 'All 6 Drivers Act Together',
        detail: 'EM radiation, geothermal heat, gravity, plate tectonics, rotation & revolution all alter relief.',
      },
      {
        label: 'Exogenic vs Endogenic',
        detail: 'Solar energy & gravity wear highlands down while geothermal mantle plates uplift mountains.',
      },
      {
        label: 'Monsoon & Gyre Engine',
        detail: 'Axial tilt shifts the ITCZ seasonally; Coriolis spin steers trade winds and ocean gyres.',
      },
    ],
  },
  'lat-long': {
    code: 'FIG 1.2A',
    title: 'Latitude Parallels vs. Longitude Meridians',
    subtitle:
      'Directional coordinate grid showing key reference parallels, converging pole-to-pole meridians, and climate vs. time roles.',
    syllabusTag: 'GS-I · Fundamentals of Geography 1.2',
    examRef: 'UPSC Prelims 2024 Q15 · 2018 Q29',
    takeaways: [
      {
        label: 'Latitude (Parallels)',
        detail: '0° to 90° N/S · ~111 km apart everywhere · Controls solar angle & climate zones.',
      },
      {
        label: 'Longitude (Meridians)',
        detail: '0° to 180° E/W · Equal semicircles converging at Poles · Controls local solar time.',
      },
      {
        label: '21 June Daylight Rule',
        detail: 'Subsolar point at 23.5° N; every latitude north of Equator gets >12h sunlight.',
      },
    ],
  },
  'time-formula': {
    code: 'FIG 1.2B',
    title: 'Calculating Time from Longitude, IST (82°30′ E) & Date Line',
    subtitle:
      'Rotation conversion rule (15° = 1 hour, 1° = 4 minutes), East/West sign axis, and International Date Line calendar jumps.',
    syllabusTag: 'GS-I · Fundamentals of Geography 1.2',
    examRef: 'UPSC Prelims 2025 Q76 · IST Standard Meridian',
    takeaways: [
      {
        label: 'Core Conversion',
        detail: '360° ÷ 24h = 15°/hour → 1° = 4 minutes (7°30′ = 30 min). East (+); West (−).',
      },
      {
        label: 'IST 82°30′ E (GMT +5:30)',
        detail: 'Passes near Mirzapur (UP) across 5 states; splits Gujarat and Arunachal ~1h each way.',
      },
      {
        label: 'Date Line (~180°)',
        detail: 'Zigzags around countries/islands; cross West (+1 day), cross East (−1 day).',
      },
    ],
  },
  'india-location-ist': {
    code: 'FIG 1.2C',
    title: 'India’s Latitudinal/Longitudinal Extent, Tropic of Cancer & IST Map',
    subtitle:
      'Pen-drawn map of India marking 8°4′ N–37°6′ N, 68°7′ E–97°25′ E (~2h solar lag), 8 Tropic of Cancer states, 5 IST states & Delhi–Bengaluru.',
    syllabusTag: 'GS-I · Fundamentals of Geography 1.2',
    examRef: 'UPSC Prelims 2012 Q43 · 2018 Q29 · Mains Dual TZ',
    takeaways: [
      {
        label: '8 Tropic of Cancer States',
        detail: 'Gujarat, Rajasthan, MP, Chhattisgarh, Jharkhand, West Bengal, Tripura & Mizoram (23.5° N).',
      },
      {
        label: '5 IST Meridian States',
        detail: 'UP, MP, Chhattisgarh, Odisha & Andhra Pradesh along 82°30′ E (NOT Telangana/Jharkhand).',
      },
      {
        label: 'N–S & City Alignments',
        detail: 'Delhi (~77.2° E) & Bengaluru (~77.6° E) align; N. Rajasthan shares ~27°–29° N with Arunachal.',
      },
    ],
  },
  'map-scales-projections': {
    code: 'FIG 1.2D',
    title: 'Map Scales (Large vs Small), Toposheet Contours & Projections',
    subtitle:
      'Statement, RF & Graphic Bar scales, Survey of India contour spacing rules, and Cylindrical, Conical & Zenithal projection distortions.',
    syllabusTag: 'GS-I · Fundamentals of Geography 1.2',
    examRef: 'Survey of India 1:50,000 · Mercator Trap',
    takeaways: [
      {
        label: 'Large vs Small Scale Trap',
        detail: '1:10,000 is LARGE scale (small area, high detail); 1:10,000,000 is SMALL scale (continent).',
      },
      {
        label: 'Graphic Scale Advantage',
        detail: 'Linear bar stays valid even if a map is enlarged or shrunk; RF ratio holds across any unit.',
      },
      {
        label: 'Mercator Distortion',
        detail: 'True compass angles for sailors, yet stretches polar area (Greenland ≈ Africa visually).',
      },
    ],
  },
  'rs-flow': {
    code: 'FIG 1.3A',
    title: 'Five Steps of Remote Sensing & Spectral Reflectance Signatures',
    subtitle:
      'From solar/radar energy emission through vegetation NDVI & water absorption to NRSC Hyderabad downlink and Bhuvan crop/flood maps.',
    syllabusTag: 'GS-I · Remote Sensing & GIS 1.3',
    examRef: 'UPSC Prelims 2019 Q32 · 2015 Q71',
    takeaways: [
      {
        label: 'Five Sensing Steps',
        detail: 'Source → Atmosphere/Target → Sensor Capture → NRSC Downlink → Thematic Map Output.',
      },
      {
        label: 'Spectral Signature',
        detail: 'Healthy vegetation strongly reflects NIR (high NDVI); water absorbs NIR and appears dark.',
      },
      {
        label: 'IRS vs GSAT Trap',
        detail: 'IRS measures chlorophyll, rice paddy GHGs & LST (2019); Telecom is GSAT/INSAT (2015 Q71).',
      },
    ],
  },
  'passive-active-resolutions': {
    code: 'FIG 1.3B',
    title: 'Passive Optical vs Active SAR Radar & Four Sensor Resolutions',
    subtitle:
      'Contrasting sunlight-dependent Resourcesat/Cartosat against all-weather EOS-04/NISAR radar alongside Spatial, Spectral, Temporal & Radiometric panels.',
    syllabusTag: 'GS-I · Remote Sensing & GIS 1.3',
    examRef: 'NISAR (July 2025) · EOS-04 · 4 Resolutions',
    takeaways: [
      {
        label: 'Passive vs Active Radar',
        detail: 'Optical sensors fail under clouds or night; Active SAR/LiDAR penetrates monsoon clouds.',
      },
      {
        label: 'NISAR & EOS-04',
        detail: 'NASA–ISRO SAR tracks cm-scale land/ice shifts; EOS-04 images monsoon floods & forestry.',
      },
      {
        label: 'Four Resolutions Grid',
        detail: 'Spatial (pixel size), Spectral (bands), Temporal (revisit days), Radiometric (bit brightness).',
      },
    ],
  },
  'rs-gis-gnss': {
    code: 'FIG 1.3C',
    title: 'GIS Layered Data Architecture (Raster Pixels & Vector Overlay)',
    subtitle:
      'Transparent stacked map sheets combining Satellite base, Rivers, Flood Polygons, Highways & Hospitals for spatial decision-making.',
    syllabusTag: 'GS-I · Remote Sensing & GIS 1.3',
    examRef: 'Bhuvan · PM Gati Shakti · SVAMITVA',
    takeaways: [
      {
        label: 'Vector vs Raster',
        detail: 'Vector uses Points (wells), Lines (roads) & Polygons (forests); Raster uses grid pixels.',
      },
      {
        label: 'Overlay Logic',
        detail: 'Superimposing flood polygons over clinics instantly spotlights safe, underserved hospital sites.',
      },
      {
        label: 'Indian Geoportals',
        detail: 'NRSC Bhuvan serves public imagery; PM Gati Shakti & SVAMITVA power planning & drone titling.',
      },
    ],
  },
  'gnss-navic-gagan': {
    code: 'FIG 1.3D',
    title: 'GNSS Architecture: GPS vs India’s 7-Sat NavIC vs GAGAN',
    subtitle:
      'Comparing global GPS timing/location, regional 3 GEO + 4 GSO NavIC (+1,500 km), and ISRO–AAI’s GAGAN ground-augmented aviation network.',
    syllabusTag: 'GS-I · Remote Sensing & GIS 1.3',
    examRef: 'UPSC Prelims 2018 Q61/Q55 · 2025 Q94',
    takeaways: [
      {
        label: 'NavIC (3 GEO + 4 GSO)',
        detail: '7 satellites cover India + ~1,500 km radially (Regional, NOT global); SPS + encrypted RS.',
      },
      {
        label: 'GPS Atomic Clocks',
        detail: 'Powers mobile tower sync, banking timestamps & power grids — beyond mere maps (2018 Q55).',
      },
      {
        label: 'GAGAN Correction Loop',
        detail: 'Ground stations send ionospheric corrections to GEOs aiding aviation, rail & neighbours (2025 Q94).',
      },
    ],
  },
};

const CUSTOM_DIAGRAM_META: Record<CustomDiagramId, CustomDiagramMeta> = {
  ...CH1_DIAGRAM_META,
  ...CH2_DIAGRAM_META,
  ...ANCIENT_DIAGRAM_META,
  ...MEDIEVAL_DIAGRAM_META,
  ...MODERN_DIAGRAM_META,
  ...ART_CULTURE_DIAGRAM_META,
};

const CH1_RENDERERS: Record<Ch1DiagramId, React.FC> = {
  'equinox-solstice-dates': DiagramEquinoxSolsticeDates,
  'spin-orbit-changes': DiagramSpinOrbitChanges,
  'lat-long': DiagramLatLongGrid,
  'time-formula': DiagramTimeCalculation,
  'india-location-ist': DiagramIndiaLocationIst,
  'map-scales-projections': DiagramMapScalesProjections,
  'rs-flow': DiagramRemoteSensingFlow,
  'passive-active-resolutions': DiagramPassiveActiveResolutions,
  'rs-gis-gnss': DiagramGisLayersAndGnss,
  'gnss-navic-gagan': DiagramGnssNavicGagan,
};

const CUSTOM_RENDERERS: Record<CustomDiagramId, React.FC> = {
  ...CH1_RENDERERS,
  ...CH2_RENDERERS,
  ...ANCIENT_RENDERERS,
  ...MEDIEVAL_RENDERERS,
  ...MODERN_RENDERERS,
  ...ART_CULTURE_RENDERERS,
};

export const CustomChapterDiagram: React.FC<{
  diagramId: CustomDiagramId;
  caption?: string;
}> = ({ diagramId, caption }) => {
  const meta = CUSTOM_DIAGRAM_META[diagramId];
  const SvgComponent = CUSTOM_RENDERERS[diagramId];

  if (!meta || !SvgComponent) {
    return null;
  }

  return (
    <div className="diagram-page-wrapper w-full flex justify-center">
      <article
        aria-label={`${meta.code}: ${meta.title}`}
        className="diagram-sheet w-full flex flex-col justify-between rounded-lg px-3.5 py-2.5 sm:px-4 sm:py-3 max-w-[1440px]"
      >
        <header className="flex items-end justify-between gap-4 border-b border-[#D5CFC1] pb-2 shrink-0">
          <div className="min-w-0">
            <div className="flex items-center gap-2 text-[11px] font-medium text-[#5A6577]">
              <span className="font-mono-tabular font-semibold text-[#1D4ED8]">
                {meta.code}
              </span>
              <span aria-hidden="true">·</span>
              <span>{meta.syllabusTag}</span>
            </div>
            <h3 className="font-pen text-lg sm:text-xl lg:text-[23px] font-bold leading-tight tracking-tight text-[#1E293B] truncate">
              {meta.title}
            </h3>
            <p className="text-[11px] sm:text-xs text-[#475569] leading-snug line-clamp-2">
              {caption || meta.subtitle}
            </p>
          </div>
          <div className="shrink-0 text-right hidden sm:block">
            <div className="text-[10px] font-medium tracking-wide text-[#64748B]">
              Exam Reference
            </div>
            <div className="font-mono-tabular text-[11px] font-semibold text-[#B45309]">
              {meta.examRef}
            </div>
          </div>
        </header>

        <div className="flex-1 min-h-0 py-1.5 flex items-center justify-center overflow-hidden">
          <SvgComponent />
        </div>

        <footer className="grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-[#D5CFC1] border-t border-[#D5CFC1] pt-1.5 shrink-0 gap-2 sm:gap-0">
          {meta.takeaways.map((item) => (
            <div key={item.label} className="sm:px-2.5 sm:first:pl-0 sm:last:pr-0 min-w-0 pt-1 sm:pt-0">
              <div className="font-pen text-[13px] font-bold text-[#1E293B] truncate">
                {item.label}
              </div>
              <div className="text-[10.5px] text-[#475569] leading-snug line-clamp-2">
                {item.detail}
              </div>
            </div>
          ))}
        </footer>
      </article>
    </div>
  );
};
