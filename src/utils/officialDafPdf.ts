import { jsPDF } from "jspdf";
import { type DafFormState, UPSC_SERVICES_LIST } from "../data/dafSchema";
import {
  drawPdfSanskritFooter,
  drawPdfWatermark,
  preloadPdfBranding
} from "./pdfBranding";

const PAGE_W = 595.28; // A4 width in pt
const PAGE_H = 841.89; // A4 height in pt
const MARGIN_L = 26;
const MARGIN_R = 26;
const MAX_X = PAGE_W - MARGIN_R; // 569.28
const PIPE_X = 240; // Consistent vertical '|' separator column
const VAL_X = 247;
const FOOTER_Y = 795;
const FOOTER_H = 28;
const BODY_BOTTOM_LIMIT = 782;

const OFFICIAL_23_SERVICES: string[] = [
  "Indian Administrative Service",
  "Indian Foreign Service",
  "Indian Police Service",
  'Indian Audit and Accounts Service, Group "A"',
  'Indian Civil Accounts Service ,Group "A"',
  'Indian Corporate Law Service ,Group "A"',
  'Indian Defence Accounts Service ,Group "A"',
  'Indian Defence Estates Service, Group "A"',
  'Indian Information Service, Group "A"',
  'Indian Postal Service,Group "A"',
  'Indian Post & Telecommunication Accounts and Finance Service, Group "A"',
  'Indian Railway Management Service (Traffic), Group "A"',
  'Indian Railway Management Service (Personnel), Group "A"',
  'Indian Railway Management Service (Accounts), Group "A"',
  'Indian Railway Protection Force Service, Group "A"',
  'Indian Revenue Service (Customs & Indirect Taxes) Group "A"',
  'Indian Revenue Service, (Income Tax) Group "A"',
  'Indian Trade Service, Group "A" (Gr. III)',
  "Armed Forces Headquarters Civil Service , Group 'B'(Section Officer's Grade)",
  'Delhi , Andaman and Nicobar Islands, Lakshadweep, Daman & Diu and Dadra & Nagar Haveli Civil Service (DANICS), Group "B"',
  'Delhi , Andaman and Nicobar Islands, Lakshadweep, Daman & Diu and Dadra & Nagar Haveli Police Service (DANIPS), Group "B"',
  'Pondicherry Civil Service (PONDICS), Group "B"',
  'Pondicherry Police Service (PONDIPS), Group "B"'
];

function matchServicePreference(
  serviceName: string,
  daf?: DafFormState
): string {
  if (!daf) return "";
  const prefs = [daf.pref1, daf.pref2, daf.pref3, daf.pref4, daf.pref5];
  const lowerSvc = serviceName.toLowerCase();
  for (let i = 0; i < prefs.length; i++) {
    const p = (prefs[i] || "").trim().toLowerCase();
    if (!p) continue;
    // Match either by exact service name, core name before comma/Group, or acronym in parens
    const core = lowerSvc.split(",")[0].split(" group")[0].trim();
    const acronymMatch = p.match(/\(([^)]+)\)/);
    const acronym = acronymMatch ? acronymMatch[1].trim() : "";
    if (
      p.includes(core) ||
      core.includes(p) ||
      (acronym.length >= 3 && lowerSvc.includes(acronym))
    ) {
      return String(i + 1).padStart(2, "0");
    }
  }
  // Check custom UPSC_SERVICES_LIST aliases
  for (let i = 0; i < prefs.length; i++) {
    const p = (prefs[i] || "").trim();
    if (!p) continue;
    const idx = UPSC_SERVICES_LIST.findIndex(
      (item) => item.toLowerCase() === p.toLowerCase()
    );
    if (idx !== -1) {
      const targetCore = UPSC_SERVICES_LIST[idx]
        .toLowerCase()
        .replace(/\s*\([^)]*\)/g, "")
        .trim();
      if (lowerSvc.includes(targetCore)) {
        return String(i + 1).padStart(2, "0");
      }
    }
  }
  return "";
}

export interface OfficialDafPdfOptions {
  daf?: DafFormState;
  includeCandidateData: boolean;
  apiBaseUrl?: string;
}

export async function downloadOfficialUpscDafPdf(
  options: OfficialDafPdfOptions
): Promise<void> {
  const { daf, includeCandidateData, apiBaseUrl = "" } = options;
  const branding = await preloadPdfBranding(apiBaseUrl);
  const val = (v?: string): string =>
    includeCandidateData && v ? v.trim().toUpperCase() : "";
  const rawVal = (v?: string): string =>
    includeCandidateData && v ? v.trim() : "";

  const doc = new jsPDF({ unit: "pt", format: "a4" });
  doc.setTextColor(0, 0, 0);
  doc.setDrawColor(0, 0, 0);

  let y = 42;

  const startNewPage = () => {
    doc.addPage();
    y = 46;
  };

  const ensureSpace = (needed: number) => {
    if (y + needed > BODY_BOTTOM_LIMIT) {
      startNewPage();
    }
  };

  // Helper: draw a two-column key | value row with exact '|' separator at x = PIPE_X
  const drawPipeRow = (
    label: string,
    value: string,
    opts?: {
      labelX?: number;
      labelBold?: boolean;
      fontSize?: number;
      lineH?: number;
      gapAfter?: number;
      pipeOnAllLines?: boolean;
    }
  ) => {
    const labelX = opts?.labelX ?? MARGIN_L;
    const fontSize = opts?.fontSize ?? 10;
    const lineH = opts?.lineH ?? 13;
    const gapAfter = opts?.gapAfter ?? 3.5;
    const labelMaxW = PIPE_X - labelX - 6;
    const valMaxW = MAX_X - VAL_X;

    doc.setFont("times", opts?.labelBold ? "bold" : "normal");
    doc.setFontSize(fontSize);
    const labelLines = label
      ? (doc.splitTextToSize(label, labelMaxW) as string[])
      : [""];

    doc.setFont("times", "bold");
    doc.setFontSize(fontSize);
    const valLines = value
      ? (doc.splitTextToSize(value, valMaxW) as string[])
      : [""];

    const totalLines = Math.max(labelLines.length, valLines.length);
    ensureSpace(totalLines * lineH + gapAfter);

    for (let i = 0; i < totalLines; i++) {
      if (labelLines[i]) {
        doc.setFont("times", opts?.labelBold ? "bold" : "normal");
        doc.text(labelLines[i], labelX, y);
      }
      if (i === 0 || opts?.pipeOnAllLines || valLines[i]) {
        doc.setFont("times", "normal");
        doc.text("|", PIPE_X, y);
      }
      if (valLines[i]) {
        doc.setFont("times", "bold");
        doc.text(valLines[i], VAL_X, y);
      }
      y += lineH;
    }
    y += gapAfter;
  };

  // Helper: draw a paragraph/note block
  const drawParagraph = (
    text: string,
    opts?: {
      x?: number;
      maxW?: number;
      fontSize?: number;
      lineH?: number;
      bold?: boolean;
      gapAfter?: number;
      align?: "left" | "center";
    }
  ) => {
    const x = opts?.x ?? MARGIN_L;
    const maxW = opts?.maxW ?? MAX_X - x;
    const fontSize = opts?.fontSize ?? 9.5;
    const lineH = opts?.lineH ?? 12.2;
    const gapAfter = opts?.gapAfter ?? 3;

    doc.setFont("times", opts?.bold ? "bold" : "normal");
    doc.setFontSize(fontSize);
    const lines = doc.splitTextToSize(text, maxW) as string[];
    ensureSpace(lines.length * lineH + gapAfter);

    for (const line of lines) {
      if (opts?.align === "center") {
        doc.text(line, PAGE_W / 2, y, { align: "center" });
      } else {
        doc.text(line, x, y);
      }
      y += lineH;
    }
    y += gapAfter;
  };

  // Helper: draw a bordered table
  const drawTable = (
    columns: Array<{ header: string; width: number; align?: "left" | "center" }>,
    rows: string[][],
    opts?: {
      x?: number;
      fontSize?: number;
      headerFontSize?: number;
      lineH?: number;
      cellPadX?: number;
      cellPadY?: number;
      minRowH?: number;
    }
  ) => {
    const startX = opts?.x ?? 24;
    const fontSize = opts?.fontSize ?? 9;
    const headerFontSize = opts?.headerFontSize ?? 9;
    const lineH = opts?.lineH ?? 11;
    const padX = opts?.cellPadX ?? 4;
    const padY = opts?.cellPadY ?? 4;
    const minRowH = opts?.minRowH ?? 20;
    const totalW = columns.reduce((acc, c) => acc + c.width, 0);

    // Compute header height
    doc.setFont("times", "normal");
    doc.setFontSize(headerFontSize);
    const headerWrapped = columns.map((col) =>
      doc.splitTextToSize(col.header, col.width - padX * 2) as string[]
    );
    const maxHeaderLines = Math.max(...headerWrapped.map((l) => l.length), 1);
    const headerH = maxHeaderLines * lineH + padY * 2;

    ensureSpace(headerH + minRowH);

    // Draw header row
    doc.setLineWidth(0.7);
    let cx = startX;
    for (let i = 0; i < columns.length; i++) {
      const col = columns[i];
      doc.rect(cx, y, col.width, headerH);
      const lines = headerWrapped[i];
      let ty = y + padY + headerFontSize * 0.85;
      for (const ln of lines) {
        if (col.align === "center") {
          doc.text(ln, cx + col.width / 2, ty, { align: "center" });
        } else {
          doc.text(ln, cx + padX, ty);
        }
        ty += lineH;
      }
      cx += col.width;
    }
    y += headerH;

    // Draw body rows
    for (const row of rows) {
      doc.setFont("times", "bold");
      doc.setFontSize(fontSize);
      const cellWrapped = columns.map((col, idx) => {
        const cellText = row[idx] ?? "";
        return cellText
          ? (doc.splitTextToSize(cellText, col.width - padX * 2) as string[])
          : [];
      });
      const maxCellLines = Math.max(...cellWrapped.map((l) => l.length), 1);
      const rowH = Math.max(minRowH, maxCellLines * lineH + padY * 2);

      if (y + rowH > BODY_BOTTOM_LIMIT) {
        startNewPage();
        // Redraw header on continuation page
        doc.setFont("times", "normal");
        doc.setFontSize(headerFontSize);
        let hcx = startX;
        for (let i = 0; i < columns.length; i++) {
          const col = columns[i];
          doc.rect(hcx, y, col.width, headerH);
          const lines = headerWrapped[i];
          let ty = y + padY + headerFontSize * 0.85;
          for (const ln of lines) {
            if (col.align === "center") {
              doc.text(ln, hcx + col.width / 2, ty, { align: "center" });
            } else {
              doc.text(ln, hcx + padX, ty);
            }
            ty += lineH;
          }
          hcx += col.width;
        }
        y += headerH;
      }

      cx = startX;
      for (let i = 0; i < columns.length; i++) {
        const col = columns[i];
        doc.rect(cx, y, col.width, rowH);
        const lines = cellWrapped[i];
        const isFirstCol = i === 0;
        doc.setFont("times", isFirstCol ? "normal" : "bold");
        doc.setFontSize(fontSize);
        let ty = y + padY + fontSize * 0.85;
        for (const ln of lines) {
          if (col.align === "center") {
            doc.text(ln, cx + col.width / 2, ty, { align: "center" });
          } else {
            doc.text(ln, cx + padX, ty);
          }
          ty += lineH;
        }
        cx += col.width;
      }
      y += rowH;
    }

    // Touch totalW so lint stays clean
    void totalW;
    y += 8;
  };

  // =========================================================================
  // PAGE 1/11: HEADER, BLANK PHOTO BOX & ITEMS 1 TO 7
  // =========================================================================
  if (branding) {
    doc.addImage(
      branding.headerLogo.dataUrl,
      branding.headerLogo.format,
      MARGIN_L,
      24,
      54,
      54,
      undefined,
      "FAST"
    );
  }
  doc.setFont("times", "bold");
  doc.setFontSize(13);
  doc.text("UNION PUBLIC SERVICE COMMISSION", PAGE_W / 2, 42, {
    align: "center"
  });
  doc.setFontSize(12.5);
  doc.text("DETAILED APPLICATION FORM", PAGE_W / 2, 59, {
    align: "center"
  });
  doc.setFontSize(11.5);
  doc.text("CIVIL SERVICES EXAMINATION", PAGE_W / 2, 76, {
    align: "center"
  });

  // Top summary fields (left)
  const ridText = val(daf?.rollNumber);
  const topFields: Array<[string, string, number]> = [
    ["RID. :", ridText, 96],
    ["Name :", val(daf?.fullName), 96],
    ["Have you ever changed your name? :", "", 206],
    ["Email :", rawVal("") , 96],
    ["Mobile :", rawVal(""), 96]
  ];
  let sy = 104;
  for (const [lbl, v, vx] of topFields) {
    doc.setFont("times", "normal");
    doc.setFontSize(11);
    doc.text(lbl, MARGIN_L, sy);
    if (v) {
      doc.setFont("times", "bold");
      doc.text(v, vx, sy);
    }
    sy += 16.5;
  }

  // Blank Photo Box (top-right) — Leave space completely blank for Photo
  const photoX = 452;
  const photoY = 95;
  const photoW = 114;
  const photoImgH = 108;
  const photoCapH = 16;
  doc.setLineWidth(1.2);
  doc.rect(photoX, photoY, photoW, photoImgH + photoCapH);
  doc.setLineWidth(0.7);
  doc.rect(photoX + 3, photoY + 3, photoW - 6, photoImgH - 4);
  doc.line(photoX, photoY + photoImgH, photoX + photoW, photoY + photoImgH);

  // Horizontal rule below header block
  doc.setLineWidth(0.8);
  doc.line(24, 229, 571, 229);
  y = 248;

  drawPipeRow("1. (a) Date of Birth", val(daf?.dob), { labelBold: true });
  drawPipeRow("   (b) Age Relaxation claimed", "", { gapAfter: 8 });

  drawPipeRow(
    "2. (a) Address for correspondence to which Communication is to be sent",
    val(daf?.correspondenceAddress),
    { pipeOnAllLines: true, gapAfter: 2 }
  );
  drawPipeRow("Post Office:", "", { labelX: 86, gapAfter: 2 });
  drawPipeRow("City:", "", { labelX: 86, gapAfter: 2 });
  drawPipeRow("District:", "", { labelX: 86, gapAfter: 2 });
  drawPipeRow("State :", "", { labelX: 86, gapAfter: 2 });
  drawPipeRow("Pin Code :", "", { labelX: 86, gapAfter: 3 });

  drawPipeRow("   (b) Telephone No. (with STD Code)", "", { gapAfter: 2 });
  drawPipeRow("   (c) Mobile No.", "", { gapAfter: 2 });
  drawPipeRow("   (c.1) Alternate Mobile No.", "", { gapAfter: 2 });
  drawPipeRow("   (d) Fax No.", "", { gapAfter: 2 });
  drawPipeRow("   (e) E-mail address", "", { gapAfter: 2 });
  drawPipeRow("   (f) Permanent Postal Address", val(daf?.permanentAddress), {
    pipeOnAllLines: true,
    gapAfter: 2
  });
  drawPipeRow("Post Office:", "", { labelX: 86, gapAfter: 2 });
  drawPipeRow("City:", "", { labelX: 86, gapAfter: 2 });
  drawPipeRow("District:", "", { labelX: 86, gapAfter: 2 });
  drawPipeRow("State :", "", { labelX: 86, gapAfter: 2 });
  drawPipeRow("Pin Code :", "", { labelX: 86, gapAfter: 7 });

  drawPipeRow("3. Gender :", val(daf?.gender), { labelBold: true, gapAfter: 6 });
  drawPipeRow("4. Marital Status :", val(daf?.maritalStatus), {
    labelBold: true,
    gapAfter: 1
  });
  drawPipeRow("(If Married, Nationality of spouse)", val(daf?.spouseDetails), {
    gapAfter: 4
  });
  drawPipeRow("5. (a) Citizenship :", val(daf?.citizenship), {
    labelBold: true,
    gapAfter: 2
  });
  drawPipeRow("   (b) Nationality :", "", { gapAfter: 6 });
  drawPipeRow("6. Mother tongue :", val(daf?.motherTongue), {
    labelBold: true,
    gapAfter: 7
  });

  doc.setFont("times", "bold");
  doc.setFontSize(10);
  doc.text("7. Place of Birth :", MARGIN_L, y);
  y += 14;
  drawPipeRow("If born in India:", "", { labelX: 48, gapAfter: 2 });
  drawPipeRow("Post Office", val(daf?.birthPlace), { labelX: 48, gapAfter: 2 });

  // =========================================================================
  // PAGE 2/11: ITEM 7 CONT., ITEM 8 (COMMUNITY) & ITEM 9.1 (a)-(f)
  // =========================================================================
  startNewPage();
  drawPipeRow("City/Town/Village", val(daf?.birthPlace), { labelX: 48, gapAfter: 2 });
  drawPipeRow("District", val(daf?.homeDistrict), { labelX: 48, gapAfter: 2 });
  drawPipeRow("State", val(daf?.homeState), { labelX: 48, gapAfter: 2 });
  drawPipeRow("Pincode", "", { labelX: 48, gapAfter: 8 });

  drawPipeRow("8. (a) Community", val(daf?.category), { labelBold: true, gapAfter: 4 });

  drawParagraph(
    "Note 1: No change in the community status already indicated by candidate in his / her application form for this examination will be allowed by the Commission except in the circumstances mentioned in the Rule 26 of CSE Rules, 2025.",
    { gapAfter: 3 }
  );
  drawParagraph(
    "Note 2: In case you are a SC or ST category candidate, upload a scanned copy of certificate in prescribed format in support of your claim. The certificate must be issued latest by the date of closure of online application form for Civil Services (Preliminary) Examination, 2025.",
    { gapAfter: 3 }
  );
  drawParagraph(
    "Note 3: In case you are EWS Category candidate, upload a scanned copy of \u2018Income and Asset Certificate\u2019 in prescribed format based on the income for Financial Year 2023-24 (i.e. for the period from 1st April, 2023 to 31st March, 2024) in support of your claim. Certificate based on the income of any other Financial Year shall not be treated as valid. The Certificate must be issued on/after 01.04.2024 (after the completion of FY 2023-24) but not later than the closing date of the application for Civil Services (Preliminary) Examination-2025. Such candidates must meet the Income and Asset criteria issued by the Central Government.",
    { gapAfter: 3 }
  );
  drawParagraph(
    "Note 4: In case you are an OBC Category candidate, upload a scanned copy of OBC (Non-Creamy Layer) certificate in prescribed format based on the income for the Financial Years (FYs) 2023-24, 2022-23 and 2021-22. The Certificate must be issued on/after 01.04.2024 (after the completion of FY 2023-24) but not later than the closing date of the application for Civil Services (Preliminary) Examination-2025",
    { gapAfter: 7 }
  );

  drawPipeRow("(b) Certificate No.", "", { labelX: 34, gapAfter: 2 });
  drawPipeRow("(c) Date of issue", "", { labelX: 34, gapAfter: 2 });
  drawPipeRow("(d) Designation of issuing authority", "", { labelX: 34, gapAfter: 2 });
  drawPipeRow("(e) Full address of issuing authority", "", { labelX: 34, gapAfter: 6 });
  drawPipeRow(
    "(f) Name of the Caste as mentioned in the Community Certificate and Name of the issuing State. [For SC/ST/OBC Candidates]",
    "",
    { labelX: 34, pipeOnAllLines: true, gapAfter: 4 }
  );
  drawPipeRow(
    "(g) If you belong to any of the minority Communities notified by the Government (Muslim/Christians/Sikhs/Buddhists/ Zoroastrians[Parsi]/Jains)",
    "",
    { labelX: 34, gapAfter: 3 }
  );
  drawPipeRow("(h) If yes, Name of the Minority community", "", {
    labelX: 34,
    gapAfter: 8
  });

  drawPipeRow("9.1.(a) Whether you are a PwBD/PwD candidate", val(daf?.pwbdStatus), {
    gapAfter: 3
  });
  drawPipeRow("(b)(1) Category", "", { labelX: 34, gapAfter: 3 });
  drawPipeRow("(b).2 Indicate Form Type of the Certificate of Disability", "", {
    labelX: 34,
    gapAfter: 3
  });
  drawPipeRow(
    "(c) Percentage of disability as indicated in the Certificate of Disability",
    "",
    { labelX: 34, gapAfter: 3 }
  );
  drawPipeRow("(d) Certificate No.", "", { labelX: 34, gapAfter: 3 });
  drawPipeRow("(e) Date of Issue", "", { labelX: 34, gapAfter: 3 });
  drawPipeRow("(f) Designation of issuing authority", "", {
    labelX: 34,
    gapAfter: 4
  });

  // =========================================================================
  // PAGE 3/11: ITEM 9.1 (g)-(j)(i) & NOTES 1-4
  // =========================================================================
  startNewPage();
  drawPipeRow("(g) Full address of issuing authority", "", {
    labelX: 34,
    gapAfter: 4
  });
  drawPipeRow(
    "(h) Are you a PwBD/PwD candidate [as per column 9.1.(a)] having physical limitation to write?(If Yes, upload scanned copy of the requisite certificate as per Appendix-V (for PwBD) / Appendix-VII (for PwD)of the Notice of CSE, 2025 dated 22nd January, 2025)",
    "",
    { labelX: 34, gapAfter: 5 }
  );
  drawPipeRow("(i) Do you want to avail Compensatory Time", "", {
    labelX: 34,
    gapAfter: 4
  });
  drawPipeRow("(j) Would you require scribe in the Examination", "", {
    labelX: 34,
    gapAfter: 7
  });

  drawParagraph(
    "Note 1: The Persons with Benchmark Disabilities(PwBD)in the categories of blindness, locomotor disability (both arm affected \u2013 BA) and cerebral palsy will be eligible for the facility of scribe. In case of other category of Persons with Benchmark Disabilities as defined under section 2(r) of the RPWD Act, 2016, such candidates will be eligible for the facility of scribe on production of a certificate to the effect that the person concerned has physical limitation to write, and scribe is essential to write examination on behalf, from the Chief Medical Officer/ Civil Surgeon/ Medical Superintendent of a Government Health Care institution as per proforma at Appendix-V of the Notice of CSE, 2025 dated, 22nd January, 2025.\nFurther, for persons with specified disabilities (PwD) covered under the definition of Section 2(s) of the RPwD Act, 2016 but not covered under the definition of Section 2(r) of the said Act, i.e. persons having less than 40% disability and having difficulty in writing will be eligible for the facility of scribe subject to production of a certificate from the competent medical authority of a Government healthcare institution as per proforma at Appendix-VII of the Notice of CSE-2025 dated 22nd January, 2025 to the effect that person concerned has limitation to write and that scribe is essential to write examination on his/her behalf.\nFacility of Scribe to eligible candidates will be provided, if desired by them.",
    { gapAfter: 3 }
  );
  drawParagraph(
    "Note 2: The candidates have discretion of opting for their own scribe or request the Commission for the same.",
    { gapAfter: 3 }
  );
  drawParagraph(
    "Note 3: The qualification of the Commission\u2019s scribe as well as own scribe will not be more than the minimum qualification criteria of the examination. However, the qualification of the scribe should always be matriculate or above.",
    { gapAfter: 3 }
  );
  drawParagraph(
    "Note 4: The Persons with Benchmark Disabilities(PwBD) in the category of blindness, locomotor disability (both arm affected \u2013 BA) and cerebral palsy will be eligible for Compensatory Time of twenty minutes per hour of the examination. In case of other categories of Persons with Benchmark Disabilities, such candidates will be eligible for this facility on production of a certificate to the effect that the person concerned has physical limitation to write from the Chief Medical Officer/ Civil Surgeon/ Medical Superintendent of a Government Health Care institution as per proforma at Appendix \u2013 V of the Notice of CSE, 2025 dated 22nd January, 2025.\nFurther, for persons with specified disabilities(PwD) covered under the definition of Section 2(s) of the RPwD Act, 2016 but not covered under the definition of Section 2(r) of the said Act, i.e. persons having less than 40% disability and having difficulty in writing will be eligible for compensatory time subject to production of a certificate to the effect that person concerned has limitation to write from the competent medical authority of a Government healthcare institution as per proforma at Appendix-VII of the Notice of CSE-2025 dated 22nd January, 2025.\nFacility of Compensatory time to eligible candidates will be provided, if desired by them.",
    { gapAfter: 6 }
  );

  drawPipeRow('(j)(i) If yes, "Commission\'s Scribe" or "Own Scribe"', "", {
    labelX: 34,
    gapAfter: 4
  });

  // =========================================================================
  // PAGE 4/11: ITEM 9.1(k)-(l), 9.2, 10, 11, 12(a)-(c)
  // =========================================================================
  startNewPage();
  drawPipeRow("(k) Would you require any assistive device(s)", "", {
    labelX: 34,
    gapAfter: 3
  });
  drawPipeRow("(l) Would you require question paper in larger font size?", "", {
    labelX: 34,
    gapAfter: 6
  });

  drawParagraph(
    "Note: Larger font is only for PwBD Candidates suffering from Blindness/ Low Vision.",
    { bold: true, gapAfter: 8 }
  );

  drawPipeRow(
    "9. 2. (a) Have you ever been recommended as a PwBD candidate in the examinations conducted by the UPSC in the past?",
    "",
    { gapAfter: 5 }
  );
  drawParagraph(
    "(b). If yes, mention name and year of the examination(s) with Roll No.",
    { gapAfter: 3 }
  );
  drawTable(
    [
      { header: "Name of the Examination", width: 324 },
      { header: "Year of the Examination", width: 108 },
      { header: "Roll No.", width: 115 }
    ],
    [["", "", ""]],
    { minRowH: 22 }
  );

  drawPipeRow(
    "(c) Whether such recommendation was on the basis of the Certificate of Disability NOW UPLOADED by you for the CSE, 2025?",
    "",
    { labelX: 48, gapAfter: 4 }
  );
  drawPipeRow(
    "(d) After any such recommendation by the UPSC were you ever found UNFIT/ NOT RECOMMENDED by the Central Standing Medical Board or any other Medical Board constituted by the Government with regard to your physical disability?",
    "",
    { labelX: 48, gapAfter: 4 }
  );
  drawPipeRow("(e) If yes, provide details thereof", "", {
    labelX: 48,
    gapAfter: 8
  });

  drawPipeRow("10. Choice of Centre for Examination", val(daf?.mainsCentre), {
    labelBold: true,
    gapAfter: 8
  });

  doc.setFont("times", "bold");
  doc.setFontSize(10);
  doc.text("11.", MARGIN_L, y);
  y += 13;
  drawPipeRow(
    "(a)(i) Do you hail from Arunachal Pradesh/ Manipur/Meghalaya/Mizoram/Nagaland/ Sikkim and are claiming exemption from appearing in INDIAN LANGUAGE FOR PAPER A?",
    "",
    { labelX: 34, gapAfter: 4 }
  );
  drawPipeRow(
    "(ii) Are you a PwBD candidate falling under Deaf/Hard of Hearing category and seeking exemption from appearing in INDIAN LANGUAGE FOR PAPER A?",
    "",
    { labelX: 34, gapAfter: 3 }
  );
  drawPipeRow("(iii) Indian Language for Paper A", val(daf?.indianLanguagePaper), {
    labelX: 34,
    gapAfter: 3
  });
  drawPipeRow("(b) Optional Subject for paper VI & VII", val(daf?.optionalSubject), {
    labelX: 34,
    gapAfter: 8
  });

  drawPipeRow(
    "12. (a) Language Medium for Examination for Paper I to Paper V (Essay and General Studies)",
    val(daf?.mainsMedium),
    { gapAfter: 6 }
  );
  drawPipeRow(
    "(b) Language Medium for Examination for Paper VI to Paper VII (Optional Subject as at (b) of Col. 11 above)",
    val(daf?.mainsMedium),
    { labelX: 34, gapAfter: 6 }
  );
  drawParagraph("(c) In case of Sindhi and Santhali,", {
    x: 34,
    fontSize: 10,
    gapAfter: 2
  });

  // =========================================================================
  // PAGE 5/11: ITEM 12(c) CONT., 12(d), ITEM 13 (PARENTS) & ITEM 14.1(a)
  // =========================================================================
  startNewPage();
  drawPipeRow("type of script should be indicated by the candidate", "", {
    labelX: 34,
    gapAfter: 5
  });
  drawPipeRow("(d) Language Medium for Interview Test", val(daf?.interviewMedium), {
    labelX: 34,
    gapAfter: 8
  });

  drawPipeRow("13. (a) Name of Father", val(daf?.fatherName), {
    labelBold: true,
    lineH: 12,
    gapAfter: 1.5
  });
  drawPipeRow("(a.1) Status", val(daf?.fatherStatus), {
    labelX: 34,
    lineH: 12,
    gapAfter: 1.5
  });
  drawPipeRow("(b) Name of Mother", val(daf?.motherName), {
    labelX: 34,
    lineH: 12,
    gapAfter: 1.5
  });
  drawPipeRow("(b.1) Status", "", { labelX: 34, lineH: 12, gapAfter: 1.5 });
  drawPipeRow("(c) Nationality of Father", "", { labelX: 34, lineH: 12, gapAfter: 1.5 });
  drawPipeRow("(d) Nationality of Mother", "", { labelX: 34, lineH: 12, gapAfter: 1.5 });
  drawPipeRow("(e) Father's Profession:", val(daf?.fatherProfession), {
    labelX: 34,
    lineH: 12,
    gapAfter: 1.5
  });
  drawPipeRow("(f) Mother's Profession:", val(daf?.motherProfession), {
    labelX: 34,
    lineH: 12,
    gapAfter: 1.5
  });
  drawPipeRow("(g) If Father is in service, post held by him", "", {
    labelX: 34,
    lineH: 12,
    gapAfter: 1.5
  });
  drawPipeRow(
    "(g)(i) if retired indicate the post held by him at the time of his retirement, otherwise fill 'NOT APPLICABLE'",
    "",
    { labelX: 34, lineH: 12, gapAfter: 1.5 }
  );
  drawPipeRow("(h) If Mother is in service, post held by her", "", {
    labelX: 34,
    lineH: 12,
    gapAfter: 1.5
  });
  drawPipeRow(
    "(h)(i) if retired indicate the post held by her at the time of her retirement, otherwise fill 'NOT APPLICABLE'",
    "",
    { labelX: 34, lineH: 12, gapAfter: 1.5 }
  );
  drawPipeRow(
    "(i) Annual income of your Father for financial year 2023-2024",
    rawVal(daf?.fatherAnnualIncome),
    { labelX: 34, lineH: 12, gapAfter: 1.5 }
  );
  drawPipeRow("(j) Annual income of your Mother for financial year 2023-2024", "", {
    labelX: 34,
    lineH: 12,
    gapAfter: 1.5
  });
  drawPipeRow("(k) State to which your Father originally belongs", "", {
    labelX: 34,
    lineH: 12,
    gapAfter: 1.5
  });
  drawPipeRow("(l) District to which your Father originally belongs", "", {
    labelX: 34,
    lineH: 12,
    gapAfter: 1.5
  });
  drawPipeRow("(m) State to which your Mother originally belongs", "", {
    labelX: 34,
    lineH: 12,
    gapAfter: 1.5
  });
  drawPipeRow("(n) District to which your Mother originally belongs", "", {
    labelX: 34,
    lineH: 12,
    gapAfter: 2
  });

  drawPipeRow(
    "(o) Father's present postal Address (If deceased give last address)",
    "",
    { labelX: 34, pipeOnAllLines: true, lineH: 12, gapAfter: 1 }
  );
  drawPipeRow("Post Office:", "", { labelX: 86, lineH: 12, gapAfter: 1 });
  drawPipeRow("City:", "", { labelX: 86, lineH: 12, gapAfter: 1 });
  drawPipeRow("District:", "", { labelX: 86, lineH: 12, gapAfter: 1 });
  drawPipeRow("State :", "", { labelX: 86, lineH: 12, gapAfter: 1 });
  drawPipeRow("Pin Code :", "", { labelX: 86, lineH: 12, gapAfter: 2 });

  drawPipeRow(
    "(p) Mother's present postal Address (If deceased give last address)",
    "",
    { labelX: 34, pipeOnAllLines: true, lineH: 12, gapAfter: 1 }
  );
  drawPipeRow("Post Office:", "", { labelX: 86, lineH: 12, gapAfter: 1 });
  drawPipeRow("City:", "", { labelX: 86, lineH: 12, gapAfter: 1 });
  drawPipeRow("District:", "", { labelX: 86, lineH: 12, gapAfter: 1 });
  drawPipeRow("State :", "", { labelX: 86, lineH: 12, gapAfter: 1 });
  drawPipeRow("Pin Code :", "", { labelX: 86, lineH: 12, gapAfter: 6 });

  drawParagraph("14.1(a) Do you possess the prescribed Educational", {
    bold: true,
    fontSize: 10,
    gapAfter: 0
  });

  // =========================================================================
  // PAGE 6/11: ITEM 14.1 CONT., 14.2 TABLE, 14.3 TABLE, ITEM 15(i)
  // =========================================================================
  startNewPage();
  drawPipeRow(
    'Qualification (Vide rule-6 of the rules of the Examination)? Please upload a scanned copy of the Certificate if the answer is "YES"',
    "",
    { labelX: 34, gapAfter: 2 }
  );
  drawPipeRow("(b) Certificate No./Enrolment No./Roll No.", "", {
    labelX: 34,
    gapAfter: 2
  });
  drawPipeRow("(c) Date of issue", "", { labelX: 34, gapAfter: 2 });
  drawPipeRow("(d) Designation of issuing authority", "", {
    labelX: 34,
    gapAfter: 2
  });
  drawPipeRow("(e) Full address of issuing authority", "", {
    labelX: 34,
    gapAfter: 5
  });
  drawPipeRow(
    "(f)(i) Do you have any basic Educational Qualification or higher qualification obtained from a foreign institution?",
    "",
    { gapAfter: 10 }
  );

  drawParagraph(
    "14.2 Educational Qualifications : Commencing with Matriculation or equivalent examination till Graduation:-",
    { bold: true, fontSize: 10, gapAfter: 1 }
  );
  drawParagraph("(Please upload scanned copy of all Certificates/Degree)", {
    fontSize: 10,
    gapAfter: 4
  });

  // 14.2 Complex Table (exact column layout with CGPA split + Stream banner row)
  {
    const tx = 24;
    const cols142 = [68, 46, 56, 30, 32, 36, 84, 98, 97]; // sum = 547
    const headers142Top = [
      "Examination Passed",
      "Class/ Division /Grade",
      "Percentage of Marks(%)",
      "CGPA", // spans cols 3 & 4
      "",
      "Year of Passing",
      "Subject(s)",
      "Name of School/College /Institution",
      "Name of Board/University"
    ];

    doc.setLineWidth(0.7);
    doc.setFont("times", "normal");
    doc.setFontSize(8.5);
    const hdrH1 = 24;
    const hdrH2 = 16;
    const totalHdrH = hdrH1 + hdrH2;

    // Header cells
    let cx = tx;
    for (let i = 0; i < cols142.length; i++) {
      const w = cols142[i];
      if (i === 3) {
        // CGPA spanning box
        const cgpaW = cols142[3] + cols142[4];
        doc.rect(cx, y, cgpaW, hdrH1);
        doc.text("CGPA", cx + cgpaW / 2, y + 15, { align: "center" });
        doc.rect(cx, y + hdrH1, cols142[3], hdrH2);
        doc.text("Score", cx + cols142[3] / 2, y + hdrH1 + 11, {
          align: "center"
        });
        doc.rect(cx + cols142[3], y + hdrH1, cols142[4], hdrH2);
        doc.text("Out of", cx + cols142[3] + cols142[4] / 2, y + hdrH1 + 11, {
          align: "center"
        });
        cx += cgpaW;
        i++; // skip col 4
        continue;
      }
      doc.rect(cx, y, w, totalHdrH);
      const wrapped = doc.splitTextToSize(headers142Top[i], w - 6) as string[];
      let ty = y + 11;
      for (const ln of wrapped) {
        doc.text(ln, cx + w / 2, ty, { align: "center" });
        ty += 9.5;
      }
      cx += w;
    }
    y += totalHdrH;

    const draw142Row = (cells: string[], minH = 40) => {
      doc.setFontSize(8.5);
      const wrappedCells = cells.map((c, idx) =>
        c ? (doc.splitTextToSize(c, cols142[idx] - 6) as string[]) : []
      );
      const maxL = Math.max(...wrappedCells.map((l) => l.length), 1);
      const rh = Math.max(minH, maxL * 10 + 10);
      let rx = tx;
      for (let i = 0; i < cols142.length; i++) {
        const w = cols142[i];
        doc.rect(rx, y, w, rh);
        doc.setFont("times", i === 0 ? "normal" : "bold");
        let ty = y + 11;
        for (const ln of wrappedCells[i]) {
          doc.text(ln, rx + w / 2, ty, { align: "center" });
          ty += 10;
        }
        rx += w;
      }
      y += rh;
    };

    draw142Row([
      "10th or Equivalent",
      "",
      "",
      "",
      "",
      val(daf?.tenthYear),
      "",
      val(daf?.tenthBoard),
      ""
    ]);
    draw142Row([
      "12th or Equivalent",
      "",
      val(daf?.twelfthMarks),
      "",
      "",
      val(daf?.twelfthYear),
      "",
      val(daf?.twelfthBoard),
      ""
    ]);

    // Spanning "Stream at Graduation Level :--" bar
    const streamH = 18;
    const totalW142 = cols142.reduce((a, b) => a + b, 0);
    doc.rect(tx, y, totalW142, streamH);
    doc.setFont("times", "normal");
    doc.setFontSize(9);
    const streamLabel = "Stream at Graduation Level :--  ";
    doc.text(streamLabel + val(daf?.gradStream), tx + totalW142 / 2, y + 12, {
      align: "center"
    });
    y += streamH;

    draw142Row([
      val(daf?.gradDegree) || "Graduation / Equivalent",
      "",
      "",
      val(daf?.gradMarks),
      "",
      val(daf?.gradYear),
      val(daf?.gradStream),
      val(daf?.gradCollege),
      ""
    ]);
    y += 12;
  }

  // 14.3 Higher Educational Qualifications
  drawParagraph(
    "14.3 Higher Educational Qualifications : Commencing with Post Graduation or equivalent examination :-",
    { bold: true, fontSize: 10, gapAfter: 4 }
  );
  {
    const tx = 24;
    const cols143 = [56, 40, 38, 42, 48, 30, 30, 52, 65, 74, 72]; // sum = 547
    const headers143 = [
      "Examination Passed/ Appeared/ Appearing",
      "Class/ Division /Grade",
      "Year of Passing",
      "Date of Joining",
      "Likely date of Completion",
      "CGPA",
      "",
      "Percentage of Marks(%)",
      "Subject(s)",
      "College/Institution",
      "Board/ University"
    ];

    doc.setLineWidth(0.7);
    doc.setFont("times", "normal");
    doc.setFontSize(8);
    const hdrH1 = 26;
    const hdrH2 = 16;
    const totalHdrH = hdrH1 + hdrH2;

    let cx = tx;
    for (let i = 0; i < cols143.length; i++) {
      const w = cols143[i];
      if (i === 5) {
        const cgpaW = cols143[5] + cols143[6];
        doc.rect(cx, y, cgpaW, hdrH1);
        doc.text("CGPA", cx + cgpaW / 2, y + 16, { align: "center" });
        doc.rect(cx, y + hdrH1, cols143[5], hdrH2);
        doc.text("Score", cx + cols143[5] / 2, y + hdrH1 + 11, {
          align: "center"
        });
        doc.rect(cx + cols143[5], y + hdrH1, cols143[6], hdrH2);
        doc.text("Out of", cx + cols143[5] + cols143[6] / 2, y + hdrH1 + 11, {
          align: "center"
        });
        cx += cgpaW;
        i++;
        continue;
      }
      doc.rect(cx, y, w, totalHdrH);
      const wrapped = doc.splitTextToSize(headers143[i], w - 5) as string[];
      let ty = y + 10;
      for (const ln of wrapped) {
        doc.text(ln, cx + w / 2, ty, { align: "center" });
        ty += 9;
      }
      cx += w;
    }
    y += totalHdrH;

    // 1 row (populated only if user entered PG info and includeCandidateData=true)
    const pgRow = [
      val(daf?.pgDegree),
      "",
      "",
      "",
      "",
      "",
      "",
      "",
      val(daf?.pgSpecialization),
      val(daf?.pgCollege),
      ""
    ];
    const hasPg = pgRow.some(Boolean);
    const rh = hasPg ? 32 : 22;
    cx = tx;
    for (let i = 0; i < cols143.length; i++) {
      const w = cols143[i];
      doc.rect(cx, y, w, rh);
      if (pgRow[i]) {
        doc.setFont("times", "bold");
        const wrapped = doc.splitTextToSize(pgRow[i], w - 5) as string[];
        let ty = y + 11;
        for (const ln of wrapped) {
          doc.text(ln, cx + w / 2, ty, { align: "center" });
          ty += 9;
        }
      }
      cx += w;
    }
    y += rh + 12;
  }

  drawPipeRow("15.(i) Have you ever been employed? :", val(daf?.hasWorkExperience), {
    labelBold: true,
    gapAfter: 6
  });

  // =========================================================================
  // PAGE 7/11: ITEMS 15(ii), 16, 17, 18, 19
  // =========================================================================
  startNewPage();
  drawPipeRow("15.(ii) Have you been self-employed?:", "", {
    labelBold: true,
    gapAfter: 10
  });
  drawPipeRow(
    "16. Have you ever been debarred by the UPSC from any of its Examinations/Selections?",
    "",
    { gapAfter: 10 }
  );
  drawPipeRow(
    "17. Whether you have ever applied for U.P.S.C. Examination /Recruitment (Excluding Current Examination): -",
    "",
    { gapAfter: 2 }
  );
  drawParagraph(
    "Details of other application for Examination/Recruitment held/to be held by UPSC :-",
    { x: 34, fontSize: 10, gapAfter: 4 }
  );
  drawTable(
    [
      { header: "Name of Examination/Post", width: 118 },
      {
        header:
          "Month and year of Examination /Advt. No./Item No. for Recruitment",
        width: 58
      },
      { header: "Roll. No.", width: 44 },
      { header: "Whether appeared at the Examination", width: 52 },
      { header: "Qualified for Mains", width: 48 },
      { header: "Whether appeared at the Interview", width: 56 },
      { header: "Whether you were recommended for appointment", width: 56 },
      { header: "Whether you have joined/appointed", width: 56 },
      { header: "Whether continuing till date or resigned(with date)", width: 59 }
    ],
    [["", "", "", "", "", "", "", "", ""]],
    { fontSize: 8.5, headerFontSize: 8.2, lineH: 10, minRowH: 22 }
  );

  drawPipeRow(
    "18(a). How many times have you appeared at the Civil Services(Pre) Examination",
    val(daf?.attemptNumber),
    { labelBold: true, gapAfter: 6 }
  );

  drawParagraph(
    "18(b). Details of Examination in which you have appeared including CS(P) Exam",
    { bold: true, fontSize: 10, gapAfter: 4 }
  );
  drawTable(
    [
      { header: "Year", width: 56 },
      { header: "Roll No.", width: 138 }
    ],
    [["", ""]],
    { x: 165, fontSize: 9.5, headerFontSize: 9.5, minRowH: 20 }
  );

  drawParagraph(
    "Note: The candidates who are not in possession of their Roll Nos. for previous year examination are advised to fill 0000000 in place of their Roll Nos.",
    { bold: true, fontSize: 9.5, gapAfter: 8 }
  );

  drawPipeRow(
    "19. Have you ever accepted allocation to a Service/Post on the basis of Civil Services Examination held in earlier years?",
    "",
    { gapAfter: 4 }
  );
  drawPipeRow(
    "(a). Year of the Civil Services Examination on the basis of which you had been last allocated to service/post",
    "",
    { gapAfter: 4 }
  );
  drawPipeRow("(b). Name of service/post to which allocated", "", { gapAfter: 4 });
  drawPipeRow("(c). Your Roll No. for the examination", "", { gapAfter: 4 });
  drawPipeRow("(d). Whether you were appointed/joined Service?", "", {
    gapAfter: 6
  });
  drawPipeRow("(e). Whether you are continuing in that Service/Post?", "", {
    gapAfter: 8
  });
  drawParagraph(
    "(f). If you have resigned from such post/service Mention date of acceptance of the resignation",
    { fontSize: 10, gapAfter: 2 }
  );

  // =========================================================================
  // PAGE 8/11: ITEM 19(f) CONT. & ITEM 20 (HOBBIES, PRIZES, SPORTS, LEADERSHIP)
  // =========================================================================
  startNewPage();
  drawPipeRow("by the Competent authority", "", { labelX: 30, gapAfter: 12 });

  drawParagraph(
    "20. Please give Particulars at the University/State/National Level in respect of:-",
    { bold: true, fontSize: 10, gapAfter: 8 }
  );
  drawPipeRow(
    "(a) Prizes, Medals, Scholarships etc.",
    val(daf?.prizesScholarships),
    { labelX: 34, pipeOnAllLines: false, gapAfter: 8 }
  );
  drawPipeRow("(b) Sports/N.C.C. etc.", val(daf?.sportsNcc), {
    labelX: 34,
    gapAfter: 8
  });
  drawPipeRow(
    "(c) Position(s) of distinction Leadership held in School/College",
    val(daf?.leadershipPositions),
    { labelX: 34, gapAfter: 8 }
  );
  drawPipeRow(
    "(d) Other extracurricular activities and interests (Such as hobbies etc.)",
    val(daf?.hobbies),
    { labelX: 34, gapAfter: 10 }
  );

  // =========================================================================
  // PAGE 9/11: ITEM 21 (23 SERVICES TABLE), ITEM 22 & ITEM 23 HEADING
  // =========================================================================
  startNewPage();
  drawParagraph(
    "21. Your order of preference against the Services/Posts given below , for which you would like to be considered for appointment.",
    { bold: true, fontSize: 10, gapAfter: 3 }
  );
  drawParagraph(
    "Note 1 : It is clarified that the below order of services does not reflect their relative importance in the eyes of the Government and the candidates are advised to use their own discretion while indicating preference for various services.",
    { gapAfter: 2 }
  );
  drawParagraph(
    "Note 2: A candidate shall be required to mandatorily indicate order of preferences only for those services participating in the Civil Services Examination for the year, for which he is interested to be allocated to. No change in preferences for Services once submitted by a candidate would be permitted . In case preference for none of the Services is indicated, the candidate will not be considered for Service Allocation [as per Rules of CSE, 2025].",
    { gapAfter: 2 }
  );
  drawParagraph(
    "Note 3: The services which are not required to be opted have been shown as 'NOT OPTED.'",
    { gapAfter: 2 }
  );
  drawParagraph(
    "Note 4: A candidate who is appointed to the Indian Police Service on the basis of the results of an earlier examination and continues to be a member of that service shall not be eligible to opt for the Indian Police Service in Civil Services Examination, 2025.",
    { gapAfter: 6 }
  );

  const serviceRows = OFFICIAL_23_SERVICES.map((svc, idx) => [
    `${idx + 1}.`,
    svc,
    includeCandidateData ? matchServicePreference(svc, daf) : ""
  ]);

  drawTable(
    [
      { header: "S.N.", width: 32, align: "left" },
      { header: "Name of Services/Post", width: 400, align: "left" },
      { header: "Order of Preference", width: 115, align: "center" }
    ],
    serviceRows,
    {
      fontSize: 9,
      headerFontSize: 9.5,
      lineH: 10.5,
      cellPadY: 2.8,
      minRowH: 15
    }
  );

  drawPipeRow("22. Photo-ID Proof", "", { labelBold: true, gapAfter: 6 });
  drawParagraph("23. List of Scanned documents uploaded by the candidate:-", {
    bold: true,
    fontSize: 10,
    gapAfter: 2
  });

  // =========================================================================
  // PAGE 10/11: ITEM 23 LIST OF SCANNED DOCUMENTS
  // =========================================================================
  startNewPage();
  drawParagraph(
    "--> Matriculation Certification / School Leaving Certificate as proof of date of birth or any other certificate/document as prescribed in the rules for the exam.",
    { x: 34, fontSize: 10, lineH: 13.5, gapAfter: 3 }
  );
  drawParagraph(
    "--> The certificate of graduation or equivalent educational qualifications (including a copy of recognition letter / equivalence certificate from AIU/UGC, if applicable)",
    { x: 34, fontSize: 10, lineH: 13.5, gapAfter: 3 }
  );
  drawParagraph(
    "--> The selected Photo ID Proof (viz. Aadhaar Card, Voter Card, PAN Card, Passport, Driving Licence or any other Photo ID Proof issued by the Central/State Government.)",
    { x: 34, fontSize: 10, lineH: 13.5, gapAfter: 10 }
  );
  doc.setLineWidth(0.7);
  doc.line(24, y, 571, y);

  // =========================================================================
  // PAGE 11/11: DECLARATION BY THE CANDIDATE & BLANK SIGNATURE BOX
  // =========================================================================
  startNewPage();
  doc.setFont("times", "bold");
  doc.setFontSize(11);
  doc.text("DECLARATION BY THE CANDIDATE", PAGE_W / 2, y, {
    align: "center"
  });
  y += 22;

  const declParas = [
    "I, hereby declare that all statements and entries made in all the columns of this application are true, complete and correct to the best of my knowledge and belief.",
    "2. That I have read Rules of the Civil Services Examination, 2025 published in Part I \u2013 Section 1 of the Gazette of India Extraordinary dated 22nd January, 2025 and understand that in the event of any information being found false or incorrect or ineligibility being detected before or after the examination, or flouting of any instructions given by the Commission along with e-Admit card/ Question \u2013 cum \u2013 Answer Booklets/ e-Summon letter etc.action can be taken against me by the Commission.",
    "3. That I further declare that I fulfil all the eligibility conditions regarding age limits, educational qualifications etc. prescribed for admission to the Examination. I have not exhausted the number of attempts admissible to me under the Rules of the Examination, 2025.",
    "4. That I have not withheld any information required as per this Detailed Application Form.",
    "5. I have thoroughly scrutinised the list of scanned documents as enumerated and uploaded scanned copies of all the documents relevant for me.",
    "6. That I have read the Rules of Examination and the instructions carefully and I hereby undertake to abide by them.",
    "7. That I have informed my Head of the Office/Department in writing that I have applied for this examination."
  ];

  for (const para of declParas) {
    drawParagraph(para, {
      x: 62,
      maxW: 485,
      fontSize: 10,
      lineH: 13.5,
      gapAfter: 10
    });
  }

  // Blank Signature Box on Declaration Page
  y += 18;
  ensureSpace(90);
  const sigBoxX = 380;
  const sigBoxW = 145;
  const sigBoxH = 48;
  doc.setLineWidth(0.8);
  doc.rect(sigBoxX, y, sigBoxW, sigBoxH);
  y += sigBoxH + 38;
  doc.setFont("times", "normal");
  doc.setFontSize(10.5);
  doc.text("Signature of the Candidate", sigBoxX + sigBoxW / 2, y, {
    align: "center"
  });

  // =========================================================================
  // APPLY WATERMARK, HEADER LOGO, "Page No. X/Y" AND FOOTER ON EVERY PAGE
  // =========================================================================
  const totalPages = doc.getNumberOfPages();
  for (let p = 1; p <= totalPages; p++) {
    doc.setPage(p);
    drawPdfWatermark(doc, branding, PAGE_W, PAGE_H, 360);

    if (p > 1 && branding) {
      doc.addImage(
        branding.headerLogo.dataUrl,
        branding.headerLogo.format,
        MARGIN_L,
        7,
        24,
        24,
        undefined,
        "FAST"
      );
    }

    // Top-right page number
    doc.setFont("times", "normal");
    doc.setFontSize(10);
    doc.setTextColor(0, 0, 0);
    doc.text(`Page No. ${p}/${totalPages}`, 536, 22, { align: "right" });

    // Bottom official RID + Blank Signature footer box
    doc.setLineWidth(0.7);
    doc.setDrawColor(0, 0, 0);
    doc.rect(24, FOOTER_Y, 547, FOOTER_H);
    doc.line(468, FOOTER_Y, 468, FOOTER_Y + FOOTER_H); // Reserved blank signature box (468..571)

    doc.setFont("times", "bold");
    doc.setFontSize(10.5);
    const footerLabel = ridText ? `Rid :- ${ridText}` : "Rid :- ";
    doc.text(footerLabel, 28, FOOTER_Y + 13);

    doc.setFont("times", "normal");
    doc.text("|", 188, FOOTER_Y + 13);

    drawPdfSanskritFooter(doc, branding, PAGE_W, 832, 118);
  }

  const fileSuffix = includeCandidateData && val(daf?.fullName)
    ? val(daf?.fullName).toLowerCase().replace(/[^a-z0-9]+/g, "_")
    : "blank_format";
  doc.save(`UPSC_CSE_DAF_${fileSuffix}.pdf`);
}
