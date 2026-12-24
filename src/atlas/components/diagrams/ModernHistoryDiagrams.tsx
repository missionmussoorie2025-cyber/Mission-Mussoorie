import React from 'react';
import type { ModernDiagramId } from '../../data/modernHistory/diagramIds';
import {
  MODERN_DIAGRAM_SPECS,
  type ModernDiagramSpec,
} from '../../data/modernHistory/diagramData';
import { ModernHistoryRenderer } from './ModernHistoryCanvas';

export interface ModernDiagramMeta {
  code: string;
  title: string;
  subtitle: string;
  syllabusTag: string;
  examRef: string;
  takeaways: Array<{ label: string; detail: string }>;
}

export const ModernHistoryDiagram: React.FC<{ spec: ModernDiagramSpec }> = ({
  spec,
}) => <ModernHistoryRenderer spec={spec} />;

export const MODERN_DIAGRAM_META: Record<ModernDiagramId, ModernDiagramMeta> =
  Object.fromEntries(
    (Object.keys(MODERN_DIAGRAM_SPECS) as ModernDiagramId[]).map((id) => {
      const s = MODERN_DIAGRAM_SPECS[id];
      return [
        id,
        {
          code: s.code,
          title: s.title,
          subtitle: s.subtitle,
          syllabusTag: s.syllabusTag,
          examRef: s.examRef,
          takeaways: s.takeaways,
        },
      ];
    }),
  ) as Record<ModernDiagramId, ModernDiagramMeta>;

export const MODERN_RENDERERS: Record<ModernDiagramId, React.FC> =
  Object.fromEntries(
    (Object.keys(MODERN_DIAGRAM_SPECS) as ModernDiagramId[]).map((id) => {
      const spec = MODERN_DIAGRAM_SPECS[id];
      const Comp: React.FC = () => <ModernHistoryDiagram spec={spec} />;
      return [id, Comp];
    }),
  ) as Record<ModernDiagramId, React.FC>;
