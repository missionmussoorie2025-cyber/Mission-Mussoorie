# Mission Mussoorie 2027 - split into ~100K-token parts

Token counts are conservative estimates (no exact Claude tokenizer offline); real counts should be at or below these.

| Part file | Est. tokens | Files |
|---|---|---|
| mussoorie_part_01_of_02.txt | ~97,993 | 39 |
| mussoorie_part_02_of_02.txt | ~95,813 | 5 |

## Which file is in which part

**mussoorie_part_01_of_02.txt**
- .gitignore (73 bytes)
- .env.example (445 bytes)
- README.md (542 bytes)
- metadata.json (335 bytes)
- package.json (1,000 bytes)
- tsconfig.json (564 bytes)
- vite.config.ts (5,000 bytes)
- index.html (2,028 bytes)
- firebase-applet-config.json (567 bytes)
- firebase-blueprint.json (2,204 bytes)
- firestore.rules (1,068 bytes)
- security_spec.md (702 bytes)
- .github/workflows/deploy.yml (926 bytes)
- public/icon.svg (2,001 bytes)
- src/main.tsx (159 bytes)
- src/index.css (4,617 bytes)
- src/types.ts (3,447 bytes)
- src/utils/calc.ts (13,205 bytes)
- src/utils/firebase.ts (2,534 bytes)
- src/utils/useFirebaseSync.ts (7,514 bytes)
- src/utils/usePWAInstall.ts (2,222 bytes)
- src/utils/whatsapp.ts (10,246 bytes)
- src/data/syllabus.ts (49,537 bytes)
- src/components/Hero.tsx (2,423 bytes)
- src/components/GrowthArcDial.tsx (4,510 bytes)
- src/components/SidebarArtwork.tsx (10,623 bytes)
- src/components/PineSilhouetteFooter.tsx (614 bytes)
- src/components/CATrackerButton.tsx (753 bytes)
- src/components/YouTubeButton.tsx (1,314 bytes)
- src/components/PWAInstallButton.tsx (817 bytes)
- src/components/PWAInstallModal.tsx (8,200 bytes)
- src/components/UserAccountButton.tsx (2,100 bytes)
- src/components/UserAuthModal.tsx (15,127 bytes)
- src/components/WhatsAppReminderModal.tsx (19,999 bytes)
- src/components/MocksTracker.tsx (14,212 bytes)
- src/components/RevisionCockpit.tsx (11,838 bytes)
- src/components/MussoorieRoadmap.tsx (16,310 bytes)
- src/components/TopicsList.tsx (35,477 bytes)
- src/components/DataSettings.tsx (30,783 bytes)

**mussoorie_part_02_of_02.txt**
- src/components/TodayDashboard.tsx (50,632 bytes)
- src/App.tsx (27,582 bytes)
- .aistudio/artifacts/brain/36e4f885-0688-4977-8d46-a35d28ce34c4/implementation_plan.md (12,462 bytes)
- .aistudio/artifacts/brain/36e4f885-0688-4977-8d46-a35d28ce34c4/implementation_plan.md.metadata.json (345 bytes)
- bun.lock (193,936 bytes)

## Not included in the text parts

- Images (cannot be turned into text): `src/assets/images/` (3 JPGs: logo, hero, pine footer), `public/pwa-192x192.png`, `public/pwa-512x512.png`, `public/favicon.ico`, `public/assets/aistudio/*.png`. The code uses the logo/hero/footer JPGs and the two PWA icons.
- Three files inside `.aistudio/` that are exact copies of images already in `public/`.

## Rebuilding the app

`python restore.py --parts . --out mussoorie_app --zip mission-mussoorie-2027.zip` rebuilds the folder tree (each file checked against its SHA-256) and copies the images back from the original zip. Then `npm install && npm run dev`.
