import React from 'react';
import type { ArtCultureDiagramId } from '../../data/artCulture/diagramIds';
import {
  ART_CULTURE_DIAGRAM_SPECS,
  type ArtCultureDiagramSpec,
} from '../../data/artCulture/diagramData';
import { ArtCultureRenderer } from './ArtCultureCanvas';

export interface ArtCultureDiagramMeta {
  code: string;
  title: string;
  subtitle: string;
  syllabusTag: string;
  examRef: string;
  takeaways: Array<{ label: string; detail: string }>;
}

export const ArtCultureDiagram: React.FC<{ spec: ArtCultureDiagramSpec }> = ({
  spec,
}) => <ArtCultureRenderer spec={spec} />;

export const ART_CULTURE_DIAGRAM_META: Record<
  ArtCultureDiagramId,
  ArtCultureDiagramMeta
> = Object.fromEntries(
  (Object.keys(ART_CULTURE_DIAGRAM_SPECS) as ArtCultureDiagramId[]).map((id) => {
    const s = ART_CULTURE_DIAGRAM_SPECS[id];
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
) as Record<ArtCultureDiagramId, ArtCultureDiagramMeta>;

export const ART_CULTURE_RENDERERS: Record<ArtCultureDiagramId, React.FC> =
  Object.fromEntries(
    (Object.keys(ART_CULTURE_DIAGRAM_SPECS) as ArtCultureDiagramId[]).map(
      (id) => {
        const spec = ART_CULTURE_DIAGRAM_SPECS[id];
        const Comp: React.FC = () => <ArtCultureDiagram spec={spec} />;
        return [id, Comp];
      },
    ),
  ) as Record<ArtCultureDiagramId, React.FC>;
