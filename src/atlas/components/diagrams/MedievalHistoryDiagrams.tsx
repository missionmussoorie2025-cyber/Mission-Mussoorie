import React from 'react';
import { MedievalDiagramId } from '../../data/medievalHistory/diagramIds';
import {
  MEDIEVAL_DIAGRAM_SPECS,
  MedievalDiagramSpec,
} from '../../data/medievalHistory/diagramData';
import { HistoryDiagramRenderer } from './HistoryDiagramCanvas';

export interface MedievalDiagramMeta {
  code: string;
  title: string;
  subtitle: string;
  syllabusTag: string;
  examRef: string;
  takeaways: Array<{ label: string; detail: string }>;
}

export const MedievalDiagramRenderer: React.FC<{ spec: MedievalDiagramSpec }> = ({
  spec,
}) => <HistoryDiagramRenderer spec={spec} />;

export const MEDIEVAL_DIAGRAM_META: Record<MedievalDiagramId, MedievalDiagramMeta> =
  Object.fromEntries(
    (Object.keys(MEDIEVAL_DIAGRAM_SPECS) as MedievalDiagramId[]).map((id) => {
      const s = MEDIEVAL_DIAGRAM_SPECS[id];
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
  ) as Record<MedievalDiagramId, MedievalDiagramMeta>;

export const MEDIEVAL_RENDERERS: Record<MedievalDiagramId, React.FC> =
  Object.fromEntries(
    (Object.keys(MEDIEVAL_DIAGRAM_SPECS) as MedievalDiagramId[]).map((id) => {
      const spec = MEDIEVAL_DIAGRAM_SPECS[id];
      const Comp: React.FC = () => <MedievalDiagramRenderer spec={spec} />;
      return [id, Comp];
    }),
  ) as Record<MedievalDiagramId, React.FC>;
