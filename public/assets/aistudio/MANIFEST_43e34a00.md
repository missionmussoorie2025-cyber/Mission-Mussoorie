# Atlas app - split into ~100K-token parts

Token counts are conservative estimates (no exact Claude tokenizer offline); real counts should be at or below these.

| Part file | Est. tokens | Files |
|---|---|---|
| atlas_part_01_of_04.txt | ~91,786 | 18 |
| atlas_part_02_of_04.txt | ~97,572 | 6 |
| atlas_part_03_of_04.txt | ~97,605 | 8 |
| atlas_part_04_of_04.txt | ~34,833 | 2 |

## Which file is in which part

**atlas_part_01_of_04.txt**
- .gitignore (73 bytes)
- .env.example (445 bytes)
- README.md (542 bytes)
- metadata.json (374 bytes)
- package.json (1,136 bytes)
- tsconfig.json (592 bytes)
- vite.config.ts (1,476 bytes)
- index.html (1,701 bytes)
- src/main.tsx (159 bytes)
- src/index.css (2,399 bytes)
- src/App.tsx (7,665 bytes)
- src/components/DashboardView.tsx (13,661 bytes)
- src/components/SubjectDetailView.tsx (31,853 bytes)
- src/components/SubjectArtwork.tsx (16,164 bytes)
- src/components/DiagramSheet.tsx (3,507 bytes)
- src/components/ChapterReaderView.tsx (69,730 bytes)
- src/data/diagrams.ts (9,280 bytes)
- src/data/subjects.ts (111,013 bytes)

**atlas_part_02_of_04.txt**
- src/data/earthMotionsChapter.ts (45,389 bytes)
- src/data/geoChapter1Topics.ts (60,251 bytes)
- src/data/geoChapter2Topics.ts (124,942 bytes)
- src/data/extracted_mcqs.json (8,716 bytes)
- src/components/diagrams/SvgPrimitives.tsx (16,007 bytes)
- src/components/diagrams/Plates1to4.tsx (34,455 bytes)

**atlas_part_03_of_04.txt**
- src/components/diagrams/Plates5to8.tsx (32,414 bytes)
- src/components/diagrams/Ch1TopicDiagrams.tsx (13,405 bytes)
- src/components/diagrams/Ch1ExtraAndLocDiagrams.tsx (49,230 bytes)
- src/components/diagrams/Ch1RsGisDiagrams.tsx (27,876 bytes)
- src/components/diagrams/Ch2TopicDiagrams.tsx (17,100 bytes)
- src/components/diagrams/Ch2InteriorVolcanoDiagrams.tsx (70,093 bytes)
- src/components/diagrams/Ch2RocksLandformsDiagrams.tsx (64,418 bytes)
- src/components/diagrams/OutsourcedMaps.tsx (14,587 bytes)

**atlas_part_04_of_04.txt**
- update_geo_society.py (32,593 bytes)
- bun.lock (71,191 bytes)

## Not included in the text parts

- `public/assets/aistudio/*.png, *.jpg` - images (cannot be turned into text). `pwa-512x512_dc81b359.png` is the only one the code uses (icon in App.tsx and index.html).
- `public/assets/aistudio/*.html` (12 saved Battle IAS web pages, ~700 KB each) - reference material; nothing in src/ imports them.
- `.aistudio/` - AI Studio's internal log folder; every file in it is an exact copy of a file already in `public/assets/aistudio/`.

## Rebuilding the app

`python restore.py --parts . --out atlas_app --zip atlas.zip` rebuilds the folder tree; each file is checked against its SHA-256. Then `npm install && npm run dev`.
