import React from 'react';
import {
  DiagramContinentalDriftSpreading,
  DiagramEarthInterior,
  DiagramHotspotsIndianPlate,
  DiagramIntrusiveVolcanicIndia,
  DiagramMountainTypes,
  DiagramPlateBoundaries,
  DiagramSeismicShadowZones,
  DiagramVolcanoTypes,
  DiagramWorldVolcanoQuakeBelts,
} from './Ch2InteriorVolcanoDiagrams';
import {
  DiagramCoastalWaveLandforms,
  DiagramDesertAeolianLandforms,
  DiagramErosionAgents,
  DiagramGlaciersMassMovement,
  DiagramKarstLandforms,
  DiagramRockCycle,
  DiagramWeatheringPorosity,
} from './Ch2RocksLandformsDiagrams';

export type Ch2DiagramId =
  | 'seismic-shadow-zones'
  | 'earth-interior-layers'
  | 'continental-drift-spreading'
  | 'plate-boundaries'
  | 'hotspots-indian-plate'
  | 'volcano-types'
  | 'intrusive-volcanic-india'
  | 'world-volcano-quake-belts'
  | 'mountain-types'
  | 'rock-cycle'
  | 'weathering-porosity'
  | 'erosion-agents'
  | 'glaciers-mass-movement'
  | 'desert-aeolian-landforms'
  | 'coastal-wave-landforms'
  | 'karst-groundwater-landforms';

export interface Ch2DiagramMeta {
  code: string;
  title: string;
  subtitle: string;
  syllabusTag: string;
  examRef: string;
  takeaways: Array<{ label: string; detail: string }>;
}

export const CH2_DIAGRAM_META: Record<Ch2DiagramId, Ch2DiagramMeta> = {
  'seismic-shadow-zones': {
    code: 'FIG 2.1A',
    title: 'Earthquake Waves & Seismic Shadow Zones (P vs S Waves)',
    subtitle:
      'How P-wave refraction (105°–145° shadow band) and S-wave blockage (>105° liquid outer core shield) X-ray Earth’s interior.',
    syllabusTag: 'GS-I · Geomorphology 2.1',
    examRef: 'Kola Borehole 12 km vs 6,371 km',
    takeaways: [
      {
        label: 'P-Wave Refraction',
        detail: 'Travels through solids & liquids; outer core bends rays leaving a 105°–145° shadow ring.',
      },
      {
        label: 'S-Wave Blockage (>105°)',
        detail: 'Transverse shear waves cannot cross liquids — proving the Outer Core is molten.',
      },
      {
        label: 'Direct vs Indirect',
        detail: 'Mines & volcanoes sample upper crust; seismic, gravity & meteorites probe deeper layers.',
      },
    ],
  },
  'earth-interior-layers': {
    code: 'FIG 2.1B',
    title: 'Internal Layers of the Earth & Major Discontinuities',
    subtitle:
      'Hand-drawn depth wedge from SIAL/SIMA crust down to the 6,371 km solid Fe–Ni Inner Core across Moho, Gutenberg & Lehmann boundaries.',
    syllabusTag: 'GS-I · Geomorphology 2.1',
    examRef: 'Moho · Gutenberg · Lithosphere ≠ Crust',
    takeaways: [
      {
        label: 'Lithosphere ≠ Crust',
        detail: 'Rigid Lithosphere = Crust + uppermost Mantle gliding over soft, partly molten Asthenosphere.',
      },
      {
        label: 'Chemical vs Mechanical',
        detail: 'Crust (SIAL/SIMA), Mantle (Silicates), Outer Core (Liquid Fe–Ni), Inner Core (Solid Pressure).',
      },
      {
        label: 'Key Discontinuities',
        detail: 'Conrad (Upper/Lower Crust), Moho (Crust–Mantle), Repetti, Gutenberg (2,900 km), Lehmann.',
      },
    ],
  },
  'continental-drift-spreading': {
    code: 'FIG 2.1C',
    title: 'Continental Drift Evidences & Sea-Floor Spreading Engine',
    subtitle:
      'Wegener’s Pangaea breakup & 5 evidences paired with Arthur Holmes’s mantle convection cells and Harry Hess’s symmetric magnetic stripes.',
    syllabusTag: 'GS-I · Geomorphology 2.1',
    examRef: 'UPSC Prelims 2025 Q25 · 2014 Q13',
    takeaways: [
      {
        label: '5 Drift Evidences',
        detail: 'Jig-saw Atlantic fit, Brazil–W. Africa belts, Ghana placer gold, Gondwana tillites, Mesosaurus fossils.',
      },
      {
        label: 'Holmes + Hess Engine',
        detail: 'Thermal convection rises at mid-ocean ridges creating young basalt crust (<200 Ma).',
      },
      {
        label: 'Magnetic Zebra Stripes',
        detail: 'Mirror palaeomagnetic polarity bands on both ridge flanks prove outward sea-floor spreading.',
      },
    ],
  },
  'plate-boundaries': {
    code: 'FIG 2.1D',
    title: 'Three Types of Plate Boundaries (Convergent, Divergent & Transform)',
    subtitle:
      'Cross-section notebook sheet comparing subduction trenches & mountain collisions, mid-ocean ridges, and conservative shear fault lines.',
    syllabusTag: 'GS-I · Geomorphology 2.1',
    examRef: 'UPSC Mains 2025 GS1 · Wilson Cycle',
    takeaways: [
      {
        label: 'Convergent (Destructive)',
        detail: 'O–O (Mariana, Japan), O–C (Andes), C–C collision (Himalayas — folded peaks, minimal magma).',
      },
      {
        label: 'Divergent (Constructive)',
        detail: 'Mid-Atlantic Ridge & East African Rift pull apart; shallow quakes & fresh basalt.',
      },
      {
        label: 'Transform (Conservative)',
        detail: 'San Andreas & Alpine Faults slide laterally; intense shallow earthquakes without volcanism.',
      },
    ],
  },
  'hotspots-indian-plate': {
    code: 'FIG 2.1E',
    title: 'Mantle Plume Hotspots & Northward Journey of the Indian Plate',
    subtitle:
      'Stationary deep mantle plumes punching island chains (Hawaii) alongside India’s drift from Gondwana over Réunion hotspot into Eurasia.',
    syllabusTag: 'GS-I · Geomorphology 2.1',
    examRef: 'UPSC Mains 2018 GS1 Q6 · Deccan Traps',
    takeaways: [
      {
        label: 'Fixed Mantle Plume',
        detail: 'Plate moves across stationary thermal column → extinct older seamounts trail active island.',
      },
      {
        label: 'Réunion Hotspot (~66 Ma)',
        detail: 'India crossed Réunion plume forming vast Deccan Trap flood basalts before Himalayan collision.',
      },
      {
        label: 'Active Collision Edges',
        detail: 'North = C–C Himalayan convergence (~4–5 cm/yr); East = Burma plate subduction (Andamans).',
      },
    ],
  },
  'volcano-types': {
    code: 'FIG 2.2A',
    title: 'Four Types of Volcanoes & Silica Viscosity Scale',
    subtitle:
      'Comparing gentle runny Shield domes, explosive layered Composite cones, sunken Calderas, and fissure Flood Basalts with eruption products.',
    syllabusTag: 'GS-I · Geomorphology 2.2',
    examRef: 'UPSC Prelims 2024 Q3 · 2026 Q31',
    takeaways: [
      {
        label: 'Viscosity Rules Cone Shape',
        detail: 'Low-silica runny basalt spreads wide (Shield/Deccan); sticky high-silica traps gas and explodes.',
      },
      {
        label: 'Four Eruption Products',
        detail: 'Pyroclasts, ash & dust, plus nitrogen & sulphur compounds (UPSC Prelims 2024 Q3).',
      },
      {
        label: 'Tungurahua & Toba',
        detail: 'Tungurahua (Ecuador strato, UNESCO Geopark 2025); Lake Toba (Sumatra giant caldera).',
      },
    ],
  },
  'intrusive-volcanic-india': {
    code: 'FIG 2.2B',
    title: 'Intrusive Plutonic Forms & India’s Active vs Ancient Volcanoes',
    subtitle:
      'Subsurface Batholith, Laccolith, Lopolith, Phacolith, Sill & Dyke geometry paired with an India map showing Barren Island, Narcondam & Deccan.',
    syllabusTag: 'GS-I · Geomorphology 2.2',
    examRef: 'UPSC Prelims 2018 Q85 · Barren Island',
    takeaways: [
      {
        label: 'Sill vs Dyke Trap',
        detail: 'Sill intrudes horizontally ALONG strata; Dyke cuts vertically ACROSS strata (Maharashtra feeders).',
      },
      {
        label: 'Barren vs Narcondam',
        detail: 'Barren Island (~140 km NE of Port Blair) is India’s only active volcano; Narcondam is dormant.',
      },
      {
        label: 'Mainland Ancient Volcanics',
        detail: 'Deccan Traps (~66 Ma), Dhinodhar Hills (Kutch, Gujarat) & Tosham Hills (Haryana).',
      },
    ],
  },
  'world-volcano-quake-belts': {
    code: 'FIG 2.2C',
    title: 'Global Volcano & Earthquake Belts + Seismic Hazard Anatomy',
    subtitle:
      'World map chart of the Pacific Ring of Fire, Alpine–Himalayan & Mid-Atlantic belts beside earthquake Focus vs Epicentre & 2021 eruptions.',
    syllabusTag: 'GS-I · Geomorphology 2.2',
    examRef: 'UPSC Mains 2021 GS1 Q7 · Koyna Dam',
    takeaways: [
      {
        label: 'Two Dominant Belts',
        detail: 'Circum-Pacific Ring of Fire (~2/3 of quakes) and Alpine–Himalayan belt track plate margins.',
      },
      {
        label: 'Four Quake Origins',
        detail: 'Tectonic slip, volcanic magma tremor, cave/mine collapse, and reservoir-induced (Koyna 1967).',
      },
      {
        label: 'Volcanic Hazards & Gains',
        detail: 'SO₂ cooling haze & lahars vs fertile Black Cotton Soil (Regur), minerals & geothermal energy.',
      },
    ],
  },
  'mountain-types': {
    code: 'FIG 2.2D',
    title: 'Four Types of Mountains by Origin & Continental Margin Rule',
    subtitle:
      'Illustrating Young vs Old Fold anticlines, Horst–Graben Fault Blocks (Vosges/Rhine/Narmada), Volcanic cones, and Residual relics (Aravallis).',
    syllabusTag: 'GS-I · Geomorphology 2.2',
    examRef: 'UPSC Prelims 2024 Q10 · Mains 2014 Q17',
    takeaways: [
      {
        label: 'Prelims 2024 Trap Check',
        detail: 'Vosges (France) = Block Horst flanking Rhine Graben; Alps & Andes = Young Fold; Appalachians = Old Fold.',
      },
      {
        label: 'Indian Rift & Relict Pair',
        detail: 'Narmada–Tapi flow in faulted Grabens; Aravallis, Nilgiris & Parasnath stand as eroded Residuals.',
      },
      {
        label: 'Continental Margin Cluster',
        detail: 'O–C & C–C collision belts raise Fold Mountains right alongside earthquakes and volcano arcs.',
      },
    ],
  },
  'rock-cycle': {
    code: 'FIG 2.3A',
    title: 'The Rock Cycle & Classic Metamorphic Transformations',
    subtitle:
      'Hand-drawn circular rock recycling map across Magma, Igneous, Sedimentary & Metamorphic rocks with shortcut arrows and Indian occurrences.',
    syllabusTag: 'GS-I · Geomorphology 2.3',
    examRef: 'Vindhyan Sediments · Deccan Basalt · Makrana',
    takeaways: [
      {
        label: 'Primary Igneous Roots',
        detail: 'Slow-cooled Granite (coarse) & fast surface Basalt (fine); fossils occur ONLY in Sedimentary beds.',
      },
      {
        label: 'Metamorphic Cheat Pairings',
        detail: 'Limestone → Marble · Shale → Slate · Sandstone → Quartzite · Granite → Banded Gneiss.',
      },
      {
        label: 'Shortcut Cycle Arrows',
        detail: 'Any rock can remelt upon subduction, weather back into sediment, or recrystallise directly.',
      },
    ],
  },
  'weathering-porosity': {
    code: 'FIG 2.3B',
    title: 'Physical/Chemical/Biological Weathering & Porosity vs Permeability',
    subtitle:
      'In-situ rock breakdown mechanisms (Carbonic acid, Oxidation, Frost wedging, Exfoliation) alongside the Chalk vs Clay hydrological trap.',
    syllabusTag: 'GS-I · Geomorphology 2.3',
    examRef: 'UPSC Prelims 2024 Q7 · 2025 Q28 · 2021 Q64',
    takeaways: [
      {
        label: 'Rainwater Dual Attack',
        detail: 'Dissolved CO₂ drives Carbonation (acid); dissolved O₂ drives Oxidation (iron rusting) — 2024 Q7.',
      },
      {
        label: 'Porous ≠ Permeable',
        detail: 'Clay HAS abundant pores (porous) yet blocks water flow (impermeable); Chalk passes water easily.',
      },
      {
        label: 'Deccan Soil Connection',
        detail: 'Prolonged weathering of Cretaceous fissure basalt yields India’s Black Cotton Soil (Regur).',
      },
    ],
  },
  'erosion-agents': {
    code: 'FIG 2.3C',
    title: 'Fluvial River Profile (Youth → Old Age) & Davis Cycle of Erosion',
    subtitle:
      'Course-by-course river evolution from V-valleys & waterfalls to meanders, ox-bow lakes, East Coast Deltas vs West Coast Estuaries.',
    syllabusTag: 'GS-I · Geomorphology 2.3',
    examRef: 'Sundarbans Delta · Narmada Estuary · Davis Cycle',
    takeaways: [
      {
        label: 'Youth → Maturity → Old',
        detail: 'Downcutting V-gorges (Youth) → Lateral meandering & ox-bow lakes (Maturity) → Levees & Deltas.',
      },
      {
        label: 'East Delta vs West Estuary',
        detail: 'Gentle East rivers carry heavy silt to build deltas (Ganga, Godavari); steep West streams form estuaries.',
      },
      {
        label: 'Davis Peneplain Concept',
        detail: 'Tectonic uplift raises rugged Youthful relief (Himalayas) before rivers flatten it to Peneplains.',
      },
    ],
  },
  'glaciers-mass-movement': {
    code: 'FIG 2.3D',
    title: 'Alpine Glacier Carving, Moraine Deposits, Siachen & Mass Wasting',
    subtitle:
      'Glacial Cirques, Arêtes, Horns, U-valleys, Drumlins, Eskers & GLOF lakes paired with Karakorum Siachen–Nubra map and slope failures.',
    syllabusTag: 'GS-I · Geomorphology 2.3',
    examRef: 'UPSC Prelims 2020 Q96 · Himalayan GLOFs',
    takeaways: [
      {
        label: 'Glacial Carve vs Deposit',
        detail: 'Erosion carves Cirques, Arêtes, Horns & U-valleys; Deposition leaves Moraines, Drumlins & Eskers.',
      },
      {
        label: 'Siachen Geography',
        detail: 'Sits in eastern Karakoram immediately NORTH of Nubra Valley (feeds Nubra → Shyok → Indus).',
      },
      {
        label: 'Gravity & GLOF Hazard',
        detail: 'Rapidly melting glaciers expand unstable moraine-dammed lakes triggering catastrophic GLOFs.',
      },
    ],
  },
  'desert-aeolian-landforms': {
    code: 'FIG 2.4A',
    title: 'Aeolian Desert Landforms, Saltation & Barchan vs Parabolic Trap',
    subtitle:
      'Why 20°–30° western margins form deserts alongside 1–2 m saltation undercut Mushroom Rocks, Yardangs, Loess & opposite dune horns.',
    syllabusTag: 'GS-I · Geomorphology 2.4',
    examRef: 'UPSC Prelims 2011 Q94 · Mains 2013 & 2026',
    takeaways: [
      {
        label: 'Mirror Dune Trap',
        detail: 'Barchan horns point DOWNWIND (bare sand); Parabolic horns point UPWIND (plant-anchored).',
      },
      {
        label: 'Saltation Undercut (~1–2 m)',
        detail: 'Hopping quartz sand stays near the ground, carving narrow stalks under Mushroom Rocks.',
      },
      {
        label: '20°–30° Desert Belts',
        detail: 'Subtropical High subsidence + offshore Trades + cold ocean currents dry western coastlines.',
      },
    ],
  },
  'coastal-wave-landforms': {
    code: 'FIG 2.4B',
    title: 'Marine Wave Erosion (Cave → Stump), Longshore Drift & Indian Coasts',
    subtitle:
      'Headland wave-cut sequence, oblique swash–backwash Spit/Bar/Tombolo construction, West vs East coast India map & NCCR 33.6% audit.',
    syllabusTag: 'GS-I · Geomorphology 2.4',
    examRef: 'UPSC Prelims 2017 Q58 · Mains 2022 GS3 Q18',
    takeaways: [
      {
        label: 'Headland Sequence',
        detail: 'Hydraulic crack → Sea Cave → Sea Arch → Roof collapses into Stack → Erodes to Wave-cut Stump.',
      },
      {
        label: 'Indian Lagoon Benchmark',
        detail: 'Chilika (Odisha), Pulicat (AP + TN ONLY behind Sriharikota), Vembanad kayal (Kerala).',
      },
      {
        label: 'Longshore Drift Disruption',
        detail: 'Ports & breakwaters block sand drift starving downdrift coasts (33.6% eroding — pair soft + hard ICZM).',
      },
    ],
  },
  'karst-groundwater-landforms': {
    code: 'FIG 2.4C',
    title: 'Limestone Karst Dissolution, Dripstone Caves & Meghalayan Age',
    subtitle:
      'Carbonic acid carving surface Lapies, Sinkholes, Uvalas & Poljes above Stalactites, Stalagmites, Pillars & India’s Meghalaya caverns.',
    syllabusTag: 'GS-I · Geomorphology 2.4',
    examRef: 'Mawmluh Cave (Meghalayan Age) · Krem Liat Prah',
    takeaways: [
      {
        label: 'Speleothem Memory Rule',
        detail: 'StalacTites hang Tight from Ceiling; StalagMites Might grow up from Floor; joining forms a Pillar.',
      },
      {
        label: 'Surface Progression',
        detail: 'Fluted Lapies → Funnel Sinkholes → Coalesced Uvalas → Broad flat-floored tectonic Poljes.',
      },
      {
        label: 'Indian Karst & Holocene GSSP',
        detail: 'Krem Liat Prah (>30 km, Meghalaya), Borra (AP), Kotumsar (CG); Mawmluh marks ~4.2 ka Meghalayan Age.',
      },
    ],
  },
};

export const CH2_RENDERERS: Record<Ch2DiagramId, React.FC> = {
  'seismic-shadow-zones': DiagramSeismicShadowZones,
  'earth-interior-layers': DiagramEarthInterior,
  'continental-drift-spreading': DiagramContinentalDriftSpreading,
  'plate-boundaries': DiagramPlateBoundaries,
  'hotspots-indian-plate': DiagramHotspotsIndianPlate,
  'volcano-types': DiagramVolcanoTypes,
  'intrusive-volcanic-india': DiagramIntrusiveVolcanicIndia,
  'world-volcano-quake-belts': DiagramWorldVolcanoQuakeBelts,
  'mountain-types': DiagramMountainTypes,
  'rock-cycle': DiagramRockCycle,
  'weathering-porosity': DiagramWeatheringPorosity,
  'erosion-agents': DiagramErosionAgents,
  'glaciers-mass-movement': DiagramGlaciersMassMovement,
  'desert-aeolian-landforms': DiagramDesertAeolianLandforms,
  'coastal-wave-landforms': DiagramCoastalWaveLandforms,
  'karst-groundwater-landforms': DiagramKarstLandforms,
};
