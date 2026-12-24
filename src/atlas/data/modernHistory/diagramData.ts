import type { ModernDiagramId } from './diagramIds';
import type { ModernDiagramSpec } from './diagramSchema';
import { MOD_DIAGRAMS_CH01_06 } from './diagramsCh01To06';
import { MOD_DIAGRAMS_CH07_12 } from './diagramsCh07To12';
import { MOD_DIAGRAMS_CH13_15 } from './diagramsCh13To15';
import { MOD_DIAGRAMS_CH16_19 } from './diagramsCh16To19';

export type {
  ModernDiagramSpec,
  ModernIndiaMapSpec,
  ModernWorldMapSpec,
  ModernArchSpec,
  ModernTimelineSpec,
  ModernMatrixSpec,
} from './diagramSchema';

const ALL_MODERN_DIAGRAMS: ModernDiagramSpec[] = [
  ...MOD_DIAGRAMS_CH01_06,
  ...MOD_DIAGRAMS_CH07_12,
  ...MOD_DIAGRAMS_CH13_15,
  ...MOD_DIAGRAMS_CH16_19,
];

export const MODERN_DIAGRAM_SPECS = Object.fromEntries(
  ALL_MODERN_DIAGRAMS.map((spec) => [spec.id, spec]),
) as Record<ModernDiagramId, ModernDiagramSpec>;
