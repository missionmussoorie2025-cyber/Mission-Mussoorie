import { QDATA as GS_QDATA, SUBJECTS as GS_SUBJECTS, SubjectKey } from '../data/lighthousePrelims';

interface MicroThemeInfo {
  count: number;
  years: Set<number>;
}

interface ThemeInfo {
  themeName: string;
  totalCount: number;
  microThemes: Map<string, MicroThemeInfo>;
}

interface SubjectThemeData {
  subjectName: string;
  totalQuestions: number;
  themes: Map<string, ThemeInfo>;
}

export function generatePrelimsThemesReport(): Map<SubjectKey, SubjectThemeData> {
  const report = new Map<SubjectKey, SubjectThemeData>();

  const subjectKeys = Object.keys(GS_SUBJECTS) as SubjectKey[];
  for (const sKey of subjectKeys) {
    report.set(sKey, {
      subjectName: GS_SUBJECTS[sKey][0],
      totalQuestions: 0,
      themes: new Map<string, ThemeInfo>(),
    });
  }

  const years = Object.keys(GS_QDATA).map(Number).sort((a, b) => b - a);

  for (const year of years) {
    const questions = GS_QDATA[String(year)] || [];
    for (const q of questions) {
      let subjectKey: SubjectKey | undefined = undefined;
      for (const sKey of subjectKeys) {
        if (GS_SUBJECTS[sKey][0].toLowerCase() === q.s.toLowerCase() || sKey === q.s) {
          subjectKey = sKey;
          break;
        }
      }

      if (!subjectKey) {
        for (const sKey of subjectKeys) {
          if (q.s.toLowerCase().includes(GS_SUBJECTS[sKey][0].toLowerCase()) || GS_SUBJECTS[sKey][0].toLowerCase().includes(q.s.toLowerCase())) {
            subjectKey = sKey;
            break;
          }
        }
      }

      if (!subjectKey) continue;

      const subData = report.get(subjectKey)!;
      subData.totalQuestions += 1;

      const themeName = q.tp ? q.tp.trim() : 'General / Miscellaneous';
      const microThemeName = q.mt ? q.mt.trim() : 'General Concept';

      if (!subData.themes.has(themeName)) {
        subData.themes.set(themeName, {
          themeName,
          totalCount: 0,
          microThemes: new Map<string, MicroThemeInfo>(),
        });
      }

      const themeInfo = subData.themes.get(themeName)!;
      themeInfo.totalCount += 1;

      if (!themeInfo.microThemes.has(microThemeName)) {
        themeInfo.microThemes.set(microThemeName, {
          count: 0,
          years: new Set<number>(),
        });
      }

      const microInfo = themeInfo.microThemes.get(microThemeName)!;
      microInfo.count += 1;
      microInfo.years.add(year);
    }
  }

  return report;
}
