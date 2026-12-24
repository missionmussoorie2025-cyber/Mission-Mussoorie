import type { AppLang } from "./staticTranslations";

type TargetLang = Exclude<AppLang, "en">;

const EXACT_PATTERNS: Record<TargetLang, Record<string, string>> = {
  hi: {
    "None": "कोई नहीं",
    "None of the above": "उपर्युक्त में से कोई नहीं",
    "All of the above": "उपर्युक्त सभी",
    "Only one": "केवल एक",
    "Only two": "केवल दो",
    "Only three": "केवल तीन",
    "Only four": "केवल चार",
    "Only five": "केवल पाँच",
    "All two": "दोनों",
    "All three": "सभी तीन",
    "All four": "सभी चार",
    "All five": "सभी पाँच",
    "Both (a) and (b)": "(a) और (b) दोनों",
    "Neither (a) nor (b)": "न तो (a) और न ही (b)",
    "Statement-I is correct but Statement-II is incorrect":
      "कथन-I सही है किंतु कथन-II गलत है",
    "Statement-I is incorrect but Statement-II is correct":
      "कथन-I गलत है किंतु कथन-II सही है",
    "Both Statement-I and Statement-II are correct and Statement-II is the correct explanation for Statement-I":
      "कथन-I और कथन-II दोनों सही हैं तथा कथन-II, कथन-I की सही व्याख्या है",
    "Both Statement-I and Statement-II are correct and Statement-II is not the correct explanation for Statement-I":
      "कथन-I और कथन-II दोनों सही हैं किंतु कथन-II, कथन-I की सही व्याख्या नहीं है",
    "Both Statement-I and Statement-II are correct, and Statement-II is the correct explanation for Statement-I":
      "कथन-I और कथन-II दोनों सही हैं, तथा कथन-II, कथन-I की सही व्याख्या है",
    "Both Statement-I and Statement-II are correct, and Statement-II is not the correct explanation for Statement-I":
      "कथन-I और कथन-II दोनों सही हैं, किंतु कथन-II, कथन-I की सही व्याख्या नहीं है",
    "Both Statement I and Statement II are correct and Statement II is the correct explanation for Statement I":
      "कथन I और कथन II दोनों सही हैं तथा कथन II, कथन I की सही व्याख्या है",
    "Both Statement I and Statement II are correct and Statement II is not the correct explanation for Statement I":
      "कथन I और कथन II दोनों सही हैं किंतु कथन II, कथन I की सही व्याख्या नहीं है",
    "Statement I is correct but Statement II is incorrect":
      "कथन I सही है किंतु कथन II गलत है",
    "Statement I is incorrect but Statement II is correct":
      "कथन I गलत है किंतु कथन II सही है"
  },
  gu: {
    "None": "એક પણ નહીં",
    "None of the above": "ઉપરોક્ત પૈકી કોઈ નહીં",
    "All of the above": "ઉપરોક્ત તમામ",
    "Only one": "ફક્ત એક",
    "Only two": "ફક્ત બે",
    "Only three": "ફક્ત ત્રણ",
    "Only four": "ફક્ત ચાર",
    "Only five": "ફક્ત પાંચ",
    "All two": "બંને",
    "All three": "તમામ ત્રણ",
    "All four": "તમામ ચાર",
    "All five": "તમામ પાંચ",
    "Both (a) and (b)": "(a) અને (b) બંને",
    "Neither (a) nor (b)": "(a) કે (b) બંનેમાંથી એક પણ નહીં",
    "Statement-I is correct but Statement-II is incorrect":
      "વિધાન-I સાચું છે પરંતુ વિધાન-II ખોટું છે",
    "Statement-I is incorrect but Statement-II is correct":
      "વિધાન-I ખોટું છે પરંતુ વિધાન-II સાચું છે",
    "Both Statement-I and Statement-II are correct and Statement-II is the correct explanation for Statement-I":
      "વિધાન-I અને વિધાન-II બંને સાચાં છે અને વિધાન-II એ વિધાન-I ની સાચી સમજૂતી છે",
    "Both Statement-I and Statement-II are correct and Statement-II is not the correct explanation for Statement-I":
      "વિધાન-I અને વિધાન-II બંને સાચાં છે પરંતુ વિધાન-II એ વિધાન-I ની સાચી સમજૂતી નથી",
    "Both Statement-I and Statement-II are correct, and Statement-II is the correct explanation for Statement-I":
      "વિધાન-I અને વિધાન-II બંને સાચાં છે, અને વિધાન-II એ વિધાન-I ની સાચી સમજૂતી છે",
    "Both Statement-I and Statement-II are correct, and Statement-II is not the correct explanation for Statement-I":
      "વિધાન-I અને વિધાન-II બંને સાચાં છે, પરંતુ વિધાન-II એ વિધાન-I ની સાચી સમજૂતી નથી",
    "Both Statement I and Statement II are correct and Statement II is the correct explanation for Statement I":
      "વિધાન I અને વિધાન II બંને સાચાં છે અને વિધાન II એ વિધાન I ની સાચી સમજૂતી છે",
    "Both Statement I and Statement II are correct and Statement II is not the correct explanation for Statement I":
      "વિધાન I અને વિધાન II બંને સાચાં છે પરંતુ વિધાન II એ વિધાન I ની સાચી સમજૂતી નથી",
    "Statement I is correct but Statement II is incorrect":
      "વિધાન I સાચું છે પરંતુ વિધાન II ખોટું છે",
    "Statement I is incorrect but Statement II is correct":
      "વિધાન I ખોટું છે પરંતુ વિધાન II સાચું છે"
  }
};

const LIST_ITEM_RE = /^(?:\d+|[IVX]+|\([a-d1-4]\))$/;

function formatNumberList(raw: string, conj: string): string | null {
  const parts = raw
    .replace(/\s+and\s+/gi, ",")
    .split(",")
    .map((p) => p.trim())
    .filter(Boolean);
  if (parts.length === 0) return null;
  if (!parts.every((p) => LIST_ITEM_RE.test(p))) return null;
  if (parts.length === 1) return parts[0];
  if (parts.length === 2) return `${parts[0]} ${conj} ${parts[1]}`;
  return `${parts.slice(0, -1).join(", ")} ${conj} ${parts[parts.length - 1]}`;
}

/**
 * Deterministic 0ms inbuilt translator for standard UPSC Prelims MCQ option patterns
 * (covers >3,800 out of 6,400 Prelims options across 2011–2026 without any API call).
 */
export function translateUpscPattern(
  text: string,
  targetLang: AppLang
): string | null {
  if (targetLang === "en" || !text) return null;
  const trimmed = text.trim();
  if (!trimmed) return null;

  const exact = EXACT_PATTERNS[targetLang][trimmed];
  if (exact) return exact;

  const conjAnd = targetLang === "hi" ? "और" : "અને";
  const onlyPrefix = targetLang === "hi" ? "केवल " : "ફક્ત ";

  // "Both 1 and 2" / "Both I and II"
  const bothMatch = trimmed.match(/^Both\s+(.+?)\s+and\s+(.+)$/i);
  if (bothMatch && LIST_ITEM_RE.test(bothMatch[1].trim()) && LIST_ITEM_RE.test(bothMatch[2].trim())) {
    const a = bothMatch[1].trim();
    const b = bothMatch[2].trim();
    return targetLang === "hi"
      ? `${a} और ${b} दोनों`
      : `${a} અને ${b} બંને`;
  }

  // "Neither 1 nor 2" / "Neither I nor II"
  const neitherMatch = trimmed.match(/^Neither\s+(.+?)\s+nor\s+(.+)$/i);
  if (neitherMatch && LIST_ITEM_RE.test(neitherMatch[1].trim()) && LIST_ITEM_RE.test(neitherMatch[2].trim())) {
    const a = neitherMatch[1].trim();
    const b = neitherMatch[2].trim();
    return targetLang === "hi"
      ? `न तो ${a} और न ही ${b}`
      : `ન તો ${a} કે ન તો ${b}`;
  }

  // "1 only", "1 and 2 only", "1, 2 and 3 only", "I and II only"
  const onlySuffixMatch = trimmed.match(/^(.+?)\s+only$/i);
  if (onlySuffixMatch) {
    const formatted = formatNumberList(onlySuffixMatch[1], conjAnd);
    if (formatted) {
      return `${onlyPrefix}${formatted}`;
    }
  }

  // "1 and 2", "1, 2 and 3", "1, 2, 3 and 4"
  if (/\band\b/i.test(trimmed)) {
    const formatted = formatNumberList(trimmed, conjAnd);
    if (formatted) {
      return formatted;
    }
  }

  return null;
}
