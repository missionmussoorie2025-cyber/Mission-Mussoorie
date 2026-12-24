import { PA2_QUESTIONS } from "./publicAdminPaper2";

export type OptionalSubjectId = "pub-ad";
export type OptionalPaperId = "Paper I" | "Paper II";
export type OptionalSection = "Section A" | "Section B";

export interface OptionalUnitDef {
  num: number;
  name: string;
  shortName: string;
  color: string;
}

export interface OptionalQuestion {
  subject: OptionalSubjectId;
  paper: OptionalPaperId;
  year: number;
  section: OptionalSection;
  qNum: string;
  order: number;
  marks: 10 | 12 | 15 | 20 | 25 | 30;
  marksSplit?: string;
  unitNum: number;
  unit: string;
  subtheme: string;
  question: string;
}

export const PA1_UNITS: OptionalUnitDef[] = [
  { num: 1, name: "Introduction", shortName: "Introduction", color: "#6495ed" },
  { num: 2, name: "Administrative Thought", shortName: "Admin Thought", color: "#ffaa8c" },
  { num: 3, name: "Administrative Behaviour", shortName: "Admin Behaviour", color: "#c4a8f5" },
  { num: 4, name: "Organisations", shortName: "Organisations", color: "#4db887" },
  { num: 5, name: "Accountability and Control", shortName: "Accountability", color: "#ffa3b8" },
  { num: 6, name: "Administrative Law", shortName: "Admin Law", color: "#81d4fa" },
  { num: 7, name: "Comparative Public Administration", shortName: "Comparative PA", color: "#26c6da" },
  { num: 8, name: "Development Dynamics", shortName: "Development", color: "#c5e04a" },
  { num: 9, name: "Personnel Administration", shortName: "Personnel Admin", color: "#d9a520" },
  { num: 10, name: "Public Policy", shortName: "Public Policy", color: "#a3d6a8" },
  { num: 11, name: "Techniques of Administrative Improvement", shortName: "Admin Techniques", color: "#ff6b9d" },
  { num: 12, name: "Financial Administration", shortName: "Financial Admin", color: "#f48fb1" }
];

export const PA2_UNITS: OptionalUnitDef[] = [
  { num: 1, name: "Evolution of Indian Administration", shortName: "Evolution", color: "#6495ed" },
  { num: 2, name: "Philosophical and Constitutional Framework of Government", shortName: "Constitutional Framework", color: "#81d4fa" },
  { num: 3, name: "Public Sector Undertakings", shortName: "PSUs", color: "#ffa3b8" },
  { num: 4, name: "Union Government and Administration", shortName: "Union Govt", color: "#4db887" },
  { num: 5, name: "Plans and Priorities", shortName: "Plans & Priorities", color: "#c5e04a" },
  { num: 6, name: "State Government and Administration", shortName: "State Govt", color: "#ffaa8c" },
  { num: 7, name: "District Administration since Independence", shortName: "District Admin", color: "#26c6da" },
  { num: 8, name: "Civil Services", shortName: "Civil Services", color: "#d9a520" },
  { num: 9, name: "Financial Management", shortName: "Financial Mgmt", color: "#f48fb1" },
  { num: 10, name: "Administrative Reforms since Independence", shortName: "Admin Reforms", color: "#c4a8f5" },
  { num: 11, name: "Rural Development", shortName: "Rural Dev", color: "#a3d6a8" },
  { num: 12, name: "Urban Local Government", shortName: "Urban Local Govt", color: "#ff6b9d" },
  { num: 13, name: "Law and Order Administration", shortName: "Law & Order", color: "#90a4ae" },
  { num: 14, name: "Significant Issues in Indian Administration", shortName: "Significant Issues", color: "#ffb74d" }
];

export const PA_PATTERN_ROWS: Array<{
  part: string;
  section: string;
  questions: string;
  marks: string;
  wordLimit: string;
  rule: string;
}> = [
  {
    part: "Compulsory Short Notes",
    section: "Section A (Q1) & Section B (Q5)",
    questions: "1(a)–1(e) and 5(a)–5(e)",
    marks: "10 Marks each (50 × 2 = 100M)",
    wordLimit: "~150 words each",
    rule: "Both Q1 and Q5 are compulsory"
  },
  {
    part: "Long Essay-Type Part (a)",
    section: "Q2(a), Q3(a), Q4(a) & Q6(a), Q7(a), Q8(a)",
    questions: "Part (a) of Q2–Q4 & Q6–Q8",
    marks: "20 Marks each",
    wordLimit: "~250–300 words",
    rule: "Attempt 3 of Q2–4 & Q6–8 (at least 1 per section)"
  },
  {
    part: "Medium Analytical Parts (b) & (c)",
    section: "Q2–Q4 & Q6–Q8",
    questions: "Parts (b) and (c) of Q2–Q4 & Q6–Q8",
    marks: "15 Marks each",
    wordLimit: "~250 words each",
    rule: "Total 5 questions attempted (250 Marks, 3 Hours)"
  }
];

export const PA2_PATTERN_ROWS: Array<{
  part: string;
  section: string;
  questions: string;
  marks: string;
  wordLimit: string;
  rule: string;
}> = [
  {
    part: "Compulsory Short Notes",
    section: "Section A (Q1) & Section B (Q5)",
    questions: "1(a)–1(e) and 5(a)–5(e)",
    marks: "10 Marks each (50 × 2 = 100M)",
    wordLimit: "~150 words each",
    rule: "Both Q1 and Q5 are compulsory"
  },
  {
    part: "Long Analytical Parts (2 per Q)",
    section: "Q2–Q4 & Q6–Q8",
    questions: "Two 20M parts of Q2–Q4 & Q6–Q8",
    marks: "20 Marks each",
    wordLimit: "~250–300 words each",
    rule: "Attempt 3 of Q2–4 & Q6–8 (at least 1 per section)"
  },
  {
    part: "Short Analytical Part (1 per Q)",
    section: "Q2–Q4 & Q6–Q8",
    questions: "One 10M part of Q2–Q4 & Q6–Q8",
    marks: "10 Marks each",
    wordLimit: "~150 words each",
    rule: "Total 5 questions attempted (250 Marks, 3 Hours)"
  }
];

export const PA_YEARS = [2026, 2025, 2024, 2023, 2022, 2021, 2020, 2019, 2018, 2017, 2016, 2015, 2014, 2013, 2012, 2011] as const;

export const PA1_QUESTIONS: OptionalQuestion[] = [
  // ==================== 2011 (PA 1 2011) ====================
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2011,
    section: "Section A",
    qNum: "1(a)",
    order: 1,
    marks: 20,
    unitNum: 1,
    unit: "Introduction",
    subtheme: "Reinventing Government & Credibility",
    question:
      "‘A crisis of credibility’ in the administrative system can be overcome only by ‘reinventing government’. Comment."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2011,
    section: "Section A",
    qNum: "1(b)",
    order: 2,
    marks: 20,
    unitNum: 5,
    unit: "Accountability and Control",
    subtheme: "Media & Citizens",
    question:
      "‘Media is a Parliament of citizens.’ Explain."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2011,
    section: "Section A",
    qNum: "1(c)",
    order: 3,
    marks: 20,
    unitNum: 11,
    unit: "Techniques of Administrative Improvement",
    subtheme: "E-Governance & Weberian Rationality",
    question:
      "E-governance is the final arrival of Max Weber’s ‘iron cage of rationality’. Discuss."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2011,
    section: "Section A",
    qNum: "2(a)",
    order: 4,
    marks: 30,
    unitNum: 1,
    unit: "Introduction",
    subtheme: "Minnowbrook Conferences I, II & III",
    question:
      "In the evolution of the discipline of Public Administration, Minnowbrook Conferences I, II and III reflect the discipline’s reconceptualisation and its changing values. Elucidate."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2011,
    section: "Section A",
    qNum: "2(b)",
    order: 5,
    marks: 30,
    unitNum: 2,
    unit: "Administrative Thought",
    subtheme: "Mary Parker Follett & McGregor",
    question:
      "Critically examine conflict resolution according to M.P. Follett. Explain how McGregor took forward her ideas in the context of complex organizations."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2011,
    section: "Section A",
    qNum: "3(a)",
    order: 6,
    marks: 30,
    unitNum: 1,
    unit: "Introduction",
    subtheme: "Public Choice (Downs & Niskanen)",
    question:
      "Whereas Downs’ model is largely dependent on a theory of psychological motivation, Niskanen’s model is framed by neo-classical thinking. In the light of the above, discuss the public choice approach to decision-making."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2011,
    section: "Section A",
    qNum: "3(b)",
    order: 7,
    marks: 30,
    unitNum: 4,
    unit: "Organisations",
    subtheme: "Systems Approach (Barnard & Easton)",
    question:
      "The Systems Approach is relevant even today for organisational analysis. Discuss how Chester Barnard and David Easton adopted this approach in their respective areas of study."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2011,
    section: "Section A",
    qNum: "4(a)",
    order: 8,
    marks: 30,
    unitNum: 5,
    unit: "Accountability and Control",
    subtheme: "Value for Money, Performance & Social Audit",
    question:
      "Whereas ‘value for money’ audit aims at economy and ‘performance’ audit seeks efficiency, ‘social’ audit goes beyond both, to examine the effectiveness of a programme or activity. Examine this statement with suitable illustrations."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2011,
    section: "Section A",
    qNum: "4(b)(i)",
    order: 9,
    marks: 15,
    unitNum: 6,
    unit: "Administrative Law",
    subtheme: "Dicey's Rule of Law & Droit Administratif",
    question:
      "Make a critical assessment of Dicey’s understanding of the Rule of Law and Droit Administratif."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2011,
    section: "Section A",
    qNum: "4(b)(ii)",
    order: 10,
    marks: 15,
    unitNum: 6,
    unit: "Administrative Law",
    subtheme: "Delegated Legislation",
    question:
      "Make out a case for Delegated Legislation."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2011,
    section: "Section B",
    qNum: "5(a)",
    order: 11,
    marks: 20,
    unitNum: 12,
    unit: "Financial Administration",
    subtheme: "Budget & Policy Goals",
    question:
      "‘Budget is a series of goals with price-tags attached.’ Explain."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2011,
    section: "Section B",
    qNum: "5(b)",
    order: 12,
    marks: 20,
    unitNum: 10,
    unit: "Public Policy",
    subtheme: "Policy Making & Implementation",
    question:
      "‘Policy is being made as it is being administered and administered as it is being made.’ Comment."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2011,
    section: "Section B",
    qNum: "5(c)",
    order: 13,
    marks: 20,
    unitNum: 9,
    unit: "Personnel Administration",
    subtheme: "Position-Classification",
    question:
      "‘Position Classification can be problematic. A serious complaint in its practice is that it dehumanises the employee.’ Discuss."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2011,
    section: "Section B",
    qNum: "6(a)",
    order: 14,
    marks: 30,
    unitNum: 8,
    unit: "Development Dynamics",
    subtheme: "Weidner & Riggs on Development Admin",
    question:
      "Neither Edward Weidner nor Fred Riggs was able to describe the process of development administration adequately. Explain the drawbacks and weaknesses in their theoretical analyses."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2011,
    section: "Section B",
    qNum: "6(b)",
    order: 15,
    marks: 30,
    unitNum: 8,
    unit: "Development Dynamics",
    subtheme: "Nehruvian Model to Liberalisation Model",
    question:
      "Indicate the milestones in the story of development from the Nehruvian Model to the Liberalisation Model."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2011,
    section: "Section B",
    qNum: "7(a)",
    order: 16,
    marks: 30,
    unitNum: 9,
    unit: "Personnel Administration",
    subtheme: "Administrative Ethics (Paul Appleby)",
    question:
      "Civil Servants must be social moralists in action, living up to Paul Appleby’s dictum that ‘responsible government is ethical government’. Examine this statement in the light of good governance."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2011,
    section: "Section B",
    qNum: "7(b)(i)",
    order: 17,
    marks: 15,
    unitNum: 10,
    unit: "Public Policy",
    subtheme: "Incrementalist Paradigm",
    question:
      "Critically examine in the field of Policy Sciences : The incrementalist paradigm posits a conservative tendency in public policy making."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2011,
    section: "Section B",
    qNum: "7(b)(ii)",
    order: 18,
    marks: 15,
    unitNum: 10,
    unit: "Public Policy",
    subtheme: "Yehezkel Dror's Optimal Model",
    question:
      "Critically examine in the field of Policy Sciences : Dror’s Optimal Model is a fusion of the economically rational model with the extra-rational model."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2011,
    section: "Section B",
    qNum: "8(a)(i)",
    order: 19,
    marks: 15,
    unitNum: 11,
    unit: "Techniques of Administrative Improvement",
    subtheme: "Organisation and Methods (O & M)",
    question:
      "What are the main functions of an O and M office ?"
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2011,
    section: "Section B",
    qNum: "8(a)(ii)",
    order: 20,
    marks: 15,
    unitNum: 11,
    unit: "Techniques of Administrative Improvement",
    subtheme: "Management Information System (MIS)",
    question:
      "A system of Information ties planning and control by managers to the operational system of implementation. Elaborate."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2011,
    section: "Section B",
    qNum: "8(b)",
    order: 21,
    marks: 30,
    unitNum: 12,
    unit: "Financial Administration",
    subtheme: "Budget as Tool of Coordination & Discipline",
    question:
      "An administrator uses the budget as a framework for communication and co-ordination, as well as for exercising administrative discipline throughout the administrative structure. Explain."
  },

  // ==================== 2012 (PA 1 2012) ====================
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2012,
    section: "Section A",
    qNum: "1(a)",
    order: 1,
    marks: 12,
    unitNum: 1,
    unit: "Introduction",
    subtheme: "Public Choice (Pareto Optimality)",
    question:
      "‘On a more sophisticated plane public choice is concerned with “Pareto optimality”, or at least with “Pareto improvements”.’ Comment."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2012,
    section: "Section A",
    qNum: "1(b)",
    order: 2,
    marks: 12,
    unitNum: 2,
    unit: "Administrative Thought",
    subtheme: "Weberian Bureaucracy",
    question:
      "‘In the canonization of this abstract idea of ‘Staatsraison’ are inseparably woven the sure instincts of the bureaucracy for the conditions which preserve its own power in the State’ [Weber]. Explain."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2012,
    section: "Section A",
    qNum: "1(c)",
    order: 3,
    marks: 12,
    unitNum: 3,
    unit: "Administrative Behaviour",
    subtheme: "Motivation (Edgar Schein)",
    question:
      "‘Man’s motives ... in different subparts of the same organization may be different’ [Edgar Schein]. Discuss."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2012,
    section: "Section A",
    qNum: "1(d)",
    order: 4,
    marks: 12,
    unitNum: 3,
    unit: "Administrative Behaviour",
    subtheme: "Leadership (Katz & Kahn)",
    question:
      "Leadership is the ‘influential increment over and above mechanical compliance with the routine directives of the organization’ [Katz and Kahn]. Analyze."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2012,
    section: "Section A",
    qNum: "1(e)",
    order: 5,
    marks: 12,
    unitNum: 10,
    unit: "Public Policy",
    subtheme: "Geoffrey Vickers (Policy Judgements)",
    question:
      "‘Policy judgements comprise reality judgements, value judgements and instrumental judgements’ [Geoffrey Vickers]. Elucidate."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2012,
    section: "Section A",
    qNum: "2(a)",
    order: 6,
    marks: 30,
    unitNum: 1,
    unit: "Introduction",
    subtheme: "Paradigms of Public Administration",
    question:
      "How would you trace the development of Public Administration in terms of different paradigms from the politics/administration dichotomy of 1900—1926 to the rise of Public Administration as Public Administration after the formation of the National Association of Schools of Public Affairs and Administration (NASPAA) in the USA in 1970 ?"
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2012,
    section: "Section A",
    qNum: "2(b)(i)",
    order: 7,
    marks: 15,
    unitNum: 2,
    unit: "Administrative Thought",
    subtheme: "Taylor vs Gulick & Urwick",
    question:
      "In what respects is Taylor’s ‘Scientific Management’ or classical motivational theory different from the classical organizational theory expounded by Gulick, Urwick etc ?"
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2012,
    section: "Section A",
    qNum: "2(b)(ii)",
    order: 8,
    marks: 15,
    unitNum: 2,
    unit: "Administrative Thought",
    subtheme: "Gramsci's Critique of Taylorism",
    question:
      "What light does Antonio Gramsci’s critique of Taylorism throw on its socio-psychological underpinnings ?"
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2012,
    section: "Section A",
    qNum: "3(a)",
    order: 9,
    marks: 20,
    unitNum: 2,
    unit: "Administrative Thought",
    subtheme: "Herbert Simon (Bounded Rationality)",
    question:
      "‘Three features characterize Simon’s original view of bounded rationality : search for alternatives, satisficing, and aspiration adaptation.’ Elucidate."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2012,
    section: "Section A",
    qNum: "3(b)(i)",
    order: 10,
    marks: 20,
    unitNum: 4,
    unit: "Organisations",
    subtheme: "Contingency Theory",
    question:
      "‘The essence of the contingency theory paradigm is that organizational effectiveness results from fitting characteristics of the organization, such as its structure, to contingencies that reflect the situation of the organization.’ Give your reactions to this statement."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2012,
    section: "Section A",
    qNum: "3(b)(ii)",
    order: 11,
    marks: 20,
    unitNum: 4,
    unit: "Organisations",
    subtheme: "Contingency Theory vs Systems Theory",
    question:
      "In the light of your discussion on 3(b)(i) above, also show where and how this ‘fitting’ differs essentially from the ‘coping’ with ‘stress’ from the environment emphasized by the systems theory of organization."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2012,
    section: "Section A",
    qNum: "4(a)",
    order: 12,
    marks: 30,
    unitNum: 5,
    unit: "Accountability and Control",
    subtheme: "Right to Information & Records",
    question:
      "‘Open access to government records is ... the hallmark of a democratic government’, but ‘governments are not hesitant about destroying records — very deliberately — in order to prevent investigations, as well as to generally weaken accountability’. Do you think that in this situation right to information can go to the extent of demanding complete declassification and ‘de-archivization’ of government records ? Argue."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2012,
    section: "Section A",
    qNum: "4(b)",
    order: 13,
    marks: 15,
    unitNum: 5,
    unit: "Accountability and Control",
    subtheme: "Media & Accountability",
    question:
      "Should media exposure be included in rules for administrative accountability in India ? State your views."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2012,
    section: "Section A",
    qNum: "4(c)",
    order: 14,
    marks: 15,
    unitNum: 5,
    unit: "Accountability and Control",
    subtheme: "Civil Society & Janlokpal",
    question:
      "Comment on the role of Civil Society in facilitating administrative accountability with special reference to the ‘Janlokpal’ issue in India."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2012,
    section: "Section B",
    qNum: "5(a)",
    order: 15,
    marks: 12,
    unitNum: 7,
    unit: "Comparative Public Administration",
    subtheme: "Fred Riggs (Differentiation)",
    question:
      "‘Riggs’s classification of societies into fused, prismatic, and diffracted is built around the concept of differentiation.’ Analyze."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2012,
    section: "Section B",
    qNum: "5(b)",
    order: 16,
    marks: 12,
    unitNum: 8,
    unit: "Development Dynamics",
    subtheme: "Anti-Development Thesis",
    question:
      "‘The anti-development thesis ... reduces development to an idea without history, impervious to change’, but ‘fails to take account of the fact that for all its faults, development can be empowering.’ Discuss."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2012,
    section: "Section B",
    qNum: "5(c)",
    order: 17,
    marks: 12,
    unitNum: 9,
    unit: "Personnel Administration",
    subtheme: "Recruitment (Selection Model)",
    question:
      "The ‘selection model of recruitment rests on the assumption that the primary needs to be met are those of the organization.’ Examine."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2012,
    section: "Section B",
    qNum: "5(d)",
    order: 18,
    marks: 12,
    unitNum: 10,
    unit: "Public Policy",
    subtheme: "Policy Implementation (Pressman & Wildavsky)",
    question:
      "‘Our normal expectation should be that new programs will fail to get off the ground and that, at best, they will take considerable time to get started. The cards in this world are stacked against things happening’ [Pressman and Wildavsky]. Comment."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2012,
    section: "Section B",
    qNum: "5(e)",
    order: 19,
    marks: 12,
    unitNum: 12,
    unit: "Financial Administration",
    subtheme: "Budgeting (Wildavsky)",
    question:
      "‘Those who budget, deal with their overwhelming burdens by adopting heuristic aids to calculation’ [Wildavsky]. Explain."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2012,
    section: "Section B",
    qNum: "6(a)",
    order: 20,
    marks: 20,
    unitNum: 6,
    unit: "Administrative Law",
    subtheme: "Dicey's Rule of Law & Parliamentary Sovereignty",
    question:
      "Do you think that there is an unresolved and often overlooked tension in Dicey’s concept of rule of law, considering that the other principle of parliamentary sovereignty in English constitutional system runs counter to it ?"
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2012,
    section: "Section B",
    qNum: "6(b)",
    order: 21,
    marks: 20,
    unitNum: 6,
    unit: "Administrative Law",
    subtheme: "Rechsstaat & Rule of Law",
    question:
      "Would you agree that the strong Rechsstaat version of the rule of law found on the Continent never existed in England because of its particular history ?"
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2012,
    section: "Section B",
    qNum: "6(c)",
    order: 22,
    marks: 20,
    unitNum: 6,
    unit: "Administrative Law",
    subtheme: "Droit Administratif",
    question:
      "Why is le droit administratif regarded alongside the Napoleonic Code as the most notable achievement of French legal science ?"
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2012,
    section: "Section B",
    qNum: "7(a)",
    order: 23,
    marks: 20,
    unitNum: 7,
    unit: "Comparative Public Administration",
    subtheme: "Universal Theory in CPA",
    question:
      "Comment on the reasons why universal theory remains elusive in comparative public administration."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2012,
    section: "Section B",
    qNum: "7(b)",
    order: 24,
    marks: 20,
    unitNum: 8,
    unit: "Development Dynamics",
    subtheme: "Self-Help Groups & Women Empowerment",
    question:
      "Given the importance of the issue of sex equality in development do you think the self-help group movement adequately addresses absence of women in the former mainstream development agenda ?"
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2012,
    section: "Section B",
    qNum: "7(c)",
    order: 25,
    marks: 20,
    unitNum: 10,
    unit: "Public Policy",
    subtheme: "Non-Decision Making (Bachrach & Baratz)",
    question:
      "Would you agree with Bachrach and Baratz that along with decisions, non-decisions are also part of policy ? Give reasons for your answer."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2012,
    section: "Section B",
    qNum: "8(a)(i)",
    order: 26,
    marks: 15,
    unitNum: 11,
    unit: "Techniques of Administrative Improvement",
    subtheme: "Network Analysis",
    question:
      "‘Relations are the building blocks of network analysis’ — In the light of this statement summarize the form and content of relations in ‘network analysis’."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2012,
    section: "Section B",
    qNum: "8(a)(ii)",
    order: 27,
    marks: 15,
    unitNum: 11,
    unit: "Techniques of Administrative Improvement",
    subtheme: "PERT",
    question:
      "Trace the background and development of PERT and enumerate the steps involved in the application of PERT."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2012,
    section: "Section B",
    qNum: "8(a)(iii)",
    order: 28,
    marks: 15,
    unitNum: 11,
    unit: "Techniques of Administrative Improvement",
    subtheme: "PERT Chart",
    question:
      "Draw a simple PERT chart for a seminar planning project."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2012,
    section: "Section B",
    qNum: "8(b)",
    order: 29,
    marks: 15,
    unitNum: 11,
    unit: "Techniques of Administrative Improvement",
    subtheme: "e-Government vs e-Governance",
    question:
      "‘The apparent demise of e-Government and e-Business as the main organizing principles of society has created the conditions for the rise of e-Governance from the ashes’ — In the context of the above statement show the distinctions between e-Government and e-Governance."
  },

  // ==================== 2013 (PA 1 2013) ====================
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2013,
    section: "Section A",
    qNum: "1(a)",
    order: 1,
    marks: 10,
    unitNum: 5,
    unit: "Accountability and Control",
    subtheme: "Effectiveness vs Accountability",
    question:
      "How did traditional public administration “resolve a fundamentally irresolvable problem — creating an administration strong enough to be effective but not so strong enough to endanger accountability” ?"
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2013,
    section: "Section A",
    qNum: "1(b)",
    order: 2,
    marks: 10,
    unitNum: 2,
    unit: "Administrative Thought",
    subtheme: "Chris Argyris (Organizational Incompetence)",
    question:
      "The theory of ‘organizational incompetence’ has two separate and distinct faces. Examine Chris Argyris’ views on this."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2013,
    section: "Section A",
    qNum: "1(c)",
    order: 3,
    marks: 10,
    unitNum: 9,
    unit: "Personnel Administration",
    subtheme: "Administrative Ethics & Hierarchy",
    question:
      "“In the globalized public administration, hierarchy creates more ethical problems than it solves ... .” Comment."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2013,
    section: "Section A",
    qNum: "1(d)",
    order: 4,
    marks: 10,
    unitNum: 5,
    unit: "Accountability and Control",
    subtheme: "Internal vs External Accountability",
    question:
      "Public Administration in the neo-liberal era is governed less by instruments of internal accountability and more by those of external accountability. Elaborate."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2013,
    section: "Section A",
    qNum: "1(e)",
    order: 5,
    marks: 10,
    unitNum: 6,
    unit: "Administrative Law",
    subtheme: "Administrative Tribunals",
    question:
      "Discuss the view that “tribunals should have the same degree of independence from the executive as that enjoyed by the Supreme Court and the High Courts, especially for those tribunals that look over the functions of High Courts.”"
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2013,
    section: "Section A",
    qNum: "2(a)",
    order: 6,
    marks: 25,
    unitNum: 1,
    unit: "Introduction",
    subtheme: "New Public Management (NPM)",
    question:
      "“New Public Management may have neither been the saviour its enthusiasts promised nor the devil its critics worried it would be.” Discuss."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2013,
    section: "Section A",
    qNum: "2(b)",
    order: 7,
    marks: 25,
    unitNum: 2,
    unit: "Administrative Thought",
    subtheme: "Classical vs Human Relations/Behavioural",
    question:
      "“The design of the physical structure, the anatomy of the organization came first, and was indeed the principal consideration.” “An organization is a system of interrelated social behaviours of participants.” Analyse these statements and evaluate the contributions of the respective approaches to administration theory."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2013,
    section: "Section A",
    qNum: "3(a)",
    order: 8,
    marks: 20,
    unitNum: 2,
    unit: "Administrative Thought",
    subtheme: "Barnard & Simon (Authority & Decisions)",
    question:
      "“Decisions are not made by ‘organizations’, but by ‘human beings’ behaving as members of organizations.” How do Bernard and Simon conceptualize the relation between the decisions of the individual employee and the organizational authority ?"
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2013,
    section: "Section A",
    qNum: "3(b)",
    order: 9,
    marks: 15,
    unitNum: 1,
    unit: "Introduction",
    subtheme: "Public Choice & Institutional Arrangements",
    question:
      "“A variety of different organizational arrangements can be used to provide different public goods and services.” Explain the theory underlying this proposition and its potential contribution."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2013,
    section: "Section A",
    qNum: "3(c)",
    order: 10,
    marks: 15,
    unitNum: 3,
    unit: "Administrative Behaviour",
    subtheme: "Psychological Contract & Authority",
    question:
      "What is the nature of psychological contract pursued by organizational management through authority and the employees through exertion of upward influence ?"
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2013,
    section: "Section A",
    qNum: "4(a)",
    order: 11,
    marks: 25,
    unitNum: 4,
    unit: "Organisations",
    subtheme: "Structural Theory",
    question:
      "Structural theory is, by and large, grounded in classical principles of efficiency, effectiveness and productivity. Explain."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2013,
    section: "Section A",
    qNum: "4(b)",
    order: 12,
    marks: 25,
    unitNum: 10,
    unit: "Public Policy",
    subtheme: "Public Interest & Policy Evaluation",
    question:
      "“Public interest is still inadequate as a ground concept to evaluate public policy.” Discuss."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2013,
    section: "Section B",
    qNum: "5(a)",
    order: 13,
    marks: 10,
    unitNum: 7,
    unit: "Comparative Public Administration",
    subtheme: "CPA vs Modern Organization Theory",
    question:
      "“Comparative Public Administration both resembles and differs from modern organization theory.” Elaborate."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2013,
    section: "Section B",
    qNum: "5(b)",
    order: 14,
    marks: 10,
    unitNum: 4,
    unit: "Organisations",
    subtheme: "Gender in Organizational Analysis (Gouldner)",
    question:
      "“In organizational analysis there is always gender around.” (Gouldner). Argue."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2013,
    section: "Section B",
    qNum: "5(c)",
    order: 15,
    marks: 10,
    unitNum: 7,
    unit: "Comparative Public Administration",
    subtheme: "Administrative Elitism",
    question:
      "What is administrative elitism ? How does it evolve in public administration ? Elaborate your response with reference to historical examples."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2013,
    section: "Section B",
    qNum: "5(d)",
    order: 16,
    marks: 10,
    unitNum: 11,
    unit: "Techniques of Administrative Improvement",
    subtheme: "E-Government in Developing Countries",
    question:
      "The success rate of e-government projects in most developing countries is stated to be rather low. Assess the reason."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2013,
    section: "Section B",
    qNum: "5(e)",
    order: 17,
    marks: 10,
    unitNum: 12,
    unit: "Financial Administration",
    subtheme: "PPBS, ZBB & Budgetary Capacity",
    question:
      "What new models of budgetary capacity and incapacity have emerged after the decline of Planning Programming Budgeting and Zero-based Budgeting ?"
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2013,
    section: "Section B",
    qNum: "6(a)",
    order: 18,
    marks: 20,
    unitNum: 8,
    unit: "Development Dynamics",
    subtheme: "Public Participation & Civil Society",
    question:
      "“For those who use the euphemism of ‘shared power’ for participation, the appropriate literature for guidance is practical politics, not organization and management.” “Strong state and strong civil society are the need to develop both participatory democracy and responsive government as mutually reinforcing and supportive.” Bring out the myths and realities associated with public participation."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2013,
    section: "Section B",
    qNum: "6(b)",
    order: 19,
    marks: 15,
    unitNum: 7,
    unit: "Comparative Public Administration",
    subtheme: "Ferrel Heady (Transitional Societies)",
    question:
      "“.... in most cases .... newly independent states, of the nations of Africa, Asia and Latin America, despite their differences .... are in transition.” (Ferrel Heady). What common features are indicative of characteristics of their administrative patterns (cultures) ?"
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2013,
    section: "Section B",
    qNum: "6(c)",
    order: 20,
    marks: 15,
    unitNum: 4,
    unit: "Organisations",
    subtheme: "Public-Private Partnerships & Regulation",
    question:
      "“To talk about the regulatory framework is to talk about governance.” Analyse the statement in the context of public-private partnerships and identify the elements of regulation."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2013,
    section: "Section B",
    qNum: "7(a)",
    order: 21,
    marks: 15,
    unitNum: 8,
    unit: "Development Dynamics",
    subtheme: "Economic Reforms & Role of State",
    question:
      "“Economic reforms are a work in progress with the state reluctant to fully relinquish its reins.” Discuss the statement with regard to implementation of economic reforms in India."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2013,
    section: "Section B",
    qNum: "7(b)",
    order: 22,
    marks: 20,
    unitNum: 10,
    unit: "Public Policy",
    subtheme: "Incrementalism vs Neo-Liberalism",
    question:
      "“The policy process was not structured in the way required by bureaucratic planning.” “Arguably, incrementalism now stands most in contrast to neo-liberal nationality that impose markets against both gradual change and democratic liberalism.” Analyse these two statements."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2013,
    section: "Section B",
    qNum: "7(c)",
    order: 23,
    marks: 15,
    unitNum: 12,
    unit: "Financial Administration",
    subtheme: "Politics of Budget Allocation",
    question:
      "Budget allocation involves series of tensions between actors with different backgrounds, orientations and interests and between short-term goals and long-term institutional requirements. Discuss."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2013,
    section: "Section B",
    qNum: "8(a)",
    order: 24,
    marks: 30,
    unitNum: 3,
    unit: "Administrative Behaviour",
    subtheme: "Motivation (Case Profiles)",
    question:
      "Read the following instances carefully and suggest what specific perspectives on organizational psychology of motivation would help the concerned organization to reconcile the needs of the following four persons with the needs of the organization : (i) Mr. A comes to his office with clocklike punctuality; does his work with impeccable honesty and integrity; takes order from above gladly; responds well to overtures by peers; but neither mixes with anyone himself nor seeks anyone’s company. What is more, he seems quite happy in his isolation. (ii) Mr. B is an efficient charge-hand at the welding shop. He is very outgoing and makes friends fast, but falls out with them very fast too. He is, however, easily pacified when anyone asks him to calm down in the name of the organization. (iii) Dr. C is completely happy and absorbed when he is teaching in the classes, and does not at all mind when his workload gets heavier and covers new areas. But he gets angry when the finance section raises objections about his medical bills; and is furious that the higher administration is yet to give him full tenure. (iv) Mr. D is a metallurgist in the forge shop of the steel plant, and has received honours for his innovativeness in modifying conventional alloys. He also paints well and values his painting skills far more than his metallurgy and is extremely unhappy that the company house journal did not finally carry his water sketch on its front cover."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2013,
    section: "Section B",
    qNum: "8(b)",
    order: 25,
    marks: 20,
    unitNum: 10,
    unit: "Public Policy",
    subtheme: "Policy Analysis & Uncertainty",
    question:
      "Suppose the Government of India is thinking of constructing a dam in a mountain valley girded by forests and inhabited by ethnic communities. What rational techniques of policy analysis should it resort to for coping with likely uncertainties and unforeseen contingencies ?"
  },

  // ==================== 2014 (PA 1 2014) ====================
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2014,
    section: "Section A",
    qNum: "1(a)",
    order: 1,
    marks: 10,
    unitNum: 1,
    unit: "Introduction",
    subtheme: "Post-Structuralist Perspective in PA",
    question:
      "What are the implications of the post-structuralist perspective on the discrete aspects of Public Administration, coming from its epistemological positions?"
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2014,
    section: "Section A",
    qNum: "1(b)",
    order: 2,
    marks: 10,
    unitNum: 2,
    unit: "Administrative Thought",
    subtheme: "End of Bureaucracy (Warren Bennis)",
    question:
      "“Adaptive, problem-solving, temporary systems of diverse specialists, linked together by coordinating executives in an organic flux—this is the original form that will gradually replace bureaucracy.” Discuss, in the light of this statement, the ‘end of bureaucracy’ thesis and its strengths and limitations."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2014,
    section: "Section A",
    qNum: "1(c)",
    order: 3,
    marks: 10,
    unitNum: 2,
    unit: "Administrative Thought",
    subtheme: "Karl Marx on Bureaucracy",
    question:
      "“Karl Marx’s interpretation of bureaucracy was rooted in the history of the nature of the State.” Evaluate."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2014,
    section: "Section A",
    qNum: "1(d)",
    order: 4,
    marks: 10,
    unitNum: 6,
    unit: "Administrative Law",
    subtheme: "Administrative Law vs Constitutional Law",
    question:
      "“The conceptual division between administrative and constitutional law is quite porous, and that along many dimensions, administrative law can be considered more constitutional in character than the constitutions.” How would you justify the statement?"
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2014,
    section: "Section A",
    qNum: "1(e)",
    order: 5,
    marks: 10,
    unitNum: 2,
    unit: "Administrative Thought",
    subtheme: "Peter Drucker on Management Principles",
    question:
      "Is Peter Drucker justified in saying, “Management principles should not tell us what to do, but only tell us what not to do”? Comment."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2014,
    section: "Section A",
    qNum: "2(a)",
    order: 6,
    marks: 20,
    unitNum: 1,
    unit: "Introduction",
    subtheme: "Governance & Governmentality",
    question:
      "“Governance theory and the notion of governmentality have many points of convergence, but they run on parallel lines.” Comment."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2014,
    section: "Section A",
    qNum: "2(b)",
    order: 7,
    marks: 15,
    unitNum: 2,
    unit: "Administrative Thought",
    subtheme: "Taylorism in Post-Industrial Era",
    question:
      "“Taylor’s ideas need modification in the context of post-industrial economies in contemporary era.” Justify with reasons."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2014,
    section: "Section A",
    qNum: "2(c)",
    order: 8,
    marks: 15,
    unitNum: 4,
    unit: "Organisations",
    subtheme: "Strategic Contingencies Theory",
    question:
      "How does the Strategic Contingencies Theory of organizational design deal with problems arising from sub-unit centrality and non-substitutability?"
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2014,
    section: "Section A",
    qNum: "3(a)",
    order: 9,
    marks: 20,
    unitNum: 2,
    unit: "Administrative Thought",
    subtheme: "McGregor (Theory Y)",
    question:
      "According to McGregor, “True professional help is not in playing God with the client, but in placing professional knowledge and skill at the client’s disposal”. In the light of the above, justify how theory Y is indicative and not prescriptive."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2014,
    section: "Section A",
    qNum: "3(b)",
    order: 10,
    marks: 15,
    unitNum: 4,
    unit: "Organisations",
    subtheme: "Formal & Informal Organization (Gouldner)",
    question:
      "“The notion of informal organization is a residual or cafeteria concept of diverse and sprawling contents.” How does Gouldner establish the need for understanding the interdigitations between the ‘formal’ and ‘informal’ organization?"
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2014,
    section: "Section A",
    qNum: "3(c)",
    order: 11,
    marks: 15,
    unitNum: 5,
    unit: "Accountability and Control",
    subtheme: "Right to Information & Accountability",
    question:
      "“The Right to Information is not all about citizens’ empowerment, it essentially redefines the concept of accountability.” Discuss."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2014,
    section: "Section A",
    qNum: "4(a)",
    order: 12,
    marks: 20,
    unitNum: 5,
    unit: "Accountability and Control",
    subtheme: "NPM & Dimensions of Accountability",
    question:
      "“New Public Management and post-New Public Management reforms initiatives have affected the balance between managerial, political, administrative, legal, professional and social accountability.” Analyze."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2014,
    section: "Section A",
    qNum: "4(b)",
    order: 13,
    marks: 15,
    unitNum: 4,
    unit: "Organisations",
    subtheme: "Independent Regulatory Agencies",
    question:
      "“Delegation to independent agencies has taken place in an interdependent process driven by emulation.” Discuss in the context of independent regulatory agencies in the modern regulatory State."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2014,
    section: "Section A",
    qNum: "4(c)",
    order: 14,
    marks: 15,
    unitNum: 5,
    unit: "Accountability and Control",
    subtheme: "Voluntary Organizations",
    question:
      "“Voluntary organizations have become tools of sensitization of governmental agencies.” Comment."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2014,
    section: "Section B",
    qNum: "5(a)",
    order: 15,
    marks: 10,
    unitNum: 7,
    unit: "Comparative Public Administration",
    subtheme: "Fred Riggs (Differentiation & Globalization)",
    question:
      "Critically examine the Riggsian concept of differentiation in the context of post-globalization era."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2014,
    section: "Section B",
    qNum: "5(b)",
    order: 16,
    marks: 10,
    unitNum: 8,
    unit: "Development Dynamics",
    subtheme: "Meaning of Development Administration",
    question:
      "“The term Development Administration can be used only in a broad sense to mark the variety of approaches and points of view.” Discuss."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2014,
    section: "Section B",
    qNum: "5(c)",
    order: 17,
    marks: 10,
    unitNum: 11,
    unit: "Techniques of Administrative Improvement",
    subtheme: "E-Government vs E-Governance (Outcomes)",
    question:
      "“The bottom line for governance is outcomes rather than the outputs of government.” Analyze in the context of e-government and e-governance."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2014,
    section: "Section B",
    qNum: "5(d)",
    order: 18,
    marks: 10,
    unitNum: 10,
    unit: "Public Policy",
    subtheme: "Policies & Politics",
    question:
      "“Policies determine politics as governments constrain.” Attempt a critique of this statement."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2014,
    section: "Section B",
    qNum: "5(e)",
    order: 19,
    marks: 10,
    unitNum: 12,
    unit: "Financial Administration",
    subtheme: "Budgetary Process (Wildavsky)",
    question:
      "“Instead of reforms to budgetary process, Wildavsky proposes to redefine the role of political institutions and rules by which politics leads to agreement on budget.” Explain."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2014,
    section: "Section B",
    qNum: "6(a)",
    order: 20,
    marks: 20,
    unitNum: 12,
    unit: "Financial Administration",
    subtheme: "Performance Auditing & Indicators",
    question:
      "“The fact that we call something performance auditing means that we imply salient features which can distinguish it from other forms of inquiry.” Discuss with reference to the main measures or indicators of performance measurement."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2014,
    section: "Section B",
    qNum: "6(b)",
    order: 21,
    marks: 15,
    unitNum: 10,
    unit: "Public Policy",
    subtheme: "Output Studies Approach",
    question:
      "“The Output Studies Approach to public policy analysis overstresses the rational techniques and allocative dimension of public policy.” Analyze the statement."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2014,
    section: "Section B",
    qNum: "6(c)",
    order: 22,
    marks: 15,
    unitNum: 11,
    unit: "Techniques of Administrative Improvement",
    subtheme: "Management Information System (MIS)",
    question:
      "“The field of MIS is not necessarily an extension of computer science, but of management and organization theory.” Elucidate."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2014,
    section: "Section B",
    qNum: "7(a)",
    order: 23,
    marks: 20,
    unitNum: 9,
    unit: "Personnel Administration",
    subtheme: "Generalist-Specialist & E-Government",
    question:
      "“The technical and multidisciplinary nature of e-government has created an interdependent relationship within government between policymakers, programme administrators and technical specialists.” Analyze in the context of generalist-specialist relationship."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2014,
    section: "Section B",
    qNum: "7(b)",
    order: 24,
    marks: 15,
    unitNum: 8,
    unit: "Development Dynamics",
    subtheme: "Self-Help Groups & Women",
    question:
      "“Self-Help Groups have not only empowered women, but have also brought about attitudinal change among all stakeholders towards women development.” Discuss."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2014,
    section: "Section B",
    qNum: "7(c)",
    order: 25,
    marks: 15,
    unitNum: 8,
    unit: "Development Dynamics",
    subtheme: "Bureaucracy & Social Status",
    question:
      "“Many Asian and African countries have inherited the colonial idea of civil service as a privileged elite. Hence, the social status of the civil service is an important aspect of the bureaucracy’s unsuitability for change.” Comment."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2014,
    section: "Section B",
    qNum: "8(a)",
    order: 26,
    marks: 20,
    unitNum: 12,
    unit: "Financial Administration",
    subtheme: "Program, Output & Performance Budgeting",
    question:
      "Identify the main elements of Program Budgeting, Output Budgeting and ‘New’ Performance Budgeting. What do they have in common with PPBS?"
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2014,
    section: "Section B",
    qNum: "8(b)",
    order: 27,
    marks: 15,
    unitNum: 10,
    unit: "Public Policy",
    subtheme: "Incrementalism vs Optimal Model (Dror)",
    question:
      "According to Y. Dror, “The Science of Muddling through is essentially a reinforcement of pro-inertia and anti-innovation ideas in policy-making”. Comment."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2014,
    section: "Section B",
    qNum: "8(c)",
    order: 28,
    marks: 15,
    unitNum: 9,
    unit: "Personnel Administration",
    subtheme: "Administrative Ethics (British Philosophy)",
    question:
      "“British philosophy of administration is based on a unification of science of administration with ethics.” Analyze."
  },

  // ==================== 2015 (PA 1 2015) ====================
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2015,
    section: "Section A",
    qNum: "1(a)",
    order: 1,
    marks: 10,
    unitNum: 2,
    unit: "Administrative Thought",
    subtheme: "Dwight Waldo (The Administrative State)",
    question:
      "Waldo’s ‘The Administrative State’ provides a fundamental challenge to some of the orthodox premises. Explain."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2015,
    section: "Section A",
    qNum: "1(b)",
    order: 2,
    marks: 10,
    unitNum: 1,
    unit: "Introduction",
    subtheme: "Public Choice Theory (Steering vs Rowing)",
    question:
      "Discuss how the Public Choice Theory promotes the concept of ‘Steering’ and undermines the concept of ‘Rowing’ in visualising efficient and effective administration."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2015,
    section: "Section A",
    qNum: "1(c)",
    order: 3,
    marks: 10,
    unitNum: 6,
    unit: "Administrative Law",
    subtheme: "Delegated Legislation",
    question:
      "“Delegated Legislation is a necessary evil.” Comment."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2015,
    section: "Section A",
    qNum: "1(d)",
    order: 4,
    marks: 10,
    unitNum: 3,
    unit: "Administrative Behaviour",
    subtheme: "Leadership (Charismatic vs Trait Theory)",
    question:
      "Do you agree with the view that the charismatic approach of the mid-1970s is a “new version” of the Classical Trait Theory of Leadership ? Give reasons."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2015,
    section: "Section A",
    qNum: "1(e)",
    order: 5,
    marks: 10,
    unitNum: 1,
    unit: "Introduction",
    subtheme: "Policy Implementation vs PA Label",
    question:
      "“The term policy implementation is in some respects preferable to the label public administration.” Argue."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2015,
    section: "Section A",
    qNum: "2(a)",
    order: 6,
    marks: 20,
    unitNum: 1,
    unit: "Introduction",
    subtheme: "Globalization & Corporate State",
    question:
      "“Globalisation has transformed the nature and character of State from traditional administrative Welfare State to a Corporate State.” Analyse the changes in the nature of public administration in this context."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2015,
    section: "Section A",
    qNum: "2(b)",
    order: 7,
    marks: 15,
    unitNum: 2,
    unit: "Administrative Thought",
    subtheme: "Chester Barnard & Organisational Ecology",
    question:
      "“Contemporary Organisational theory seems further afield of Chester Barnard’s Functions of the Executive than of organisational ecology.” Examine the statement in the light of ecological elements in Barnard’s thought."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2015,
    section: "Section A",
    qNum: "2(c)",
    order: 8,
    marks: 15,
    unitNum: 4,
    unit: "Organisations",
    subtheme: "Public-Private Partnerships (PPP)",
    question:
      "“PPPs serve too many parties and too many interests ... to be focussed.” Identify in the context of the statement, the parties involved in Public-Private Partnerships and their conflicting aims."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2015,
    section: "Section A",
    qNum: "3(a)",
    order: 9,
    marks: 20,
    unitNum: 2,
    unit: "Administrative Thought",
    subtheme: "Mary Parker Follett",
    question:
      "“Follett’s work was not directed towards the resolution of the conflict of ideas, but towards the resolution of structural conflicts between workers and capitalists.” In the light of the statement critically evaluate Follett’s idea of dynamic administration."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2015,
    section: "Section A",
    qNum: "3(b)",
    order: 10,
    marks: 15,
    unitNum: 3,
    unit: "Administrative Behaviour",
    subtheme: "Communication & Decision-Making",
    question:
      "“Information constitutes the life-blood of the functioning of an organisation.” Explain the utility and significance of communication in decision-making."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2015,
    section: "Section A",
    qNum: "3(c)",
    order: 11,
    marks: 15,
    unitNum: 6,
    unit: "Administrative Law",
    subtheme: "Principles of Natural Justice",
    question:
      "“Legislative action is not subject to the rules of natural justice.” Explain the exceptions to the rule of natural justice."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2015,
    section: "Section A",
    qNum: "4(a)",
    order: 12,
    marks: 20,
    unitNum: 5,
    unit: "Accountability and Control",
    subtheme: "Citizen's Charters",
    question:
      "“Right from the days of the ‘Peoples’ Charter’ to the new concept of ‘Precariat Charter’, the concept of Citizen’s Charter and its scope is constantly evolving.” Comment."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2015,
    section: "Section A",
    qNum: "4(b)",
    order: 13,
    marks: 15,
    unitNum: 2,
    unit: "Administrative Thought",
    subtheme: "Weberian Bureaucracy",
    question:
      "“Weberian model of bureaucracy lacks emotional validity when applied to modern democratic administration.” Comment."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2015,
    section: "Section A",
    qNum: "4(c)",
    order: 14,
    marks: 15,
    unitNum: 5,
    unit: "Accountability and Control",
    subtheme: "Media & Agenda-Setting",
    question:
      "How far do you agree with the view that the growing influence of media comes in the way of agenda-setting by the Government ?"
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2015,
    section: "Section B",
    qNum: "5(a)",
    order: 15,
    marks: 10,
    unitNum: 7,
    unit: "Comparative Public Administration",
    subtheme: "Comparative Performance Measurement",
    question:
      "“Comparative Performance Measurement (CPM) bridges everyday work experience with the broader horizons of comparativism.” Explain."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2015,
    section: "Section B",
    qNum: "5(b)",
    order: 16,
    marks: 10,
    unitNum: 9,
    unit: "Personnel Administration",
    subtheme: "Employer-Employee Relations (Whitleyism)",
    question:
      "Analyse the relevance of Whitleyism in contemporary employer — employee relationship."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2015,
    section: "Section B",
    qNum: "5(c)",
    order: 17,
    marks: 10,
    unitNum: 12,
    unit: "Financial Administration",
    subtheme: "Politics of Budgetary Process (Wildavsky)",
    question:
      "“No significant change can be made in the budgetary process without affecting the political process.” (Wildavsky). Analyse."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2015,
    section: "Section B",
    qNum: "5(d)",
    order: 18,
    marks: 10,
    unitNum: 10,
    unit: "Public Policy",
    subtheme: "Geoffrey Vickers (Appreciative Systems)",
    question:
      "“In the appreciative systems of policy makers, goals are subsidiary to norms and values.” (Vickers). Explain."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2015,
    section: "Section B",
    qNum: "5(e)",
    order: 19,
    marks: 10,
    unitNum: 8,
    unit: "Development Dynamics",
    subtheme: "Women & Development (GAD vs WAD)",
    question:
      "Show in what way the Gender and Development approach differs from the Woman and Development approach."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2015,
    section: "Section B",
    qNum: "6(a)",
    order: 20,
    marks: 20,
    unitNum: 9,
    unit: "Personnel Administration",
    subtheme: "Administrative Ethics (Denhardt)",
    question:
      "“Administrative ethics is a process of independently critiquing decision standards, based on core social values that can be discovered, within reasonable organisational boundaries that can be defined, subject to the personal and professional accountability.” (Denhardt). Explain."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2015,
    section: "Section B",
    qNum: "6(b)",
    order: 21,
    marks: 15,
    unitNum: 7,
    unit: "Comparative Public Administration",
    subtheme: "Socialist Management (Lenin)",
    question:
      "“Lenin’s concept of Socialist management refers to directing the organisational development of Socialist society.” Explain."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2015,
    section: "Section B",
    qNum: "6(c)",
    order: 22,
    marks: 15,
    unitNum: 10,
    unit: "Public Policy",
    subtheme: "Policy Analysis & Delivery",
    question:
      "“Policy analysis is incomplete without taking into account policy delivery.” Argue."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2015,
    section: "Section B",
    qNum: "7(a)",
    order: 23,
    marks: 20,
    unitNum: 7,
    unit: "Comparative Public Administration",
    subtheme: "Ferrel Heady (Stages of Development)",
    question:
      "How does Ferrel Heady rationalize the three stages of development in comparative administration ?"
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2015,
    section: "Section B",
    qNum: "7(b)",
    order: 24,
    marks: 15,
    unitNum: 9,
    unit: "Personnel Administration",
    subtheme: "Codes of Conduct vs Codes of Ethics",
    question:
      "Distinguish between ‘Codes of Conduct’ and ‘Codes of Ethics’. Justify your answer."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2015,
    section: "Section B",
    qNum: "7(c)",
    order: 25,
    marks: 15,
    unitNum: 11,
    unit: "Techniques of Administrative Improvement",
    subtheme: "E-Governance & Elected Representatives",
    question:
      "“E-Governance creates a direct relationship between the Citizen and the State.” In this context, explain the changing role of the elected representatives."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2015,
    section: "Section B",
    qNum: "8(a)",
    order: 26,
    marks: 20,
    unitNum: 10,
    unit: "Public Policy",
    subtheme: "Policy Sciences (Yehezkel Dror)",
    question:
      "“The concept of political feasibility in policy alternative is a probabilistic concept and is related to each policy alternative.” In the context of the above statement analyse Dror’s contribution."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2015,
    section: "Section B",
    qNum: "8(b)",
    order: 27,
    marks: 15,
    unitNum: 9,
    unit: "Personnel Administration",
    subtheme: "Position-Classification",
    question:
      "“The position-classification attempts to establish a triangular relationship between duties and responsibilities, working conditions and qualification requirements.” Elucidate."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2015,
    section: "Section B",
    qNum: "8(c)",
    order: 28,
    marks: 15,
    unitNum: 11,
    unit: "Techniques of Administrative Improvement",
    subtheme: "MIS, PERT, CPM & O&M",
    question:
      "“MIS, PERT and CPM have accelerated the process of reinventing O & M.” In the context of the above statement, explain the recent developments in managerial techniques."
  },

  // ==================== 2016 (PA 1 2016) ====================
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2016,
    section: "Section A",
    qNum: "1(a)",
    order: 1,
    marks: 10,
    unitNum: 2,
    unit: "Administrative Thought",
    subtheme: "Scientific Management (Taylor)",
    question:
      "“Taylorism is considered very controversial despite its popularity.” (Stephen P. Waring) Comment."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2016,
    section: "Section A",
    qNum: "1(b)",
    order: 2,
    marks: 10,
    unitNum: 1,
    unit: "Introduction",
    subtheme: "Politics-Administration Relationship",
    question:
      "“Public Administration is the translation of politics into reality that citizens see everyday.” (Donald F. Kettl and James W. Fesler) Explain."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2016,
    section: "Section A",
    qNum: "1(c)",
    order: 3,
    marks: 10,
    unitNum: 3,
    unit: "Administrative Behaviour",
    subtheme: "Morale",
    question:
      "“Morale can drive an organization forward or can lead to employees’ discontent, poor job performance and absenteeism.” Examine."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2016,
    section: "Section A",
    qNum: "1(d)",
    order: 4,
    marks: 10,
    unitNum: 4,
    unit: "Organisations",
    subtheme: "Public Corporations (Autonomy)",
    question:
      "“The autonomy of Public Corporations raised a great debate about their internal working and external relation with the Ministers and the Parliament.” Discuss."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2016,
    section: "Section A",
    qNum: "1(e)",
    order: 5,
    marks: 10,
    unitNum: 5,
    unit: "Accountability and Control",
    subtheme: "Social Audit",
    question:
      "“In spite of certain advantages, Social Audit arrangements have mostly been ineffective because there is no legal provision for punitive action.” Comment."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2016,
    section: "Section A",
    qNum: "2(a)",
    order: 6,
    marks: 20,
    unitNum: 2,
    unit: "Administrative Thought",
    subtheme: "McGregor (Theory X & Theory Y)",
    question:
      "“Douglas McGregor’s Theory X and Theory Y describe two contrasting models of workforce motivation applied by managers in an organization.” Examine."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2016,
    section: "Section A",
    qNum: "2(b)",
    order: 7,
    marks: 15,
    unitNum: 1,
    unit: "Introduction",
    subtheme: "New Public Administration (NPA)",
    question:
      "“The New Public Administration has seriously jolted the traditional concepts and outlook of the discipline and enriched the subject by imparting wider perspective by linking it closely to the society.” (Felix A. Nigro and Lloyd G. Nigro) Elucidate."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2016,
    section: "Section A",
    qNum: "2(c)",
    order: 8,
    marks: 15,
    unitNum: 6,
    unit: "Administrative Law",
    subtheme: "Administrative Discretion",
    question:
      "“The central concern of Administrative Law has been the legal limitation of administrative discretion.” Give reasons."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2016,
    section: "Section A",
    qNum: "3(a)",
    order: 9,
    marks: 20,
    unitNum: 4,
    unit: "Organisations",
    subtheme: "Independent Regulatory Commissions",
    question:
      "“If the Regulatory Commissions .... are wholly independent, they are completely irresponsible for the doing of very important policy determining and administrative work .... on the other hand, to rob the commissions of their independence is seriously to menace the impartial performance of their judicial work.” (Cushman) Examine."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2016,
    section: "Section A",
    qNum: "3(b)",
    order: 10,
    marks: 15,
    unitNum: 1,
    unit: "Introduction",
    subtheme: "Good Governance",
    question:
      "“Good governance is ensuring respect for human rights and the rule of law, strengthening democracy, promoting transparency and capacity in Public Administration.” (Kofi Annan) In the light of the statement, critically examine the criteria of good governance as provided by United Nations and Nayef Al-Rodhan."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2016,
    section: "Section A",
    qNum: "3(c)",
    order: 11,
    marks: 15,
    unitNum: 5,
    unit: "Accountability and Control",
    subtheme: "Legislative Control",
    question:
      "“The legislative control over administration is not as effective as it ought to be.” Comment."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2016,
    section: "Section A",
    qNum: "4(a)",
    order: 12,
    marks: 20,
    unitNum: 3,
    unit: "Administrative Behaviour",
    subtheme: "Leadership (Blake & Mouton Grid)",
    question:
      "“Blake and Mouton defined leadership styles based on two dimensions—concern for people and concern for production.” In the light of the statement, discuss the Managerial Grid Model. Explain with reason which one of the styles is the best."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2016,
    section: "Section A",
    qNum: "4(b)",
    order: 13,
    marks: 15,
    unitNum: 1,
    unit: "Introduction",
    subtheme: "Public Choice (Bureau-Shaping Model)",
    question:
      "“Bureau-Shaping Model has been developed as a response to the Budget-Maximizing Model.” Comment."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2016,
    section: "Section A",
    qNum: "4(c)",
    order: 14,
    marks: 15,
    unitNum: 5,
    unit: "Accountability and Control",
    subtheme: "Civil Society & State",
    question:
      "“Civil society performs a key role in defending people against the State and market and in asserting the democratic will to influence the State.” Analyze the statement with suitable examples."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2016,
    section: "Section B",
    qNum: "5(a)",
    order: 15,
    marks: 10,
    unitNum: 9,
    unit: "Personnel Administration",
    subtheme: "Training & Capacity Building",
    question:
      "“Training is considered as paid holidays.” Comment."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2016,
    section: "Section B",
    qNum: "5(b)",
    order: 16,
    marks: 10,
    unitNum: 12,
    unit: "Financial Administration",
    subtheme: "Public Borrowing & Debt",
    question:
      "“Public borrowing produces different effects on the economy.” Examine."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2016,
    section: "Section B",
    qNum: "5(c)",
    order: 17,
    marks: 10,
    unitNum: 8,
    unit: "Development Dynamics",
    subtheme: "Self-Help Groups & Women Empowerment",
    question:
      "“Self-Help Groups are considered as one of the most significant tools to adopt participatory approach for economic empowerment of women.” Comment."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2016,
    section: "Section B",
    qNum: "5(d)",
    order: 18,
    marks: 10,
    unitNum: 7,
    unit: "Comparative Public Administration",
    subtheme: "Trends in CPA (Riggs)",
    question:
      "“Riggs observed that three ‘trends’ could be discerned in the comparative study of Public Administration.” Discuss."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2016,
    section: "Section B",
    qNum: "5(e)",
    order: 19,
    marks: 10,
    unitNum: 10,
    unit: "Public Policy",
    subtheme: "Rationalism vs Incrementalism",
    question:
      "“In Public Policy Making, ‘Rationalism’ is the opposite of ‘Incrementalism’.” Examine."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2016,
    section: "Section B",
    qNum: "6(a)",
    order: 20,
    marks: 20,
    unitNum: 7,
    unit: "Comparative Public Administration",
    subtheme: "Fred Riggs (Evolution of Models)",
    question:
      "“Fred Riggs continuously changed his theory in order to create the perfect model.” Comment."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2016,
    section: "Section B",
    qNum: "6(b)",
    order: 21,
    marks: 15,
    unitNum: 8,
    unit: "Development Dynamics",
    subtheme: "Anti-Development Thesis",
    question:
      "“The idea of development stands like a ruin in the intellectual landscape” and “it is time to dismantle this mental structure”. (Wolfgang Sachs) In the light of the statement, critically examine the anti-development thesis."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2016,
    section: "Section B",
    qNum: "6(c)",
    order: 22,
    marks: 15,
    unitNum: 11,
    unit: "Techniques of Administrative Improvement",
    subtheme: "E-Governance & IT",
    question:
      "“Information Technology brings efficiency and transparency to Public Administration.” Examine the statement with suitable examples."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2016,
    section: "Section B",
    qNum: "7(a)",
    order: 23,
    marks: 20,
    unitNum: 12,
    unit: "Financial Administration",
    subtheme: "Monetary & Fiscal Policy",
    question:
      "“Fiscal policy and monetary policy are the two tools used by the State to achieve its macroeconomic objectives.” Examine the statement and point out the differences between the tools."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2016,
    section: "Section B",
    qNum: "7(b)",
    order: 24,
    marks: 15,
    unitNum: 9,
    unit: "Personnel Administration",
    subtheme: "Performance Appraisal",
    question:
      "“A central reason for utilization of Performance Appraisal is performance improvement of the employees.” In the light of the statement, analyze the needs of Performance Appraisal in an organization."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2016,
    section: "Section B",
    qNum: "7(c)",
    order: 25,
    marks: 15,
    unitNum: 8,
    unit: "Development Dynamics",
    subtheme: "Strong State vs Market",
    question:
      "“The problem is to achieve the right balance between a competitive market economy and an effective State : markets where possible; the State where necessary.” Justify your answer."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2016,
    section: "Section B",
    qNum: "8(a)",
    order: 26,
    marks: 20,
    unitNum: 12,
    unit: "Financial Administration",
    subtheme: "Performance Budgeting",
    question:
      "“The key to understanding performance-based budgeting lies beneath the word ‘result’.” In the light of the statement, examine the elements of performance-based budgeting."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2016,
    section: "Section B",
    qNum: "8(b)",
    order: 27,
    marks: 15,
    unitNum: 9,
    unit: "Personnel Administration",
    subtheme: "Disciplinary Action & Safeguards",
    question:
      "“Disciplinary action may be informal and formal.” Explain and point out the provisions made in the Constitution or Statute to check the misuse of power to take disciplinary action."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2016,
    section: "Section B",
    qNum: "8(c)",
    order: 28,
    marks: 15,
    unitNum: 11,
    unit: "Techniques of Administrative Improvement",
    subtheme: "Work Study & Work Measurement",
    question:
      "“The term ‘work study’ may be used in narrower and wider senses.” Elucidate."
  },

  // ==================== 2017 (PA 1 2017) ====================
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2017,
    section: "Section A",
    qNum: "1(a)",
    order: 1,
    marks: 10,
    unitNum: 1,
    unit: "Introduction",
    subtheme: "Woodrow Wilson & Evolution of PA",
    question:
      "“Even after 130 years of its publication, Woodrow Wilson’s essay ‘The Study of Administration’ continues to have great relevance even today.” Comment."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2017,
    section: "Section A",
    qNum: "1(b)",
    order: 2,
    marks: 10,
    unitNum: 2,
    unit: "Administrative Thought",
    subtheme: "Classical vs Human Relations Schools",
    question:
      "“What is distinctive about the Classical and Human Relations schools of administration is their complementarity to each other.” Analyse."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2017,
    section: "Section A",
    qNum: "1(c)",
    order: 3,
    marks: 10,
    unitNum: 2,
    unit: "Administrative Thought",
    subtheme: "Mary Parker Follett",
    question:
      "“Conflict is the appearance of differences — differences of opinions and of interests” — (Mary Parker Follett). Comment."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2017,
    section: "Section A",
    qNum: "1(d)",
    order: 4,
    marks: 10,
    unitNum: 3,
    unit: "Administrative Behaviour",
    subtheme: "Leadership (Warren Bennis)",
    question:
      "“Leaders do the right things; managers do them rightly” — (Warren Bennis). Is this distinction by him valid ? Explain."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2017,
    section: "Section A",
    qNum: "1(e)",
    order: 5,
    marks: 10,
    unitNum: 6,
    unit: "Administrative Law",
    subtheme: "Meaning & Scope of Admin Law",
    question:
      "“Administrative law is recognised by its substance rather than its form.” Discuss."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2017,
    section: "Section A",
    qNum: "2(a)",
    order: 6,
    marks: 20,
    unitNum: 1,
    unit: "Introduction",
    subtheme: "New Public Management (NPM)",
    question:
      "New Public Management has been branded by certain scholars as ‘Neo-Taylorism’. Is it a justified comparison ? What factors have led to the decline of NPM so soon after its birth ?"
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2017,
    section: "Section A",
    qNum: "2(b)",
    order: 7,
    marks: 15,
    unitNum: 3,
    unit: "Administrative Behaviour",
    subtheme: "Motivation (Maslow & Herzberg)",
    question:
      "“Abraham Maslow’s ‘Hierarchy of Needs’ and Frederick Herzberg’s ‘Two-Factor theory’ have commonalities in the analysis of human motivation.” Comment."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2017,
    section: "Section A",
    qNum: "2(c)",
    order: 8,
    marks: 15,
    unitNum: 5,
    unit: "Accountability and Control",
    subtheme: "Civil Society & State",
    question:
      "Civil Society supplements and complements the State. However, its capacity and role depend upon the will of the State. Comment."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2017,
    section: "Section A",
    qNum: "3(a)",
    order: 9,
    marks: 20,
    unitNum: 2,
    unit: "Administrative Thought",
    subtheme: "Participative Management (Argyris & Likert)",
    question:
      "The Participative Management School of Argyris and Likert advocates democracy within the administrative system. Will this approach be equally useful to developing countries with evolving democracies ?"
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2017,
    section: "Section A",
    qNum: "3(b)",
    order: 10,
    marks: 15,
    unitNum: 2,
    unit: "Administrative Thought",
    subtheme: "Chester Barnard (Executive Morality)",
    question:
      "“Executive positions imply a complex morality and require a high capacity of responsibility” — (Chester Barnard). Comment."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2017,
    section: "Section A",
    qNum: "3(c)",
    order: 11,
    marks: 15,
    unitNum: 5,
    unit: "Accountability and Control",
    subtheme: "Media & Accountability",
    question:
      "When the media is controlled by vested interests, how can it control the vested interests in the government ? How can the media become more responsible and impartial ?"
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2017,
    section: "Section A",
    qNum: "4(a)",
    order: 12,
    marks: 20,
    unitNum: 1,
    unit: "Introduction",
    subtheme: "Evolution of PA Discipline & Profession",
    question:
      "“With every major transformation in the applied world of Public Administration, the study of Public Administration has grown in scope and intensity.” Discuss the relationship between the evolution of the discipline and profession of Public Administration."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2017,
    section: "Section A",
    qNum: "4(b)",
    order: 13,
    marks: 15,
    unitNum: 4,
    unit: "Organisations",
    subtheme: "Systems Theory",
    question:
      "“Systems Theory in essence is not a theory, but an approach to the study of administrative phenomena.” Comment."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2017,
    section: "Section A",
    qNum: "4(c)",
    order: 14,
    marks: 15,
    unitNum: 6,
    unit: "Administrative Law",
    subtheme: "Delegated Legislation",
    question:
      "The principle of delegated legislation, is I think right, but I must emphasise that it is well for Parliament to keep a watchful and even zealous eye on it at all stages” — (Herbert Morrison). Analyse."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2017,
    section: "Section B",
    qNum: "5(a)",
    order: 15,
    marks: 10,
    unitNum: 12,
    unit: "Financial Administration",
    subtheme: "Budgeting as Political Process (Wildavsky)",
    question:
      "“Budgeting is a political process” — (Aaron Wildavsky). Examine."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2017,
    section: "Section B",
    qNum: "5(b)",
    order: 16,
    marks: 10,
    unitNum: 8,
    unit: "Development Dynamics",
    subtheme: "Development Admin vs Admin Development (Riggs)",
    question:
      "“Development Administration and Administrative Development have a chicken and egg kind of relationship” — (Riggs). Elaborate."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2017,
    section: "Section B",
    qNum: "5(c)",
    order: 17,
    marks: 10,
    unitNum: 11,
    unit: "Techniques of Administrative Improvement",
    subtheme: "E-Governance & Digitalisation",
    question:
      "“Digitalisation provides great impetus to E-governance.” Discuss."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2017,
    section: "Section B",
    qNum: "5(d)",
    order: 18,
    marks: 10,
    unitNum: 9,
    unit: "Personnel Administration",
    subtheme: "Performance Appraisal (360-Degree)",
    question:
      "“360° performance appraisal system is a rational idea, but it involves complex and inauthentic procedures.” How can it be made foolproof ?"
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2017,
    section: "Section B",
    qNum: "5(e)",
    order: 19,
    marks: 10,
    unitNum: 12,
    unit: "Financial Administration",
    subtheme: "Public Borrowing & Debt",
    question:
      "“A large public debt forces the adoption of tax and spending policies that result into higher taxes and reduced services.” Analyse."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2017,
    section: "Section B",
    qNum: "6(a)",
    order: 20,
    marks: 20,
    unitNum: 8,
    unit: "Development Dynamics",
    subtheme: "LPG & Development Administration",
    question:
      "“Liberalisation, privatisation and globalisation have transformed the nature of development administration.” Discuss."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2017,
    section: "Section B",
    qNum: "6(b)",
    order: 21,
    marks: 15,
    unitNum: 9,
    unit: "Personnel Administration",
    subtheme: "Recruitment & Lateral Entry",
    question:
      "“Lateral entry of competent experts into the government will promote freshness and innovation, but it can create problems of accountability.” Discuss."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2017,
    section: "Section B",
    qNum: "6(c)",
    order: 22,
    marks: 15,
    unitNum: 12,
    unit: "Financial Administration",
    subtheme: "Performance Budgeting & Auditing",
    question:
      "“There can be no performance auditing without performance budgeting.” Elucidate."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2017,
    section: "Section B",
    qNum: "7(a)",
    order: 23,
    marks: 20,
    unitNum: 7,
    unit: "Comparative Public Administration",
    subtheme: "Riggsian Models & Weber's Typology",
    question:
      "“The Riggsian models of Fused-Prismatic-Diffracted Societies and their administrative systems have been inspired by Max Weber’s typology of Traditional Charismatic Legal-Rational Authorities.” Analyse."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2017,
    section: "Section B",
    qNum: "7(b)",
    order: 24,
    marks: 15,
    unitNum: 8,
    unit: "Development Dynamics",
    subtheme: "Bureaucracy & Development",
    question:
      "“Bureaucracy has inbuilt limitations to act as the prime catalyst to multi-faceted development in a democratic country.” Analyse this statement with appropriate examples."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2017,
    section: "Section B",
    qNum: "7(c)",
    order: 25,
    marks: 15,
    unitNum: 12,
    unit: "Financial Administration",
    subtheme: "Statutory Audit vs Social Audit",
    question:
      "Can we say that statutory audit and social audit are two sides of the same coin ? Or, are they two separate coins with varying values ? Discuss."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2017,
    section: "Section B",
    qNum: "8(a)",
    order: 26,
    marks: 20,
    unitNum: 9,
    unit: "Personnel Administration",
    subtheme: "Human Resource Management Components",
    question:
      "“Various components of Human Resources Management are inter-related.” Discuss."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2017,
    section: "Section B",
    qNum: "8(b)",
    order: 27,
    marks: 15,
    unitNum: 9,
    unit: "Personnel Administration",
    subtheme: "Administrative Ethics & Codes of Conduct",
    question:
      "“Administrative ethics includes the code of conduct of civil servants, but goes beyond it as well.” Discuss."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2017,
    section: "Section B",
    qNum: "8(c)",
    order: 28,
    marks: 15,
    unitNum: 10,
    unit: "Public Policy",
    subtheme: "Policy Implementation",
    question:
      "“Of all the processes involved in public policy, implementation is of greatest importance.” Examine the impediments in policy implementation."
  },

  // ==================== 2018 (PA 1 2018) ====================
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2018,
    section: "Section A",
    qNum: "1(a)",
    order: 1,
    marks: 10,
    unitNum: 1,
    unit: "Introduction",
    subtheme: "Scope & Discipline of PA",
    question:
      "“The scope of the discipline of Public Administration is determined by what an administrative system does.” Does it mean that the scope of this discipline is boundaryless ? Explain."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2018,
    section: "Section A",
    qNum: "1(b)",
    order: 2,
    marks: 10,
    unitNum: 2,
    unit: "Administrative Thought",
    subtheme: "Weberian Bureaucracy",
    question:
      "“The concepts of rationality and efficiency are intertwined in the bureaucratic analysis of Max Weber.” Comment."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2018,
    section: "Section A",
    qNum: "1(c)",
    order: 3,
    marks: 10,
    unitNum: 1,
    unit: "Introduction",
    subtheme: "New Public Service (NPS) vs NPM",
    question:
      "“New Public Service approach is an improvement over its predecessor, New Public Management.” Discuss."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2018,
    section: "Section A",
    qNum: "1(d)",
    order: 4,
    marks: 10,
    unitNum: 3,
    unit: "Administrative Behaviour",
    subtheme: "Leadership & Subordinates' Development",
    question:
      "“A leader is a people’s developer” (Napoleon). Which aspects of subordinates’ development can be positively influenced by a leader ? Discuss."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2018,
    section: "Section A",
    qNum: "1(e)",
    order: 5,
    marks: 10,
    unitNum: 2,
    unit: "Administrative Thought",
    subtheme: "Herbert Simon (Administrative Behavior)",
    question:
      "“Herbert Simon’s book Administrative Behavior presents a synthesis of the classical and behavioural approaches to the study of Public Administration.” Explain."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2018,
    section: "Section A",
    qNum: "2(a)",
    order: 6,
    marks: 20,
    unitNum: 2,
    unit: "Administrative Thought",
    subtheme: "Dwight Waldo (The Administrative State)",
    question:
      "Dwight Waldo in his book, The Administrative State emphatically mentions that the roots of administrative theory lie in political theory. Critically examine Waldo’s contention."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2018,
    section: "Section A",
    qNum: "2(b)",
    order: 7,
    marks: 15,
    unitNum: 1,
    unit: "Introduction",
    subtheme: "NPA & Phenomenological Approach",
    question:
      "“The Phenomenological Approach advocated by the New Public Administration has obstructed the path of theory building in Public Administration.” Comment."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2018,
    section: "Section A",
    qNum: "2(c)",
    order: 8,
    marks: 15,
    unitNum: 4,
    unit: "Organisations",
    subtheme: "Public-Private Partnerships (PPP)",
    question:
      "Discuss the essential characteristics of public sector-centred and market-centred perspectives in Public Private Partnerships and also compare the two."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2018,
    section: "Section A",
    qNum: "3(a)",
    order: 9,
    marks: 20,
    unitNum: 3,
    unit: "Administrative Behaviour",
    subtheme: "Communication (Karl Deutsch)",
    question:
      "“Communication represents the “Nerves of Government” (Karl Deutsch). How can the communication system in the government be made more effective, responsive and motivational ?"
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2018,
    section: "Section A",
    qNum: "3(b)",
    order: 10,
    marks: 15,
    unitNum: 1,
    unit: "Introduction",
    subtheme: "Politics-Administration Relationship",
    question:
      "“Political and administrative systems have reciprocal relationship.” Discuss."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2018,
    section: "Section A",
    qNum: "3(c)",
    order: 11,
    marks: 15,
    unitNum: 4,
    unit: "Organisations",
    subtheme: "Headquarters & Field (MIS)",
    question:
      "“An effective Management Information System (MIS) is the key to successful headquarter-field relationships.” Comment."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2018,
    section: "Section A",
    qNum: "4(a)",
    order: 12,
    marks: 20,
    unitNum: 4,
    unit: "Organisations",
    subtheme: "Departments, Corporations, Companies & Boards",
    question:
      "“Form of an organisation influences the success of a public enterprise, but the choice of a form has always remained problematic.” Discuss the statement in the context of the comparative merits and limitations of departments, corporations, companies and boards. Give illustrations."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2018,
    section: "Section A",
    qNum: "4(b)",
    order: 13,
    marks: 15,
    unitNum: 2,
    unit: "Administrative Thought",
    subtheme: "Chester Barnard (Contribution-Satisfaction)",
    question:
      "“Chester Barnard’s model of ‘Contribution-Satisfaction Equilibrium’ is still considered a logical model of organisational motivation.” Do you agree ? Give arguments."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2018,
    section: "Section A",
    qNum: "4(c)",
    order: 14,
    marks: 15,
    unitNum: 5,
    unit: "Accountability and Control",
    subtheme: "Political Approach (Rosenbloom)",
    question:
      "“The political approach to Public Administration stresses on the values of representativeness political responsiveness and accountability through elected officials to the citizenry” (David H. Rosenbloom). Comment."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2018,
    section: "Section B",
    qNum: "5(a)",
    order: 15,
    marks: 10,
    unitNum: 6,
    unit: "Administrative Law",
    subtheme: "Dicey's Rule of Law & Admin Law",
    question:
      "“The Journey of Administrative Law has moved much beyond A. V. Dicey.” Comment."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2018,
    section: "Section B",
    qNum: "5(b)",
    order: 16,
    marks: 10,
    unitNum: 9,
    unit: "Personnel Administration",
    subtheme: "Administrative Ethics & Corruption",
    question:
      "Edward Gibbon, the author of Decline and Fall of the Roman Empire remarked : “Corruption, the most infallible symptom of Constitutional liberty.” Critically examine this statement."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2018,
    section: "Section B",
    qNum: "5(c)",
    order: 17,
    marks: 10,
    unitNum: 11,
    unit: "Techniques of Administrative Improvement",
    subtheme: "E-Governance & Citizen Participation",
    question:
      "To what extent has e-governance made the administrative system more citizen-oriented ? Can it (e-governance) be made more participative ?"
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2018,
    section: "Section B",
    qNum: "5(d)",
    order: 18,
    marks: 10,
    unitNum: 8,
    unit: "Development Dynamics",
    subtheme: "Women & Development",
    question:
      "“The issue of development of women is closely related to the issue of women in development.” How can women become equal partners in the process of socio-economic development ?"
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2018,
    section: "Section B",
    qNum: "5(e)",
    order: 19,
    marks: 10,
    unitNum: 8,
    unit: "Development Dynamics",
    subtheme: "Administrative Development",
    question:
      "“The process of administrative development is generally slower than the process of socio-economic development.” How can the speed of administrative development be made faster ?"
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2018,
    section: "Section B",
    qNum: "6(a)",
    order: 20,
    marks: 20,
    unitNum: 8,
    unit: "Development Dynamics",
    subtheme: "Bureaucracy & Alternative Structures",
    question:
      "In order to be development-oriented, bureaucracies need to be innovative, flexible, citizen-centric and result-oriented, but they are slow in imbibing these virtues in a democratic system. Do we need to go beyond the traditional models of bureaucracy and create alternative structures ? Elaborate."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2018,
    section: "Section B",
    qNum: "6(b)",
    order: 21,
    marks: 15,
    unitNum: 9,
    unit: "Personnel Administration",
    subtheme: "Administrative Ethics & Values",
    question:
      "“Administrative values have no value unless they are valued by all stakeholders of the governance system.” Comment."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2018,
    section: "Section B",
    qNum: "6(c)",
    order: 22,
    marks: 15,
    unitNum: 9,
    unit: "Personnel Administration",
    subtheme: "Recruitment & Lateral Entry",
    question:
      "“Lateral entry is an antidote to the complacency in civil service.” Discuss."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2018,
    section: "Section B",
    qNum: "7(a)",
    order: 23,
    marks: 20,
    unitNum: 8,
    unit: "Development Dynamics",
    subtheme: "Ethnocentrism & Sustainable Goals",
    question:
      "How does ethnocentrism impact development administration in achieving sustainable goals ? Argue with examples."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2018,
    section: "Section B",
    qNum: "7(b)",
    order: 24,
    marks: 15,
    unitNum: 12,
    unit: "Financial Administration",
    subtheme: "Monetary Policy & Development",
    question:
      "“Monetary policy of a country can help or hinder its development process.” Discuss."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2018,
    section: "Section B",
    qNum: "7(c)",
    order: 25,
    marks: 15,
    unitNum: 12,
    unit: "Financial Administration",
    subtheme: "Performance Auditing & Outcome Budgeting",
    question:
      "“Sound Performance Auditing is impossible without systematic Performance or Outcome Budgeting.” Explain the relationship between the two."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2018,
    section: "Section B",
    qNum: "8(a)",
    order: 26,
    marks: 20,
    unitNum: 7,
    unit: "Comparative Public Administration",
    subtheme: "Historical & Sociological Context",
    question:
      "“Administrative systems across the world can be understood only in their respective historical and social contexts.” Explain the statement giving examples."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2018,
    section: "Section B",
    qNum: "8(b)",
    order: 27,
    marks: 15,
    unitNum: 9,
    unit: "Personnel Administration",
    subtheme: "Training & Attitudinal Change",
    question:
      "Currently, administrative training focusses more on improving efficiency than on transforming the attitudes and behaviour of civil servants. What type of training will you suggest to fill this gap ? Elaborate."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2018,
    section: "Section B",
    qNum: "8(c)",
    order: 28,
    marks: 15,
    unitNum: 10,
    unit: "Public Policy",
    subtheme: "Citizen Participation in Public Policy",
    question:
      "“A public policy without the active involvement of people in its formulation, implementation and evaluation is only a facade.” How can this anomaly be corrected ?"
  },

  // ==================== 2019 (PA 1 2019) ====================
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2019,
    section: "Section A",
    qNum: "1(a)",
    order: 1,
    marks: 10,
    unitNum: 1,
    unit: "Introduction",
    subtheme: "Contextual Reinvention of PA",
    question:
      "“Public Administration is constantly being reinvented because it is contextual.” Elaborate."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2019,
    section: "Section A",
    qNum: "1(b)",
    order: 2,
    marks: 10,
    unitNum: 2,
    unit: "Administrative Thought",
    subtheme: "Bureaucracy (Bureau Pathology)",
    question:
      "“Bureau pathology denigrates competence in organizations.” Explain."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2019,
    section: "Section A",
    qNum: "1(c)",
    order: 3,
    marks: 10,
    unitNum: 3,
    unit: "Administrative Behaviour",
    subtheme: "Human Behaviour & Science of PA",
    question:
      "“If there is ever to be a science of Public Administration it must derive from an understanding of man’s behaviour.” Explain."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2019,
    section: "Section A",
    qNum: "1(d)",
    order: 4,
    marks: 10,
    unitNum: 2,
    unit: "Administrative Thought",
    subtheme: "Chester Barnard (Executive vs Manager)",
    question:
      "“Chester Barnard in ‘The Functions of the Executive’ injected ‘the social’ in the study of organization. Explain in this context how the executive is expected to play a much greater role than a manager.”"
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2019,
    section: "Section A",
    qNum: "1(e)",
    order: 5,
    marks: 10,
    unitNum: 6,
    unit: "Administrative Law",
    subtheme: "Delegated Legislation",
    question:
      "“Delegated legislation has become a strategic tool in the hands of the executive despite its utility.” Comment."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2019,
    section: "Section A",
    qNum: "2(a)",
    order: 6,
    marks: 20,
    unitNum: 1,
    unit: "Introduction",
    subtheme: "Governance Approach",
    question:
      "“Governance is neither a paradigm nor a panacea for all the ills of government. It may be a more useful approach when other methods fail in providing public service.” Critically evaluate."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2019,
    section: "Section A",
    qNum: "2(b)",
    order: 7,
    marks: 15,
    unitNum: 1,
    unit: "Introduction",
    subtheme: "Good Governance",
    question:
      "With the entry of the concept of ‘good governance’ the discipline of Public Administration has shed its statist character. Explain."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2019,
    section: "Section A",
    qNum: "2(c)",
    order: 8,
    marks: 15,
    unitNum: 1,
    unit: "Introduction",
    subtheme: "NPM & Democratic Polity",
    question:
      "Has New Public Management failed in promoting a democratic polity ? Analyse in the contexts of individual as a citizen and individual as a customer."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2019,
    section: "Section A",
    qNum: "3(a)",
    order: 9,
    marks: 20,
    unitNum: 1,
    unit: "Introduction",
    subtheme: "Globalization & Transnational Corporations",
    question:
      "“Globalization has constructed the administrative state to save and serve corporate power structure.” Discuss how transnational corporations impact government and public administration in the contemporary era."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2019,
    section: "Section A",
    qNum: "3(b)",
    order: 10,
    marks: 15,
    unitNum: 6,
    unit: "Administrative Law",
    subtheme: "Red Light vs Green Light Theories",
    question:
      "“Red light and Green light theories provide contrasting approaches to the role of administrative law.” Which of the two theories will be effective in achieving the objectives of administrative law ? Justify your choice."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2019,
    section: "Section A",
    qNum: "3(c)",
    order: 11,
    marks: 15,
    unitNum: 4,
    unit: "Organisations",
    subtheme: "Regulatory Regimes",
    question:
      "“The advent of the regulatory regimes indicates the demise of the arbitrator state.” Comment."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2019,
    section: "Section A",
    qNum: "4(a)",
    order: 12,
    marks: 20,
    unitNum: 4,
    unit: "Organisations",
    subtheme: "Contingency Theory (External & Internal Fit)",
    question:
      "Contingency theory of organization is founded on the interplay of ‘external fit’ and ‘internal fit’. Discuss."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2019,
    section: "Section A",
    qNum: "4(b)",
    order: 13,
    marks: 15,
    unitNum: 2,
    unit: "Administrative Thought",
    subtheme: "Mary Parker Follett",
    question:
      "Mary Parker Follett traced the foundational value of business and enterprise on her way to understand the organism of governmental machinery. Comment."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2019,
    section: "Section A",
    qNum: "4(c)",
    order: 14,
    marks: 15,
    unitNum: 5,
    unit: "Accountability and Control",
    subtheme: "Media & Governmental Accountability",
    question:
      "“Media, the fourth estate, is in chains.” Examine the statement in the context of governmental accountability."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2019,
    section: "Section B",
    qNum: "5(a)",
    order: 15,
    marks: 10,
    unitNum: 8,
    unit: "Development Dynamics",
    subtheme: "Neoliberalism & Contractualism",
    question:
      "Contractualism has become a favourite policy of the neoliberal forces, but not without its share of controversy. Argue."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2019,
    section: "Section B",
    qNum: "5(b)",
    order: 16,
    marks: 10,
    unitNum: 7,
    unit: "Comparative Public Administration",
    subtheme: "Decline of CPA",
    question:
      "The failure to discard its elitist character and west-centric orientation has led to the decline of Comparative Public Administration. Explain."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2019,
    section: "Section B",
    qNum: "5(c)",
    order: 17,
    marks: 10,
    unitNum: 10,
    unit: "Public Policy",
    subtheme: "Maximum Social Gain in Public Policy",
    question:
      "“Maximum social gain” in public policy making is an attractive goal which is rarely found in practice. Discuss."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2019,
    section: "Section B",
    qNum: "5(d)",
    order: 18,
    marks: 10,
    unitNum: 11,
    unit: "Techniques of Administrative Improvement",
    subtheme: "Management Information System (MIS)",
    question:
      "A narrow view of information comes in the way of successful implementation of MIS in organizations. Analyse."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2019,
    section: "Section B",
    qNum: "5(e)",
    order: 19,
    marks: 10,
    unitNum: 11,
    unit: "Techniques of Administrative Improvement",
    subtheme: "E-Governance & Debureaucratization",
    question:
      "Has e-governance led to debureaucratization and decentralization ? Assess its impact on bureaucratic inertia."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2019,
    section: "Section B",
    qNum: "6(a)",
    order: 20,
    marks: 20,
    unitNum: 8,
    unit: "Development Dynamics",
    subtheme: "Participatory vs Exclusionary Development",
    question:
      "“Development dynamics is marked by a dilemma : the concept of development has a built-in participatory orientation but the practice of development has been inherently exclusionary.” Discuss."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2019,
    section: "Section B",
    qNum: "6(b)",
    order: 21,
    marks: 15,
    unitNum: 9,
    unit: "Personnel Administration",
    subtheme: "Performance Appraisal",
    question:
      "A more effective system of performance appraisal should acknowledge the subjective elements in it and be less obsessed with the objective criteria. Elucidate."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2019,
    section: "Section B",
    qNum: "6(c)",
    order: 22,
    marks: 15,
    unitNum: 1,
    unit: "Introduction",
    subtheme: "Public Choice (Niskanen's Model)",
    question:
      "Is William Niskanen’s “Budget Maximising Model” relevant today ? Argue."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2019,
    section: "Section B",
    qNum: "7(a)",
    order: 23,
    marks: 20,
    unitNum: 11,
    unit: "Techniques of Administrative Improvement",
    subtheme: "Performance Measurement (Non-Financial)",
    question:
      "Performance measurement remains an emerging issue but it is relegated to exclusively monitor and assess the use of funds. In light of the statement discuss various non-financial parameters of performance measurement to evaluate public sector organizations."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2019,
    section: "Section B",
    qNum: "7(b)",
    order: 24,
    marks: 15,
    unitNum: 9,
    unit: "Personnel Administration",
    subtheme: "Administrative Ethics",
    question:
      "The imperatives of administrative ethics are necessarily an antidote to “I was only obeying the orders” argument by public officials. Explain."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2019,
    section: "Section B",
    qNum: "7(c)",
    order: 25,
    marks: 15,
    unitNum: 12,
    unit: "Financial Administration",
    subtheme: "Tax Reforms",
    question:
      "Discuss the major areas of change in the Tax-Reforms of the post liberalisation era. How do you justify the importance of the direct tax reform in this context ?"
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2019,
    section: "Section B",
    qNum: "8(a)",
    order: 26,
    marks: 20,
    unitNum: 8,
    unit: "Development Dynamics",
    subtheme: "Self-Help Groups & Women",
    question:
      "In a society marked by social inequity and gender inequality women self-help groups are bound to play a marginal role. Do you agree ? Give reasons for your answer."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2019,
    section: "Section B",
    qNum: "8(b)",
    order: 27,
    marks: 15,
    unitNum: 11,
    unit: "Techniques of Administrative Improvement",
    subtheme: "Work Study",
    question:
      "In the era of increasing stress on productivity work study provides the road ahead for the administrators. Identify the positive attributes of work study in the light of the statement."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2019,
    section: "Section B",
    qNum: "8(c)",
    order: 28,
    marks: 15,
    unitNum: 9,
    unit: "Personnel Administration",
    subtheme: "Merit-Based Civil Service",
    question:
      "In the absence of a merit-based, fair and objective civil service a more partisan and corrupt government will emerge. Is the statement justified ? Give reasons."
  },

  // ==================== 2020 (PA 1 2020) ====================
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2020,
    section: "Section A",
    qNum: "1(a)",
    order: 1,
    marks: 10,
    unitNum: 1,
    unit: "Introduction",
    subtheme: "Scope & Policy Relevance of PA",
    question:
      "“The strength of Public Administration is in its exploration of the complexities and nuances of public policy making and implementation.” Discuss."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2020,
    section: "Section A",
    qNum: "1(b)",
    order: 2,
    marks: 10,
    unitNum: 2,
    unit: "Administrative Thought",
    subtheme: "Scientific Management (Taylor)",
    question:
      "“Principles of analysis and principles of action were not differentiated in Taylor’s scientific management.” Comment."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2020,
    section: "Section A",
    qNum: "1(c)",
    order: 3,
    marks: 10,
    unitNum: 6,
    unit: "Administrative Law",
    subtheme: "Rule of Law & Governance",
    question:
      "“Arbitrariness in the application of rule of law is a primary cause of poor governance.” Discuss."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2020,
    section: "Section A",
    qNum: "1(d)",
    order: 4,
    marks: 10,
    unitNum: 4,
    unit: "Organisations",
    subtheme: "Departments, Boards & Commissions",
    question:
      "“Departments, Boards and Commissions as forms of organization are dissimilar in the context of accountability and responsibility.” Analyse."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2020,
    section: "Section A",
    qNum: "1(e)",
    order: 5,
    marks: 10,
    unitNum: 3,
    unit: "Administrative Behaviour",
    subtheme: "Decision-Making (Herbert Simon)",
    question: "Administrative man bridges the psychological man and the rational man. Explain."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2020,
    section: "Section A",
    qNum: "2(a)",
    order: 6,
    marks: 20,
    unitNum: 1,
    unit: "Introduction",
    subtheme: "Governance, Hollow State & Networks",
    question:
      "“The movement towards governance as an organizing concept for public administration and management is because the focus of administration has been shifting from the bureaucratic state to the ‘hollow state’ and ‘third-party government’.” Critically examine."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2020,
    section: "Section A",
    qNum: "2(b)",
    order: 7,
    marks: 15,
    unitNum: 4,
    unit: "Organisations",
    subtheme: "Organic-Adaptive Structures (Bennis)",
    question:
      "“Organizations of the future will be organic-adaptive structures but temporary systems.” Discuss how Warren Bennis characterises the new form of organization."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2020,
    section: "Section A",
    qNum: "2(c)",
    order: 8,
    marks: 15,
    unitNum: 2,
    unit: "Administrative Thought",
    subtheme: "Human Relations (Elton Mayo)",
    question:
      "“Productivity is not the result of working conditions but the result of emotional response of workers to work performed.” Are Elton Mayo’s findings relevant in contemporary organizations ?"
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2020,
    section: "Section A",
    qNum: "3(a)",
    order: 9,
    marks: 20,
    unitNum: 9,
    unit: "Personnel Administration",
    subtheme: "Performance Information & Org Behaviour",
    question:
      "“‘Performance information use’ is a form of organizational behaviour that is influenced by individual, job, organizational and environmental factors.” Critically analyse."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2020,
    section: "Section A",
    qNum: "3(b)",
    order: 10,
    marks: 15,
    unitNum: 1,
    unit: "Introduction",
    subtheme: "New Public Service (NPS)",
    question:
      "New Public Service emphasizes democracy and citizenship as the basis for public administration theory and practice. Elucidate."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2020,
    section: "Section A",
    qNum: "3(c)",
    order: 11,
    marks: 15,
    unitNum: 5,
    unit: "Accountability and Control",
    subtheme: "Accountability under NPM",
    question:
      "“Accountability under New Public Management has undergone a radical change, although the focus has continued to remain on management.” Comment."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2020,
    section: "Section A",
    qNum: "4(a)",
    order: 12,
    marks: 20,
    unitNum: 6,
    unit: "Administrative Law",
    subtheme: "Administrative Law & Constitution",
    question:
      "“Developments in the field of Administrative Law reflect an increasingly blurred boundary between the state and society, and between justice and administration.” Has administrative law become more constitutional than the Constitution itself ? Argue."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2020,
    section: "Section A",
    qNum: "4(b)",
    order: 13,
    marks: 15,
    unitNum: 3,
    unit: "Administrative Behaviour",
    subtheme: "Motivation (Content & Process Theories)",
    question:
      "“The content and process theories of motivation have the same focus but are different in approaches.” Do you agree ? Give reasons."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2020,
    section: "Section A",
    qNum: "4(c)",
    order: 14,
    marks: 15,
    unitNum: 5,
    unit: "Accountability and Control",
    subtheme: "Citizen-Centric Governance & Rights",
    question:
      "Thrust on the citizen centricity and Right based approaches, aim to empower the citizens. In the light of the above, has the administrative accountability improved ? Justify your argument."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2020,
    section: "Section B",
    qNum: "5(a)",
    order: 15,
    marks: 10,
    unitNum: 7,
    unit: "Comparative Public Administration",
    subtheme: "CPA Status & Paradigms",
    question:
      "“Comparative Public Administration started with no paradigm of its own and developed none.” Comment."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2020,
    section: "Section B",
    qNum: "5(b)",
    order: 16,
    marks: 10,
    unitNum: 4,
    unit: "Organisations",
    subtheme: "Markets, Hierarchies & Networks",
    question:
      "“Markets, hierarchies and networks represent modern governing structures in government.” Explain."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2020,
    section: "Section B",
    qNum: "5(c)",
    order: 17,
    marks: 10,
    unitNum: 10,
    unit: "Public Policy",
    subtheme: "Policy Analysis",
    question:
      "Has policy analysis become a major source of legitimation of status quo in political and social order ? Discuss."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2020,
    section: "Section B",
    qNum: "5(d)",
    order: 18,
    marks: 10,
    unitNum: 12,
    unit: "Financial Administration",
    subtheme: "Fiscal Policy",
    question:
      "“Fiscal policy should address the issues of inequity, intricacy and obscurantism.” Explain."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2020,
    section: "Section B",
    qNum: "5(e)",
    order: 19,
    marks: 10,
    unitNum: 9,
    unit: "Personnel Administration",
    subtheme: "Administrative Ethics & Values",
    question:
      "“Prevention of misconduct requires institutionalization of ethical values at the political and administrative levels.” Justify."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2020,
    section: "Section B",
    qNum: "6(a)",
    order: 20,
    marks: 20,
    unitNum: 7,
    unit: "Comparative Public Administration",
    subtheme: "NPM, ICT & Comparative Study",
    question:
      "“Administrative ideas must be seen in the context of environment in which they develop.” In the light of the above statement, examine the influence of New Public Management and Information and Communication Technologies on comparative study of Public Administration."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2020,
    section: "Section B",
    qNum: "6(b)",
    order: 21,
    marks: 15,
    unitNum: 8,
    unit: "Development Dynamics",
    subtheme: "Women Empowerment & Affirmative Action",
    question:
      "Affirmative action in socio-economic development has not altogether eliminated discrimination. Discuss it in the context of women empowerment."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2020,
    section: "Section B",
    qNum: "6(c)",
    order: 22,
    marks: 15,
    unitNum: 10,
    unit: "Public Policy",
    subtheme: "Evidence-Based Policy Making",
    question:
      "Have political realities thwarted the move towards evidence based policy making ? Critically examine."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2020,
    section: "Section B",
    qNum: "7(a)",
    order: 23,
    marks: 20,
    unitNum: 10,
    unit: "Public Policy",
    subtheme: "Globalization & National Policy",
    question:
      "“Globalization is impacting the context of national policy making. The national policy agenda is becoming international.” Explain."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2020,
    section: "Section B",
    qNum: "7(b)",
    order: 24,
    marks: 15,
    unitNum: 8,
    unit: "Development Dynamics",
    subtheme: "Collaborative Governance & Delivery",
    question:
      "“Collaboration and its cognates for public service delivery need to be viewed from the governance lenses.” Comment."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2020,
    section: "Section B",
    qNum: "7(c)",
    order: 25,
    marks: 15,
    unitNum: 11,
    unit: "Techniques of Administrative Improvement",
    subtheme: "Administrative Reform (Gerald Caiden)",
    question:
      "Administrative reform is “an artificial inducement of administrative transformation against resistance.” (Gerald Caiden). Identify the nature of resistance and inducements required to overcome it."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2020,
    section: "Section B",
    qNum: "8(a)",
    order: 26,
    marks: 20,
    unitNum: 11,
    unit: "Techniques of Administrative Improvement",
    subtheme: "E-Governance & Disruptive IT",
    question:
      "“Disruptive nature of developments in Information Technology has changed the contours of e-governance in the last one decade.” Analyse."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2020,
    section: "Section B",
    qNum: "8(b)",
    order: 27,
    marks: 15,
    unitNum: 9,
    unit: "Personnel Administration",
    subtheme: "Performance Management Framework",
    question:
      "“Performance Management Framework enables a clear line of sight between planning, measuring and monitoring performance.” Critically analyse."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2020,
    section: "Section B",
    qNum: "8(c)",
    order: 28,
    marks: 15,
    unitNum: 12,
    unit: "Financial Administration",
    subtheme: "Performance Budgeting",
    question:
      "“Objectives of performance budgeting include improving expenditure prioritization, effectiveness and efficiency.” Has performance budgeting worked effectively in governmental system ? Argue."
  },

  // ==================== 2021 (PA 1 2021) ====================
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2021,
    section: "Section A",
    qNum: "1(a)",
    order: 1,
    marks: 10,
    unitNum: 1,
    unit: "Introduction",
    subtheme: "Governance & Self-Organizing Networks",
    question: "“Governance is about managing self-organizing networks.” Elaborate."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2021,
    section: "Section A",
    qNum: "1(b)",
    order: 2,
    marks: 10,
    unitNum: 3,
    unit: "Administrative Behaviour",
    subtheme: "Decision-Making (Herbert Simon)",
    question:
      "“Two-dimensional taxonomy was used by Herbert Simon to describe the degree to which decisions are programmed or non-programmed.” Explain."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2021,
    section: "Section A",
    qNum: "1(c)",
    order: 3,
    marks: 10,
    unitNum: 3,
    unit: "Administrative Behaviour",
    subtheme: "Public Service Motivation",
    question:
      "Examine the approach of public service motivation as an inducement to bring the desired level of efficiency in public service delivery."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2021,
    section: "Section A",
    qNum: "1(d)",
    order: 4,
    marks: 10,
    unitNum: 5,
    unit: "Accountability and Control",
    subtheme: "Civil Society Organizations",
    question:
      "In theory, the ‘civil society organizations’ promote cooperation between people and public service organizations, but in practice, their activities restrict the promotion of government programmes. Analyze."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2021,
    section: "Section A",
    qNum: "1(e)",
    order: 5,
    marks: 10,
    unitNum: 2,
    unit: "Administrative Thought",
    subtheme: "Classical Theory (Fayol & Taylor)",
    question:
      "Fayol and Taylor had different management perspectives, while having similar goal of organizational efficiency. Comment."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2021,
    section: "Section A",
    qNum: "2(a)",
    order: 6,
    marks: 20,
    unitNum: 2,
    unit: "Administrative Thought",
    subtheme: "Behavioural Approach",
    question:
      "Behavioural approach has been questioned on the basis of its utility in the analysis of administrative problems. Discuss the weaknesses of the approach and the shifts made therein."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2021,
    section: "Section A",
    qNum: "2(b)",
    order: 7,
    marks: 15,
    unitNum: 1,
    unit: "Introduction",
    subtheme: "Minnowbrook III & NPA",
    question:
      "Public administration has been viewed as a socially embedded process of collective relationship, dialogue and action. Examine the statement in light of the consensus achieved in the Third Minnowbrook Conference."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2021,
    section: "Section A",
    qNum: "2(c)",
    order: 8,
    marks: 15,
    unitNum: 4,
    unit: "Organisations",
    subtheme: "Public-Private Partnerships (PPP)",
    question:
      "Public-private partnership phenomenon has been transformed into a type of governance scheme or mechanism. Discuss its capacity to overcome future challenges."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2021,
    section: "Section A",
    qNum: "3(a)",
    order: 9,
    marks: 20,
    unitNum: 7,
    unit: "Comparative Public Administration",
    subtheme: "Culture & Universal Admin Theory",
    question:
      "Integration of different streams of administrative thought to propound a universal administrative theory is hindered by the impact of culture. Critically examine."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2021,
    section: "Section A",
    qNum: "3(b)",
    order: 10,
    marks: 15,
    unitNum: 6,
    unit: "Administrative Law",
    subtheme: "Judicial Review & Administrative Law",
    question:
      "Judicial review, prevention of misuse or abuse of administrative power and provision of suitable remedies are the basic principles of administrative law. Justify how various organs of the State are able to uphold these principles."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2021,
    section: "Section A",
    qNum: "3(c)",
    order: 11,
    marks: 15,
    unitNum: 4,
    unit: "Organisations",
    subtheme: "Regulatory Governance & Globalization",
    question:
      "Regulation is an old but increasingly necessary mode of social coordination and political intervention into societal processes. Examine it in the context of globalization."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2021,
    section: "Section A",
    qNum: "4(a)",
    order: 12,
    marks: 20,
    unitNum: 1,
    unit: "Introduction",
    subtheme: "New Public Service (NPS)",
    question:
      "The new public service model approaches governance on the premises of an active and involved citizenship, wherein the role of public officials is to facilitate opportunities for citizens’ engagement in governance. Explain."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2021,
    section: "Section A",
    qNum: "4(b)",
    order: 13,
    marks: 15,
    unitNum: 2,
    unit: "Administrative Thought",
    subtheme: "Neo-Weberian State",
    question:
      "Neo-Weberian State involves changing the model of operation of administrative structures into a model focussed on meeting citizens’ needs. Discuss."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2021,
    section: "Section A",
    qNum: "4(c)",
    order: 14,
    marks: 15,
    unitNum: 3,
    unit: "Administrative Behaviour",
    subtheme: "Strategic Leadership",
    question:
      "Nothing in public administration is more important, interesting or mysterious than leadership. Analyze the statement in the context of strategic leadership."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2021,
    section: "Section B",
    qNum: "5(a)",
    order: 15,
    marks: 10,
    unitNum: 7,
    unit: "Comparative Public Administration",
    subtheme: "Ecological Approach (Developing States)",
    question:
      "The approach to the study of administration in its environmental context is especially more useful for developing countries. Comment."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2021,
    section: "Section B",
    qNum: "5(b)",
    order: 16,
    marks: 10,
    unitNum: 8,
    unit: "Development Dynamics",
    subtheme: "Women & Development",
    question:
      "Gender equality and women’s rights have laid down a strong foundation of development. Elaborate."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2021,
    section: "Section B",
    qNum: "5(c)",
    order: 17,
    marks: 10,
    unitNum: 9,
    unit: "Personnel Administration",
    subtheme: "Performance Appraisal",
    question:
      "Performance appraisal needs to be seen beyond the mere suitability of the official for vertical promotion. Explain."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2021,
    section: "Section B",
    qNum: "5(d)",
    order: 18,
    marks: 10,
    unitNum: 12,
    unit: "Financial Administration",
    subtheme: "Public Goods & Market Failure",
    question:
      "It is widely agreed that the government ought to provide the goods that market fails to provide or does not provide efficiently. Argue."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2021,
    section: "Section B",
    qNum: "5(e)",
    order: 19,
    marks: 10,
    unitNum: 11,
    unit: "Techniques of Administrative Improvement",
    subtheme: "Management Information System (MIS)",
    question:
      "MIS has evolved and gone far beyond its traditional advantages due to technological advancements. Comment."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2021,
    section: "Section B",
    qNum: "6(a)",
    order: 20,
    marks: 20,
    unitNum: 12,
    unit: "Financial Administration",
    subtheme: "Budgetary Objectives & Cost Control",
    question:
      "Emphasis on cost control and reducing public expenditure has diverted the focus of government budgets from the basic objectives of reallocation of resources, bringing economic stability and promoting social equity. Examine."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2021,
    section: "Section B",
    qNum: "6(b)",
    order: 21,
    marks: 15,
    unitNum: 7,
    unit: "Comparative Public Administration",
    subtheme: "Riggsian Prismatic-Sala Model",
    question:
      "In modern context, Riggsian terms have not altogether disappeared, but have emerged in different forms with newer meanings. Discuss."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2021,
    section: "Section B",
    qNum: "6(c)",
    order: 22,
    marks: 15,
    unitNum: 8,
    unit: "Development Dynamics",
    subtheme: "Strong State & Market Economies",
    question:
      "A striking feature of economic development is an apparent symbiotic evolution of strong States and strong market economies. Analyze."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2021,
    section: "Section B",
    qNum: "7(a)",
    order: 23,
    marks: 20,
    unitNum: 10,
    unit: "Public Policy",
    subtheme: "Wicked Problems & State Capacity",
    question:
      "Policy problems are increasingly tending towards being wicked. Discuss the capacity and preparedness of the State to tackle such problems."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2021,
    section: "Section B",
    qNum: "7(b)",
    order: 24,
    marks: 15,
    unitNum: 12,
    unit: "Financial Administration",
    subtheme: "Zero-Based Budgeting (ZBB)",
    question:
      "Zero-based budgeting was intended to get away from incrementalism, but ended up being the most incremental of any budgetary approach. Discuss."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2021,
    section: "Section B",
    qNum: "7(c)",
    order: 25,
    marks: 15,
    unitNum: 11,
    unit: "Techniques of Administrative Improvement",
    subtheme: "E-Governance & ICT",
    question: "ICT has immense potential to transform governance and empower citizens. Examine."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2021,
    section: "Section B",
    qNum: "8(a)",
    order: 26,
    marks: 20,
    unitNum: 8,
    unit: "Development Dynamics",
    subtheme: "Sustainable Development Goals (SDGs)",
    question:
      "The successful attainment of SDGs objectives largely depends upon the wisdom, experience and farsightedness of the actors involved and their willingness to cooperate in the implementation process. Analyze."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2021,
    section: "Section B",
    qNum: "8(b)",
    order: 27,
    marks: 15,
    unitNum: 10,
    unit: "Public Policy",
    subtheme: "Interest Groups & Agenda Setting",
    question:
      "Groups work to elevate issues on the policy agenda or seek to deny other groups the opportunity to place issues. In this background, discuss the role of interest groups in agenda setting in the developing countries."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2021,
    section: "Section B",
    qNum: "8(c)",
    order: 28,
    marks: 15,
    unitNum: 9,
    unit: "Personnel Administration",
    subtheme: "Administrative Ethics & Neutrality",
    question:
      "Civil servants generally tend to exhibit the values and ethical framework of the political executives under whom they function. Explain."
  },

  // ==================== 2022 (PA 1 2022) ====================
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2022,
    section: "Section A",
    qNum: "1(a)",
    order: 1,
    marks: 10,
    unitNum: 1,
    unit: "Introduction",
    subtheme: "Public Management vs Business Management",
    question:
      "Public Management takes ‘what’ and ‘why’ from Public Administration and ‘how’ from Business Management. Elaborate."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2022,
    section: "Section A",
    qNum: "1(b)",
    order: 2,
    marks: 10,
    unitNum: 2,
    unit: "Administrative Thought",
    subtheme: "Rensis Likert (Systems I–IV)",
    question:
      "Every human organisation shall start from System-I and ultimately end up with System-IV. Comment on Likert’s statement."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2022,
    section: "Section A",
    qNum: "1(c)",
    order: 3,
    marks: 10,
    unitNum: 6,
    unit: "Administrative Law",
    subtheme: "Administrative Tribunals",
    question: "All tribunals are courts, but all courts are not tribunals. Explain."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2022,
    section: "Section A",
    qNum: "1(d)",
    order: 4,
    marks: 10,
    unitNum: 4,
    unit: "Organisations",
    subtheme: "Classical Organisation Theory",
    question:
      "Classical Organisation Theory formed the bedrock for the modern organisation theories. Analyse."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2022,
    section: "Section A",
    qNum: "1(e)",
    order: 5,
    marks: 10,
    unitNum: 5,
    unit: "Accountability and Control",
    subtheme: "Civil Society & State",
    question:
      "Interaction between the State and Civil society has hitherto been largely neglected, especially in developing countries. Examine."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2022,
    section: "Section A",
    qNum: "2(a)",
    order: 6,
    marks: 20,
    unitNum: 6,
    unit: "Administrative Law",
    subtheme: "Administrative State & Delegated Power",
    question:
      "‘The administrative state is the creation of a power to bind us, with rules ... that are not made by legislature.’ Discuss the constitutionality of the administrative state and its future."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2022,
    section: "Section A",
    qNum: "2(b)",
    order: 7,
    marks: 15,
    unitNum: 3,
    unit: "Administrative Behaviour",
    subtheme: "Transformational Leadership",
    question:
      "Transformational leadership requires high degree of coordination, communication and cooperation. Explain."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2022,
    section: "Section A",
    qNum: "2(c)",
    order: 8,
    marks: 15,
    unitNum: 2,
    unit: "Administrative Thought",
    subtheme: "Human Relations (Elton Mayo)",
    question:
      "Human relationists postulate that ‘what is important to a worker and what influences his/her productivity level may not be the organisational chart but his or her associations with other workers’. Is it more relevant today ?"
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2022,
    section: "Section A",
    qNum: "3(a)",
    order: 9,
    marks: 20,
    unitNum: 2,
    unit: "Administrative Thought",
    subtheme: "Chester Barnard (Zone of Indifference)",
    question:
      "Barnard posits the zone of indifference as the human condition that animates authority relationships and cooperation in modern organisations. Examine."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2022,
    section: "Section A",
    qNum: "3(b)",
    order: 10,
    marks: 15,
    unitNum: 1,
    unit: "Introduction",
    subtheme: "New Public Service (NPS)",
    question:
      "New public service celebrates what is distinctive, important and meaningful about public service. Discuss."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2022,
    section: "Section A",
    qNum: "3(c)",
    order: 11,
    marks: 15,
    unitNum: 3,
    unit: "Administrative Behaviour",
    subtheme: "Strategic Communication",
    question:
      "Strategic communication ought to be an agile management process. Discuss the conceptualization of strategic communication for the government actions."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2022,
    section: "Section A",
    qNum: "4(a)",
    order: 12,
    marks: 20,
    unitNum: 3,
    unit: "Administrative Behaviour",
    subtheme: "Leadership vs Administration",
    question:
      "‘Leadership is seen as dealing with change, whereas administration is viewed as coping with complexity.’ In this context, discuss the contextuality of leadership and administration for the success of organisations."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2022,
    section: "Section A",
    qNum: "4(b)",
    order: 13,
    marks: 15,
    unitNum: 4,
    unit: "Organisations",
    subtheme: "Regulatory Governance Frameworks",
    question:
      "Regulatory governance frameworks have become essential building blocks of world society. Discuss their potential and impact in fulfilling the hopes and demands."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2022,
    section: "Section A",
    qNum: "4(c)",
    order: 14,
    marks: 15,
    unitNum: 5,
    unit: "Accountability and Control",
    subtheme: "Social Audit",
    question:
      "Social auditing is not just saving the money, it creates positive impact on governance. Comment."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2022,
    section: "Section B",
    qNum: "5(a)",
    order: 15,
    marks: 10,
    unitNum: 8,
    unit: "Development Dynamics",
    subtheme: "Concept of Development Administration",
    question:
      "Development Administration ‘embraces the array of new functions assumed by the developing countries’. Explain."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2022,
    section: "Section B",
    qNum: "5(b)",
    order: 16,
    marks: 10,
    unitNum: 10,
    unit: "Public Policy",
    subtheme: "Policy Evaluation",
    question:
      "Policy evaluation contributes fundamentally to sound public governance. Discuss."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2022,
    section: "Section B",
    qNum: "5(c)",
    order: 17,
    marks: 10,
    unitNum: 7,
    unit: "Comparative Public Administration",
    subtheme: "Weberian Construct in CPA",
    question:
      "Weber’s construct of bureaucracy has served a great heuristic purpose in furthering research in the field of Comparative Public Administration. Do you agree with the statement ? Give reasons."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2022,
    section: "Section B",
    qNum: "5(d)",
    order: 18,
    marks: 10,
    unitNum: 11,
    unit: "Techniques of Administrative Improvement",
    subtheme: "Standards & Quality Management",
    question:
      "Standards are the foundation which do not replace regulations but complement them. Comment."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2022,
    section: "Section B",
    qNum: "5(e)",
    order: 19,
    marks: 10,
    unitNum: 12,
    unit: "Financial Administration",
    subtheme: "Outcome & Performance Budgeting",
    question: "‘Outcome budgeting addresses the weaknesses of performance budgeting.’ Elaborate."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2022,
    section: "Section B",
    qNum: "6(a)",
    order: 20,
    marks: 20,
    unitNum: 7,
    unit: "Comparative Public Administration",
    subtheme: "Riggsian Prismatic-Sala Model",
    question:
      "‘The more exogenetic the process of diffraction, the more formalistic and heterogenous its prismatic phase; the more endogenetic, the less formalistic and heterogenous.’ Examine this hypothesis of Riggs."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2022,
    section: "Section B",
    qNum: "6(b)",
    order: 21,
    marks: 15,
    unitNum: 9,
    unit: "Personnel Administration",
    subtheme: "Human Resource Development (HRD)",
    question:
      "The environment and situational conditions under which the government operates have an important bearing on its human resource development practices. Examine."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2022,
    section: "Section B",
    qNum: "6(c)",
    order: 22,
    marks: 15,
    unitNum: 10,
    unit: "Public Policy",
    subtheme: "Incrementalism (Lindblom)",
    question:
      "‘Lindblom regarded rational decision-making as an unattainable goal.’ In the light of the statement, suggest measures to avoid policy failures."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2022,
    section: "Section B",
    qNum: "7(a)",
    order: 23,
    marks: 20,
    unitNum: 8,
    unit: "Development Dynamics",
    subtheme: "Washington & Post-Washington Consensus",
    question:
      "The results of Washington Consensus were far from optimal for transitional economies. In this background, discuss the change of direction towards post-Washington Consensus."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2022,
    section: "Section B",
    qNum: "7(b)",
    order: 24,
    marks: 15,
    unitNum: 12,
    unit: "Financial Administration",
    subtheme: "Budgetary Governance",
    question:
      "A sound budgeting system is one which engenders trust among citizens that the government is listening to their concerns. Elaborate this in the context of budgetary governance."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2022,
    section: "Section B",
    qNum: "7(c)",
    order: 25,
    marks: 15,
    unitNum: 9,
    unit: "Personnel Administration",
    subtheme: "Training & Performance",
    question:
      "Performance problems are rarely caused simply by lack of training and rarely can performance be improved by training alone. Critically analyse the statement."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2022,
    section: "Section B",
    qNum: "8(a)",
    order: 26,
    marks: 20,
    unitNum: 12,
    unit: "Financial Administration",
    subtheme: "Internal Audit & Financial Management",
    question:
      "The audit function has always been viewed as an integral part of government financial management. Discuss the significance of internal audit in improving the performance of the government sector."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2022,
    section: "Section B",
    qNum: "8(b)",
    order: 27,
    marks: 15,
    unitNum: 9,
    unit: "Personnel Administration",
    subtheme: "Public Sector Ethics & Codes",
    question:
      "Most civil service regimes still equate ‘Public Sector Ethics’ with anti-corruption efforts. Discuss the insufficiency of Ethics-code in this background."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2022,
    section: "Section B",
    qNum: "8(c)",
    order: 28,
    marks: 15,
    unitNum: 10,
    unit: "Public Policy",
    subtheme: "Policy Implementation vs Policy Design",
    question:
      "Failure of public policies has often been attributed to problems of implementation, while implementors question the policy design. Discuss the contestation."
  },

  // ==================== 2023 (PA 1 2023) ====================
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2023,
    section: "Section A",
    qNum: "1(a)",
    order: 1,
    marks: 10,
    unitNum: 1,
    unit: "Introduction",
    subtheme: "Scope & Globalization of PA",
    question:
      "Public administration horizons have been expanding to cater to the complex needs of the citizens in the globalized era. Explain."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2023,
    section: "Section A",
    qNum: "1(b)",
    order: 2,
    marks: 10,
    unitNum: 2,
    unit: "Administrative Thought",
    subtheme: "Chester Barnard (Inducements & Equilibrium)",
    question:
      "Efficiency, in the specialized sense, is an organization’s capacity to offer effective inducements in sufficient quantity to maintain the equilibrium of the system. Analyze."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2023,
    section: "Section A",
    qNum: "1(c)",
    order: 3,
    marks: 10,
    unitNum: 3,
    unit: "Administrative Behaviour",
    subtheme: "Decision-Making",
    question: "“The process of decisions......is largely technique of narrowing choices.” Explain."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2023,
    section: "Section A",
    qNum: "1(d)",
    order: 4,
    marks: 10,
    unitNum: 5,
    unit: "Accountability and Control",
    subtheme: "Judicial Control & Policy Role",
    question:
      "“The judiciary is playing a more positive role in policy formulation, not just in limiting government actions, but also in mandating them.” Comment."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2023,
    section: "Section A",
    qNum: "1(e)",
    order: 5,
    marks: 10,
    unitNum: 5,
    unit: "Accountability and Control",
    subtheme: "Citizen's Charters",
    question:
      "“Citizen Charter’s focus is on empowering citizens concerning public service delivery.” Analyze."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2023,
    section: "Section A",
    qNum: "2(a)",
    order: 6,
    marks: 20,
    unitNum: 2,
    unit: "Administrative Thought",
    subtheme: "Mary Parker Follett",
    question:
      "Follett firmly advocated for cultivating interdependence and collaboration among individuals as the key to resolving conflicts and establishing more harmonious and all encompassing social structures. Discuss."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2023,
    section: "Section A",
    qNum: "2(b)",
    order: 7,
    marks: 15,
    unitNum: 1,
    unit: "Introduction",
    subtheme: "Minnowbrook III & NPA",
    question:
      "Minnowbrook III emphasized the importance of empirical research in generating valuable insights for public administration and recognized the need to tailor education in the field to different regional contexts. Examine."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2023,
    section: "Section A",
    qNum: "2(c)",
    order: 8,
    marks: 15,
    unitNum: 4,
    unit: "Organisations",
    subtheme: "Public-Private Partnerships (PPP)",
    question:
      "“Public-Private Partnerships (PPPs) have been justified in various ways over time that seek to privatize public services for the profit of private entities.” Do you agree?"
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2023,
    section: "Section A",
    qNum: "3(a)",
    order: 9,
    marks: 20,
    unitNum: 4,
    unit: "Organisations",
    subtheme: "Organization Theories",
    question:
      "“Organization theory is not a single theory with a loosely knit of many approaches to organizational analysis, and it provides different answers to different situations.” Comment."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2023,
    section: "Section A",
    qNum: "3(b)",
    order: 10,
    marks: 15,
    unitNum: 3,
    unit: "Administrative Behaviour",
    subtheme: "Motivation (Intrinsic vs Extrinsic)",
    question:
      "“Intrinsic motivation in comparison to extrinsic motivation leads to enhanced performance and creativity.” Examine."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2023,
    section: "Section A",
    qNum: "3(c)",
    order: 11,
    marks: 15,
    unitNum: 5,
    unit: "Accountability and Control",
    subtheme: "Right to Information (RTI)",
    question:
      "“The backlash against Right to Information (RTI) by the State hampered the citizen’s right to know.” Examine and point out the need to amend the RTI Act to provide protection to RTI activists."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2023,
    section: "Section A",
    qNum: "4(a)",
    order: 12,
    marks: 20,
    unitNum: 3,
    unit: "Administrative Behaviour",
    subtheme: "Leadership (Reddin, Ohio, Blake-Mouton)",
    question:
      "“Reddin model of leadership added third dimension to the existing two basic dimensions of leadership identified by Ohio Studies and Blake and Mouton.” Elucidate."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2023,
    section: "Section A",
    qNum: "4(b)",
    order: 13,
    marks: 15,
    unitNum: 2,
    unit: "Administrative Thought",
    subtheme: "Herzberg Two-Factor Theory",
    question:
      "“Two-factor theory entails certain factors in workplace resulting in job satisfaction, while others, if absent, lead to dissatisfaction.” Discuss."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2023,
    section: "Section A",
    qNum: "4(c)",
    order: 14,
    marks: 15,
    unitNum: 6,
    unit: "Administrative Law",
    subtheme: "Delegated Legislation",
    question:
      "“Subordinate legislation has its drawbacks; this does not negate the fact that it is also quite beneficial.” Examine."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2023,
    section: "Section B",
    qNum: "5(a)",
    order: 15,
    marks: 10,
    unitNum: 7,
    unit: "Comparative Public Administration",
    subtheme: "Comparative Systems (French Republic)",
    question:
      "“The Constitution of French Republic does not prohibit ministers from being the leader of political party; it is customary that minister should not occupy such a post to ensure impartiality.” Explain."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2023,
    section: "Section B",
    qNum: "5(b)",
    order: 16,
    marks: 10,
    unitNum: 11,
    unit: "Techniques of Administrative Improvement",
    subtheme: "Management Information System (MIS)",
    question:
      "The ultimate goal of using Management Information System (MIS) is to increase values and productivity in organizations. Explain."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2023,
    section: "Section B",
    qNum: "5(c)",
    order: 17,
    marks: 10,
    unitNum: 10,
    unit: "Public Policy",
    subtheme: "Policy Analysis (Cost-Benefit)",
    question:
      "“Cost-benefit analysis is of great help to the policy makers in framing policies and providing advice on developing public policy.” Examine."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2023,
    section: "Section B",
    qNum: "5(d)",
    order: 18,
    marks: 10,
    unitNum: 12,
    unit: "Financial Administration",
    subtheme: "Monetary & Fiscal Policy",
    question:
      "“Monetary policy and fiscal policy are different; but both are used to regulate economy.” Discuss."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2023,
    section: "Section B",
    qNum: "5(e)",
    order: 19,
    marks: 10,
    unitNum: 9,
    unit: "Personnel Administration",
    subtheme: "Employer-Employee Relations",
    question:
      "“Instead of conflicting, the employer-employee relationship should be one of mutual reliance.” Explain."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2023,
    section: "Section B",
    qNum: "6(a)",
    order: 20,
    marks: 20,
    unitNum: 7,
    unit: "Comparative Public Administration",
    subtheme: "Evolution of CPA (1980s–90s)",
    question:
      "“The studies in Comparative Public Administration (CPA) got momentum in 1980’s and 1990’s with a new objective and orientation than its previous counterparts.” Critically examine."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2023,
    section: "Section B",
    qNum: "6(b)",
    order: 21,
    marks: 15,
    unitNum: 8,
    unit: "Development Dynamics",
    subtheme: "Development Admin (Edward Weidner)",
    question:
      "“In explaining the ‘development’, Weidner made a distinction between change in the output and change in the system itself; and warned that what is growth from one point of view may decline from another.” Comment."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2023,
    section: "Section B",
    qNum: "6(c)",
    order: 22,
    marks: 15,
    unitNum: 12,
    unit: "Financial Administration",
    subtheme: "Zero-Based Budgeting (ZBB)",
    question:
      "“Zero-based budgeting (ZBB) is based on programme efficiency rather than budget history.” In the light of this, examine the advantages of ZBB over traditional budget."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2023,
    section: "Section B",
    qNum: "7(a)",
    order: 23,
    marks: 20,
    unitNum: 10,
    unit: "Public Policy",
    subtheme: "Policy Making & Bureaucracy",
    question:
      "“Public policy-making is an effort to apply the methods of political analysis to policy areas but has concerns with processes inside the bureaucracy and stakeholders.” Discuss."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2023,
    section: "Section B",
    qNum: "7(b)",
    order: 24,
    marks: 15,
    unitNum: 9,
    unit: "Personnel Administration",
    subtheme: "Career Advancement & Neutrality",
    question:
      "“In career advancement, civil servants are necessitated to political superiors and hence the phenomenon poses the challenges to civil service neutrality.” Comment."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2023,
    section: "Section B",
    qNum: "7(c)",
    order: 25,
    marks: 15,
    unitNum: 11,
    unit: "Techniques of Administrative Improvement",
    subtheme: "E-Governance & Artificial Intelligence",
    question:
      "“Information Communication Technology (ICT) can harness the power of Artificial Intelligence (AI) to execute the policies more intelligently creating an efficient and effective Government.” Examine and identify the challenges."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2023,
    section: "Section B",
    qNum: "8(a)",
    order: 26,
    marks: 20,
    unitNum: 12,
    unit: "Financial Administration",
    subtheme: "Public Finance & Populist Policies",
    question:
      "“The management of sound public finances used to be the backbone of administrative systems; but unfortunately, it has become the prisoner of populist policies.” Critically evaluate."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2023,
    section: "Section B",
    qNum: "8(b)",
    order: 27,
    marks: 15,
    unitNum: 8,
    unit: "Development Dynamics",
    subtheme: "Women Empowerment & Sustainable Dev",
    question:
      "“Women empowerment is essential for sustainable development; hence it should not be reflected only in programmes but promoting concrete actions to ensure the participation across institutions and communities.” Critically examine."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2023,
    section: "Section B",
    qNum: "8(c)",
    order: 28,
    marks: 15,
    unitNum: 9,
    unit: "Personnel Administration",
    subtheme: "Training & Capacity Building",
    question:
      "“Training is not a short affair; rather it is a step-by-step process of developing skills, habits, knowledge and aptitude.” Elucidate."
  },

  // ==================== 2024 (PA 1 2024) ====================
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2024,
    section: "Section A",
    qNum: "1(a)",
    order: 1,
    marks: 10,
    unitNum: 1,
    unit: "Introduction",
    subtheme: "Politics-Administration Dichotomy",
    question: "“Politics-administration dichotomy debate is still alive.” Comment."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2024,
    section: "Section A",
    qNum: "1(b)",
    order: 2,
    marks: 10,
    unitNum: 4,
    unit: "Organisations",
    subtheme: "Formal & Informal Organisations",
    question: "“Formal organisations are made up of informal groups.” Discuss."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2024,
    section: "Section A",
    qNum: "1(c)",
    order: 3,
    marks: 10,
    unitNum: 3,
    unit: "Administrative Behaviour",
    subtheme: "Communication (Grapevine)",
    question: "“Grapevine is a necessary evil.” Examine."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2024,
    section: "Section A",
    qNum: "1(d)",
    order: 4,
    marks: 10,
    unitNum: 4,
    unit: "Organisations",
    subtheme: "Headquarters & Field Agencies",
    question: "Healthy Headquarters and Field Agencies relationship thrives on effective communication. Comment."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2024,
    section: "Section A",
    qNum: "1(e)",
    order: 5,
    marks: 10,
    unitNum: 5,
    unit: "Accountability and Control",
    subtheme: "Media & Accountability",
    question: "Media has become more of a societal lens than institutional lens. Analyse."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2024,
    section: "Section A",
    qNum: "2(a)",
    order: 6,
    marks: 20,
    unitNum: 2,
    unit: "Administrative Thought",
    subtheme: "McGregor (Theory X & Theory Y)",
    question:
      "McGregor’s ‘Theory X’ and ‘Theory Y’ provide insights into human motivation at workplace differently. Examine in detail."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2024,
    section: "Section A",
    qNum: "2(b)",
    order: 7,
    marks: 15,
    unitNum: 1,
    unit: "Introduction",
    subtheme: "Good Governance",
    question:
      "Good governance adds normative and evaluative attributes to the process of governing. Comment."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2024,
    section: "Section A",
    qNum: "2(c)",
    order: 8,
    marks: 15,
    unitNum: 4,
    unit: "Organisations",
    subtheme: "Regulatory Authorities",
    question:
      "Regulatory Authorities are independent and effective for controlling service delivery activities, but are subjected to extraneous factors. Do you agree? Give reasons."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2024,
    section: "Section A",
    qNum: "3(a)",
    order: 9,
    marks: 20,
    unitNum: 5,
    unit: "Accountability and Control",
    subtheme: "Social Audit",
    question:
      "Strengthening social audit through appropriate ways will promote inclusive government. Comment."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2024,
    section: "Section A",
    qNum: "3(b)",
    order: 10,
    marks: 15,
    unitNum: 6,
    unit: "Administrative Law",
    subtheme: "Administrative Tribunals",
    question:
      "The development of administrative law in Welfare State has made administrative tribunals a necessity. Examine."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2024,
    section: "Section A",
    qNum: "3(c)",
    order: 11,
    marks: 15,
    unitNum: 5,
    unit: "Accountability and Control",
    subtheme: "Legislative Control",
    question:
      "Ineffectiveness of legislative control over administration can stem from various factors, hence in ensuring effectiveness a comprehensive approach is the need of the hour. Discuss."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2024,
    section: "Section A",
    qNum: "4(a)",
    order: 12,
    marks: 20,
    unitNum: 3,
    unit: "Administrative Behaviour",
    subtheme: "Motivation (Alderfer ERG & Maslow)",
    question:
      "ERG theory of motivation attempts to reconceptualise the theory of Hierarchy of Needs. Comment."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2024,
    section: "Section A",
    qNum: "4(b)",
    order: 13,
    marks: 15,
    unitNum: 2,
    unit: "Administrative Thought",
    subtheme: "Scientific Management vs Human Relations",
    question:
      "Scientific Management and Human Relations theory are two distinct approaches for improving efficiency and production. Explain."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2024,
    section: "Section A",
    qNum: "4(c)",
    order: 14,
    marks: 15,
    unitNum: 1,
    unit: "Introduction",
    subtheme: "New Public Governance vs NPM",
    question:
      "New Public Governance, an emerging paradigm, is contrasted with market-based approach of New Public Management. Comment."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2024,
    section: "Section B",
    qNum: "5(a)",
    order: 15,
    marks: 10,
    unitNum: 8,
    unit: "Development Dynamics",
    subtheme: "Anti-Development Thesis",
    question: "The Anti-Development Thesis is a critical perspective on the traditional development models. Comment."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2024,
    section: "Section B",
    qNum: "5(b)",
    order: 16,
    marks: 10,
    unitNum: 9,
    unit: "Personnel Administration",
    subtheme: "Civil Service Neutrality & Electoral Rights",
    question:
      "Civil Servants should be allowed only to cast vote or to participate in the electoral process of the country. Examine."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2024,
    section: "Section B",
    qNum: "5(c)",
    order: 17,
    marks: 10,
    unitNum: 11,
    unit: "Techniques of Administrative Improvement",
    subtheme: "Critical Path Method (CPM)",
    question:
      "Critical Path Method (CPM) is a project management technique used to plan and manage project effectively. Discuss."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2024,
    section: "Section B",
    qNum: "5(d)",
    order: 18,
    marks: 10,
    unitNum: 12,
    unit: "Financial Administration",
    subtheme: "Audit & Financial Integrity",
    question:
      "Auditing is not about finding faults, it is about ensuring the accuracy and integrity of financial information. Analyse."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2024,
    section: "Section B",
    qNum: "5(e)",
    order: 19,
    marks: 10,
    unitNum: 7,
    unit: "Comparative Public Administration",
    subtheme: "Ecology of Public Administration",
    question: "The study of Public Administration must include its ecology. Discuss."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2024,
    section: "Section B",
    qNum: "6(a)",
    order: 20,
    marks: 20,
    unitNum: 9,
    unit: "Personnel Administration",
    subtheme: "Administrative Ethics & Public Trust",
    question:
      "A trend to adopt innovative practices in administrative ethics is gaining ground for improving public trust in government. Discuss."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2024,
    section: "Section B",
    qNum: "6(b)",
    order: 21,
    marks: 15,
    unitNum: 11,
    unit: "Techniques of Administrative Improvement",
    subtheme: "E-Governance & Emerging Trends",
    question:
      "The future of e-governance is shaped by emerging trends for making government services efficient and accessible. Analyse."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2024,
    section: "Section B",
    qNum: "6(c)",
    order: 22,
    marks: 15,
    unitNum: 7,
    unit: "Comparative Public Administration",
    subtheme: "Historical & Sociological Factors",
    question:
      "Undoubtedly, social and historical factors play a significant role in shaping administrative system, but side by side, understanding of these influences is essential for designing responsive governance structure. Examine."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2024,
    section: "Section B",
    qNum: "7(a)",
    order: 23,
    marks: 20,
    unitNum: 7,
    unit: "Comparative Public Administration",
    subtheme: "Riggsian Prismatic-Sala Model",
    question:
      "Riggs’ Prismatic Model has been criticised as overly gloomy and technical complex, but it remains as a useful starting point for Comparative Public Administration research. Analyse."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2024,
    section: "Section B",
    qNum: "7(b)",
    order: 24,
    marks: 15,
    unitNum: 9,
    unit: "Personnel Administration",
    subtheme: "Performance Management vs Appraisal",
    question:
      "Performance Management and Performance Appraisal are two distinct activities in Public Personnel Administration. Discuss."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2024,
    section: "Section B",
    qNum: "7(c)",
    order: 25,
    marks: 15,
    unitNum: 8,
    unit: "Development Dynamics",
    subtheme: "Strong State vs Market Freedom",
    question:
      "Balancing State intervention and Market freedom is the need of developing countries. Comment."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2024,
    section: "Section B",
    qNum: "8(a)",
    order: 26,
    marks: 20,
    unitNum: 8,
    unit: "Development Dynamics",
    subtheme: "Bureaucracy & Development",
    question:
      "Bureaucracy in developing countries faces several challenges and tackling of these will make them more responsive, adaptive and align with development needs. Discuss."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2024,
    section: "Section B",
    qNum: "8(b)",
    order: 27,
    marks: 15,
    unitNum: 12,
    unit: "Financial Administration",
    subtheme: "Public Borrowing & Debt",
    question:
      "Modern economists think public debt is an essential means of increasing employment, and element of economic policy, but it also shifts the burden to future generations. Analyse."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2024,
    section: "Section B",
    qNum: "8(c)",
    order: 28,
    marks: 15,
    unitNum: 10,
    unit: "Public Policy",
    subtheme: "Policy Evaluation & Formulation",
    question:
      "Unless there is a sound mechanism for policy evaluation, policy formulation process remains redundant. Examine."
  },

  // ==================== 2025 (PA 1 2025) ====================
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2025,
    section: "Section A",
    qNum: "1(a)",
    order: 1,
    marks: 10,
    unitNum: 1,
    unit: "Introduction",
    subtheme: "Public Choice Approach",
    question: "Imperfect market and political factors limit the application of Public Choice approach. Explain."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2025,
    section: "Section A",
    qNum: "1(b)",
    order: 2,
    marks: 10,
    unitNum: 3,
    unit: "Administrative Behaviour",
    subtheme: "Decision-Making (Chester Barnard)",
    question: "The fine art of decision-making is not making decisions that others can make. Comment."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2025,
    section: "Section A",
    qNum: "1(c)",
    order: 3,
    marks: 10,
    unitNum: 5,
    unit: "Accountability and Control",
    subtheme: "Media & Accountability",
    question:
      "Has the media nixed its role in holding the governments accountable and ensuring transparency ? Argue."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2025,
    section: "Section A",
    qNum: "1(d)",
    order: 4,
    marks: 10,
    unitNum: 2,
    unit: "Administrative Thought",
    subtheme: "Herbert Simon (Proverbs of Admin)",
    question: "Is Herbert Simon justified in criticizing some principles of administration as proverbs ? Analyse."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2025,
    section: "Section A",
    qNum: "1(e)",
    order: 5,
    marks: 10,
    unitNum: 6,
    unit: "Administrative Law",
    subtheme: "Meaning & Evolution of Admin Law",
    question:
      "Administrative Law has evolved from the need to create a system of Public Administration under law. Elucidate."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2025,
    section: "Section A",
    qNum: "2(a)",
    order: 6,
    marks: 20,
    unitNum: 1,
    unit: "Introduction",
    subtheme: "PA, NPM & New Public Governance",
    question:
      "New Public Management has actually been a transitory state in evolution from traditional Public Administration to what is here called New Public Governance. Examine."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2025,
    section: "Section A",
    qNum: "2(b)",
    order: 7,
    marks: 15,
    unitNum: 2,
    unit: "Administrative Thought",
    subtheme: "Mary Parker Follett",
    question:
      "Mary Parker Follett pioneered the evolution of socio-psychological approach to the study of organizations. Explain."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2025,
    section: "Section A",
    qNum: "2(c)",
    order: 8,
    marks: 15,
    unitNum: 4,
    unit: "Organisations",
    subtheme: "Public-Private Partnerships (PPP)",
    question:
      "Under the New Public Management framework ‘Public Private Partnership’ challenges the entropy of closed and open models of organization. Analyse."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2025,
    section: "Section A",
    qNum: "3(a)",
    order: 9,
    marks: 20,
    unitNum: 3,
    unit: "Administrative Behaviour",
    subtheme: "Leadership & Organizational Conflict",
    question:
      "In conflict situations in organizations, leadership migrates to the aggressive and relegates the emotionally matured to the background. Discuss."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2025,
    section: "Section A",
    qNum: "3(b)",
    order: 10,
    marks: 15,
    unitNum: 6,
    unit: "Administrative Law",
    subtheme: "Rule of Law (PA, NPM & NPG)",
    question:
      "The foundations of Public Administration, New Public Management and Public Governance rest on ‘rule of law’. Discuss."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2025,
    section: "Section A",
    qNum: "3(c)",
    order: 11,
    marks: 15,
    unitNum: 5,
    unit: "Accountability and Control",
    subtheme: "Checks & Balances",
    question:
      "The principles of checks and balances count among the most fundamental constitutional values. Comment."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2025,
    section: "Section A",
    qNum: "4(a)",
    order: 12,
    marks: 20,
    unitNum: 6,
    unit: "Administrative Law",
    subtheme: "Delegated Legislation",
    question:
      "“Delegated legislation should be clear and should confine to the limits determined by the legislature.” In light of the statement explain how misuse of administrative discretion can be checked ?"
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2025,
    section: "Section A",
    qNum: "4(b)",
    order: 13,
    marks: 15,
    unitNum: 3,
    unit: "Administrative Behaviour",
    subtheme: "Leadership & Accountability",
    question:
      "Leadership is not only about taking credit for success but also owning up and being accountable for failures. Elucidate."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2025,
    section: "Section A",
    qNum: "4(c)",
    order: 14,
    marks: 15,
    unitNum: 2,
    unit: "Administrative Thought",
    subtheme: "Bureaucracy & State Theory (Marx)",
    question:
      "Bureaucracy constitutes the imaginary state and is the spiritualism of the State. Explain."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2025,
    section: "Section B",
    qNum: "5(a)",
    order: 15,
    marks: 10,
    unitNum: 11,
    unit: "Techniques of Administrative Improvement",
    subtheme: "E-Advocacy & E-Governance",
    question:
      "E-advocacy model of e-governance can facilitate democratization of public policy making. Discuss."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2025,
    section: "Section B",
    qNum: "5(b)",
    order: 16,
    marks: 10,
    unitNum: 12,
    unit: "Financial Administration",
    subtheme: "Taxation & Neo-Liberal Policies",
    question:
      "Neo-liberal policies have enhanced the scope and opportunities of taxation for the government. Explain."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2025,
    section: "Section B",
    qNum: "5(c)",
    order: 17,
    marks: 10,
    unitNum: 10,
    unit: "Public Policy",
    subtheme: "Policy Analysis & Alternatives",
    question:
      "Policy analysis process is limited if possible outcomes and alternate potential policies are neglected. Discuss."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2025,
    section: "Section B",
    qNum: "5(d)",
    order: 18,
    marks: 10,
    unitNum: 9,
    unit: "Personnel Administration",
    subtheme: "Administrative Ethics & Global Trends",
    question:
      "Values and ethics in civil services are shaped by global practices and trends. Explain."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2025,
    section: "Section B",
    qNum: "5(e)",
    order: 19,
    marks: 10,
    unitNum: 8,
    unit: "Development Dynamics",
    subtheme: "Women & Development",
    question:
      "Economic development alone is not a sufficient component for women development and empowerment. Discuss."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2025,
    section: "Section B",
    qNum: "6(a)",
    order: 20,
    marks: 20,
    unitNum: 7,
    unit: "Comparative Public Administration",
    subtheme: "Riggsian Models (Industria)",
    question:
      "F. W. Riggs’s ‘industria’-interdependent economy is a precursor for some features of post-modern Public Administration. Analyse."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2025,
    section: "Section B",
    qNum: "6(b)",
    order: 21,
    marks: 15,
    unitNum: 8,
    unit: "Development Dynamics",
    subtheme: "Role of State in Development",
    question:
      "The role and responsibility of the State in the development process has been overemphasized and given undue importance. Critically examine."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2025,
    section: "Section B",
    qNum: "6(c)",
    order: 22,
    marks: 15,
    unitNum: 9,
    unit: "Personnel Administration",
    subtheme: "Recruitment & Affirmative Action",
    question:
      "Affirmative action for equal opportunity is a corner-stone in recruitment to public services. Discuss it in global context."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2025,
    section: "Section B",
    qNum: "7(a)",
    order: 23,
    marks: 20,
    unitNum: 12,
    unit: "Financial Administration",
    subtheme: "Public Expenditure & LPG/NPM Paradox",
    question:
      "The objective of Liberalization, Privatization and Globalization and of New Public Management was to limit government functions and reduce public expenditure. However both functions and expenditure has increased. Account for the paradox."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2025,
    section: "Section B",
    qNum: "7(b)",
    order: 24,
    marks: 15,
    unitNum: 7,
    unit: "Comparative Public Administration",
    subtheme: "Evolution & Theory of CPA",
    question:
      "The basis of comparative study of Public Administration has evolved from institutional approach to the contemporary political economic process approach. Have all these approaches enabled the development of a theory of Comparative Public Administration ? Justify your answer."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2025,
    section: "Section B",
    qNum: "7(c)",
    order: 25,
    marks: 15,
    unitNum: 9,
    unit: "Personnel Administration",
    subtheme: "Competency Mapping & Career Dev",
    question:
      "Can competency mapping linked to career development incentivise civil servants commitment to effective service delivery ? Elaborate."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2025,
    section: "Section B",
    qNum: "8(a)",
    order: 26,
    marks: 20,
    unitNum: 8,
    unit: "Development Dynamics",
    subtheme: "Civil Society & State Institutions",
    question:
      "The effectiveness of civil society in development process is only when state institutions are receptive to inputs from the civil society organizations. Discuss."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2025,
    section: "Section B",
    qNum: "8(b)",
    order: 27,
    marks: 15,
    unitNum: 10,
    unit: "Public Policy",
    subtheme: "Tacit Knowledge & Policy Making",
    question:
      "Evaluate the role and scope of tacit knowledge and personal experience as an important source of knowledge in policy making process."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2025,
    section: "Section B",
    qNum: "8(c)",
    order: 28,
    marks: 15,
    unitNum: 11,
    unit: "Techniques of Administrative Improvement",
    subtheme: "Management Aid Tools",
    question:
      "The efficacy of management aid tools depends on the purpose and appropriateness of tools and techniques. Explain with examples."
  },

  // ==================== 2026 (PA 1 2026) ====================
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2026,
    section: "Section A",
    qNum: "1(a)",
    order: 1,
    marks: 10,
    marksSplit: "5+5=10",
    unitNum: 1,
    unit: "Introduction",
    subtheme: "Interdisciplinary Governance",
    question:
      "“There is an urgent need to incorporate the contribution of other disciplines into debates and analyses about governance, not the prevalence of disciplinary silos.” Comment."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2026,
    section: "Section A",
    qNum: "1(b)",
    order: 2,
    marks: 10,
    marksSplit: "5+5=10",
    unitNum: 2,
    unit: "Administrative Thought",
    subtheme: "Scientific Management (Taylor) & Gig Economy",
    question:
      "The ideas of Frederick Taylor remain highly relevant in today’s business world, in both the public and private sectors, including the ‘gig economy’. Comment."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2026,
    section: "Section A",
    qNum: "1(c)",
    order: 3,
    marks: 10,
    unitNum: 3,
    unit: "Administrative Behaviour",
    subtheme: "Organizational Communication & Transparency",
    question: "A transparent organisation keeps the staff in the loop. Describe."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2026,
    section: "Section A",
    qNum: "1(d)",
    order: 4,
    marks: 10,
    marksSplit: "3+7=10",
    unitNum: 5,
    unit: "Accountability and Control",
    subtheme: "Transparency & Accountability",
    question: "Have governments under governance become more transparent and accountable ? Elucidate."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2026,
    section: "Section A",
    qNum: "1(e)",
    order: 5,
    marks: 10,
    marksSplit: "5+5=10",
    unitNum: 6,
    unit: "Administrative Law",
    subtheme: "Dicey's Rule of Law",
    question:
      "“Dicey’s three principles of the ‘Rule of Law’ have been further developed to meet the immense needs of a democratic society.” Discuss."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2026,
    section: "Section A",
    qNum: "2(a)",
    order: 6,
    marks: 20,
    marksSplit: "10+10=20",
    unitNum: 1,
    unit: "Introduction",
    subtheme: "Paradigms & Centrality of PA",
    question:
      "Different paradigms of public administration deal with the questions of ‘How’ and ‘Why’, but do not negate the centrality of the discipline. Discuss."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2026,
    section: "Section A",
    qNum: "2(b)",
    order: 7,
    marks: 15,
    marksSplit: "7+8=15",
    unitNum: 2,
    unit: "Administrative Thought",
    subtheme: "McGregor (Professional Manager & Theory Y)",
    question:
      "Douglas McGregor’s ‘Professional Manager’ is a rational, emotive individual whose primary role is to work through the differences and build a managerial team. Explain how his idea of the ‘Professional Manager’ is distinct from Theory ‘Y’."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2026,
    section: "Section A",
    qNum: "2(c)",
    order: 8,
    marks: 15,
    marksSplit: "10+5=15",
    unitNum: 3,
    unit: "Administrative Behaviour",
    subtheme: "Motivation (Fairness & Equity)",
    question:
      "Individuals’ perception of fairness and equity at the workplace motivates them to give their best. How can fairness and equity be reinforced to improve productivity in an entity ? Discuss."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2026,
    section: "Section A",
    qNum: "3(a)",
    order: 9,
    marks: 20,
    marksSplit: "10+10=20",
    unitNum: 2,
    unit: "Administrative Thought",
    subtheme: "Weberian Bureaucracy, NPM & Governance",
    question:
      "Bureaucratic features have remained constant in organisations despite the development of different forms under NPM and Public Governance approaches. Give reasons for the persistence of these bureaucratic features."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2026,
    section: "Section A",
    qNum: "3(b)",
    order: 10,
    marks: 15,
    marksSplit: "5+10=15",
    unitNum: 4,
    unit: "Organisations",
    subtheme: "Systems & Contingency Theory",
    question:
      "There is no single best way to manage an organisation. Instead, it is about the optimal structure and strategic fit between the organisation’s internal sub-systems and its dynamic external environment. Elucidate."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2026,
    section: "Section A",
    qNum: "3(c)",
    order: 11,
    marks: 15,
    marksSplit: "5+10=15",
    unitNum: 5,
    unit: "Accountability and Control",
    subtheme: "Judicial Control vs Judicial Overreach",
    question:
      "The fine demarcation between judicial control and judicial overreach disappears when judicial prudence is replaced by activism. Critically examine."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2026,
    section: "Section A",
    qNum: "4(a)",
    order: 12,
    marks: 20,
    marksSplit: "10+10=20",
    unitNum: 3,
    unit: "Administrative Behaviour",
    subtheme: "Motivation (Maslow & McClelland)",
    question:
      "Abraham Maslow propounded the theory of needs, which identified the basic needs that human beings have in order of their importance. McClelland believes that we all have three motivators, and individuals with different motivators exhibit distinct characteristics. Critically examine."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2026,
    section: "Section A",
    qNum: "4(b)",
    order: 13,
    marks: 15,
    marksSplit: "5+10=15",
    unitNum: 6,
    unit: "Administrative Law",
    subtheme: "Delegated Legislation",
    question:
      "Examine the tension between the functional efficiency of delegated legislation and the risks it poses to accountability and the rule of law."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2026,
    section: "Section A",
    qNum: "4(c)",
    order: 14,
    marks: 15,
    marksSplit: "5+10=15",
    unitNum: 4,
    unit: "Organisations",
    subtheme: "Modern Organisational Structures",
    question:
      "Hierarchical structures do not align with the modern business world. Discuss the different forms of structuring modern organisations."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2026,
    section: "Section B",
    qNum: "5(a)",
    order: 15,
    marks: 10,
    unitNum: 10,
    unit: "Public Policy",
    subtheme: "Policy Sciences",
    question:
      "The objective of policy sciences is to develop policy knowledge for better policy-making. Comment."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2026,
    section: "Section B",
    qNum: "5(b)",
    order: 16,
    marks: 10,
    unitNum: 9,
    unit: "Personnel Administration",
    subtheme: "Administrative Ethics",
    question:
      "Administrative ethics is an abstract concept, and in practice, is an unresolved dilemma between ‘what is’ and ‘what ought to be’. Comment."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2026,
    section: "Section B",
    qNum: "5(c)",
    order: 17,
    marks: 10,
    unitNum: 8,
    unit: "Development Dynamics",
    subtheme: "State-Led Development vs Market Forces",
    question: "Is state-led development an artificial distortion of market forces ? Analyse."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2026,
    section: "Section B",
    qNum: "5(d)",
    order: 18,
    marks: 10,
    unitNum: 12,
    unit: "Financial Administration",
    subtheme: "Taxation & Authority of Law",
    question: "“No tax shall be levied or collected except by authority of law.” Analyse."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2026,
    section: "Section B",
    qNum: "5(e)",
    order: 19,
    marks: 10,
    unitNum: 11,
    unit: "Techniques of Administrative Improvement",
    subtheme: "Work Study & Work Measurement",
    question:
      "Work study and Work measurement are techniques for improving administrative efficiency. Comment."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2026,
    section: "Section B",
    qNum: "6(a)",
    order: 20,
    marks: 20,
    marksSplit: "5+15=20",
    unitNum: 8,
    unit: "Development Dynamics",
    subtheme: "LPG, Welfare State & Social Equity",
    question:
      "“Liberalization, Privatization and Globalization (LPG) successfully resolved the structural crisis of the welfare state with emphasis on market efficiency, undermining the social equity goals essential to public service.” Explain."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2026,
    section: "Section B",
    qNum: "6(b)",
    order: 21,
    marks: 15,
    marksSplit: "7+8=15",
    unitNum: 7,
    unit: "Comparative Public Administration",
    subtheme: "Ferrel Heady vs Fred Riggs (Prismatic)",
    question:
      "Critically analyse the differences between Ferrel Heady’s focus on administrative structures and Fred Riggs’s ecological ‘Prismatic’ model. Which one of these frameworks provides a more effective tool for the study of developing nations ? Examine."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2026,
    section: "Section B",
    qNum: "6(c)",
    order: 22,
    marks: 15,
    marksSplit: "5+10=15",
    unitNum: 11,
    unit: "Techniques of Administrative Improvement",
    subtheme: "Communication Tech & E-Governance",
    question:
      "New communication technology has not only enabled more robust public engagement with the government, but also serves as a new means of internal organizational teamwork. Discuss."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2026,
    section: "Section B",
    qNum: "7(a)",
    order: 23,
    marks: 20,
    marksSplit: "10+10=20",
    unitNum: 7,
    unit: "Comparative Public Administration",
    subtheme: "Evolution & Cross-Cultural CPA",
    question:
      "The advent of Comparative Public Administration not only widened the knowledge of Public Administration, but also contributed to developing its understanding in a cross-cultural and cross-national framework. Examine."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2026,
    section: "Section B",
    qNum: "7(b)",
    order: 24,
    marks: 15,
    marksSplit: "5+10=15",
    unitNum: 10,
    unit: "Public Policy",
    subtheme: "Rationality in Policy Making",
    question:
      "Rationality in policy-making is a challenge, and its absence is a predicament for the policy process. Examine."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2026,
    section: "Section B",
    qNum: "7(c)",
    order: 25,
    marks: 15,
    marksSplit: "3+6+6=15",
    unitNum: 12,
    unit: "Financial Administration",
    subtheme: "Deficit Budgeting",
    question:
      "Deficit budgeting as a tool for stimulating economic development emerged with government investment and initiative. Is deficit budgeting still relevant in the era of liberal ideology ? Justify your answer."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2026,
    section: "Section B",
    qNum: "8(a)",
    order: 26,
    marks: 20,
    unitNum: 12,
    unit: "Financial Administration",
    subtheme: "Public Financial Accountability",
    question:
      "Financial integrity, compliance with laws and performance standards, and efficient, economical and effective service delivery performance are mandatory for every government. Discuss the existing practices in ensuring public financial accountability and also give suggestions to improve it."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2026,
    section: "Section B",
    qNum: "8(b)",
    order: 27,
    marks: 15,
    marksSplit: "7+8=15",
    unitNum: 9,
    unit: "Personnel Administration",
    subtheme: "Modernization of Public Services",
    question:
      "“Modernization of public services has become an unavoidable priority of governments worldwide.” Discuss the key global trends driving the modernization of public services in the light of the above statement."
  },
  {
    subject: "pub-ad",
    paper: "Paper I",
    year: 2026,
    section: "Section B",
    qNum: "8(c)",
    order: 28,
    marks: 15,
    marksSplit: "5+5+5=15",
    unitNum: 11,
    unit: "Techniques of Administrative Improvement",
    subtheme: "PERT & Project Management",
    question:
      "PERT provides a sophisticated framework for managing temporal uncertainties in large-scale projects. Evaluate the strategic utility and inherent limitations of this technique in complex environments."
  }
];

export { PA2_QUESTIONS };

export const PA_QUESTIONS: OptionalQuestion[] = [
  ...PA1_QUESTIONS,
  ...PA2_QUESTIONS
];
