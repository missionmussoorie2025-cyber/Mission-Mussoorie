export interface DafEmploymentEntry {
  organization: string;
  designation: string;
  duration: string;
  natureOfDuties: string;
  reasonForLeaving: string;
}

export interface DafFormState {
  // Section 1: Candidate Identity & Exam Particulars (DAF-I)
  fullName: string;
  rollNumber: string;
  dob: string;
  gender: string;
  maritalStatus: string;
  motherTongue: string;
  citizenship: string;
  category: string;
  pwbdStatus: string;
  mainsMedium: string;
  interviewMedium: string;
  mainsCentre: string;
  attemptNumber: string;
  previousUpscHistory: string;

  // Section 2: Native Place, Domicile & Address (DAF-I)
  birthPlace: string;
  homeState: string;
  homeDistrict: string;
  correspondenceAddress: string;
  permanentAddress: string;
  domicileBackground: string;

  // Section 3: Parental & Family Particulars (DAF-I)
  fatherName: string;
  fatherStatus: string;
  fatherQualification: string;
  fatherProfession: string;
  fatherAnnualIncome: string;
  motherName: string;
  motherQualification: string;
  motherProfession: string;
  spouseDetails: string;
  siblingsDetails: string;

  // Section 4: Educational Qualifications (DAF-I)
  tenthBoard: string;
  tenthYear: string;
  tenthMarks: string;
  twelfthBoard: string;
  twelfthYear: string;
  twelfthMarks: string;
  gradDegree: string;
  gradStream: string;
  gradCollege: string;
  gradYear: string;
  gradMarks: string;
  pgDegree: string;
  pgSpecialization: string;
  pgCollege: string;
  gapExplanation: string;

  // Section 5: Employment & Work Experience (DAF-I)
  hasWorkExperience: string;
  employmentEntries: DafEmploymentEntry[];

  // Section 6: Optional Subject & Language Papers (DAF-I)
  optionalSubject: string;
  indianLanguagePaper: string;
  optionalReason: string;

  // Section 7: Service Preferences (DAF-II)
  pref1: string;
  pref2: string;
  pref3: string;
  pref4: string;
  pref5: string;
  otherServicePrefs: string;
  serviceMotivation: string;

  // Section 8: Cadre / Zone Preferences (DAF-II — IAS / IPS)
  optHomeCadre: string;
  zone1Pref: string;
  zone2Pref: string;
  zone3Pref: string;
  zone4Pref: string;
  zone5Pref: string;
  topCadres: string;

  // Section 9: Achievements, Sports, Leadership & Hobbies (DAF-I & II)
  prizesScholarships: string;
  sportsNcc: string;
  leadershipPositions: string;
  hobbies: string;
  booksAuthors: string;
  socialVolunteering: string;
}

export function createBlankEmploymentEntry(): DafEmploymentEntry {
  return {
    organization: "",
    designation: "",
    duration: "",
    natureOfDuties: "",
    reasonForLeaving: ""
  };
}

export function createBlankDaf(): DafFormState {
  return {
    fullName: "",
    rollNumber: "",
    dob: "",
    gender: "",
    maritalStatus: "",
    motherTongue: "",
    citizenship: "",
    category: "",
    pwbdStatus: "",
    mainsMedium: "",
    interviewMedium: "",
    mainsCentre: "",
    attemptNumber: "",
    previousUpscHistory: "",

    birthPlace: "",
    homeState: "",
    homeDistrict: "",
    correspondenceAddress: "",
    permanentAddress: "",
    domicileBackground: "",

    fatherName: "",
    fatherStatus: "",
    fatherQualification: "",
    fatherProfession: "",
    fatherAnnualIncome: "",
    motherName: "",
    motherQualification: "",
    motherProfession: "",
    spouseDetails: "",
    siblingsDetails: "",

    tenthBoard: "",
    tenthYear: "",
    tenthMarks: "",
    twelfthBoard: "",
    twelfthYear: "",
    twelfthMarks: "",
    gradDegree: "",
    gradStream: "",
    gradCollege: "",
    gradYear: "",
    gradMarks: "",
    pgDegree: "",
    pgSpecialization: "",
    pgCollege: "",
    gapExplanation: "",

    hasWorkExperience: "",
    employmentEntries: [createBlankEmploymentEntry()],

    optionalSubject: "",
    indianLanguagePaper: "",
    optionalReason: "",

    pref1: "",
    pref2: "",
    pref3: "",
    pref4: "",
    pref5: "",
    otherServicePrefs: "",
    serviceMotivation: "",

    optHomeCadre: "",
    zone1Pref: "",
    zone2Pref: "",
    zone3Pref: "",
    zone4Pref: "",
    zone5Pref: "",
    topCadres: "",

    prizesScholarships: "",
    sportsNcc: "",
    leadershipPositions: "",
    hobbies: "",
    booksAuthors: "",
    socialVolunteering: ""
  };
}

export const UPSC_SERVICES_LIST = [
  "Indian Administrative Service (IAS)",
  "Indian Foreign Service (IFS)",
  "Indian Police Service (IPS)",
  "Indian Audit & Accounts Service (IA&AS)",
  "Indian Civil Accounts Service (ICAS)",
  "Indian Corporate Law Service (ICLS)",
  "Indian Defence Accounts Service (IDAS)",
  "Indian Defence Estates Service (IDES)",
  "Indian Information Service (IIS)",
  "Indian Postal Service (IPoS)",
  "Indian P&T Accounts & Finance Service (IP&TAFS)",
  "Indian Railway Management Service (IRMS)",
  "Indian Revenue Service (Customs & Indirect Taxes)",
  "Indian Revenue Service (Income Tax)",
  "Indian Trade Service (ITS)",
  "Armed Forces Headquarters Civil Service (AFHQCS)",
  "DANICS (Delhi, Andaman & Nicobar Civil Service)",
  "DANIPS (Delhi, Andaman & Nicobar Police Service)",
  "PONDICS (Puducherry Civil Service)",
  "PONDIPS (Puducherry Police Service)"
];

export const UPSC_ZONE_CADRES = {
  zone1: [
    "AGMUT",
    "Haryana",
    "Himachal Pradesh",
    "Punjab",
    "Rajasthan",
    "Uttarakhand"
  ],
  zone2: ["Bihar", "Jharkhand", "Odisha", "Uttar Pradesh"],
  zone3: ["Chhattisgarh", "Gujarat", "Madhya Pradesh", "Maharashtra"],
  zone4: [
    "Assam-Meghalaya",
    "Manipur",
    "Nagaland",
    "Sikkim",
    "Tripura",
    "West Bengal"
  ],
  zone5: [
    "Andhra Pradesh",
    "Karnataka",
    "Kerala",
    "Tamil Nadu",
    "Telangana"
  ]
};

export function countFilledDafFields(daf: DafFormState): number {
  let count = 0;
  for (const [key, val] of Object.entries(daf)) {
    if (key === "employmentEntries" && Array.isArray(val)) {
      const hasEmp = val.some(
        (e) =>
          e.organization.trim() ||
          e.designation.trim() ||
          e.natureOfDuties.trim()
      );
      if (hasEmp) count += 1;
    } else if (typeof val === "string" && val.trim().length > 0) {
      count += 1;
    }
  }
  return count;
}

export function formatDafForPrompt(daf: DafFormState): string {
  const lines: string[] = [];
  const add = (label: string, val: string) => {
    if (val && val.trim()) lines.push(`- ${label}: ${val.trim()}`);
  };

  lines.push("=== SECTION 1: CANDIDATE IDENTITY & EXAM DETAILS ===");
  add("Full Name", daf.fullName);
  add("Roll Number", daf.rollNumber);
  add("Date of Birth", daf.dob);
  add("Gender", daf.gender);
  add("Marital Status", daf.maritalStatus);
  add("Mother Tongue", daf.motherTongue);
  add("Citizenship", daf.citizenship);
  add("Category", daf.category);
  add("PwBD Status", daf.pwbdStatus);
  add("Mains Exam Medium", daf.mainsMedium);
  add("Interview (PT) Medium", daf.interviewMedium);
  add("Mains Centre", daf.mainsCentre);
  add("UPSC CSE Attempt Number", daf.attemptNumber);
  add("Previous UPSC History", daf.previousUpscHistory);

  lines.push("\n=== SECTION 2: HOME STATE, DISTRICT & ADDRESS ===");
  add("Place of Birth", daf.birthPlace);
  add("Home State / UT", daf.homeState);
  add("Home District", daf.homeDistrict);
  add("Present City/Address", daf.correspondenceAddress);
  add("Permanent Address", daf.permanentAddress);
  add("Domicile Background", daf.domicileBackground);

  lines.push("\n=== SECTION 3: PARENTAL & FAMILY PARTICULARS ===");
  add("Father's Name", daf.fatherName);
  add("Father's Status", daf.fatherStatus);
  add("Father's Qualification", daf.fatherQualification);
  add("Father's Profession", daf.fatherProfession);
  add("Parents' Annual Income", daf.fatherAnnualIncome);
  add("Mother's Name", daf.motherName);
  add("Mother's Qualification", daf.motherQualification);
  add("Mother's Profession", daf.motherProfession);
  add("Spouse Details", daf.spouseDetails);
  add("Siblings Details", daf.siblingsDetails);

  lines.push("\n=== SECTION 4: EDUCATIONAL QUALIFICATIONS ===");
  add("10th Board / School", daf.tenthBoard);
  add("10th Year", daf.tenthYear);
  add("10th Marks/CGPA", daf.tenthMarks);
  add("12th Board / School / Stream", daf.twelfthBoard);
  add("12th Year", daf.twelfthYear);
  add("12th Marks/CGPA", daf.twelfthMarks);
  add("Graduation Degree", daf.gradDegree);
  add("Graduation Stream / Subjects", daf.gradStream);
  add("Graduation College & University", daf.gradCollege);
  add("Graduation Year", daf.gradYear);
  add("Graduation Marks/CGPA", daf.gradMarks);
  add("Post-Graduation / Higher Degree", daf.pgDegree);
  add("PG Specialization / Thesis", daf.pgSpecialization);
  add("PG University & Year", daf.pgCollege);
  add("Academic Gap / Transition Note", daf.gapExplanation);

  lines.push("\n=== SECTION 5: EMPLOYMENT & WORK EXPERIENCE ===");
  add("Employed Previously/Currently", daf.hasWorkExperience);
  daf.employmentEntries.forEach((emp, i) => {
    const parts = [
      emp.organization && `Org: ${emp.organization}`,
      emp.designation && `Role: ${emp.designation}`,
      emp.duration && `Period: ${emp.duration}`,
      emp.natureOfDuties && `Duties: ${emp.natureOfDuties}`,
      emp.reasonForLeaving && `Leaving/Status: ${emp.reasonForLeaving}`
    ].filter(Boolean);
    if (parts.length > 0) {
      lines.push(`- Experience #${i + 1}: ${parts.join(" | ")}`);
    }
  });

  lines.push("\n=== SECTION 6: OPTIONAL & LANGUAGE PAPERS ===");
  add("Optional Subject", daf.optionalSubject);
  add("Compulsory Indian Language (Paper A)", daf.indianLanguagePaper);
  add("Reason for Optional Choice", daf.optionalReason);

  lines.push("\n=== SECTION 7: SERVICE PREFERENCES (DAF-II) ===");
  add("1st Preference", daf.pref1);
  add("2nd Preference", daf.pref2);
  add("3rd Preference", daf.pref3);
  add("4th Preference", daf.pref4);
  add("5th Preference", daf.pref5);
  add("Other Preferences", daf.otherServicePrefs);
  add("Motivation for 1st Preference", daf.serviceMotivation);

  lines.push("\n=== SECTION 8: CADRE / ZONE PREFERENCES (DAF-II) ===");
  add("Home Cadre Opted", daf.optHomeCadre);
  add("Zone I Preference", daf.zone1Pref);
  add("Zone II Preference", daf.zone2Pref);
  add("Zone III Preference", daf.zone3Pref);
  add("Zone IV Preference", daf.zone4Pref);
  add("Zone V Preference", daf.zone5Pref);
  add("Top Preferred State Cadres", daf.topCadres);

  lines.push("\n=== SECTION 9: PRIZES, SPORTS, LEADERSHIP & HOBBIES ===");
  add("Prizes / Medals / Scholarships", daf.prizesScholarships);
  add("Sports / Games / NCC / NSS", daf.sportsNcc);
  add("Positions of Leadership", daf.leadershipPositions);
  add("Hobbies & Interests", daf.hobbies);
  add("Favourite Books / Authors / Thinkers", daf.booksAuthors);
  add("Social Work / Volunteering", daf.socialVolunteering);

  return lines.join("\n");
}
