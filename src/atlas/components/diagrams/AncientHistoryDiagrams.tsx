import React from 'react';
import { AncientDiagramId } from '../../data/ancientHistory/diagramIds';
import {
  ANCIENT_DIAGRAM_SPECS,
  AncientDiagramSpec,
} from '../../data/ancientHistory/diagramData';
import { HistoryDiagramRenderer } from './HistoryDiagramCanvas';

export interface AncientDiagramMeta {
  code: string;
  title: string;
  subtitle: string;
  syllabusTag: string;
  examRef: string;
  takeaways: Array<{ label: string; detail: string }>;
}

export const AncientDiagramRenderer: React.FC<{ spec: AncientDiagramSpec }> = ({
  spec,
}) => <HistoryDiagramRenderer spec={spec} />;

export const ANCIENT_DIAGRAM_META: Record<AncientDiagramId, AncientDiagramMeta> =
  Object.fromEntries(
    (Object.keys(ANCIENT_DIAGRAM_SPECS) as AncientDiagramId[]).map((id) => {
      const s = ANCIENT_DIAGRAM_SPECS[id];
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
  ) as Record<AncientDiagramId, AncientDiagramMeta>;

export const ANCIENT_RENDERERS: Record<AncientDiagramId, React.FC> =
  Object.fromEntries(
    (Object.keys(ANCIENT_DIAGRAM_SPECS) as AncientDiagramId[]).map((id) => {
      const spec = ANCIENT_DIAGRAM_SPECS[id];
      const Comp: React.FC = () => <AncientDiagramRenderer spec={spec} />;
      return [id, Comp];
    }),
  ) as Record<AncientDiagramId, React.FC>;
