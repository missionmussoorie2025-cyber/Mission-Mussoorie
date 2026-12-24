import type { ArtCultureDiagramId } from './diagramIds';
import type { ArtCultureDiagramSpec } from './diagramSchema';
import { AC_DIAGRAMS_CH01_05 } from './diagramsCh01To05';
import { AC_DIAGRAMS_CH06_10 } from './diagramsCh06To10';
import { AC_DIAGRAMS_CH11_16 } from './diagramsCh11To16';

export type { ArtCultureDiagramSpec };

const ALL_AC_SPECS: ArtCultureDiagramSpec[] = [
  ...AC_DIAGRAMS_CH01_05,
  ...AC_DIAGRAMS_CH06_10,
  ...AC_DIAGRAMS_CH11_16,
];

export const ART_CULTURE_DIAGRAM_SPECS = Object.fromEntries(
  ALL_AC_SPECS.map((spec) => [spec.id, spec]),
) as Record<ArtCultureDiagramId, ArtCultureDiagramSpec>;
