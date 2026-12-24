import type { ArtCultureDiagramId } from './diagramIds';
import type { WorldRegionPreset } from '../../components/diagrams/OutsourcedMaps';

export interface ArtCultureTakeaway {
  label: string;
  detail: string;
}

export interface ArtMapPin {
  name: string;
  sub?: string;
  lat: number;
  lon: number;
  color?: string;
  dx?: number;
  dy?: number;
  align?: 'start' | 'middle' | 'end';
}

export interface ArtMapRoute {
  from: [number, number];
  to: [number, number];
  color?: string;
  dashed?: boolean;
}

export interface ArtLegendItem {
  label: string;
  color: string;
}

export interface ArtIndiaMapSpec {
  kind: 'india-map';
  id: ArtCultureDiagramId;
  code: string;
  topicNo: string;
  title: string;
  subtitle: string;
  syllabusTag: string;
  examRef: string;
  mapTitle: string;
  mapSubtitle?: string;
  highlightStates?: Record<string, { fill: string; stroke?: string }>;
  pins: ArtMapPin[];
  routes?: ArtMapRoute[];
  legend?: ArtLegendItem[];
  steps: Array<{ tag: string; heading: string; detail: string }>;
  bottomExplanation: string;
  takeaways: ArtCultureTakeaway[];
}

export interface ArtWorldMapSpec {
  kind: 'world-map';
  id: ArtCultureDiagramId;
  code: string;
  topicNo: string;
  title: string;
  subtitle: string;
  syllabusTag: string;
  examRef: string;
  preset: WorldRegionPreset;
  mapTitle: string;
  mapSubtitle?: string;
  pins: ArtMapPin[];
  routes?: ArtMapRoute[];
  legend?: ArtLegendItem[];
  steps: Array<{ tag: string; heading: string; detail: string }>;
  bottomExplanation: string;
  takeaways: ArtCultureTakeaway[];
}

export type ArtArchKey =
  | 'temple-nagara-dravida-vesara'
  | 'trabeate-vs-arcuate'
  | 'mughal-charbagh-evolution'
  | 'gandhara-mathura-amaravati'
  | 'chola-nataraja-iconography'
  | 'temple-wall-iconography'
  | 'hindustani-music-architecture'
  | 'carnatic-vadya-organology'
  | 'natyashastra-abhinaya-rasa'
  | 'six-darshanas-nastika'
  | 'indian-calendars-eras'
  | 'scripts-brahmi-lineage'
  | 'gi-registration-governance'
  | 'memory-institutions-ecosystem'
  | 'heritage-protection-layers';

export interface ArtArchSpec {
  kind: 'architecture';
  id: ArtCultureDiagramId;
  code: string;
  topicNo: string;
  title: string;
  subtitle: string;
  syllabusTag: string;
  examRef: string;
  archKey: ArtArchKey;
  bottomExplanation: string;
  takeaways: ArtCultureTakeaway[];
}

export interface ArtTimelineSpec {
  kind: 'rich-timeline';
  id: ArtCultureDiagramId;
  code: string;
  topicNo: string;
  title: string;
  subtitle: string;
  syllabusTag: string;
  examRef: string;
  events: Array<{
    dateTag: string;
    heading: string;
    actor: string;
    facts: string[];
  }>;
  bottomExplanation: string;
  takeaways: ArtCultureTakeaway[];
}

export interface ArtMatrixSpec {
  kind: 'rich-matrix';
  id: ArtCultureDiagramId;
  code: string;
  topicNo: string;
  title: string;
  subtitle: string;
  syllabusTag: string;
  examRef: string;
  columns: Array<{
    heading: string;
    subTag: string;
  }>;
  rows: Array<{
    dimension: string;
    cells: string[];
  }>;
  bottomExplanation: string;
  takeaways: ArtCultureTakeaway[];
}

export type ArtCultureDiagramSpec =
  | ArtIndiaMapSpec
  | ArtWorldMapSpec
  | ArtArchSpec
  | ArtTimelineSpec
  | ArtMatrixSpec;
