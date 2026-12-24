import { ModernDiagramId } from './diagramIds';
import type { WorldRegionPreset } from '../../components/diagrams/OutsourcedMaps';

export interface ModernTakeaway {
  label: string;
  detail: string;
}

export interface ModernMapPin {
  name: string;
  sub?: string;
  lat: number;
  lon: number;
  color?: string;
  dx?: number;
  dy?: number;
  align?: 'start' | 'middle' | 'end';
}

export interface ModernMapRoute {
  from: [number, number];
  to: [number, number];
  color?: string;
  dashed?: boolean;
  label?: string;
}

export interface ModernLegendItem {
  label: string;
  color: string;
}

export interface ModernIndiaMapSpec {
  kind: 'india-map';
  id: ModernDiagramId;
  code: string;
  topicNo: string;
  title: string;
  subtitle: string;
  syllabusTag: string;
  examRef: string;
  mapTitle: string;
  mapSubtitle?: string;
  highlightStates?: Record<string, { fill: string; stroke?: string }>;
  pins: ModernMapPin[];
  routes?: ModernMapRoute[];
  legend?: ModernLegendItem[];
  steps: Array<{ tag: string; heading: string; detail: string }>;
  bottomTrap: string;
  takeaways: ModernTakeaway[];
}

export interface ModernWorldMapSpec {
  kind: 'world-map';
  id: ModernDiagramId;
  code: string;
  topicNo: string;
  title: string;
  subtitle: string;
  syllabusTag: string;
  examRef: string;
  preset: WorldRegionPreset;
  mapTitle: string;
  mapSubtitle?: string;
  pins: ModernMapPin[];
  routes?: ModernMapRoute[];
  legend?: ModernLegendItem[];
  steps: Array<{ tag: string; heading: string; detail: string }>;
  bottomTrap: string;
  takeaways: ModernTakeaway[];
}

export type ModernArchKey =
  | 'dual-govt-1765'
  | 'subsidiary-alliance-1798'
  | 'pitts-to-1858'
  | 'dyarchy-1919'
  | 'ics-evolution'
  | 'police-judiciary-colonial'
  | 'debt-famine-trap'
  | 'colonial-economic-stages'
  | 'drain-of-wealth-funnel'
  | 'ca-seats-389'
  | 'ca-committees-tree'
  | 'cabinet-mission-tiers'
  | 'amendment-42-vs-44';

export interface ModernArchSpec {
  kind: 'architecture';
  id: ModernDiagramId;
  code: string;
  topicNo: string;
  title: string;
  subtitle: string;
  syllabusTag: string;
  examRef: string;
  archKey: ModernArchKey;
  bottomTrap: string;
  takeaways: ModernTakeaway[];
}

export interface ModernTimelineSpec {
  kind: 'rich-timeline';
  id: ModernDiagramId;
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
  bottomTrap: string;
  takeaways: ModernTakeaway[];
}

export interface ModernMatrixSpec {
  kind: 'rich-matrix';
  id: ModernDiagramId;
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
  bottomTrap: string;
  takeaways: ModernTakeaway[];
}

export type ModernDiagramSpec =
  | ModernIndiaMapSpec
  | ModernWorldMapSpec
  | ModernArchSpec
  | ModernTimelineSpec
  | ModernMatrixSpec;
