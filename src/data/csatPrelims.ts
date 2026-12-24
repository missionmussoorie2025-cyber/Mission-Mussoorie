import type { PrelimsQuestion } from "./lighthousePrelims";
import { CSAT_2013 } from "./csat2013";
import { CSAT_2014 } from "./csat2014";
import { CSAT_2015 } from "./csat2015";
import { CSAT_2016 } from "./csat2016";
import { CSAT_2017 } from "./csat2017";

export type CsatSubjectKey = "rc" | "quant" | "lr" | "di" | "dm";

export const CSAT_SUBJECTS: Record<CsatSubjectKey, [string, string]> = {
  rc: ["Reading Comprehension", "--c-csat-rc"],
  quant: ["Quantitative Aptitude & Numeracy", "--c-csat-quant"],
  lr: ["Logical & Analytical Reasoning", "--c-csat-lr"],
  di: ["Data Interpretation", "--c-csat-di"],
  dm: ["Decision Making", "--c-csat-dm"]
};

export const CSAT_GROUPS: Array<[string, CsatSubjectKey[]]> = [
  ["Reading Comprehension", ["rc"]],
  ["Quantitative Aptitude & Numeracy", ["quant"]],
  ["Logical & Analytical Reasoning", ["lr"]],
  ["Data Interpretation", ["di"]],
  ["Decision Making", ["dm"]]
];

// Year-wise CSAT (GS Paper II) distribution across 80 questions per year (2011–2026)
export const CSAT_DATA: Record<string, Partial<Record<CsatSubjectKey, number>>> = {
  "2011": {
    "rc": 41,
    "quant": 29,
    "lr": 7,
    "di": 2,
    "dm": 1
  },
  "2012": {
    "rc": 43,
    "quant": 18,
    "lr": 14,
    "di": 2,
    "dm": 3
  },
  "2013": {
    "rc": 31,
    "quant": 13,
    "lr": 24,
    "di": 6,
    "dm": 6
  },
  "2014": {
    "rc": 36,
    "quant": 19,
    "lr": 19,
    "di": 6
  },
  "2015": {
    "rc": 32,
    "quant": 24,
    "lr": 21,
    "di": 3
  },
  "2016": {
    "rc": 27,
    "quant": 32,
    "lr": 21
  },
  "2017": {
    "rc": 31,
    "quant": 26,
    "lr": 22,
    "di": 1
  },
  "2018": {
    "lr": 1
  },
  "2019": {
    "lr": 1
  },
  "2020": {
    "quant": 5,
    "lr": 1
  },
  "2021": {
    "quant": 4,
    "lr": 3
  },
  "2022": {
    "quant": 3,
    "lr": 2
  },
  "2023": {
    "rc": 1,
    "quant": 8,
    "lr": 1
  },
  "2024": {
    "quant": 6,
    "lr": 1
  },
  "2025": {
    "rc": 2,
    "quant": 3
  },
  "2026": {
    "rc": 7,
    "quant": 7,
    "lr": 3,
    "di": 1
  }
};

export const CSAT_QDATA: Record<string, PrelimsQuestion[]> = {
  "2026": [
    {
      n: 1,
      s: "Reading Comprehension",
      tp: "Reading Comprehension",
      mt: "Viral Epidemiology & Conclusions",
      d: "Medium",
      f: "Multi-statement (which correct)",
      t: "Read the following passage and answer the item that follows:\n\n\"When SARS-CoV-2 was first detected in 2019, it was a truly novel virus for the world. At that time, no one in the world had been exposed to SARS-CoV-2 or had specific immunity against it. In contrast, people across the world have been exposed to HMPV for decades and the virus is well-studied. HMPV and SARS-CoV-2 belong to two very different virus families with fundamentally different characteristics and epidemiology, with strong seasonality seen in HMPV, unlike SARS-CoV-2. Both viruses cause different severity of symptoms, particularly over the long term, and the affected population segments do not fully overlap. In general, HMPV causes milder illness with deaths being very rare and with no long-term post-viral symptoms.\"\n\nWhich of the following conclusions is/are valid?\n\n1. Though SARS-CoV-2 and HMPV are similar viruses with somewhat different epidemiology, the former became a pandemic because it was novel and people had not been exposed to it in the past.\n2. The two viruses have fundamentally different impacts on human populations and should not therefore be dealt with in a similar manner.",
      o: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      a: "B",
      e: "• **Conclusion 1 is invalid**: The passage explicitly states that HMPV and SARS-CoV-2 \"belong to two very different virus families with fundamentally different characteristics and epidemiology\", directly contradicting the claim that they are \"similar viruses\".\n• **Conclusion 2 is valid**: Since the two viruses differ fundamentally in severity, seasonality, long-term post-viral symptoms, and affected population segments, treating them identically would be inappropriate.\n\nTherefore, **2 only** follows."
    },
    {
      n: 2,
      s: "Reading Comprehension",
      tp: "Reading Comprehension",
      mt: "Author Intent & Public Health",
      d: "Medium",
      f: "Multi-statement (which correct)",
      t: "Read the following passage and answer the item that follows:\n\n\"When SARS-CoV-2 was first detected in 2019, it was a truly novel virus for the world. At that time, no one in the world had been exposed to SARS-CoV-2 or had specific immunity against it. In contrast, people across the world have been exposed to HMPV for decades and the virus is well-studied. HMPV and SARS-CoV-2 belong to two very different virus families with fundamentally different characteristics and epidemiology, with strong seasonality seen in HMPV, unlike SARS-CoV-2. Both viruses cause different severity of symptoms, particularly over the long term, and the affected population segments do not fully overlap. In general, HMPV causes milder illness with deaths being very rare and with no long-term post-viral symptoms.\"\n\nWhich of the following reflect the intent of the writer in the above passage?\n\n1. To evolve methodologies for objective analysis of the two viruses\n2. To establish the epidemiological similarities and differences between the two viruses\n3. To offer a better understanding of the remedies of HMPV when analysed in conjunction with SARS-CoV-2",
      o: ["1 and 2", "2 and 3", "1 and 3", "None of the above"],
      a: "D",
      e: "• **Statement 1 is incorrect**: The passage presents descriptive comparisons rather than proposing analytical methodologies.\n• **Statement 2 is incorrect**: The author stresses that the two viruses have *fundamentally different* families, characteristics, and epidemiology—not \"epidemiological similarities\".\n• **Statement 3 is incorrect**: No medical remedies or treatment protocols for HMPV are discussed.\n\nHence, **None of the above** reflects the author's intent."
    },
    {
      n: 4,
      s: "Reading Comprehension",
      tp: "Reading Comprehension",
      mt: "Legal Definitions & Juvenile Justice",
      d: "Medium",
      f: "Multi-statement (which correct)",
      t: "Read the following passage and answer the item that follows:\n\n\"The Juvenile Justice (Care and Protection of Children) Act, or the JJ Act, 2015 allows for the possibility for trying adolescents above 16 as adults if they are accused of committing a heinous offence. A heinous offence is one with a minimum punishment of seven years. Offences such as culpable homicide and causing death by negligence, which are common in drunken driving cases, are not heinous offences because they do not have a prescribed minimum punishment. The JJ Act, amended in 2021, now categorises an offence that has no minimum sentence, but has a maximum sentence of seven years or more as a serious offence which nonetheless, in the opinion of activists, does not merit the transfer of a case to the adult criminal justice system.\"\n\nWhich of the following conclusions is/are valid?\n\n1. Only a serious offence as categorised by the revised JJ Act, justifies the transfer of a case to the adult judicial system.\n2. The JJ Act, 2021, categorises an offence as a serious offence based on the maximum sentence it carries, rather than on the minimum sentence.",
      o: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      a: "B",
      e: "• **Conclusion 1 is invalid**: Transfer to adult courts applies to *heinous* offences (minimum punishment of 7 years), whereas activists specifically note that *serious* offences do not merit such transfer.\n• **Conclusion 2 is valid**: The 2021 amendment defines a serious offence by having *no minimum sentence* paired with a *maximum sentence of seven years or more*.\n\nThus, **2 only** is valid."
    },
    {
      n: 5,
      s: "Reading Comprehension",
      tp: "Reading Comprehension",
      mt: "Statutory Inference & Sentencing",
      d: "Easy",
      f: "Multi-statement (which correct)",
      t: "Read the following passage and answer the item that follows:\n\n\"The Juvenile Justice (Care and Protection of Children) Act, or the JJ Act, 2015 allows for the possibility for trying adolescents above 16 as adults if they are accused of committing a heinous offence. A heinous offence is one with a minimum punishment of seven years. Offences such as culpable homicide and causing death by negligence, which are common in drunken driving cases, are not heinous offences because they do not have a prescribed minimum punishment. The JJ Act, amended in 2021, now categorises an offence that has no minimum sentence, but has a maximum sentence of seven years or more as a serious offence which nonetheless, in the opinion of activists, does not merit the transfer of a case to the adult criminal justice system.\"\n\nWhich of the following statements is/are correct?\n\n1. If an offence has no minimum prescribed punishment, it cannot be considered heinous as per the JJ Act, 2015.\n2. As per the JJ Act, 2021, an offence for which there is a provision for a maximum sentence of seven years or more, but no minimum sentence, is to be considered a serious offence.",
      o: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      a: "C",
      e: "• **Statement 1 is correct**: The passage explicitly states that a heinous offence carries a minimum punishment of seven years, and offences lacking a prescribed minimum punishment are not heinous.\n• **Statement 2 is correct**: The 2021 amendment directly categorises offences with no minimum sentence and a maximum sentence of seven years or more as serious offences.\n\nTherefore, **Both 1 and 2** are correct."
    },
    {
      n: 7,
      s: "Reading Comprehension",
      tp: "Reading Comprehension",
      mt: "Clean Fuel Policy & Economics",
      d: "Medium",
      f: "Multi-statement (which correct)",
      t: "Read the following passage and answer the item that follows:\n\n\"The key source of the battle for clean skies and clear lungs is the fuel we burn—from household chulhas to the thermal power plants. In most cases, it is biomass or coal. The Supreme Court banned the use of pet coke—the dirtiest of such fuels. The Delhi Government banned the use of coal, which was later extended to the entire National Capital Region. It was also agreed that the thermal power plants would clean up or shut down. Action on this has been patchy to say the least. The lesson from the transition to CNG is that people need alternatives for a ban to be effective. When diesel buses were stopped, CNG supply had to be assured. It also had to be feasible in terms of cost. The Supreme Court agreed that fiscal measures were needed to keep clean fuel cheaper than dirty fuel. Now even as coal is banned, the price of natural gas makes industry uncompetitive.\"\n\nWhich of the following statements is/are correct?\n\n1. Thermal power stations in Delhi were required to summarily shut down.\n2. CNG supplies had to be assured once diesel vehicles were prohibited from plying.\n3. The Supreme Court banned the use of coal across the National Capital Region.",
      o: ["1 and 2", "3 only", "2 only", "2 and 3"],
      a: "C",
      e: "• **Statement 1 is incorrect**: Thermal power plants were told to \"clean up or shut down\", not summarily shut down.\n• **Statement 2 is correct**: The passage explicitly notes that \"when diesel buses were stopped, CNG supply had to be assured\".\n• **Statement 3 is incorrect**: The Delhi Government banned coal (later extended to NCR), whereas the Supreme Court banned *pet coke* and endorsed fiscal measures for clean fuel.\n\nThus, **2 only** is correct."
    },
    {
      n: 11,
      s: "Reading Comprehension",
      tp: "Reading Comprehension",
      mt: "AI & Workplace Transformation",
      d: "Medium",
      f: "Direct / single-answer",
      t: "Read the following passage and answer the item that follows:\n\n\"Previous waves of customer-service technology, including email and those pesky voice menus, stoked concerns of job losses, only for them to fail to materialise. AI could yet prove different. And if it does, its effects may be salutary. Human agents could be freed up to spend more time on creative and rewarding tasks, like using feedback to make products and services better—and thereby spend less time listening to irate customers!\"\n\nWhich one among the following statements most appropriately reflects the point of view of the given passage?",
      o: [
        "If AI were to take over customer service, there would be no work left for human subjects to do.",
        "Irritating voice menus and email achieve human redundancy to the extent that AI might.",
        "The value of human intervention in the workplace affected by AI might be enhanced through redirection towards more fulfilling tasks.",
        "Unlike previous waves in customer-service technology, AI has raised the alarm of worker replacement."
      ],
      a: "C",
      e: "The author argues that even if AI transforms customer service differently from email or voice menus, its outcome \"may be salutary\" because human agents can pivot from handling irate customers to more \"creative and rewarding tasks\" such as improving products via feedback.\n\n• **Options (a) and (b)** contradict the claim that human agents remain valuable and that earlier fears failed to materialise.\n• **Option (d)** is false because earlier waves also \"stoked concerns of job losses\"."
    },
    {
      n: 12,
      s: "Reading Comprehension",
      tp: "Reading Comprehension",
      mt: "Technology Adoption & Labour",
      d: "Medium",
      f: "Multi-statement (which correct)",
      t: "Read the following passage and answer the item that follows:\n\n\"Previous waves of customer-service technology, including email and those pesky voice menus, stoked concerns of job losses, only for them to fail to materialise. AI could yet prove different. And if it does, its effects may be salutary. Human agents could be freed up to spend more time on creative and rewarding tasks, like using feedback to make products and services better—and thereby spend less time listening to irate customers!\"\n\nWhich of the following conclusions, made on the basis of the given passage, is/are correct?\n\n1. The advent of new customer-service technology had invariably sparked fears about job losses.\n2. Often it is found that instead of job losses, alternative channels for employee engagement are discovered while certain tasks are replaced by technology.\n3. The advent of technology inevitably leads to stressful outcomes.",
      o: ["1 and 3", "2 only", "3 only", "1 and 2"],
      a: "D",
      e: "• **Conclusion 1 is supported**: Previous waves of technology consistently stoked fears of job losses.\n• **Conclusion 2 is supported**: Earlier fears failed to materialise, and even with AI, workers can be redirected to higher-value creative and rewarding roles.\n• **Conclusion 3 contradicts the text**: The passage highlights salutary effects that reduce exposure to irate customers.\n\nHence, **1 and 2** are correct."
    },
    {
      n: 18,
      s: "Quantitative Aptitude & Numeracy",
      tp: "Algebra",
      mt: "Monotonicity & Inequalities",
      d: "Hard",
      f: "Multi-statement (which correct)",
      t: "For 1/3 < x < y < 2, which of the following statements is/are always correct?\n\nI. x + 1/x < y + 1/y\nII. sqrt(1 + y^2) / y < sqrt(1 + x^2) / x",
      o: ["I only", "II only", "Both I and II", "Neither I nor II"],
      a: "B",
      e: "• **Statement I**: Consider f(t) = t + 1/t, which attains its minimum at t = 1. Take x = 1/2 and y = 3/2 (satisfying 1/3 < x < y < 2):\n  - x + 1/x = 0.5 + 2 = 2.5\n  - y + 1/y = 1.5 + 2/3 = 2.167\n  Here x + 1/x > y + 1/y, so Statement I is **not always true**.\n\n• **Statement II**: Simplify g(t) = sqrt(1 + t^2) / t = sqrt(1 + 1/t^2). Since t > 0, as t increases, 1/t^2 strictly decreases, making g(t) strictly decreasing on (0, infinity). Because x < y, we always get g(y) < g(x).\n\nTherefore, **II only** is always correct."
    },
    {
      n: 24,
      s: "Quantitative Aptitude & Numeracy",
      tp: "Number System",
      mt: "Unit Digit Cyclicity",
      d: "Easy",
      f: "Direct / single-answer",
      t: "The digit in the unit place of the number 6^129 × 7^307 is:",
      o: ["2", "4", "8", "6"],
      a: "C",
      e: "• **Unit digit of 6^129**: Every positive integer power of 6 ends in **6**.\n• **Unit digit of 7^307**: Powers of 7 have unit-digit cyclicity 4 -> (7, 9, 3, 1).\n  Divide exponent by 4: 307 = 4 × 76 + **3**, so 7^307 ends in the same digit as 7^3 = 343, which is **3**.\n\nMultiply the unit digits: 6 × 3 = 18, giving unit digit **8**."
    },
    {
      n: 29,
      s: "Quantitative Aptitude & Numeracy",
      tp: "Alligation & Mixtures",
      mt: "Alloy Ratio Blending",
      d: "Easy",
      f: "Direct / single-answer",
      t: "An alloy P contains 20% copper and 80% zinc by weight. Another alloy Q contains 60% copper and 40% zinc by weight. A third alloy R is to be prepared from P and Q so that it contains equal amount of copper and zinc. In what ratio should the amounts of P and Q be mixed in order to get R?",
      o: ["1 : 3", "3 : 1", "2 : 3", "3 : 2"],
      a: "A",
      e: "Equal amounts of copper and zinc in alloy R mean **50% copper**.\n\nApply the rule of alligation using copper percentages:\n• Copper in P = 20%\n• Copper in Q = 60%\n• Target mean = 50%\n\nRatio P : Q = (60 - 50) : (50 - 20) = 10 : 30 = **1 : 3**."
    },
    {
      n: 35,
      s: "Quantitative Aptitude & Numeracy",
      tp: "Linear Equations",
      mt: "Marking Scheme Equations",
      d: "Easy",
      f: "Direct / single-answer",
      t: "In an objective type question paper, 5 marks are awarded for a correct answer and 2 marks are deducted for a wrong answer. A student attempted all the questions and got a score of 69. Had he been awarded 4 marks for a correct answer and 1 mark deducted for a wrong answer, he would have scored 84. How many questions were there in the question paper?",
      o: ["99", "81", "84", "79"],
      a: "B",
      e: "Let C = correct answers and W = wrong answers (Total questions = C + W).\n\n1) 5C - 2W = 69\n2) 4C - W = 84  =>  W = 4C - 84\n\nSubstitute W into Equation (1):\n5C - 2(4C - 84) = 69\n-3C + 168 = 69  =>  3C = 99  =>  **C = 33**\n\nThen W = 4(33) - 84 = 132 - 84 = **48**.\n\nTotal questions = 33 + 48 = **81**."
    },
    {
      n: 42,
      s: "Quantitative Aptitude & Numeracy",
      tp: "Partnership & Profit",
      mt: "Capital-Time Profit Sharing",
      d: "Easy",
      f: "Direct / single-answer",
      t: "Three partners A, B and C entered into a business. A invested one-third of the capital for one-third duration. B invested one-fourth of the capital for one-fourth duration. C invested the remaining capital for the whole duration. Out of a profit of Rs. 17,000, how much profit will C get?",
      o: ["Rs. 12,000", "Rs. 10,000", "Rs. 12,500", "Rs. 10,750"],
      a: "A",
      e: "Profit share is proportional to Capital × Time:\n• **A**: (1/3) × (1/3) = **1/9**\n• **B**: (1/4) × (1/4) = **1/16**\n• **C**: (1 - 1/3 - 1/4) × 1 = (5/12) × 1 = **5/12**\n\nMultiply by LCM(9, 16, 12) = 144:\nRatio A : B : C = **16 : 9 : 60** (sum = 85 parts).\n\nC's share = (60 / 85) × 17,000 = 60 × 200 = **Rs. 12,000**."
    },
    {
      n: 47,
      s: "Quantitative Aptitude & Numeracy",
      tp: "Number System",
      mt: "HCF, LCM & Parity",
      d: "Medium",
      f: "Multi-statement (which correct)",
      t: "If the product of the HCF and LCM of two distinct numbers is the cube of one of the numbers, then which of the following statements is/are correct?\n\nStatement I: The difference of the numbers is an even number.\nStatement II: One of the numbers is a perfect square.",
      o: ["I only", "II only", "Both I and II", "Neither I nor II"],
      a: "C",
      e: "Let the two distinct positive integers be a and b. Using HCF(a, b) × LCM(a, b) = a × b:\na × b = a^3  =>  **b = a^2** (with a >= 2 since the numbers are distinct).\n\n• **Statement I**: |b - a| = a^2 - a = a(a - 1). As the product of two consecutive integers, a(a - 1) is always **even**. (**Correct**)\n• **Statement II**: b = a^2, so b is necessarily a **perfect square**. (**Correct**)\n\nTherefore, **Both I and II** are correct."
    },
    {
      n: 53,
      s: "Quantitative Aptitude & Numeracy",
      tp: "Number System",
      mt: "Divisibility by 11 & Remainders",
      d: "Medium",
      f: "Direct / single-answer",
      t: "If x and y are two digits and the number 4x5y790 is divisible by 11, then what is the remainder if x + y is divided by 11?",
      o: ["1", "3", "5", "7"],
      a: "D",
      e: "Apply the divisibility rule of 11 to **4 x 5 y 7 9 0**:\n• Sum of odd-positioned digits = 4 + 5 + 7 + 0 = **16**\n• Sum of even-positioned digits = x + y + 9\n\nDifference = 16 - (x + y + 9) = **7 - (x + y)** must be a multiple of 11.\n\nSince 0 <= x + y <= 18:\n• 7 - (x + y) = 0  =>  x + y = **7**\n• 7 - (x + y) = -11  =>  x + y = **18**\n\nIn both cases, dividing (x + y) by 11 leaves remainder **7**."
    },
    {
      n: 60,
      s: "Logical & Analytical Reasoning",
      tp: "Syllogism",
      mt: "Transitive Categorical Logic",
      d: "Easy",
      f: "Multi-statement (which correct)",
      t: "Consider the following statements:\n• Every red is blue.\n• Every blue is green.\n• Every green is yellow.\n\nWhich of the following statements denoted by P, Q and R are correct?\nP. Every blue is yellow.\nQ. Every red is green.\nR. Every red is yellow.",
      o: ["P and Q only", "Q and R only", "P and R only", "P, Q and R"],
      a: "D",
      e: "Translate the statements into nested subset inclusions:\nRed subseteq Blue subseteq Green subseteq Yellow.\n\n• **P (Every blue is yellow)**: Blue subseteq Green subseteq Yellow -> **Correct**.\n• **Q (Every red is green)**: Red subseteq Blue subseteq Green -> **Correct**.\n• **R (Every red is yellow)**: Red subseteq Blue subseteq Green subseteq Yellow -> **Correct**.\n\nAll three statements **P, Q and R** hold."
    },
    {
      n: 66,
      s: "Logical & Analytical Reasoning",
      tp: "Circular Seating",
      mt: "Directional Adjacency Arrangement",
      d: "Medium",
      f: "Direct / single-answer",
      t: "Eight persons P, Q, R, S, T, U, V and W sit around a round table in eight different seats placed with equal distance between any two consecutive seats. Both P and R are adjacent to Q. Both T and R are adjacent to S. Both U and W are adjacent to V. S and W are on opposite chairs. If while going in the clockwise direction around the table from P, one meets R before T, then how many persons shall Q cross while moving in the clockwise direction around the table before meeting W?",
      o: ["5", "4", "2", "1"],
      a: "A",
      e: "Build the adjacent blocks:\n• P and R sit next to Q; T and R sit next to S -> chain **P - Q - R - S - T**.\n• Going clockwise from P meets R before T, fixing the clockwise order:\n  1: P, 2: Q, 3: R, 4: S, 5: T.\n• **S (seat 4)** and **W** are opposite, placing **W at seat 8**.\n• V sits between U and W, filling **U at seat 6** and **V at seat 7**.\n\nClockwise from Q (seat 2) to W (seat 8) crosses **R, S, T, U, and V** — **5 persons**."
    },
    {
      n: 72,
      s: "Logical & Analytical Reasoning",
      tp: "Analytical Puzzles",
      mt: "Balance Scale Weighing Logic",
      d: "Easy",
      f: "Direct / single-answer",
      t: "Seven cubes are identical in shape. Out of these, the weight of each of the six cubes is equal and the weight of the remaining cube is less than the weight of any other cube. A balance is used to identify the lightest cube. What is the minimum number of attempts required to distinguish the odd cube with certainty?",
      o: ["2", "3", "4", "1"],
      a: "A",
      e: "• **Attempt 1**: Weigh **3 cubes vs 3 cubes**, keeping **1 cube aside**.\n  - If the two pans balance, the 1 cube left aside is the lightest.\n  - Otherwise, the lightest cube lies in the lighter pan of 3 cubes.\n• **Attempt 2**: From the suspect group of 3 cubes, weigh **1 vs 1**, keeping **1 aside**.\n  - If they balance, the cube aside is lightest; otherwise the lighter pan reveals it.\n\nThus, **2** weighings suffice with certainty."
    },
    {
      n: 78,
      s: "Data Interpretation",
      tp: "Weighted Averages",
      mt: "Recruitment Score Cutoff Table",
      d: "Easy",
      f: "Direct / single-answer",
      t: "In a recruitment process, the selection of candidates is based on their performance in three components. The weightages of the components 1, 2 and 3 are 0.2, 0.3 and 0.5, respectively. Use the data given below and find the cutoff score if exactly three candidates are to be selected:\n\nCandidate\tComponent 1\tComponent 2\tComponent 3\n1\t5\t4\t6\n2\t4\t6\t5\n3\t3\t2\t8\n4\t9\t4\t3\n5\t8\t8\t2",
      o: ["5.1", "5.2", "5.3", "5.4"],
      a: "A",
      e: "Compute Weighted Score = 0.2(C1) + 0.3(C2) + 0.5(C3):\n• **Candidate 1**: 5(0.2) + 4(0.3) + 6(0.5) = 1.0 + 1.2 + 3.0 = **5.2**\n• **Candidate 2**: 4(0.2) + 6(0.3) + 5(0.5) = 0.8 + 1.8 + 2.5 = **5.1**\n• **Candidate 3**: 3(0.2) + 2(0.3) + 8(0.5) = 0.6 + 0.6 + 4.0 = **5.2**\n• **Candidate 4**: 9(0.2) + 4(0.3) + 3(0.5) = 1.8 + 1.2 + 1.5 = **4.5**\n• **Candidate 5**: 8(0.2) + 8(0.3) + 2(0.5) = 1.6 + 2.4 + 1.0 = **5.0**\n\nDescending scores: 5.2, 5.2, **5.1**, 5.0, 4.5. Selecting the top 3 gives cutoff **5.1**."
    }
  ],
  "2025": [
    {
      n: 1,
      s: "Reading Comprehension",
      tp: "Reading Comprehension",
      mt: "Critical Message & Ecology",
      d: "Medium",
      f: "Direct / single-answer",
      t: "Read the following passage and answer the item that follows:\n\n\"Maintaining an ecosystem just to conserve biodiversity will affect its commercial potential as well as the livelihoods dependent on the ecosystem. There is also a conflict between using an ecosystem only for livelihoods, for commercial exploitation, or strictly for conservation. Deforestation caused due to commercial exploitation will lead to indirect harm like floods, siltation problems and microclimatic instability, apart from adversely affecting livelihoods dependent on forests. These conflicts are particularly acute in developing countries where the dependence of people on the ecosystem is significant, and commercial exploitation has the potential to boost national income.\"\n\nWhich one of the following statements best reflects the critical message conveyed by the author of the passage?",
      o: [
        "Conservation of biodiversity is not an issue to be worried about when some people depend on ecosystems for their livelihoods.",
        "Commercial exploitation of forests goes against the fundamental rights of the people dependent on forests for food and shelter.",
        "Sustenance of livelihood and degradation of ecosystem while being together exacerbate one another, leading to conflicts and imbalance.",
        "Commercial exploitation of ecosystems should be completely stopped."
      ],
      a: "C",
      e: "The passage highlights the structural tension in developing nations between strict biodiversity conservation, livelihood dependence, and commercial exploitation—showing that pursuing commercial gain degrades ecosystems (causing floods, siltation, and microclimatic instability), which simultaneously harms dependent livelihoods and intensifies conflicts.\n\n• **Option (a)** contradicts the passage, which treats ecological trade-offs seriously.\n• **Option (b)** introduces \"fundamental rights\", which is outside the text.\n• **Option (d)** is an extreme prescription never advocated by the author."
    },
    {
      n: 2,
      s: "Reading Comprehension",
      tp: "Reading Comprehension",
      mt: "Crux & Socio-Economic Inference",
      d: "Medium",
      f: "Direct / single-answer",
      t: "Read the following passage and answer the item that follows:\n\n\"Trust stands commonly defined as being vulnerable to others. Entrepreneurship implies trust in others and willingness to expose oneself to betrayal. Trust in expert systems is the essence of globalizing behaviour; trust itself emerges as a super-commodity in the social market and defines the characteristics of goods and services in a global market. Trusting conduct also means holding others in good esteem, and an optimism that they are, or will be, competent in certain respects.\"\n\nWhich one of the following statements best reflects the crux of the passage?",
      o: [
        "Trustworthiness cannot be expected in entrepreneurship.",
        "Trustworthy people are the most vulnerable people.",
        "No economic activity is possible without being exposed to betrayal.",
        "Trust is important though it entails risk."
      ],
      a: "D",
      e: "The author defines trust as vulnerability and notes that entrepreneurship entails \"willingness to expose oneself to betrayal\", while still showing that trust acts as a \"super-commodity\" essential to globalizing markets and social cooperation.\n\n• **Option (a)** contradicts the passage, which states entrepreneurship implies trust.\n• **Option (b)** distorts \"being vulnerable to others\" into \"most vulnerable people\".\n• **Option (c)** uses an unsupported absolute (\"No economic activity is possible\")."
    },
    {
      n: 5,
      s: "Quantitative Aptitude & Numeracy",
      tp: "Number System",
      mt: "Factors & Divisors",
      d: "Hard",
      f: "Count-based (how many)",
      t: "A natural number N is such that it can be expressed as N = p + q + r, where p, q and r are distinct factors of N. How many numbers below 50 have this property?",
      o: ["6", "7", "8", "9"],
      a: "C",
      e: "If p, q, and r are distinct factors of N summing to N, then p/N + q/N + r/N = 1, where each ratio is a distinct unit fraction 1/a, 1/b, 1/c summing to 1.\n\nThe only triplet of distinct unit fractions summing to 1 is **1/2 + 1/3 + 1/6 = 1** (so p = N/2, q = N/3, r = N/6).\n\nFor all three to be integers, N must be divisible by LCM(2, 3, 6) = **6**.\n\nMultiples of 6 below 50 are: **6, 12, 18, 24, 30, 36, 42, 48** — a total of **8** numbers."
    },
    {
      n: 7,
      s: "Quantitative Aptitude & Numeracy",
      tp: "Number System",
      mt: "Remainders & Modular Arithmetic",
      d: "Medium",
      f: "Direct / single-answer",
      t: "What is the remainder when 9^3 + 9^4 + 9^5 + 9^6 + ... + 9^100 is divided by 6?",
      o: ["0", "1", "2", "3"],
      a: "A",
      e: "For every positive integer k >= 1, 9^k leaves a remainder of **3** when divided by 6 (since 9 = 6 + 3, 81 = 6 × 13 + 3, and 3 × 9 = 27 = 6 × 4 + 3).\n\nTotal number of terms from k = 3 to k = 100 is: 100 - 3 + 1 = **98 terms**.\n\nSum of remainders = 98 × 3 = **294**.\n\nSince 294 / 6 = 49 with zero remainder, the remainder is **0**."
    },
    {
      n: 40,
      s: "Quantitative Aptitude & Numeracy",
      tp: "Number System",
      mt: "Square Roots & Digit Counting",
      d: "Easy",
      f: "Direct / single-answer",
      t: "If N^2 = 12345678987654321, then how many digits does the number N have?",
      o: ["8", "9", "10", "16"],
      a: "B",
      e: "Pair the digits of 12345678987654321 from right to left:\n1 | 23 | 45 | 67 | 89 | 87 | 65 | 43 | 21\n\nThere are **9 pairs/groups**, so N has **9 digits**.\n\nEquivalently, recall the repunit identity: (111,111,111)^2 = 12345678987654321, which has 9 ones."
    }
  ],
  "2024": [
    {
      n: 5,
      s: "Quantitative Aptitude & Numeracy",
      tp: "Number System",
      mt: "Prime Numbers & Unit Digits",
      d: "Medium",
      f: "Multi-statement (which correct)",
      t: "Consider the following statements in respect of the sum S = x + y + z, where x, y and z are distinct prime numbers each less than 10:\n\n1. The unit digit of S can be 0.\n2. The unit digit of S can be 9.\n3. The unit digit of S can be 5.\n\nWhich of the statements given above are correct?",
      o: ["1 and 2 only", "2 and 3 only", "1 and 3 only", "1, 2 and 3"],
      a: "C",
      e: "The prime numbers strictly less than 10 are **{2, 3, 5, 7}**.\n\nPossible sums of 3 distinct primes from this set:\n• 2 + 3 + 5 = **10** (unit digit **0** -> Statement 1 is correct)\n• 2 + 3 + 7 = 12\n• 2 + 5 + 7 = 14\n• 3 + 5 + 7 = **15** (unit digit **5** -> Statement 3 is correct)\n\nNo combination yields a unit digit of 9 (Statement 2 is incorrect)."
    },
    {
      n: 6,
      s: "Quantitative Aptitude & Numeracy",
      tp: "Number System",
      mt: "HCF, Factors & Remainders",
      d: "Medium",
      f: "Direct / single-answer",
      t: "421 and 427, when divided by the same number, leave the same remainder 1. How many numbers can be used as the divisor in order to get the same remainder 1?",
      o: ["1", "2", "3", "4"],
      a: "C",
      e: "If a divisor d divides 421 and 427 leaving remainder 1, then d must divide:\n• 421 - 1 = 420\n• 427 - 1 = 426\n\nSo d must be a common factor of 420 and 426, and must satisfy d > 1 (since remainder is 1).\n\nGCD(420, 426) = 6, whose factors are 1, 2, 3, and 6.\n\nExcluding 1, the valid divisors are **2, 3, and 6** (**3 numbers**)."
    },
    {
      n: 7,
      s: "Quantitative Aptitude & Numeracy",
      tp: "Number System",
      mt: "Trailing Zeroes & Prime Powers",
      d: "Hard",
      f: "Direct / single-answer",
      t: "How many consecutive zeros are there at the end of the integer obtained in the product 1^2 × 2^4 × 3^6 × 4^8 × ... × 25^50?",
      o: ["50", "55", "100", "200"],
      a: "D",
      e: "Each term has the form n^(2n) for n = 1 to 25. Trailing zeroes are governed by factors of 5 (since factors of 2 far exceed factors of 5).\n\nMultiples of 5 from 1 to 25 contribute:\n• 5^10 -> **10** fives\n• 10^20 -> **20** fives\n• 15^30 -> **30** fives\n• 20^40 -> **40** fives\n• 25^50 = (5^2)^50 = 5^100 -> **100** fives\n\nTotal factors of 5 = 10 + 20 + 30 + 40 + 100 = **200** consecutive zeroes."
    },
    {
      n: 9,
      s: "Quantitative Aptitude & Numeracy",
      tp: "Data Sufficiency",
      mt: "Natural Numbers & Inequalities",
      d: "Hard",
      f: "Assertion-reason (Statement I/II/III)",
      t: "A Question is given followed by two Statements I and II. Consider the Question and the Statements.\n\nQuestion: What are the values of m and n, where m and n are natural numbers?\nStatement-I: m + n > mn and m > n.\nStatement-II: The product of m and n is 24.",
      o: [
        "The Question can be answered by using one of the Statements alone, but cannot be answered using the other Statement alone.",
        "The Question can be answered by using either Statement alone.",
        "The Question can be answered by using both the Statements together, but cannot be answered using either Statement alone.",
        "The Question cannot be answered even by using both the Statements together."
      ],
      a: "C",
      e: "• **Statement-I alone**: m + n > mn implies (m - 1)(n - 1) < 1. Since m and n are natural numbers with m > n, we must have n = 1, while m can be any integer >= 2. Not sufficient alone.\n• **Statement-II alone**: mn = 24 allows pairs (24, 1), (12, 2), (8, 3), (6, 4). Not sufficient alone.\n• **Combined**: n = 1 and mn = 24 uniquely yield **m = 24, n = 1**.\n\nBoth statements together are necessary and sufficient."
    },
    {
      n: 11,
      s: "Quantitative Aptitude & Numeracy",
      tp: "Data Sufficiency",
      mt: "Ratios & Distribution",
      d: "Medium",
      f: "Assertion-reason (Statement I/II/III)",
      t: "A Question is given followed by two Statements I and II. Consider the Question and the Statements.\n\nQuestion: A certain amount was distributed among X, Y and Z. Who received the least amount?\nStatement-I: X received 4/5 of what Y and Z together received.\nStatement-II: Y received 2/7 of what X and Z together received.",
      o: [
        "The Question can be answered by using one of the Statements alone, but cannot be answered using the other Statement alone.",
        "The Question can be answered by using either Statement alone.",
        "The Question can be answered by using both the Statements together, but cannot be answered using either Statement alone.",
        "The Question cannot be answered even by using both the Statements together."
      ],
      a: "C",
      e: "Let total amount be T = X + Y + Z.\n• **Statement-I**: X = (4/5)(Y + Z) => X = **4/9 T** (leaves 5/9 T for Y + Z; insufficient alone).\n• **Statement-II**: Y = (2/7)(X + Z) => Y = **2/9 T** (leaves 7/9 T for X + Z; insufficient alone).\n• **Combined**: Z = T - (4/9 T + 2/9 T) = **3/9 T**. Comparing 4/9 T, 2/9 T, and 3/9 T shows **Y** received the least amount."
    },
    {
      n: 14,
      s: "Quantitative Aptitude & Numeracy",
      tp: "Data Sufficiency",
      mt: "Prices & Linear Inequalities",
      d: "Easy",
      f: "Assertion-reason (Statement I/II/III)",
      t: "A Question is given followed by two Statements I and II. Consider the Question and the Statements.\n\nA person buys three articles p, q and r for Rs. 50. The price of the article q is Rs. 16, which is the least.\nQuestion: What is the price of the article p?\nStatement-I: The cost of p is not more than that of r.\nStatement-II: The cost of r is not more than that of p.",
      o: [
        "The Question can be answered by using one of the Statements alone, but cannot be answered using the other Statement alone.",
        "The Question can be answered by using either Statement alone.",
        "The Question can be answered by using both the Statements together, but cannot be answered using either Statement alone.",
        "The Question cannot be answered even by using both the Statements together."
      ],
      a: "C",
      e: "Given p + q + r = 50 and q = 16 (least), so p + r = 34 with p, r >= 16.\n• **Statement-I alone**: p <= r allows (16, 18) or (17, 17). Insufficient.\n• **Statement-II alone**: r <= p allows (18, 16) or (17, 17). Insufficient.\n• **Combined**: p <= r and r <= p force **p = r**, giving **p = 17** uniquely."
    },
    {
      n: 21,
      s: "Logical & Analytical Reasoning",
      tp: "Data Sufficiency",
      mt: "Speed, Data Size & Units",
      d: "Easy",
      f: "Assertion-reason (Statement I/II/III)",
      t: "A Question is given followed by two Statements I and II. Consider the Question and the Statements.\n\nQuestion: What is the time required to download the software?\nStatement-I: The size of the software is 12 megabytes.\nStatement-II: The transfer rate is 2.4 kilobytes per second.",
      o: [
        "The Question can be answered by using one of the Statements alone, but cannot be answered using the other Statement alone.",
        "The Question can be answered by using either Statement alone.",
        "The Question can be answered by using both the Statements together, but cannot be answered using either Statement alone.",
        "The Question cannot be answered even by using both the Statements together."
      ],
      a: "C",
      e: "Time required = (File size) / (Transfer rate).\n• **Statement-I** gives only the size (12 MB).\n• **Statement-II** gives only the speed (2.4 KB/s).\n\nBoth statements together are necessary and sufficient to compute the download time."
    }
  ],
  "2023": [
    {
      n: 1,
      s: "Reading Comprehension",
      tp: "Reading Comprehension",
      mt: "Assumptions & Municipal Governance",
      d: "Medium",
      f: "Multi-statement (which correct)",
      t: "Read the following passage and answer the item that follows:\n\n\"In India, the segregation of municipal waste at source is rare. Recycling is mostly with the informal sector. More than three-fourths of the municipal budget goes into collection and transportation, which leaves very little for processing/resource recovery and disposal. Where does waste-to-energy fit into all this? Ideally it fits in the chain after segregation (between wet waste and the rest), collection, recycling, and before getting to the landfill. Which technology is most appropriate in converting waste to energy depends on what is in the waste (that is biodegradable versus non-biodegradable component) and its calorific value. The biodegradable component of India's municipal solid waste is a little over 50 per cent, and biomethanation offers a major solution for processing this.\"\n\nBased on the above passage, the following assumptions have been made:\n1. Collection, processing and segregation of municipal waste should be with government agencies.\n2. Resource recovery and recycling require technological inputs that can be best handled by private sector enterprises.\n\nWhich of the assumptions given above is/are correct?",
      o: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      a: "D",
      e: "• **Assumption 1 is invalid**: While municipal budgets are discussed, the author never assumes or argues that collection, processing, and segregation should belong exclusively to government agencies.\n• **Assumption 2 is invalid**: The passage mentions the informal sector in recycling and technology choice (such as biomethanation), but makes no reference to private sector enterprises handling resource recovery best.\n\nTherefore, **Neither 1 nor 2** follows from the passage."
    },
    {
      n: 4,
      s: "Quantitative Aptitude & Numeracy",
      tp: "Number System",
      mt: "Cryptarithmetic & Digits",
      d: "Hard",
      f: "Direct / single-answer",
      t: "A 3-digit number ABC, on multiplication with D gives 37DD where A, B, C and D are different non-zero digits. What is the value of A + B + C?",
      o: [
        "18",
        "16",
        "15",
        "Cannot be determined due to insufficient data"
      ],
      a: "A",
      e: "Rewrite the equation:\nABC × D = 3700 + 11D\n=> ABC = 3700/D + 11\n\nFor ABC to be a 3-digit integer, single-digit D must divide 3700 (37 × 100), so D can only be 4 or 5:\n• If D = 5: ABC = 740 + 11 = 751 -> B = 5 = D (invalid since digits are distinct).\n• If D = 4: ABC = 925 + 11 = **936** -> A = 9, B = 3, C = 6, D = 4 (all distinct and non-zero).\n\nCheck: 936 × 4 = 3744. Hence A + B + C = 9 + 3 + 6 = **18**."
    },
    {
      n: 5,
      s: "Quantitative Aptitude & Numeracy",
      tp: "Permutation & Combination",
      mt: "Digit Permutations & Sums",
      d: "Medium",
      f: "Direct / single-answer",
      t: "What is the sum of all 4-digit numbers less than 2000 formed by the digits 1, 2, 3 and 4, where none of the digits is repeated?",
      o: ["7998", "8028", "8878", "9238"],
      a: "A",
      e: "For a 4-digit number from {1, 2, 3, 4} without repetition to be less than 2000, the thousands digit must be **1**.\n\nThe remaining digits {2, 3, 4} can fill the other 3 places in 3! = 6 ways:\n1234 + 1243 + 1324 + 1342 + 1423 + 1432 = **7998**."
    },
    {
      n: 8,
      s: "Quantitative Aptitude & Numeracy",
      tp: "Number System",
      mt: "Optimization & Digit Properties",
      d: "Easy",
      f: "Direct / single-answer",
      t: "If p, q, r and s are distinct single-digit positive numbers, then what is the greatest value of (p + q)(r + s)?",
      o: ["230", "225", "224", "221"],
      a: "B",
      e: "The four largest distinct single-digit positive numbers are **9, 8, 7, 6**, whose total sum is 30.\n\nTo maximize the product (p + q)(r + s) for a fixed sum (p + q) + (r + s) = 30, make the two factors as equal as possible:\n• (9 + 6) = 15\n• (8 + 7) = 15\n\nMaximum product = 15 × 15 = **225**."
    },
    {
      n: 10,
      s: "Quantitative Aptitude & Numeracy",
      tp: "Number System",
      mt: "Unit Digit Cyclicity",
      d: "Easy",
      f: "Direct / single-answer",
      t: "What is the unit digit in the expansion of (57242)^(9 × 7 × 5 × 3 × 1)?",
      o: ["2", "4", "6", "8"],
      a: "A",
      e: "The unit digit of the base is **2**, whose powers repeat with cyclicity 4: (2, 4, 8, 6).\n\nExponent = 9 × 7 × 5 × 3 × 1 = **945**.\n\nDividing 945 by 4 gives remainder **1** (945 = 4 × 236 + 1).\n\nThus, the unit digit is 2^1 = **2**."
    },
    {
      n: 12,
      s: "Quantitative Aptitude & Numeracy",
      tp: "Number System",
      mt: "Divisibility & Remainders",
      d: "Easy",
      f: "Direct / single-answer",
      t: "What is the remainder when 85 × 87 × 89 × 91 × 95 × 96 is divided by 100?",
      o: ["0", "1", "2", "4"],
      a: "A",
      e: "Factorize the divisor: 100 = 25 × 4 = 5 × 5 × 4.\n\nIn the numerator:\n• 85 = 5 × 17 (one 5)\n• 95 = 5 × 19 (second 5)\n• 96 = 4 × 24 (one 4)\n\nSince 5 × 5 × 4 = 100 divides the product completely, the remainder is **0**."
    },
    {
      n: 14,
      s: "Quantitative Aptitude & Numeracy",
      tp: "Number System",
      mt: "Remainders & Cyclicity",
      d: "Easy",
      f: "Direct / single-answer",
      t: "What is the remainder if 2^192 is divided by 6?",
      o: ["0", "1", "2", "4"],
      a: "D",
      e: "Check powers of 2 modulo 6:\n• 2^1 = 2 == 2 (mod 6)\n• 2^2 = 4 == 4 (mod 6)\n• 2^3 = 8 == 2 (mod 6)\n• 2^4 = 16 == 4 (mod 6)\n\nOdd powers leave remainder 2; even powers leave remainder 4.\n\nSince 192 is even, the remainder is **4**."
    },
    {
      n: 15,
      s: "Quantitative Aptitude & Numeracy",
      tp: "Data Sufficiency",
      mt: "Digits & Divisibility",
      d: "Medium",
      f: "Assertion-reason (Statement I/II/III)",
      t: "Consider a 3-digit number.\n\nQuestion: What is the number?\nStatement-1: The sum of the digits of the number is equal to the product of the digits.\nStatement-2: The number is divisible by the sum of the digits of the number.",
      o: [
        "The Question can be answered by using one of the Statements alone, but cannot be answered using the other Statement alone.",
        "The Question can be answered by using either Statement alone.",
        "The Question can be answered by using both the Statements together, but cannot be answered using either Statement alone.",
        "The Question cannot be answered even by using both the Statements together."
      ],
      a: "D",
      e: "For digits {1, 2, 3}, sum = 1 + 2 + 3 = 6 and product = 1 × 2 × 3 = 6.\n\nNotice that **132**, **312**, **123**? Wait: 1 + 3 + 2 = 6, so ANY permutation of {1, 2, 3} is divisible by 3, and any even permutation (**132, 312**) is divisible by **6**!\n\nBecause both **132** and **312** satisfy Statement-1 and Statement-2, a unique 3-digit number cannot be determined even together."
    },
    {
      n: 19,
      s: "Quantitative Aptitude & Numeracy",
      tp: "Permutation & Combination",
      mt: "Constrained Digit Arrangements",
      d: "Medium",
      f: "Direct / single-answer",
      t: "How many distinct 8-digit numbers can be formed by rearranging the digits of the number 11223344 such that odd digits occupy odd positions and even digits occupy even positions?",
      o: ["12", "18", "36", "72"],
      a: "C",
      e: "There are 4 odd positions (1st, 3rd, 5th, 7th) and 4 even positions (2nd, 4th, 6th, 8th).\n\n• Odd digits {1, 1, 3, 3} arrange in the 4 odd positions in 4! / (2! × 2!) = **6** ways.\n• Even digits {2, 2, 4, 4} arrange in the 4 even positions in 4! / (2! × 2!) = **6** ways.\n\nTotal distinct 8-digit numbers = 6 × 6 = **36**."
    },
    {
      n: 20,
      s: "Logical & Analytical Reasoning",
      tp: "Pigeonhole Principle",
      mt: "Worst-Case Selection",
      d: "Hard",
      f: "Multi-statement (which correct)",
      t: "A box contains 14 black balls, 20 blue balls, 26 green balls, 28 yellow balls, 38 red balls and 54 white balls. Consider the following statements:\n\n1. The smallest number n such that any n balls drawn from the box randomly must contain one full group of at least one colour is 175.\n2. The smallest number m such that any m balls drawn from the box randomly must contain at least one ball of each colour is 167.\n\nWhich of the above statements is/are correct?",
      o: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      a: "C",
      e: "• **Statement 1**: To delay completing any single full colour group as long as possible, draw one fewer than the total of every colour: (13 + 19 + 25 + 27 + 37 + 53) = 174. The **175th** ball guarantees at least one full group. (Correct)\n\n• **Statement 2**: To avoid getting all 6 colours as long as possible, draw all balls of the 5 largest colour groups while skipping the smallest (14 black balls): 54 + 38 + 28 + 26 + 20 = 166. The **167th** ball must be black, guaranteeing all colours. (Correct)"
    }
  ],
  "2022": [
    {
      n: 6,
      s: "Logical & Analytical Reasoning",
      tp: "Direction Sense",
      mt: "Relative Displacement",
      d: "Easy",
      f: "Direct / single-answer",
      t: "Two friends X and Y start running and they run together for 50 m in the same direction and reach a point. X turns right and runs 60 m, while Y turns left and runs 40 m. Then X turns left and runs 50 m and stops, while Y turns right and runs 50 m and then stops. How far are the two friends from each other now?",
      o: ["100 m", "90 m", "60 m", "50 m"],
      a: "A",
      e: "Suppose both start moving North for 50 m.\n• X turns right (East) for 60 m, then left (North) for 50 m -> position (60, 100).\n• Y turns left (West) for 40 m, then right (North) for 50 m -> position (-40, 100).\n\nBoth end up at y = 100 m, separated horizontally by 60 - (-40) = **100 m**."
    },
    {
      n: 12,
      s: "Logical & Analytical Reasoning",
      tp: "Ranking & Order",
      mt: "Overlapping Queue Positions",
      d: "Medium",
      f: "Direct / single-answer",
      t: "Three persons A, B and C are standing in a queue not necessarily in the same order. There are 4 persons between A and B, and 7 persons between B and C. If there are 11 persons ahead of C and 13 behind A, what could be the minimum number of persons in the queue?",
      o: ["22", "28", "32", "38"],
      a: "A",
      e: "To minimize the total queue length, maximize overlap between the conditions:\n• Place C ahead of B and B ahead of A (or overlap A, B, C around the middle): wait — if C is ahead of A, with 11 ahead of C (so C is at position 12 from front) and 13 behind A, let's check order from front to back: _ _ _ ... C ... B ... A ... _\n• Wait: if C is at 12, and 7 are between C and B, B could be at 12 - 8 = **4** (ahead of C)! Let's verify:\n  - 4th: B\n  - 5..11: 7 persons (including A? Check: 4 persons between B and A -> A is at 4 + 5 = **9th**, still ahead of C!)\n  - Let's count! B at 4, A at 9 (4 persons at 5,6,7,8 between A & B), C at 12 (7 persons at 5..11 between B & C), 11 ahead of C (positions 1..11 -> valid!), 13 behind A (positions 10..22 -> total = 9 + 13 = **22 persons**!).\n\nEvery condition holds with **22** persons!"
    },
    {
      n: 18,
      s: "Quantitative Aptitude & Numeracy",
      tp: "Linear Equations",
      mt: "Currency Denominations",
      d: "Medium",
      f: "Multi-statement (which correct)",
      t: "A bill for Rs. 1,840 is paid in the denominations of Rs. 50, Rs. 20 and Rs. 10 notes. 50 notes in all are used. Consider the following statements:\n\n1. 25 notes of Rs. 50 are used and the remaining are in the denominations of Rs. 20 and Rs. 10.\n2. 35 notes of Rs. 20 are used and the remaining are in the denominations of Rs. 50 and Rs. 10.\n3. 20 notes of Rs. 10 are used and the remaining are in the denominations of Rs. 50 and Rs. 20.\n\nWhich of the above statements are not correct?",
      o: ["1 and 2 only", "2 and 3 only", "1 and 3 only", "1, 2 and 3"],
      a: "D",
      e: "Let x, y, z be counts of Rs. 50, Rs. 20, Rs. 10 notes with x + y + z = 50 and 50x + 20y + 10z = 1840 (5x + 2y + z = 184).\n• **Test 1 (x = 25)**: 25×50 = 1250; remaining 25 notes total 590, max possible = 25×20 = 500 < 590. (False)\n• **Test 2 (y = 35)**: 35×20 = 700; remaining 15 notes must sum to 1140, max possible = 15×50 = 750 < 1140. (False)\n• **Test 3 (z = 20)**: 20×10 = 200; remaining 30 notes must sum to 1640, max possible = 30×50 = 1500 < 1640. (False)\n\nAll three statements are incorrect."
    },
    {
      n: 24,
      s: "Quantitative Aptitude & Numeracy",
      tp: "Permutation & Combination",
      mt: "Gap & Block Arrangements",
      d: "Easy",
      f: "Direct / single-answer",
      t: "The letters A, B, C, D and E are arranged in such a way that there are exactly two letters between A and E. How many such arrangements are possible?",
      o: ["12", "18", "24", "36"],
      a: "C",
      e: "Treat (A _ _ E) or (E _ _ A) as a 4-letter block:\n• Order of A and E = **2** ways.\n• Choose and arrange 2 of {B, C, D} inside the gap = 3P2 = **6** ways.\n• Arrange the 4-letter block and the remaining 1 letter = 2! = **2** ways.\n\nTotal arrangements = 2 × 6 × 2 = **24**."
    },
    {
      n: 30,
      s: "Quantitative Aptitude & Numeracy",
      tp: "Basic Numeracy",
      mt: "Time Unit Conversion",
      d: "Easy",
      f: "Direct / single-answer",
      t: "How many seconds in total are there in x weeks, x days, x hours, x minutes and x seconds?",
      o: ["11580x", "11581x", "694860x", "694861x"],
      a: "D",
      e: "Convert each component to seconds:\n• x weeks = 7 × 86,400x = 604,800x\n• x days = 24 × 3,600x = 86,400x\n• x hours = 3,600x\n• x minutes = 60x\n• x seconds = 1x\n\nSum = 604,800x + 86,400x + 3,600x + 60x + x = **694,861x**."
    }
  ],
  "2021": [
    {
      n: 10,
      s: "Quantitative Aptitude & Numeracy",
      tp: "Number System",
      mt: "Repunits & Divisibility",
      d: "Easy",
      f: "Direct / single-answer",
      t: "When a certain number is multiplied by 7, the product entirely comprises ones only (1111...). What is the smallest such number?",
      o: ["15713", "15723", "15783", "15873"],
      a: "D",
      e: "Divide repunits 1, 11, 111, 1111, ... by 7 until there is no remainder:\n111111 / 7 = **15873** (since 15873 × 7 = 111111)."
    },
    {
      n: 15,
      s: "Quantitative Aptitude & Numeracy",
      tp: "Number System",
      mt: "Digit Sum Enumeration",
      d: "Easy",
      f: "Direct / single-answer",
      t: "Integers are listed from 700 to 1000. In how many integers is the sum of the digits 10?",
      o: ["6", "7", "8", "9"],
      a: "D",
      e: "Count 3-digit numbers by hundreds digit:\n• **7xx** (remaining sum = 3): 703, 712, 721, 730 -> **4**\n• **8xx** (remaining sum = 2): 802, 811, 820 -> **3**\n• **9xx** (remaining sum = 1): 901, 910 -> **2**\n\nTotal = 4 + 3 + 2 = **9**."
    },
    {
      n: 22,
      s: "Quantitative Aptitude & Numeracy",
      tp: "Algebra",
      mt: "Linear Equations",
      d: "Easy",
      f: "Direct / single-answer",
      t: "Jay and Vijay spent an equal amount of money to buy some pens and special pencils of the same quality from the same store. If Jay bought 3 pens and 5 pencils, and Vijay bought 2 pens and 7 pencils, then which one of the following is correct?",
      o: [
        "A pencil costs more than a pen.",
        "The price of a pencil is equal to that of a pen.",
        "The price of a pen is two times the price of a pencil.",
        "The price of a pen is three times the price of a pencil."
      ],
      a: "C",
      e: "Let pen = x and pencil = y:\n3x + 5y = 2x + 7y\n=> **x = 2y**\n\nThus, a pen costs twice as much as a pencil."
    },
    {
      n: 28,
      s: "Quantitative Aptitude & Numeracy",
      tp: "Averages",
      mt: "Bounded Range Shifts",
      d: "Medium",
      f: "Multi-statement (which correct)",
      t: "There are two Classes A and B having 25 and 30 students respectively. In Class-A the highest score is 21 and lowest score is 17. In Class-B the highest score is 30 and lowest score is 22. Four students are shifted from Class-A to Class-B.\n\nConsider the following statements:\n1. The average score of Class-B will definitely decrease.\n2. The average score of Class-A will definitely increase.\n\nWhich of the above statements is/are correct?",
      o: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
      a: "A",
      e: "• **Statement 1**: Every student in Class A has score <= 21, while every student in Class B has score >= 22. Adding any 4 students with scores <= 21 to Class B lowers Class B's average. (**Correct**)\n\n• **Statement 2**: If the 4 highest-scoring students (scoring 21) leave Class A, Class A's average decreases. Hence it does not *definitely* increase. (**Incorrect**)"
    },
    {
      n: 34,
      s: "Logical & Analytical Reasoning",
      tp: "Set Theory & Venn Diagrams",
      mt: "Minimum Overlap Bounds",
      d: "Easy",
      f: "Direct / single-answer",
      t: "In a group of 120 persons, 80 are Indians and rest are foreigners. Further, 70 persons in the group can speak English. The number of Indians who can speak English is:",
      o: ["20", "30", "30 or less", "30 or more"],
      a: "D",
      e: "Total = 120 (80 Indians, 40 foreigners). English speakers = 70.\n\nEven in the extreme case where all 40 foreigners speak English, at least 70 - 40 = **30** Indians must speak English. Hence, **30 or more**."
    },
    {
      n: 42,
      s: "Logical & Analytical Reasoning",
      tp: "Set Theory & Venn Diagrams",
      mt: "Pigeonhole Overlap",
      d: "Medium",
      f: "Direct / single-answer",
      t: "Half of the villagers of a certain village have their own houses. One-fifth of the villagers cultivate paddy. One-third of the villagers are literate. Four-fifth of the villagers are under 25 years of age. Which one of the following statements is certainly correct?",
      o: [
        "All the villagers who have their own houses are literate.",
        "Some villagers under 25 years of age are literate.",
        "Only half of the villagers who cultivate paddy are literate.",
        "No villager under 25 years of age has his own house."
      ],
      a: "B",
      e: "Under 25 years = 4/5 (80%) and Literate = 1/3 (33.3%).\n\nSince 80% + 33.3% = 113.3% > 100%, these two sets cannot be disjoint; at least 13.3% must belong to both. Therefore, **some villagers under 25 years of age are definitely literate**."
    },
    {
      n: 50,
      s: "Logical & Analytical Reasoning",
      tp: "Analytical Puzzles",
      mt: "Attribute Matrix Elimination",
      d: "Easy",
      f: "Direct / single-answer",
      t: "Seven books P, Q, R, S, T, U and V are placed side by side.\n• R, Q and T have blue covers and the other books have red covers.\n• Only S and U are new books and the rest are old.\n• P, R and S are law reports; the rest are Gazetteers.\n\nBooks of old Gazetteers with blue covers are:",
      o: ["Q and R", "Q and U", "Q and T", "T and U"],
      a: "C",
      e: "• Gazetteers (not P, R, S) = {Q, T, U, V}\n• Old (not S, U) = {P, Q, R, T, V} -> Old Gazetteers = {Q, T, V}\n• Blue covers = {R, Q, T}\n\nIntersection (Old + Gazetteer + Blue) = **Q and T**."
    }
  ],
  "2020": [
    {
      n: 11,
      s: "Quantitative Aptitude & Numeracy",
      tp: "Number System",
      mt: "Trailing Zeroes in Products",
      d: "Medium",
      f: "Direct / single-answer",
      t: "How many zeroes are there at the end of the following product?\n1 × 5 × 10 × 15 × 20 × 25 × 30 × 35 × 40 × 45 × 50 × 55 × 60",
      o: ["10", "12", "14", "15"],
      a: "A",
      e: "Count powers of 2 vs powers of 5 in the product:\n• Powers of 5: 5(1) + 10(1) + 15(1) + 20(1) + 25(2) + 30(1) + 35(1) + 40(1) + 45(1) + 50(2) + 55(1) + 60(1) = **14 factors of 5**.\n• Powers of 2: 10(1) + 20(2) + 30(1) + 40(3) + 50(1) + 60(2) = **10 factors of 2**.\n\nHere 2s are the limiting factor (min(10, 14) = **10**), giving **10** trailing zeroes."
    },
    {
      n: 18,
      s: "Quantitative Aptitude & Numeracy",
      tp: "Number System",
      mt: "LCM & Constant Remainder",
      d: "Easy",
      f: "Direct / single-answer",
      t: "What is the least four digit number which, when divided by 3, 4, 5, and 6, leaves a remainder of 2 in each case?",
      o: ["1012", "1022", "1122", "1222"],
      a: "B",
      e: "LCM(3, 4, 5, 6) = **60**.\n\nSmallest 4-digit multiple of 60: 1000 = 60 × 16 + 40 -> 1000 + 20 = **1020**.\n\nAdding remainder 2 gives 1020 + 2 = **1022**."
    },
    {
      n: 24,
      s: "Quantitative Aptitude & Numeracy",
      tp: "Number System",
      mt: "Factor Pairs & Squares",
      d: "Medium",
      f: "Direct / single-answer",
      t: "How many pairs of natural numbers are there such that the difference of whose squares is 63?",
      o: ["3", "4", "5", "2"],
      a: "A",
      e: "x^2 - y^2 = (x - y)(x + y) = 63.\n\nPositive factor pairs (a, b) with a < b and matching odd parity:\n• (1, 63) -> x = 32, y = 31\n• (3, 21) -> x = 12, y = 9\n• (7, 9) -> x = 8, y = 1\n\nAll 3 pairs give distinct natural-number solutions (**3 pairs**)."
    },
    {
      n: 31,
      s: "Quantitative Aptitude & Numeracy",
      tp: "Time, Speed & Distance",
      mt: "Harmonic Mean Average Speed",
      d: "Easy",
      f: "Direct / single-answer",
      t: "A car travels from a place X to place Y at an average speed of v km/hr, from Y to X at an average speed of 2v km/hr, again from X to Y at an average speed of 3v km/hr and again from Y to X at an average speed of 4v km/hr. Then the average speed of the car for the entire journey:",
      o: [
        "Is less than v km/hr",
        "Lies between v and 2v km/hr",
        "Lies between 2v and 3v km/hr",
        "Lies between 3v and 4v km/hr"
      ],
      a: "B",
      e: "For equal distances d across 4 trips:\nAverage Speed = 4d / (d/v + d/2v + d/3v + d/4v)\n= 4v / (1 + 1/2 + 1/3 + 1/4)\n= 4v / (25/12) = 48v / 25 = **1.92v km/hr**.\n\nThis lies strictly between v and 2v."
    },
    {
      n: 38,
      s: "Quantitative Aptitude & Numeracy",
      tp: "Time & Work",
      mt: "Fractional Work & Efficiency",
      d: "Easy",
      f: "Direct / single-answer",
      t: "A person X can complete 20% of work in 8 days and another person Y can complete 25% of the same work in 6 days. If they work together, in how many days will 40% of the work be completed?",
      o: ["6", "8", "10", "12"],
      a: "A",
      e: "• X finishes 100% in 8 × 5 = **40 days** (2.5% per day).\n• Y finishes 100% in 6 × 4 = **24 days** (4.167% per day).\n\nUsing 120 work units: X = 3 units/day, Y = 5 units/day, combined = 8 units/day.\n\n40% of 120 = 48 units -> Time = 48 / 8 = **6 days**."
    },
    {
      n: 45,
      s: "Logical & Analytical Reasoning",
      tp: "Arithmetic Puzzles",
      mt: "Effective Step Progress",
      d: "Easy",
      f: "Direct / single-answer",
      t: "A frog tries to come out of a dried well 4.5 m deep with slippery walls. Every time the frog jumps 30 cm, slides down 15 cm. What is the number of jumps required for the frog to come out of the well?",
      o: ["28", "29", "30", "31"],
      a: "B",
      e: "Depth = 4.5 m = 450 cm. Net gain per jump before clearing the top = 30 - 15 = 15 cm.\n\nOn the final jump, the frog leaps 30 cm out and does not slide back.\n• Height to cover before the last jump = 450 - 30 = 420 cm.\n• Jumps to reach 420 cm = 420 / 15 = 28.\n• Final jump (29th) covers the last 30 cm.\n\nTotal = **29 jumps**."
    }
  ],
  "2019": [
    {
      n: 25,
      s: "Logical & Analytical Reasoning",
      tp: "Set Theory & Venn Diagrams",
      mt: "Inclusion-Exclusion",
      d: "Easy",
      f: "Direct / single-answer",
      t: "In a group of 15 people, 7 can read French, 8 can read English, while 3 of them can read neither of these two languages. The number of people who can read exactly one language is:",
      o: ["10", "9", "5", "4"],
      a: "B",
      e: "People reading at least one language = 15 - 3 = 12.\n\nUsing n(F union E) = n(F) + n(E) - n(F intersect E):\n12 = 7 + 8 - both => both = **3**.\n\nExactly one language = (7 - 3) + (8 - 3) = 4 + 5 = **9**."
    }
  ],
  "2018": [
    {
      n: 41,
      s: "Logical & Analytical Reasoning",
      tp: "Geometry & Spatial Reasoning",
      mt: "Painted Cube Cutting",
      d: "Easy",
      f: "Direct / single-answer",
      t: "A solid cube of 3 cm side, painted on all its faces, is cut up into small cubes of 1 cm side. How many of the small cubes will have exactly two painted faces?",
      o: ["12", "8", "6", "4"],
      a: "A",
      e: "With n = 3 / 1 = 3 divisions along each edge, cubes with **exactly two painted faces** sit on the 12 edges excluding the 8 corners:\n\n12 × (n - 2) = 12 × (3 - 2) = **12**."
    }
  ],
  "2016": CSAT_2016,
  "2013": CSAT_2013,
  "2012": [
  {
    "n": 1,
    "s": "Reading Comprehension",
    "tp": "Reading Comprehension",
    "mt": "UPSC 2012 CSAT PYQ",
    "d": "Medium",
    "f": "Direct / single-answer",
    "t": "Passage:\n\"Education, without a doubt, has an important functional, instrumental and utilitarian dimension. This is revealed when one asks questions such as ‘what is the purpose of education ?’. The answers, too often, are ‘to acquire qualifications for employment/upward mobility’, ‘wider/higher (in terms of income) opportunities’, and ‘to meet the needs for trained human power in diverse fields for national development’. But in its deepest sense education is not instrumentalist. That is to say, it is not to be justified outside of itself because it leads to the acquisition of formal skills or of certain desired psychological – social attributes. It must be respected in itself. Education is thus not a commodity to be acquired or possessed and then used, but a process of inestimable importance to individuals and society, although it can and does have enormous use-value. Education then, is a process of expansion and conversion, not in the sense of converting or turning students into doctors or engineers, but the widening and turning out of the mind — the creation, sustenance and development of self-critical awareness and independence of thought. It is an inner process of moral – intellectual development.\"\n\nWhat do you understand by the ‘instrumentalist’ view of education ?",
    "o": [
      "Education is functional and utilitarian in its purposes.",
      "Education is meant to fulfil human needs.",
      "The purpose of education is to train the human intellect.",
      "Education is meant to achieve moral development."
    ],
    "a": "A",
    "e": "'Functional and utilitarian' is correct (a). Step 1: the passage says education has a ' functional, instrumental and utilitarian dimension ' and lists the usual answers: jobs, upward mobility, higher income and trained manpower. That is the instrumentalist view: education valued as a tool for something outside itself. Step 2: (b) 'fulfil human needs' is too vague; it could fit any view. Step 3: (c) training the intellect and (d) moral development describe the author's deeper view, which he sets against the instrumentalist one. So (b), (c) and (d) fail. Tip: 'instrumental' means 'used as an instrument or tool'. When a passage contrasts two views, check which side each option belongs to before choosing. Answer as per the official UPSC answer key. Open this question's page →"
  },
  {
    "n": 2,
    "s": "Reading Comprehension",
    "tp": "Reading Comprehension",
    "mt": "UPSC 2012 CSAT PYQ",
    "d": "Medium",
    "f": "Direct / single-answer",
    "t": "Passage:\n\"Education, without a doubt, has an important functional, instrumental and utilitarian dimension. This is revealed when one asks questions such as ‘what is the purpose of education ?’. The answers, too often, are ‘to acquire qualifications for employment/upward mobility’, ‘wider/higher (in terms of income) opportunities’, and ‘to meet the needs for trained human power in diverse fields for national development’. But in its deepest sense education is not instrumentalist. That is to say, it is not to be justified outside of itself because it leads to the acquisition of formal skills or of certain desired psychological – social attributes. It must be respected in itself. Education is thus not a commodity to be acquired or possessed and then used, but a process of inestimable importance to individuals and society, although it can and does have enormous use-value. Education then, is a process of expansion and conversion, not in the sense of converting or turning students into doctors or engineers, but the widening and turning out of the mind — the creation, sustenance and development of self-critical awareness and independence of thought. It is an inner process of moral – intellectual development.\"\n\nAccording to the passage, education must be respected in itself because",
    "o": [
      "it helps to acquire qualifications for employment.",
      "it helps in upward mobility and acquiring social status.",
      "it is an inner process of moral and intellectual development.",
      "All the (a), (b) and (c) given above are correct in this context."
    ],
    "a": "C",
    "e": "'An inner process of moral and intellectual development' is correct (c). Step 1: the passage says education 'must be respected in itself ' and ends: 'It is an inner process of moral – intellectual development .' That is the reason it deserves respect for its own sake. Step 2: (a) jobs and (b) mobility and status are exactly the outside justifications the author says education does not need. Step 3: since (a) and (b) are wrong, (d) 'all of the above' also fails. Tip: 'respected in itself' means valued for its own nature, not for what it brings. Any option about rewards like jobs, income or status is the opposite of that idea. Answer as per the official UPSC answer key. Open this question's page →"
  },
  {
    "n": 3,
    "s": "Reading Comprehension",
    "tp": "Reading Comprehension",
    "mt": "UPSC 2012 CSAT PYQ",
    "d": "Medium",
    "f": "Direct / single-answer",
    "t": "Passage:\n\"Education, without a doubt, has an important functional, instrumental and utilitarian dimension. This is revealed when one asks questions such as ‘what is the purpose of education ?’. The answers, too often, are ‘to acquire qualifications for employment/upward mobility’, ‘wider/higher (in terms of income) opportunities’, and ‘to meet the needs for trained human power in diverse fields for national development’. But in its deepest sense education is not instrumentalist. That is to say, it is not to be justified outside of itself because it leads to the acquisition of formal skills or of certain desired psychological – social attributes. It must be respected in itself. Education is thus not a commodity to be acquired or possessed and then used, but a process of inestimable importance to individuals and society, although it can and does have enormous use-value. Education then, is a process of expansion and conversion, not in the sense of converting or turning students into doctors or engineers, but the widening and turning out of the mind — the creation, sustenance and development of self-critical awareness and independence of thought. It is an inner process of moral – intellectual development.\"\n\nEducation is a process in which",
    "o": [
      "students are converted into trained professionals.",
      "opportunities for higher income are generated.",
      "individuals develop self-critical awareness and independence of thought.",
      "qualifications for upward mobility are acquired."
    ],
    "a": "C",
    "e": "'Self-critical awareness and independence of thought' is correct (c). Step 1: the passage calls education 'a process of expansion and conversion' and explains it as ' the creation, sustenance and development of self-critical awareness and independence of thought '. Step 2: (a) is a trap: the author says conversion is ' not in the sense of converting or turning students into doctors or engineers'. Step 3: (b) higher income and (d) qualifications for mobility belong to the instrumentalist view the author treats as shallow. So (a), (b) and (d) fail. Tip: watch for a word the passage uses in a special sense. Here 'conversion' means turning the mind outward, not producing professionals; the author even warns against the ordinary meaning. Answer as per the official UPSC answer key. Open this question's page →"
  },
  {
    "n": 4,
    "s": "Reading Comprehension",
    "tp": "Reading Comprehension",
    "mt": "UPSC 2012 CSAT PYQ",
    "d": "Medium",
    "f": "Direct / single-answer",
    "t": "Passage:\n\"Chemical pesticides lose their role in sustainable agriculture if the pests evolve resistance. The evolution of pesticide resistance is simply natural selection in action. It is almost certain to occur when vast numbers of a genetically variable population are killed. One or a few individuals may be unusually resistant (perhaps because they possess an enzyme that can detoxify the pesticide). If the pesticide is applied repeatedly, each successive generation of the pest will contain a larger proportion of resistant individuals. Pests typically have a high intrinsic rate of reproduction, and so a few individuals in one generation may give rise to hundreds or thousands in the next, and resistance spreads very rapidly in a population. This problem was often ignored in the past, even though the first case of DDT (dichlorodiphenyltrichloroethane) resistance was reported as early as 1946. There is exponential increase in the numbers of invertebrates that have evolved resistance and in the number of pesticides against which resistance has evolved. Resistance has been recorded in every family of arthropod pests (including dipterans such as mosquitoes and house flies, as well as beetles, moths, wasps, fleas, lice and mites) as well as in weeds and plant pathogens. Take the Alabama leafworm, a moth pest of cotton, as an example. It has developed resistance in one or more regions of the world to aldrin, DDT, dieldrin, endrin, lindane and toxaphene. If chemical pesticides brought nothing but problems, — if their use was intrinsically and acutely unsustainable — then they would already have fallen out of widespread use. This has not happened. Instead, their rate of production has increased rapidly. The ratio of cost to benefit for the individual agricultural producer has remained in favour of pesticide use. In the USA, insecticides have been estimated to benefit the agricultural products to the tune of around $5 for every $1 spent. Moreover, in many poorer countries, the prospect of imminent mass starvation, or of an epidemic disease, are so frightening that the social and health costs of using pesticides have to be ignored. In general the use of pesticides is justified by objective measures such as ‘lives saved’, ‘economic efficiency of food production’ and ‘total food produced’. In these very fundamental senses, their use may be described as sustainable. In practice, sustainability depends on continually developing new pesticides that keep at least one step ahead of the pests — pesticides that are less persistent, biodegradable and more accurately targeted at the pests.\"\n\n“The evolution of pesticide resistance is natural selection in action.” What does it actually imply ?",
    "o": [
      "It is very natural for many organisms to have pesticide resistance.",
      "Pesticide resistance among organisms is a universal phenomenon.",
      "Some individuals in any given population show resistance after the application of pesticides.",
      "None of the statements (a), (b) and (c) given above is correct."
    ],
    "a": "C",
    "e": "'Some individuals show resistance' is correct (c). Step 1: the passage explains natural selection here: ' One or a few individuals may be unusually resistant'. When the pesticide kills the rest, these few survive and breed, so each generation has more resistant pests. Step 2: (a) says it is natural for many organisms to be resistant; the passage says only a few are at the start. Step 3: (b) 'universal' overstates even more. Since (c) is right, (d) fails. Tip: natural selection always starts with a small variation in a few individuals that helps them survive. Options with 'many', 'all' or 'universal' usually overstate such passages. Answer as per the official UPSC answer key. Open this question's page →"
  },
  {
    "n": 5,
    "s": "Reading Comprehension",
    "tp": "Reading Comprehension",
    "mt": "UPSC 2012 CSAT PYQ",
    "d": "Medium",
    "f": "Direct / single-answer",
    "t": "Passage:\n\"Chemical pesticides lose their role in sustainable agriculture if the pests evolve resistance. The evolution of pesticide resistance is simply natural selection in action. It is almost certain to occur when vast numbers of a genetically variable population are killed. One or a few individuals may be unusually resistant (perhaps because they possess an enzyme that can detoxify the pesticide). If the pesticide is applied repeatedly, each successive generation of the pest will contain a larger proportion of resistant individuals. Pests typically have a high intrinsic rate of reproduction, and so a few individuals in one generation may give rise to hundreds or thousands in the next, and resistance spreads very rapidly in a population. This problem was often ignored in the past, even though the first case of DDT (dichlorodiphenyltrichloroethane) resistance was reported as early as 1946. There is exponential increase in the numbers of invertebrates that have evolved resistance and in the number of pesticides against which resistance has evolved. Resistance has been recorded in every family of arthropod pests (including dipterans such as mosquitoes and house flies, as well as beetles, moths, wasps, fleas, lice and mites) as well as in weeds and plant pathogens. Take the Alabama leafworm, a moth pest of cotton, as an example. It has developed resistance in one or more regions of the world to aldrin, DDT, dieldrin, endrin, lindane and toxaphene. If chemical pesticides brought nothing but problems, — if their use was intrinsically and acutely unsustainable — then they would already have fallen out of widespread use. This has not happened. Instead, their rate of production has increased rapidly. The ratio of cost to benefit for the individual agricultural producer has remained in favour of pesticide use. In the USA, insecticides have been estimated to benefit the agricultural products to the tune of around $5 for every $1 spent. Moreover, in many poorer countries, the prospect of imminent mass starvation, or of an epidemic disease, are so frightening that the social and health costs of using pesticides have to be ignored. In general the use of pesticides is justified by objective measures such as ‘lives saved’, ‘economic efficiency of food production’ and ‘total food produced’. In these very fundamental senses, their use may be described as sustainable. In practice, sustainability depends on continually developing new pesticides that keep at least one step ahead of the pests — pesticides that are less persistent, biodegradable and more accurately targeted at the pests.\"\n\nWith reference to the passage, consider the following statements :\n1. Use of chemical pesticides has become imperative in all the poor countries of the world.\n2. Chemical pesticides should not have any role in sustainable agriculture.\n3. One pest can develop resistance to many pesticides.Which of the statements given above is/are correct ?",
    "o": [
      "1 and 2 only",
      "3 only",
      "1 and 3 only",
      "1, 2 and 3"
    ],
    "a": "B",
    "e": "Only statement 3 is correct (b). Step 1: the Alabama leafworm has become resistant to six pesticides (aldrin, DDT, dieldrin, endrin, lindane, toxaphene). So one pest can resist many pesticides: 3 is right. Step 2: statement 1 says pesticides are imperative in all poor countries. The passage only says ' many poorer countries' face fears of starvation or epidemics. So 1 overstates. Step 3: statement 2 says pesticides should have no role in sustainable agriculture. The passage calls their use sustainable 'in these very fundamental senses'. So 2 is wrong, and (a), (c) and (d) fail. Tip: compare quantity words carefully: 'many' in the passage never supports 'all' in an option. Answer as per the official UPSC answer key. Open this question's page →"
  },
  {
    "n": 6,
    "s": "Reading Comprehension",
    "tp": "Reading Comprehension",
    "mt": "UPSC 2012 CSAT PYQ",
    "d": "Medium",
    "f": "Direct / single-answer",
    "t": "Passage:\n\"Chemical pesticides lose their role in sustainable agriculture if the pests evolve resistance. The evolution of pesticide resistance is simply natural selection in action. It is almost certain to occur when vast numbers of a genetically variable population are killed. One or a few individuals may be unusually resistant (perhaps because they possess an enzyme that can detoxify the pesticide). If the pesticide is applied repeatedly, each successive generation of the pest will contain a larger proportion of resistant individuals. Pests typically have a high intrinsic rate of reproduction, and so a few individuals in one generation may give rise to hundreds or thousands in the next, and resistance spreads very rapidly in a population. This problem was often ignored in the past, even though the first case of DDT (dichlorodiphenyltrichloroethane) resistance was reported as early as 1946. There is exponential increase in the numbers of invertebrates that have evolved resistance and in the number of pesticides against which resistance has evolved. Resistance has been recorded in every family of arthropod pests (including dipterans such as mosquitoes and house flies, as well as beetles, moths, wasps, fleas, lice and mites) as well as in weeds and plant pathogens. Take the Alabama leafworm, a moth pest of cotton, as an example. It has developed resistance in one or more regions of the world to aldrin, DDT, dieldrin, endrin, lindane and toxaphene. If chemical pesticides brought nothing but problems, — if their use was intrinsically and acutely unsustainable — then they would already have fallen out of widespread use. This has not happened. Instead, their rate of production has increased rapidly. The ratio of cost to benefit for the individual agricultural producer has remained in favour of pesticide use. In the USA, insecticides have been estimated to benefit the agricultural products to the tune of around $5 for every $1 spent. Moreover, in many poorer countries, the prospect of imminent mass starvation, or of an epidemic disease, are so frightening that the social and health costs of using pesticides have to be ignored. In general the use of pesticides is justified by objective measures such as ‘lives saved’, ‘economic efficiency of food production’ and ‘total food produced’. In these very fundamental senses, their use may be described as sustainable. In practice, sustainability depends on continually developing new pesticides that keep at least one step ahead of the pests — pesticides that are less persistent, biodegradable and more accurately targeted at the pests.\"\n\nThough the problems associated with the use of chemical pesticides is known for a long time, their widespread use has not waned. Why ?",
    "o": [
      "Alternatives to chemical pesticides do not exist at all.",
      "New pesticides are not invented at all.",
      "Pesticides are biodegradable.",
      "None of the statements (a), (b) and (c) given above is correct."
    ],
    "a": "D",
    "e": "None of these is correct (d). Step 1: the passage gives the real reason pesticide use has not fallen: the cost-to-benefit ratio 'has remained in favour of pesticide use' (about $5 of benefit for $1 spent in the USA). None of the options says this. Step 2: (a) the passage never says alternatives do not exist at all. (b) is false: it speaks of ' continually developing new pesticides '. Step 3: (c) is wrong because the passage only hopes for future pesticides that are 'biodegradable'; it does not say present ones are. So (a), (b) and (c) fail. Tip: when the true reason is missing from the options, 'none of the above' is a real choice. Check each option against the text before ruling it out. Answer as per the official UPSC answer key. Open this question's page →"
  },
  {
    "n": 7,
    "s": "Reading Comprehension",
    "tp": "Reading Comprehension",
    "mt": "UPSC 2012 CSAT PYQ",
    "d": "Medium",
    "f": "Direct / single-answer",
    "t": "Passage:\n\"Chemical pesticides lose their role in sustainable agriculture if the pests evolve resistance. The evolution of pesticide resistance is simply natural selection in action. It is almost certain to occur when vast numbers of a genetically variable population are killed. One or a few individuals may be unusually resistant (perhaps because they possess an enzyme that can detoxify the pesticide). If the pesticide is applied repeatedly, each successive generation of the pest will contain a larger proportion of resistant individuals. Pests typically have a high intrinsic rate of reproduction, and so a few individuals in one generation may give rise to hundreds or thousands in the next, and resistance spreads very rapidly in a population. This problem was often ignored in the past, even though the first case of DDT (dichlorodiphenyltrichloroethane) resistance was reported as early as 1946. There is exponential increase in the numbers of invertebrates that have evolved resistance and in the number of pesticides against which resistance has evolved. Resistance has been recorded in every family of arthropod pests (including dipterans such as mosquitoes and house flies, as well as beetles, moths, wasps, fleas, lice and mites) as well as in weeds and plant pathogens. Take the Alabama leafworm, a moth pest of cotton, as an example. It has developed resistance in one or more regions of the world to aldrin, DDT, dieldrin, endrin, lindane and toxaphene. If chemical pesticides brought nothing but problems, — if their use was intrinsically and acutely unsustainable — then they would already have fallen out of widespread use. This has not happened. Instead, their rate of production has increased rapidly. The ratio of cost to benefit for the individual agricultural producer has remained in favour of pesticide use. In the USA, insecticides have been estimated to benefit the agricultural products to the tune of around $5 for every $1 spent. Moreover, in many poorer countries, the prospect of imminent mass starvation, or of an epidemic disease, are so frightening that the social and health costs of using pesticides have to be ignored. In general the use of pesticides is justified by objective measures such as ‘lives saved’, ‘economic efficiency of food production’ and ‘total food produced’. In these very fundamental senses, their use may be described as sustainable. In practice, sustainability depends on continually developing new pesticides that keep at least one step ahead of the pests — pesticides that are less persistent, biodegradable and more accurately targeted at the pests.\"\n\nHow do pesticides act as agents for the selection of resistant individuals in any pest population ?\n1. It is possible that in a pest population the individuals will behave differently due to their genetic makeup.\n2. Pests do possess the ability to detoxify the pesticides.\n3. Evolution of pesticide resistance is equally distributed in pest population.Which of the statements given above is/are correct ?",
    "o": [
      "1 only",
      "1 and 2 only",
      "3 only",
      "1, 2 and 3"
    ],
    "a": "B",
    "e": "Statements 1 and 2 are correct (b). Step 1: the passage speaks of a ' genetically variable population ', so individuals respond differently because of their genes: 1 is right. Step 2: it says a few may be resistant 'perhaps because they possess an enzyme that can detoxify the pesticide ': 2 is right. Step 3: statement 3 says resistance is equally distributed . The passage says it begins in 'one or a few individuals' and spreads over generations, so it is unequal at first. So 3 is wrong, and (a), (c) and (d) fail. Tip: selection works only because individuals differ. Any statement saying everyone is the same ('equally distributed') goes against the whole idea of selection. Answer as per the official UPSC answer key. Open this question's page →"
  },
  {
    "n": 8,
    "s": "Reading Comprehension",
    "tp": "Reading Comprehension",
    "mt": "UPSC 2012 CSAT PYQ",
    "d": "Medium",
    "f": "Direct / single-answer",
    "t": "Passage:\n\"Chemical pesticides lose their role in sustainable agriculture if the pests evolve resistance. The evolution of pesticide resistance is simply natural selection in action. It is almost certain to occur when vast numbers of a genetically variable population are killed. One or a few individuals may be unusually resistant (perhaps because they possess an enzyme that can detoxify the pesticide). If the pesticide is applied repeatedly, each successive generation of the pest will contain a larger proportion of resistant individuals. Pests typically have a high intrinsic rate of reproduction, and so a few individuals in one generation may give rise to hundreds or thousands in the next, and resistance spreads very rapidly in a population. This problem was often ignored in the past, even though the first case of DDT (dichlorodiphenyltrichloroethane) resistance was reported as early as 1946. There is exponential increase in the numbers of invertebrates that have evolved resistance and in the number of pesticides against which resistance has evolved. Resistance has been recorded in every family of arthropod pests (including dipterans such as mosquitoes and house flies, as well as beetles, moths, wasps, fleas, lice and mites) as well as in weeds and plant pathogens. Take the Alabama leafworm, a moth pest of cotton, as an example. It has developed resistance in one or more regions of the world to aldrin, DDT, dieldrin, endrin, lindane and toxaphene. If chemical pesticides brought nothing but problems, — if their use was intrinsically and acutely unsustainable — then they would already have fallen out of widespread use. This has not happened. Instead, their rate of production has increased rapidly. The ratio of cost to benefit for the individual agricultural producer has remained in favour of pesticide use. In the USA, insecticides have been estimated to benefit the agricultural products to the tune of around $5 for every $1 spent. Moreover, in many poorer countries, the prospect of imminent mass starvation, or of an epidemic disease, are so frightening that the social and health costs of using pesticides have to be ignored. In general the use of pesticides is justified by objective measures such as ‘lives saved’, ‘economic efficiency of food production’ and ‘total food produced’. In these very fundamental senses, their use may be described as sustainable. In practice, sustainability depends on continually developing new pesticides that keep at least one step ahead of the pests — pesticides that are less persistent, biodegradable and more accurately targeted at the pests.\"\n\nWhy is the use of chemical pesticides generally justified by giving the examples of poor and developing countries ?\n1. Developed countries can afford to do away with use of pesticides by adapting to organic farming, but it is imperative for poor and developing countries to use chemical pesticides.\n2. In poor and developing countries, the pesticide addresses the problem of epidemic diseases of crops and eases the food problem.\n3. The social and health costs of pesticide use are generally ignored in poor and developing countries.Which of the statements given above is/are correct ?",
    "o": [
      "1 only",
      "1 and 2 only",
      "2 only",
      "1, 2 and 3"
    ],
    "a": "C",
    "e": "Only statement 2 is correct (c). Step 1: the passage says in poorer countries 'the prospect of imminent mass starvation, or of an epidemic disease ' is so frightening that pesticides are used. That is the justification: they ease food problems and disease: 2 is right. Step 2: statement 1 talks about organic farming in developed countries, which the passage never mentions. Step 3: statement 3 is a result of that fear (the costs 'have to be ignored'), not the reason for using pesticides. The question asks why use is justified, so 3 fails. Hence (a), (b) and (d) are wrong. Tip: separate the reason from the consequence. A true fact from the passage can still be the wrong answer to a 'why' question. Answer as per the official UPSC answer key. Open this question's page →"
  },
  {
    "n": 9,
    "s": "Reading Comprehension",
    "tp": "Reading Comprehension",
    "mt": "UPSC 2012 CSAT PYQ",
    "d": "Medium",
    "f": "Direct / single-answer",
    "t": "Passage:\n\"Chemical pesticides lose their role in sustainable agriculture if the pests evolve resistance. The evolution of pesticide resistance is simply natural selection in action. It is almost certain to occur when vast numbers of a genetically variable population are killed. One or a few individuals may be unusually resistant (perhaps because they possess an enzyme that can detoxify the pesticide). If the pesticide is applied repeatedly, each successive generation of the pest will contain a larger proportion of resistant individuals. Pests typically have a high intrinsic rate of reproduction, and so a few individuals in one generation may give rise to hundreds or thousands in the next, and resistance spreads very rapidly in a population. This problem was often ignored in the past, even though the first case of DDT (dichlorodiphenyltrichloroethane) resistance was reported as early as 1946. There is exponential increase in the numbers of invertebrates that have evolved resistance and in the number of pesticides against which resistance has evolved. Resistance has been recorded in every family of arthropod pests (including dipterans such as mosquitoes and house flies, as well as beetles, moths, wasps, fleas, lice and mites) as well as in weeds and plant pathogens. Take the Alabama leafworm, a moth pest of cotton, as an example. It has developed resistance in one or more regions of the world to aldrin, DDT, dieldrin, endrin, lindane and toxaphene. If chemical pesticides brought nothing but problems, — if their use was intrinsically and acutely unsustainable — then they would already have fallen out of widespread use. This has not happened. Instead, their rate of production has increased rapidly. The ratio of cost to benefit for the individual agricultural producer has remained in favour of pesticide use. In the USA, insecticides have been estimated to benefit the agricultural products to the tune of around $5 for every $1 spent. Moreover, in many poorer countries, the prospect of imminent mass starvation, or of an epidemic disease, are so frightening that the social and health costs of using pesticides have to be ignored. In general the use of pesticides is justified by objective measures such as ‘lives saved’, ‘economic efficiency of food production’ and ‘total food produced’. In these very fundamental senses, their use may be described as sustainable. In practice, sustainability depends on continually developing new pesticides that keep at least one step ahead of the pests — pesticides that are less persistent, biodegradable and more accurately targeted at the pests.\"\n\nWhat does the passage imply ?",
    "o": [
      "Alternative options to chemical pesticides should be promoted.",
      "Too much use of chemicals is not good for the ecosystem.",
      "There is no scope for the improvement of pesticides and making their use sustainable.",
      "Both the statements (a) and (b) above are correct."
    ],
    "a": "D",
    "e": "Both (a) and (b) is the official key (d). Step 1: the passage shows heavy chemical use leads to resistance in every pest family and to social and health costs. That implies too much chemical use is not good for the ecosystem (b). Step 2: from the same problems, the key reads support for alternatives (a). Step 3: (c) is clearly wrong: the passage says sustainability depends on new, better pesticides that are less persistent and more targeted, so there is scope for improvement. Note: (a) is DOUBTFUL, because the passage never mentions alternatives; it pins its hope on improved pesticides. (b) alone is arguable, but UPSC's key is (d). Tip: 'implies' questions allow reasonable inference, but stay close to the text. Answer as per the official UPSC answer key. Open this question's page →"
  },
  {
    "n": 10,
    "s": "Reading Comprehension",
    "tp": "Reading Comprehension",
    "mt": "UPSC 2012 CSAT PYQ",
    "d": "Medium",
    "f": "Direct / single-answer",
    "t": "Passage:\n\"Today’s developing economies use much less energy per capita than developed countries such as the United States did at similar incomes, showing the potential for lower-carbon growth. Adaptation and mitigation need to be integrated into a climate-smart development strategy that increases resilience, reduces the threat of further global warming, and improves development outcomes. Adaptation and mitigation measures can advance development, and prosperity can raise incomes and foster better institutions. A healthier population living in better-built houses and with access to bank loans and social security is better equipped to deal with a changing climate and its consequences. Advancing robust, resilient development policies that promote adaptation is needed today because changes in the climate, already begun, will increase even in the short term. The spread of economic prosperity has always been intertwined with adaptation to changing ecological conditions. But as growth has altered the environment and as environmental change has accelerated, sustaining growth and adaptability demands greater capacity to understand our environment, generate new adaptive technologies and practices, and diffuse them widely. As economic historians have explained, much of humankind’s creative potential has been directed at adapting to the changing world. But adaptation cannot cope with all the impacts related to climate change, especially as larger changes unfold in the long term. Countries cannot grow out of harm’s way fast enough to match the changing climate. And some growth strategies, whether driven by the government or the market, can also add to vulnerability — particularly if they overexploit natural resources. Under the Soviet development plan, irrigated cotton cultivation expanded in water-stressed Central Asia and led to the near disappearance of the Aral Sea, threatening the livelihoods of fishermen, herders and farmers. And clearing mangroves — the natural coastal buffers against storm surges — to make way for intensive farming or housing development, increases the physical vulnerability of coastal settlements, whether in Guinea or in Louisiana.\"\n\nWhich of the following conditions of growth can add to vulnerability ?\n1. When the growth occurs due to excessive exploitation of mineral resources and forests.\n2. When the growth brings about a change in humankind’s creative potential.\n3. When the growth is envisaged only for providing houses and social security to the people.\n4. When the growth occurs due to emphasis on farming only.Select the correct answer using the codes given below :",
    "o": [
      "1 only",
      "2, 3 and 4 only",
      "1 and 4 only",
      "1, 2, 3 and 4"
    ],
    "a": "A",
    "e": "Only condition 1 is correct (a). Step 1: the passage says some growth strategies 'can also add to vulnerability — particularly if they overexploit natural resources '. Its examples are draining the Aral Sea and clearing mangroves. Overusing minerals and forests fits this: 1 is right. Step 2: condition 2 is wrong: creative potential helps us adapt ; it does not add to vulnerability. Condition 3 is wrong: better houses and social security make people better equipped to cope. Step 3: condition 4 is wrong: the problem was intensive farming that overused water , not farming as such. So (b), (c) and (d) fail. Tip: find the passage's exact cause ('overexploit natural resources') and pick the option that matches it, not one that matches only the example. Answer as per the official UPSC answer key. Open this question's page →"
  },
  {
    "n": 11,
    "s": "Reading Comprehension",
    "tp": "Reading Comprehension",
    "mt": "UPSC 2012 CSAT PYQ",
    "d": "Medium",
    "f": "Direct / single-answer",
    "t": "Passage:\n\"Today’s developing economies use much less energy per capita than developed countries such as the United States did at similar incomes, showing the potential for lower-carbon growth. Adaptation and mitigation need to be integrated into a climate-smart development strategy that increases resilience, reduces the threat of further global warming, and improves development outcomes. Adaptation and mitigation measures can advance development, and prosperity can raise incomes and foster better institutions. A healthier population living in better-built houses and with access to bank loans and social security is better equipped to deal with a changing climate and its consequences. Advancing robust, resilient development policies that promote adaptation is needed today because changes in the climate, already begun, will increase even in the short term. The spread of economic prosperity has always been intertwined with adaptation to changing ecological conditions. But as growth has altered the environment and as environmental change has accelerated, sustaining growth and adaptability demands greater capacity to understand our environment, generate new adaptive technologies and practices, and diffuse them widely. As economic historians have explained, much of humankind’s creative potential has been directed at adapting to the changing world. But adaptation cannot cope with all the impacts related to climate change, especially as larger changes unfold in the long term. Countries cannot grow out of harm’s way fast enough to match the changing climate. And some growth strategies, whether driven by the government or the market, can also add to vulnerability — particularly if they overexploit natural resources. Under the Soviet development plan, irrigated cotton cultivation expanded in water-stressed Central Asia and led to the near disappearance of the Aral Sea, threatening the livelihoods of fishermen, herders and farmers. And clearing mangroves — the natural coastal buffers against storm surges — to make way for intensive farming or housing development, increases the physical vulnerability of coastal settlements, whether in Guinea or in Louisiana.\"\n\nWhat does low-carbon growth imply in the present context ?\n1. More emphasis on the use of renewable sources of energy.\n2. Less emphasis on manufacturing sector and more emphasis on agricultural sector.\n3. Switching over from monoculture practices to mixed farming.\n4. Less demand for goods and services.Select the correct answer using the codes given below :",
    "o": [
      "1 only",
      "2, 3 and 4 only",
      "1 and 4 only",
      "None of the above implies low-carbon growth."
    ],
    "a": "A",
    "e": "Only point 1 is correct (a). Step 1: the passage says developing economies use ' much less energy per capita ' than rich countries did at similar incomes, 'showing the potential for lower-carbon growth '. Growing with less carbon means relying more on cleaner, renewable energy: 1 fits. Step 2: point 2 (less manufacturing, more farming) and point 3 (mixed farming instead of monoculture) are never discussed. Step 3: point 4 (less demand for goods and services) is wrong: low-carbon growth still means growing, not shrinking demand. So (b), (c) and (d) fail. Tip: 'low-carbon growth' has two parts: keep growing, but emit less carbon. Reject any option that gives up growth itself. Answer as per the official UPSC answer key. Open this question's page →"
  },
  {
    "n": 12,
    "s": "Reading Comprehension",
    "tp": "Reading Comprehension",
    "mt": "UPSC 2012 CSAT PYQ",
    "d": "Medium",
    "f": "Direct / single-answer",
    "t": "Passage:\n\"Today’s developing economies use much less energy per capita than developed countries such as the United States did at similar incomes, showing the potential for lower-carbon growth. Adaptation and mitigation need to be integrated into a climate-smart development strategy that increases resilience, reduces the threat of further global warming, and improves development outcomes. Adaptation and mitigation measures can advance development, and prosperity can raise incomes and foster better institutions. A healthier population living in better-built houses and with access to bank loans and social security is better equipped to deal with a changing climate and its consequences. Advancing robust, resilient development policies that promote adaptation is needed today because changes in the climate, already begun, will increase even in the short term. The spread of economic prosperity has always been intertwined with adaptation to changing ecological conditions. But as growth has altered the environment and as environmental change has accelerated, sustaining growth and adaptability demands greater capacity to understand our environment, generate new adaptive technologies and practices, and diffuse them widely. As economic historians have explained, much of humankind’s creative potential has been directed at adapting to the changing world. But adaptation cannot cope with all the impacts related to climate change, especially as larger changes unfold in the long term. Countries cannot grow out of harm’s way fast enough to match the changing climate. And some growth strategies, whether driven by the government or the market, can also add to vulnerability — particularly if they overexploit natural resources. Under the Soviet development plan, irrigated cotton cultivation expanded in water-stressed Central Asia and led to the near disappearance of the Aral Sea, threatening the livelihoods of fishermen, herders and farmers. And clearing mangroves — the natural coastal buffers against storm surges — to make way for intensive farming or housing development, increases the physical vulnerability of coastal settlements, whether in Guinea or in Louisiana.\"\n\nWhich of the following conditions is/are necessary for the sustainable economic growth ?\n1. Spreading of economic prosperity more.\n2. Popularising/spreading of adaptive technologies widely.\n3. Investing on research in adaptation and mitigation technologies.Select the correct answer using the codes given below :",
    "o": [
      "1 only",
      "2 and 3 only",
      "1 and 3 only",
      "1, 2 and 3"
    ],
    "a": "B",
    "e": "Points 2 and 3 are correct (b). Step 1: the passage says sustaining growth 'demands greater capacity to understand our environment, generate new adaptive technologies and practices, and diffuse them widely '. Spreading adaptive technologies (2) and research to create them (3) both follow. Step 2: point 1, spreading prosperity more, is how the paragraph begins its story ('the spread of economic prosperity has always been intertwined with adaptation'). It is described as a fact of history, not named as a condition for sustainable growth. Step 3: so (a), (c) and (d) fail. Tip: in 'necessary condition' questions, look for words like 'demands', 'requires' or 'needs' in the passage and match the options to what follows them. Answer as per the official UPSC answer key. Open this question's page →"
  },
  {
    "n": 13,
    "s": "Reading Comprehension",
    "tp": "Reading Comprehension",
    "mt": "UPSC 2012 CSAT PYQ",
    "d": "Medium",
    "f": "Direct / single-answer",
    "t": "Passage:\n\"Today’s developing economies use much less energy per capita than developed countries such as the United States did at similar incomes, showing the potential for lower-carbon growth. Adaptation and mitigation need to be integrated into a climate-smart development strategy that increases resilience, reduces the threat of further global warming, and improves development outcomes. Adaptation and mitigation measures can advance development, and prosperity can raise incomes and foster better institutions. A healthier population living in better-built houses and with access to bank loans and social security is better equipped to deal with a changing climate and its consequences. Advancing robust, resilient development policies that promote adaptation is needed today because changes in the climate, already begun, will increase even in the short term. The spread of economic prosperity has always been intertwined with adaptation to changing ecological conditions. But as growth has altered the environment and as environmental change has accelerated, sustaining growth and adaptability demands greater capacity to understand our environment, generate new adaptive technologies and practices, and diffuse them widely. As economic historians have explained, much of humankind’s creative potential has been directed at adapting to the changing world. But adaptation cannot cope with all the impacts related to climate change, especially as larger changes unfold in the long term. Countries cannot grow out of harm’s way fast enough to match the changing climate. And some growth strategies, whether driven by the government or the market, can also add to vulnerability — particularly if they overexploit natural resources. Under the Soviet development plan, irrigated cotton cultivation expanded in water-stressed Central Asia and led to the near disappearance of the Aral Sea, threatening the livelihoods of fishermen, herders and farmers. And clearing mangroves — the natural coastal buffers against storm surges — to make way for intensive farming or housing development, increases the physical vulnerability of coastal settlements, whether in Guinea or in Louisiana.\"\n\nWhich of the following inferences can be made from the passage ?\n1. Rainfed crops should not be cultivated in irrigated areas.\n2. Farming under water-deficient areas should not be a part of development strategy.Select the correct answer using the codes given below :",
    "o": [
      "1 only",
      "2 only",
      "Both 1 and 2",
      "Neither 1 nor 2"
    ],
    "a": "D",
    "e": "Neither inference is correct (d). Step 1: statement 1 talks about rainfed crops in irrigated areas. The passage never mentions rainfed crops, so this cannot be inferred. Step 2: statement 2 says farming in water-short areas should not be part of development. The Aral Sea example blames overexploiting water for irrigated cotton, not farming in dry areas as such. Careful farming in such areas is not ruled out. Step 3: so (a), (b) and (c) fail. Tip: an example in a passage warns against a specific mistake. Do not stretch it into a total ban; 'should not be part of development at all' is far stronger than what the passage says. Answer as per the official UPSC answer key. Open this question's page →"
  },
  {
    "n": 14,
    "s": "Reading Comprehension",
    "tp": "Reading Comprehension",
    "mt": "UPSC 2012 CSAT PYQ",
    "d": "Medium",
    "f": "Direct / single-answer",
    "t": "Passage:\n\"Today’s developing economies use much less energy per capita than developed countries such as the United States did at similar incomes, showing the potential for lower-carbon growth. Adaptation and mitigation need to be integrated into a climate-smart development strategy that increases resilience, reduces the threat of further global warming, and improves development outcomes. Adaptation and mitigation measures can advance development, and prosperity can raise incomes and foster better institutions. A healthier population living in better-built houses and with access to bank loans and social security is better equipped to deal with a changing climate and its consequences. Advancing robust, resilient development policies that promote adaptation is needed today because changes in the climate, already begun, will increase even in the short term. The spread of economic prosperity has always been intertwined with adaptation to changing ecological conditions. But as growth has altered the environment and as environmental change has accelerated, sustaining growth and adaptability demands greater capacity to understand our environment, generate new adaptive technologies and practices, and diffuse them widely. As economic historians have explained, much of humankind’s creative potential has been directed at adapting to the changing world. But adaptation cannot cope with all the impacts related to climate change, especially as larger changes unfold in the long term. Countries cannot grow out of harm’s way fast enough to match the changing climate. And some growth strategies, whether driven by the government or the market, can also add to vulnerability — particularly if they overexploit natural resources. Under the Soviet development plan, irrigated cotton cultivation expanded in water-stressed Central Asia and led to the near disappearance of the Aral Sea, threatening the livelihoods of fishermen, herders and farmers. And clearing mangroves — the natural coastal buffers against storm surges — to make way for intensive farming or housing development, increases the physical vulnerability of coastal settlements, whether in Guinea or in Louisiana.\"\n\nConsider the following assumptions :\n1. Sustainable economic growth demands the use of creative potential of man.\n2. Intensive agriculture can lead to ecological backlash.\n3. Spread of the economic prosperity can adversely affect the ecology and environment.With reference to the passage, which of the above assumptions is/are valid ?",
    "o": [
      "1 only",
      "2 and 3 only",
      "1 and 3 only",
      "1, 2 and 3"
    ],
    "a": "D",
    "e": "All three assumptions are valid (d). Step 1: the passage says 'much of humankind's creative potential has been directed at adapting', and sustaining growth needs new adaptive technologies. So growth depends on human creativity: 1 is valid. Step 2: irrigated cotton led to the 'near disappearance of the Aral Sea ', and mangroves were cleared for intensive farming . Intensive agriculture can backfire on ecology: 2 is valid. Step 3: it also says ' growth has altered the environment ' and some growth strategies 'add to vulnerability'. So spreading prosperity can harm ecology: 3 is valid. Hence (a), (b) and (c) fail. Tip: an assumption is valid if the passage takes it for granted or shows it through an example. Answer as per the official UPSC answer key. Open this question's page →"
  },
  {
    "n": 15,
    "s": "Reading Comprehension",
    "tp": "Reading Comprehension",
    "mt": "UPSC 2012 CSAT PYQ",
    "d": "Medium",
    "f": "Direct / single-answer",
    "t": "Passage:\n\"Today’s developing economies use much less energy per capita than developed countries such as the United States did at similar incomes, showing the potential for lower-carbon growth. Adaptation and mitigation need to be integrated into a climate-smart development strategy that increases resilience, reduces the threat of further global warming, and improves development outcomes. Adaptation and mitigation measures can advance development, and prosperity can raise incomes and foster better institutions. A healthier population living in better-built houses and with access to bank loans and social security is better equipped to deal with a changing climate and its consequences. Advancing robust, resilient development policies that promote adaptation is needed today because changes in the climate, already begun, will increase even in the short term. The spread of economic prosperity has always been intertwined with adaptation to changing ecological conditions. But as growth has altered the environment and as environmental change has accelerated, sustaining growth and adaptability demands greater capacity to understand our environment, generate new adaptive technologies and practices, and diffuse them widely. As economic historians have explained, much of humankind’s creative potential has been directed at adapting to the changing world. But adaptation cannot cope with all the impacts related to climate change, especially as larger changes unfold in the long term. Countries cannot grow out of harm’s way fast enough to match the changing climate. And some growth strategies, whether driven by the government or the market, can also add to vulnerability — particularly if they overexploit natural resources. Under the Soviet development plan, irrigated cotton cultivation expanded in water-stressed Central Asia and led to the near disappearance of the Aral Sea, threatening the livelihoods of fishermen, herders and farmers. And clearing mangroves — the natural coastal buffers against storm surges — to make way for intensive farming or housing development, increases the physical vulnerability of coastal settlements, whether in Guinea or in Louisiana.\"\n\nWhich one of the following statements constitutes central theme of this passage ?",
    "o": [
      "Countries with greater economic prosperity are better equipped to deal with the consequences of climate change.",
      "Adaptation and mitigation should be integrated with development strategies.",
      "Rapid economic growth should not be pursued by both developed and developing economies.",
      "Some countries resort to over exploitation of natural resources for the sake of rapid development."
    ],
    "a": "B",
    "e": "'Integrate adaptation and mitigation with development' is correct (b). Step 1: the passage's key sentence is: 'Adaptation and mitigation need to be integrated into a climate-smart development strategy .' Everything else supports this point. Step 2: (a) is true (healthier, better-housed people cope better), but it is a supporting detail , not the main theme. (d) is also only an example (Aral Sea, mangroves). Step 3: (c) is wrong: the passage never says growth should not be pursued; it wants better, climate-smart growth. So (a), (c) and (d) fail. Tip: the central theme is usually a broad 'need to' or 'should' sentence. Examples and supporting facts are true but too narrow to be the theme. Answer as per the official UPSC answer key. Open this question's page →"
  },
  {
    "n": 16,
    "s": "Logical & Analytical Reasoning",
    "tp": "Logical Reasoning",
    "mt": "UPSC 2012 CSAT PYQ",
    "d": "Medium",
    "f": "Direct / single-answer",
    "t": "Consider the following statements:\n1. All artists are whimsical.\n2. Some artists are drug addicts.\n3. Frustrated people are prone to become drug addicts.From the above three statements it may be concluded that",
    "o": [
      "Artists are frustrated.",
      "Some drug addicts are whimsical.",
      "All frustrated people are drug addicts.",
      "Whimsical people are generally frustrated."
    ],
    "a": "B",
    "e": "'Some drug addicts are whimsical' is correct (b). Step 1: statement 1 says all artists are whimsical. Statement 2 says some artists are drug addicts. Step 2: those artists who are drug addicts are still artists, so they are whimsical. Therefore at least some drug addicts are whimsical. Step 3: (a) does not follow: the statements never say artists are frustrated. (c) fails: being 'prone to' addiction is not the same as all frustrated people being addicts. (d) fails: nothing links whimsical people to frustration. So (a), (c) and (d) fail. Tip: draw circles: put the 'artists' circle fully inside 'whimsical', then let 'drug addicts' overlap artists. The overlap sits inside 'whimsical'. Answer as per the official UPSC answer key. Open this question's page →"
  },
  {
    "n": 17,
    "s": "Logical & Analytical Reasoning",
    "tp": "Logical Reasoning",
    "mt": "UPSC 2012 CSAT PYQ",
    "d": "Medium",
    "f": "Direct / single-answer",
    "t": "Examine the following statements:\n1. Either A and B are of the same age or A is older than B.\n2. Either C and D are of the same age or D is older than C.\n3. B is older than C.Which one of the following conclusions can be drawn from the above statements?",
    "o": [
      "A is older than B.",
      "B and D are of the same age.",
      "D is older than C.",
      "A is older than C."
    ],
    "a": "D",
    "e": "'A is older than C' is correct (d). Step 1: statement 1 means A is the same age as B or older: A ≥ B . Statement 2 means D ≥ C . Statement 3 says B &gt; C . Step 2: join them: A ≥ B &gt; C, so A is definitely older than C (d). Step 3: (a) fails because A and B may be the same age. (b) fails because nothing links B and D. (c) fails because C and D may be the same age. So only (d) is certain. Tip: turn 'either the same age or older' into the sign ≥. Then chain the signs. A conclusion is certain only if every link holds; one 'may be equal' breaks a strict 'older than'. Answer as per the official UPSC answer key. Open this question's page →"
  },
  {
    "n": 18,
    "s": "Logical & Analytical Reasoning",
    "tp": "Logical Reasoning",
    "mt": "UPSC 2012 CSAT PYQ",
    "d": "Medium",
    "f": "Direct / single-answer",
    "t": "Examine the following statements:\n1. Only those who have a pair of binoculars can become the members of the birdwatcher's club.\n2. Some members of the birdwatcher's club have cameras.\n3. Those members who have cameras can take part in photo-contests.Which of the following conclusions can be drawn from the above statements?",
    "o": [
      "All those who have a pair of binoculars are members of the birdwatcher's club.",
      "All members of the birdwatcher's club have a pair of binoculars.",
      "All those who take part in photo-contests are members of the birdwatcher's club.",
      "No conclusion can be drawn."
    ],
    "a": "B",
    "e": "'All members have binoculars' is correct (b). Step 1: 'Only those who have binoculars can become members' means every member must have binoculars. So (b) follows directly. Step 2: (a) reverses it: having binoculars does not make you a member; it only makes you eligible . Step 3: (c) fails: statement 3 says members with cameras can take part in photo-contests, but it never says only members take part; outsiders may join too. Since (b) follows, (d) also fails. Tip: 'Only X can be Y' means 'every Y is X', not 'every X is Y'. Turning the sentence round is the most common trap in these questions. Answer as per the official UPSC answer key. Open this question's page →"
  },
  {
    "n": 19,
    "s": "Logical & Analytical Reasoning",
    "tp": "Logical Reasoning",
    "mt": "UPSC 2012 CSAT PYQ",
    "d": "Medium",
    "f": "Direct / single-answer",
    "t": "During the last summer vacation, Ankit went to a summer camp where he took part in hiking, swimming and boating. This summer, he is looking forward to a music camp where he hopes to sing, dance and learn to play the guitar. Based on the above information, four conclusions, as given below, have been made. Which one of these logically follows from the information given above?",
    "o": [
      "Ankit's parents want him to play the guitar.",
      "Ankit prefers music to outdoor activities.",
      "Ankit goes to some type of camp every summer.",
      "Ankit likes to sing and dance."
    ],
    "a": "D",
    "e": "'Ankit likes to sing and dance' is the key (d). Step 1: Ankit 'hopes to sing, dance and learn to play the guitar' at a camp he is 'looking forward to'. Looking forward to singing and dancing suggests he likes them. Step 2: (a) is wrong: his parents are never mentioned. (b) is wrong: we cannot compare his liking for music with outdoor activities; he enjoyed both camps. Step 3: (c) is wrong: two summers do not prove he goes every summer. So (a), (b) and (c) fail. Note: (d) is itself a mild inference, but it is the closest to the facts. Tip: choose the conclusion that needs the fewest extra assumptions. 'Every', 'prefers' and new people are signs of overreach. Answer as per the official UPSC answer key. Open this question's page →"
  },
  {
    "n": 20,
    "s": "Quantitative Aptitude & Numeracy",
    "tp": "Quantitative Aptitude",
    "mt": "UPSC 2012 CSAT PYQ",
    "d": "Medium",
    "f": "Direct / single-answer",
    "t": "Three persons A, B and C wore shirts of black, blue and orange colours (not necessarily in that order) and pants of green, yellow and orange (not necessarily in that order). No person wore shirt and pants of the same colour. Further, it is given that\n1. A did not wear shirt of black colour.\n2. B did not wear shirt of blue colour.\n3. C did not wear shirt of orange colour.\n4. A did not wear pants of green colour.\n5. B wore pants of orange colour.What were the colours of the pants and shirt worn by C, respectively?",
    "o": [
      "Orange and black",
      "Green and blue",
      "Yellow and blue",
      "Yellow and black"
    ],
    "a": "B",
    "e": "Green pants and blue shirt is correct (b). Step 1: pants first. B wore orange pants. A did not wear green, so A wore yellow and C wore green . Step 2: shirts. B cannot wear blue (clue 2) and cannot wear orange (same as his pants), so B wore black . Step 3: C did not wear an orange shirt (clue 3), so C wore blue , and A wore orange . Check: A's orange shirt differs from his yellow pants. So C wore green pants and a blue shirt, and (a), (c) and (d) fail. Tip: start with the most fixed clue (B's pants) and use 'no same colour' to cut options. A small grid of people vs colours makes this quick. Answer as per the official UPSC answer key. Open this question's page →"
  },
  {
    "n": 21,
    "s": "Logical & Analytical Reasoning",
    "tp": "Logical Reasoning",
    "mt": "UPSC 2012 CSAT PYQ",
    "d": "Medium",
    "f": "Direct / single-answer",
    "t": "Ten new TV shows started in January — 5 sitcoms, 3 drama and 2 news magazines. By April, only seven of the new shows were still on, five of them being sitcoms. Based on the above information, four conclusions, as given below, have been made. Which one of these logically follows from the information given above?",
    "o": [
      "Only one news magazine show is still going on.",
      "Only one of the drama shows is still on.",
      "At least one discontinued show was a drama.",
      "Viewers prefer sitcoms over drama."
    ],
    "a": "C",
    "e": "'At least one discontinued show was a drama' is correct (c). Step 1: 10 shows began; 7 were still on, and 5 of those were sitcoms. So all 5 sitcoms survived, and 3 shows were stopped , all from the 3 dramas and 2 news magazines. Step 2: there are only 2 news magazines, so at least one of the 3 stopped shows must be a drama. Step 3: (a) and (b) cannot be fixed; the survivors could be 2 dramas or 1 drama and 1 news show, or 2 news shows. (d) talks about viewers' choices, which the data does not show. So (a), (b) and (d) fail. Tip: 'at least' answers often come from counting: if 3 items must come from a group where one type has only 2, the other type must appear. Answer as per the official UPSC answer key. Open this question's page →"
  },
  {
    "n": 22,
    "s": "Logical & Analytical Reasoning",
    "tp": "Logical Reasoning",
    "mt": "UPSC 2012 CSAT PYQ",
    "d": "Medium",
    "f": "Direct / single-answer",
    "t": "Four men are waiting at Delhi airport for a Mumbai flight. Two are doctors and other two are businessmen. Two speak Gujarati and two speak Tamil. No two of the same profession speak the same language. Two are Muslims and two are Christians. No two of the same religion are of the same profession, nor do they speak same language. The Tamil speaking doctor is Christian.\n1. The Christian-businessman speaks Gujarati.\n2. The Gujarati-speaking doctor is a Muslim.Which of the above statements is/are correct conclusion/conclusions?",
    "o": [
      "1 only",
      "2 only",
      "Both 1 and 2",
      "Neither 1 nor 2"
    ],
    "a": "C",
    "e": "Both statements are correct (c). Step 1: no two of the same profession speak the same language, so each pair (doctors, businessmen) has one Gujarati and one Tamil speaker. Step 2: the Tamil-speaking doctor is Christian . The two doctors cannot share a religion, so the Gujarati doctor is Muslim : statement 2 is true. Step 3: the second Christian must be a businessman, and two Christians cannot speak the same language. Since one Christian speaks Tamil, the other speaks Gujarati : statement 1 is true. So (a), (b) and (d) fail. Tip: write the four people in a 2×2 table (doctor/businessman × Gujarati/Tamil) and fill religions using the 'no two the same' rules. Answer as per the official UPSC answer key. Open this question's page →"
  },
  {
    "n": 23,
    "s": "Reading Comprehension",
    "tp": "Reading Comprehension",
    "mt": "UPSC 2012 CSAT PYQ",
    "d": "Medium",
    "f": "Direct / single-answer",
    "t": "Consider the following statements: \"Though quite expensive, television is not a luxury item, as one can learn many things through television\". Which one of the following is a valid inference from the above statements?",
    "o": [
      "All expensive things are regarded as luxury.",
      "All essential things for learning are not luxury.",
      "Television is essential for learning.",
      "Television is not a luxury item."
    ],
    "a": "D",
    "e": "'Television is not a luxury item' is correct (d). Step 1: the statement plainly says television 'is not a luxury item ' although it is expensive. That is a direct, valid inference. Step 2: (a) is wrong: 'though quite expensive' actually shows that expensive things are not always luxuries. (b) is wrong: one example (TV) does not prove a rule about all learning items. Step 3: (c) is wrong: the statement says one 'can learn many things' through TV, which does not make TV essential for learning. So (a), (b) and (c) fail. Tip: the safest inference restates what is said. Options that turn one example into a rule ('all') or 'can help' into 'essential' go too far. Answer as per the official UPSC answer key. Open this question's page →"
  },
  {
    "n": 24,
    "s": "Quantitative Aptitude & Numeracy",
    "tp": "Quantitative Aptitude",
    "mt": "UPSC 2012 CSAT PYQ",
    "d": "Medium",
    "f": "Direct / single-answer",
    "t": "Mr. Kumar drives to work at an average speed of 48 km/h. The time taken to cover the first 60% of the distance is 10 minutes more than the time taken to cover the remaining distance. How far is his office?",
    "o": [
      "30 km",
      "40 km",
      "45 km",
      "48 km"
    ],
    "a": "B",
    "e": "40 km is correct (b). Step 1: the speed is the same all the way, so time depends only on distance. The first part is 60% of the distance and the rest is 40% . The 10-minute gap comes from the extra 20% of the distance. Step 2: in 10 minutes at 48 km/h he covers 48 × 10/60 = 8 km . So 20% of the distance = 8 km. Step 3: the full distance = 8 × 5 = 40 km . Check: 24 km takes 30 min, 16 km takes 20 min, a 10-minute gap. So (a), (c) and (d) fail. Tip: at a constant speed, a time difference equals a distance difference. Turn minutes into km first and the rest is simple percentage. Answer as per the official UPSC answer key. Open this question's page →"
  },
  {
    "n": 25,
    "s": "Quantitative Aptitude & Numeracy",
    "tp": "Quantitative Aptitude",
    "mt": "UPSC 2012 CSAT PYQ",
    "d": "Medium",
    "f": "Direct / single-answer",
    "t": "Gita is prettier than Sita but not as pretty as Rita. Then,",
    "o": [
      "Sita is not as pretty as Gita.",
      "Sita is prettier than Rita.",
      "Rita is not as pretty as Gita.",
      "Gita is prettier than Rita."
    ],
    "a": "A",
    "e": "'Sita is not as pretty as Gita' is correct (a). Step 1: 'Gita is prettier than Sita' gives Gita &gt; Sita . Step 2: 'but not as pretty as Rita' gives Rita &gt; Gita . So the order is Rita &gt; Gita &gt; Sita . Step 3: (a) says Sita is not as pretty as Gita, which is true. (b) says Sita is prettier than Rita, but Sita is last. (c) says Rita is not as pretty as Gita, but Rita is first. (d) says Gita is prettier than Rita, the opposite of the second clue. So (b), (c) and (d) fail. Tip: turn each comparison into a '&gt;' sign and line everyone up from top to bottom. Then check each option against the line. Answer as per the official UPSC answer key. Open this question's page →"
  },
  {
    "n": 26,
    "s": "Quantitative Aptitude & Numeracy",
    "tp": "Quantitative Aptitude",
    "mt": "UPSC 2012 CSAT PYQ",
    "d": "Medium",
    "f": "Direct / single-answer",
    "t": "Given that,\n1. A is the brother of B.\n2. C is the father of A.\n3. D is the brother of E.\n4. E is the daughter of B.Then the uncle of D is",
    "o": [
      "A",
      "B",
      "C",
      "E"
    ],
    "a": "A",
    "e": "A is correct (a). Step 1: E is the daughter of B, and D is the brother of E. So D is also a child of B . Step 2: A is the brother of B. So A is the brother of D's parent. Step 3: a parent's brother is an uncle , so A is D's uncle. B is D's parent, C is D's grandfather (C is the father of A, and so also of B, since A and B are brothers), and E is D's sister. So (b), (c) and (d) fail. Tip: draw a small family tree. Put B in the middle, A beside B as a sibling, C above them and D and E below B. The uncle is then easy to see. Answer as per the official UPSC answer key. Open this question's page →"
  },
  {
    "n": 27,
    "s": "Logical & Analytical Reasoning",
    "tp": "Logical Reasoning",
    "mt": "UPSC 2012 CSAT PYQ",
    "d": "Medium",
    "f": "Direct / single-answer",
    "t": "Examine the following statements:\n1. Rama scored more than Rani.\n2. Rani scored less than Ratna.\n3. Ratna scored more than Rama.\n4. Padma scored more than Rama but less than Ratna.Who scored the highest?",
    "o": [
      "Rama",
      "Padma",
      "Rani",
      "Ratna"
    ],
    "a": "D",
    "e": "Ratna is correct (d). Step 1: statement 1 gives Rama &gt; Rani . Statement 3 gives Ratna &gt; Rama . Statement 4 puts Padma between them: Ratna &gt; Padma &gt; Rama . Step 2: put them in one line: Ratna &gt; Padma &gt; Rama &gt; Rani . Statement 2 (Rani &lt; Ratna) agrees with this. Step 3: Ratna is at the top. Rama is third, Padma second and Rani last, so (a), (b) and (c) fail. Tip: write each clue as a '&gt;' sign and slot every new name into one single line. 'Scored less than' is just the same sign read the other way; turn all clues into 'more than' form so you do not mix up directions. Answer as per the official UPSC answer key. Open this question's page →"
  },
  {
    "n": 28,
    "s": "Reading Comprehension",
    "tp": "Reading Comprehension",
    "mt": "UPSC 2012 CSAT PYQ",
    "d": "Medium",
    "f": "Direct / single-answer",
    "t": "Passage:\n\"Invasions of exotic species into new geographic areas sometimes occur naturally and without human agency. However, human actions have increased this trickle to a flood. Human-caused introductions may occur either accidentally as a consequence of human transport, or intentionally but illegally to serve some private purpose or legitimately to procure some hoped-for public benefit by bringing a pest under control, producing new agricultural products or providing novel recreational opportunities. Many introduced species are assimilated into communities without much obvious effect. However, some have been responsible for dramatic changes to native species and natural communities. For example, the accidental introduction of the brown tree snake Boiga irregularis into Guam, an island in the Pacific, has through nest predation reduced 10 endemic forest bird species to the point of extinction. One of the major reasons for the world’s great biodiversity is the occurrence of centers of endemism so that similar habitats in different parts of the world are occupied by different groups of species that happen to have evolved there. If every species naturally had access to everywhere on the globe, we might expect a relatively small number of successful species to become dominant in each biome. The extent to which this homogenization can happen naturally is restricted by the limited powers of dispersal of most species in the face of the physical barriers that exist to dispersal. By virtue of the transport opportunities offered by humans, these barriers have been breached by an ever-increasing number of exotic species. The effects of introductions have been to convert a hugely diverse range of local community compositions into something much more homogeneous. It would be wrong, however, to conclude that introducing species to a region will inevitably cause a decline in species richness there. For example, there are numerous species of plants, invertebrates and vertebrates found in continental Europe but absent from the British Isles (many because they have so far failed to recolonize after the last glaciations). Their introduction would be likely to augment British biodiversity. The significant detrimental effect noted above arises where aggressive species provide a novel challenge to endemic biotas ill-equipped to deal with them.\"\n\nWith reference to the passage, which of the following statements is correct ?",
    "o": [
      "Introduction of exotic species into new geographical areas always leads to reduced biodiversity.",
      "Exotic species introduced by man into new areas have always greatly altered the native ecosystems.",
      "Man is the only reason to convert a hugely diverse range of local community compositions into more homogeneous ones.",
      "None of the statements (a), (b) and (c) is correct in this context."
    ],
    "a": "D",
    "e": "None of the statements is correct (d). Step 1: (a) says introductions always reduce biodiversity. The passage says this is 'wrong' and that bringing continental species to Britain would ' augment British biodiversity '. Step 2: (b) says introduced species have always greatly changed native systems. The passage says 'many introduced species are assimilated without much obvious effect '. Step 3: (c) says man is the only cause of homogenization. The passage says invasions also 'occur naturally ', even if humans turned the trickle into a flood. So (a), (b) and (c) all fail. Tip: words like 'always' and 'only' in options are warning signs. One counter-example in the passage is enough to reject them. Answer as per the official UPSC answer key. Open this question's page →"
  },
  {
    "n": 29,
    "s": "Reading Comprehension",
    "tp": "Reading Comprehension",
    "mt": "UPSC 2012 CSAT PYQ",
    "d": "Medium",
    "f": "Direct / single-answer",
    "t": "Passage:\n\"Invasions of exotic species into new geographic areas sometimes occur naturally and without human agency. However, human actions have increased this trickle to a flood. Human-caused introductions may occur either accidentally as a consequence of human transport, or intentionally but illegally to serve some private purpose or legitimately to procure some hoped-for public benefit by bringing a pest under control, producing new agricultural products or providing novel recreational opportunities. Many introduced species are assimilated into communities without much obvious effect. However, some have been responsible for dramatic changes to native species and natural communities. For example, the accidental introduction of the brown tree snake Boiga irregularis into Guam, an island in the Pacific, has through nest predation reduced 10 endemic forest bird species to the point of extinction. One of the major reasons for the world’s great biodiversity is the occurrence of centers of endemism so that similar habitats in different parts of the world are occupied by different groups of species that happen to have evolved there. If every species naturally had access to everywhere on the globe, we might expect a relatively small number of successful species to become dominant in each biome. The extent to which this homogenization can happen naturally is restricted by the limited powers of dispersal of most species in the face of the physical barriers that exist to dispersal. By virtue of the transport opportunities offered by humans, these barriers have been breached by an ever-increasing number of exotic species. The effects of introductions have been to convert a hugely diverse range of local community compositions into something much more homogeneous. It would be wrong, however, to conclude that introducing species to a region will inevitably cause a decline in species richness there. For example, there are numerous species of plants, invertebrates and vertebrates found in continental Europe but absent from the British Isles (many because they have so far failed to recolonize after the last glaciations). Their introduction would be likely to augment British biodiversity. The significant detrimental effect noted above arises where aggressive species provide a novel challenge to endemic biotas ill-equipped to deal with them.\"\n\nWhy does man introduce exotic species into new geographical areas ?\n1. To breed exotic species with local varieties.\n2. To increase agricultural productivity.\n3. For beautification and landscaping.Which of the above statements is/are correct ?",
    "o": [
      "1 only",
      "2 and 3 only",
      "1 and 3 only",
      "1, 2 and 3"
    ],
    "a": "D",
    "e": "All three is the official key (d). Step 1: the passage lists reasons for deliberate introductions: controlling pests, ' producing new agricultural products ' and ' providing novel recreational opportunities '. Step 2: new agricultural products fit raising farm productivity (2). Recreational uses are read broadly to cover beautification and landscaping (3). Step 3: UPSC also reads 'new agricultural products' as covering breeding with local varieties (1). Note: statement 1 is DOUBTFUL — breeding is never mentioned, so (b) '2 and 3 only' is arguable. UPSC's key, however, is (d). Tip: when the passage gives a general reason ('new products'), UPSC sometimes accepts specific examples of it. Choose the key, but note where the text is thin. Answer as per the official UPSC answer key. Open this question's page →"
  },
  {
    "n": 30,
    "s": "Reading Comprehension",
    "tp": "Reading Comprehension",
    "mt": "UPSC 2012 CSAT PYQ",
    "d": "Medium",
    "f": "Direct / single-answer",
    "t": "Passage:\n\"Invasions of exotic species into new geographic areas sometimes occur naturally and without human agency. However, human actions have increased this trickle to a flood. Human-caused introductions may occur either accidentally as a consequence of human transport, or intentionally but illegally to serve some private purpose or legitimately to procure some hoped-for public benefit by bringing a pest under control, producing new agricultural products or providing novel recreational opportunities. Many introduced species are assimilated into communities without much obvious effect. However, some have been responsible for dramatic changes to native species and natural communities. For example, the accidental introduction of the brown tree snake Boiga irregularis into Guam, an island in the Pacific, has through nest predation reduced 10 endemic forest bird species to the point of extinction. One of the major reasons for the world’s great biodiversity is the occurrence of centers of endemism so that similar habitats in different parts of the world are occupied by different groups of species that happen to have evolved there. If every species naturally had access to everywhere on the globe, we might expect a relatively small number of successful species to become dominant in each biome. The extent to which this homogenization can happen naturally is restricted by the limited powers of dispersal of most species in the face of the physical barriers that exist to dispersal. By virtue of the transport opportunities offered by humans, these barriers have been breached by an ever-increasing number of exotic species. The effects of introductions have been to convert a hugely diverse range of local community compositions into something much more homogeneous. It would be wrong, however, to conclude that introducing species to a region will inevitably cause a decline in species richness there. For example, there are numerous species of plants, invertebrates and vertebrates found in continental Europe but absent from the British Isles (many because they have so far failed to recolonize after the last glaciations). Their introduction would be likely to augment British biodiversity. The significant detrimental effect noted above arises where aggressive species provide a novel challenge to endemic biotas ill-equipped to deal with them.\"\n\nHow is homogenization prevented under natural conditions ?",
    "o": [
      "Evolution of groups of species specific to local habitats.",
      "Presence of oceans and mountain ranges.",
      "Strong adaptation of groups of species to local physical and climatic conditions.",
      "All the statements (a), (b) and (c) given above are correct in this context."
    ],
    "a": "D",
    "e": "All three is correct (d). Step 1: the passage says biodiversity is high because of ' centers of endemism ': similar habitats elsewhere hold different species 'that happen to have evolved there '. That supports (a) local evolution and (c) adaptation to local conditions. Step 2: it adds that natural homogenization is limited by species' poor dispersal 'in the face of the physical barriers '. Oceans and mountain ranges are such barriers (b). Step 3: all three work together, so (d) is right and any single option is incomplete. Tip: when several options each match a different sentence of the passage and none contradicts it, 'all of the above' is likely. Check that each one has textual support first. Answer as per the official UPSC answer key. Open this question's page →"
  },
  {
    "n": 31,
    "s": "Reading Comprehension",
    "tp": "Reading Comprehension",
    "mt": "UPSC 2012 CSAT PYQ",
    "d": "Medium",
    "f": "Direct / single-answer",
    "t": "Passage:\n\"Invasions of exotic species into new geographic areas sometimes occur naturally and without human agency. However, human actions have increased this trickle to a flood. Human-caused introductions may occur either accidentally as a consequence of human transport, or intentionally but illegally to serve some private purpose or legitimately to procure some hoped-for public benefit by bringing a pest under control, producing new agricultural products or providing novel recreational opportunities. Many introduced species are assimilated into communities without much obvious effect. However, some have been responsible for dramatic changes to native species and natural communities. For example, the accidental introduction of the brown tree snake Boiga irregularis into Guam, an island in the Pacific, has through nest predation reduced 10 endemic forest bird species to the point of extinction. One of the major reasons for the world’s great biodiversity is the occurrence of centers of endemism so that similar habitats in different parts of the world are occupied by different groups of species that happen to have evolved there. If every species naturally had access to everywhere on the globe, we might expect a relatively small number of successful species to become dominant in each biome. The extent to which this homogenization can happen naturally is restricted by the limited powers of dispersal of most species in the face of the physical barriers that exist to dispersal. By virtue of the transport opportunities offered by humans, these barriers have been breached by an ever-increasing number of exotic species. The effects of introductions have been to convert a hugely diverse range of local community compositions into something much more homogeneous. It would be wrong, however, to conclude that introducing species to a region will inevitably cause a decline in species richness there. For example, there are numerous species of plants, invertebrates and vertebrates found in continental Europe but absent from the British Isles (many because they have so far failed to recolonize after the last glaciations). Their introduction would be likely to augment British biodiversity. The significant detrimental effect noted above arises where aggressive species provide a novel challenge to endemic biotas ill-equipped to deal with them.\"\n\nHow have the human beings influenced the biodiversity ?\n1. By smuggling live organisms.\n2. By building highways.\n3. By making ecosystems sensitive so that new species are not allowed.\n4. By ensuring that new species do not have major impact on local species.Which of the statements given above are correct ?",
    "o": [
      "1 and 2",
      "2 and 3",
      "1 and 3",
      "2 and 4"
    ],
    "a": "A",
    "e": "1 and 2 are correct (a). Step 1: the passage says introductions may be ' intentionally but illegally ' made for private purposes, which matches smuggling live organisms (1). Step 2: it says ' transport opportunities offered by humans ' have breached natural barriers. Highways are such transport routes (2). Step 3: statements 3 and 4 claim humans protect ecosystems from new species. The passage says the opposite: humans turned 'this trickle to a flood' and caused dramatic harm, as on Guam. So 3 and 4 are wrong, and (b), (c) and (d) fail. Tip: check the direction of the passage. Here humans are blamed for spreading species, so options showing humans as protectors go against it. Answer as per the official UPSC answer key. Open this question's page →"
  },
  {
    "n": 32,
    "s": "Reading Comprehension",
    "tp": "Reading Comprehension",
    "mt": "UPSC 2012 CSAT PYQ",
    "d": "Medium",
    "f": "Direct / single-answer",
    "t": "Passage:\n\"Invasions of exotic species into new geographic areas sometimes occur naturally and without human agency. However, human actions have increased this trickle to a flood. Human-caused introductions may occur either accidentally as a consequence of human transport, or intentionally but illegally to serve some private purpose or legitimately to procure some hoped-for public benefit by bringing a pest under control, producing new agricultural products or providing novel recreational opportunities. Many introduced species are assimilated into communities without much obvious effect. However, some have been responsible for dramatic changes to native species and natural communities. For example, the accidental introduction of the brown tree snake Boiga irregularis into Guam, an island in the Pacific, has through nest predation reduced 10 endemic forest bird species to the point of extinction. One of the major reasons for the world’s great biodiversity is the occurrence of centers of endemism so that similar habitats in different parts of the world are occupied by different groups of species that happen to have evolved there. If every species naturally had access to everywhere on the globe, we might expect a relatively small number of successful species to become dominant in each biome. The extent to which this homogenization can happen naturally is restricted by the limited powers of dispersal of most species in the face of the physical barriers that exist to dispersal. By virtue of the transport opportunities offered by humans, these barriers have been breached by an ever-increasing number of exotic species. The effects of introductions have been to convert a hugely diverse range of local community compositions into something much more homogeneous. It would be wrong, however, to conclude that introducing species to a region will inevitably cause a decline in species richness there. For example, there are numerous species of plants, invertebrates and vertebrates found in continental Europe but absent from the British Isles (many because they have so far failed to recolonize after the last glaciations). Their introduction would be likely to augment British biodiversity. The significant detrimental effect noted above arises where aggressive species provide a novel challenge to endemic biotas ill-equipped to deal with them.\"\n\nWhat can be the impact of invasion of exotic species on an ecosystem ?\n1. Erosion of endemic species.\n2. Change in the species composition of the community of the ecosystem.Select the correct answer using the codes given below :",
    "o": [
      "1 only",
      "2 only",
      "Both 1 and 2",
      "Neither 1 nor 2"
    ],
    "a": "C",
    "e": "Both 1 and 2 are correct (c). Step 1: the brown tree snake brought to Guam reduced 10 endemic bird species to near extinction. That is erosion of endemic species (1). Step 2: the passage says introductions have turned diverse local communities into 'something much more homogeneous '. That is a change in species composition (2). Step 3: since both are directly supported, (a), (b) and (d) fail. Tip: 'can be the impact' asks what is possible, not what always happens. The passage also says some species fit in without much effect, but one clear example of harm is enough to show what invasions can do. Match each statement to a fact or example in the passage. Answer as per the official UPSC answer key. Open this question's page →"
  },
  {
    "n": 33,
    "s": "Reading Comprehension",
    "tp": "Reading Comprehension",
    "mt": "UPSC 2012 CSAT PYQ",
    "d": "Medium",
    "f": "Direct / single-answer",
    "t": "Passage:\n\"Most champions of democracy have been rather reticent in suggesting that democracy would itself promote development and enhancement of social welfare — they have tended to see them as good but distinctly separate and largely independent goals. The detractors of democracy, on the other hand, seemed to have been quite willing to express their diagnosis of what they see as serious tensions between democracy and development. The theorists of the practical split — “Make up your mind : do you want democracy, or instead, do you want development ?” — often came, at least to start with, from East Asian countries, and their voice grew in influence as several of these countries were immensely successful — through the 1970s and 1980s and even later — in promoting economic growth without pursuing democracy. To deal with these issues we have to pay particular attention to both the content of what can be called development and to the interpretation of democracy (in particular to the respective roles of voting and of public reasoning). The assessment of development cannot be divorced from the lives that people can lead and the real freedom that they enjoy. Development can scarcely be seen merely in terms of enhancement of inanimate objects of convenience, such as a rise in the GNP (or in personal incomes), or industrialization — important as they may be as means to the real ends. Their value must depend on what they do to the lives and freedom of the people involved, which must be central to the idea of development. If development is understood in a broader way, with a focus on human lives, then it becomes immediately clear that the relation between development and democracy has to be seen partly in terms of their constitutive connection, rather than only through their external links. Even though the question has often been asked whether political freedom is “conducive to development”, we must not miss the crucial recognition that political liberties and democratic rights are among the “constituent components” of development. Their relevance for development does not have to be established indirectly through their contribution to the growth of GNP.\"\n\nAccording to the passage, why is a serious tension perceived between democracy and development by the detractors of democracy ?",
    "o": [
      "Democracy and development are distinct and separate goals.",
      "Economic growth can be promoted successfully without pursuing a democratic system of governance.",
      "Non-democratic regimes deliver economic growth faster and far more successfully than democratic ones.",
      "All the statements (a), (b) and (c) given above are correct in this context."
    ],
    "a": "B",
    "e": "(b) is correct. Step 1: the detractors' view came from East Asian countries that were 'immensely successful… in promoting economic growth without pursuing democracy '. That success is why they saw tension between the two. Step 2: (a) is wrong: seeing democracy and development as separate goals is the view of the champions of democracy, not the detractors. Step 3: (c) is wrong: the passage never says non-democracies grow faster or more successfully than democracies; it makes no comparison. Since (a) and (c) fail, (d) fails too. Tip: when a passage presents two groups, tag each idea with its group. Many wrong options quote one side's view as the other side's. Answer as per the official UPSC answer key. Open this question's page →"
  },
  {
    "n": 34,
    "s": "Reading Comprehension",
    "tp": "Reading Comprehension",
    "mt": "UPSC 2012 CSAT PYQ",
    "d": "Medium",
    "f": "Direct / single-answer",
    "t": "Passage:\n\"Most champions of democracy have been rather reticent in suggesting that democracy would itself promote development and enhancement of social welfare — they have tended to see them as good but distinctly separate and largely independent goals. The detractors of democracy, on the other hand, seemed to have been quite willing to express their diagnosis of what they see as serious tensions between democracy and development. The theorists of the practical split — “Make up your mind : do you want democracy, or instead, do you want development ?” — often came, at least to start with, from East Asian countries, and their voice grew in influence as several of these countries were immensely successful — through the 1970s and 1980s and even later — in promoting economic growth without pursuing democracy. To deal with these issues we have to pay particular attention to both the content of what can be called development and to the interpretation of democracy (in particular to the respective roles of voting and of public reasoning). The assessment of development cannot be divorced from the lives that people can lead and the real freedom that they enjoy. Development can scarcely be seen merely in terms of enhancement of inanimate objects of convenience, such as a rise in the GNP (or in personal incomes), or industrialization — important as they may be as means to the real ends. Their value must depend on what they do to the lives and freedom of the people involved, which must be central to the idea of development. If development is understood in a broader way, with a focus on human lives, then it becomes immediately clear that the relation between development and democracy has to be seen partly in terms of their constitutive connection, rather than only through their external links. Even though the question has often been asked whether political freedom is “conducive to development”, we must not miss the crucial recognition that political liberties and democratic rights are among the “constituent components” of development. Their relevance for development does not have to be established indirectly through their contribution to the growth of GNP.\"\n\nAccording to the passage, what should be the ultimate assessment/aim/view of development ?",
    "o": [
      "Rise in the per capita income and industrial growth rates.",
      "Improvement in the Human Development Index and GNP.",
      "Rise in the savings and consumption trends.",
      "Extent of real freedom that citizens enjoy."
    ],
    "a": "D",
    "e": "'Extent of real freedom' is correct (d). Step 1: the passage says development 'cannot be divorced from the lives that people can lead and the real freedom that they enjoy ', which 'must be central to the idea of development'. Step 2: (a) incomes and industrial growth and (b) GNP are called only ' means to the real ends ', not the aim itself. The HDI is not mentioned. Step 3: (c) savings and consumption are not mentioned at all. So (a), (b) and (c) fail. Tip: the author is drawing on the idea of 'development as freedom'. When a passage separates means from ends, the 'ultimate aim' question always wants the end, not the means like GNP or income. Answer as per the official UPSC answer key. Open this question's page →"
  },
  {
    "n": 35,
    "s": "Reading Comprehension",
    "tp": "Reading Comprehension",
    "mt": "UPSC 2012 CSAT PYQ",
    "d": "Medium",
    "f": "Direct / single-answer",
    "t": "Passage:\n\"Most champions of democracy have been rather reticent in suggesting that democracy would itself promote development and enhancement of social welfare — they have tended to see them as good but distinctly separate and largely independent goals. The detractors of democracy, on the other hand, seemed to have been quite willing to express their diagnosis of what they see as serious tensions between democracy and development. The theorists of the practical split — “Make up your mind : do you want democracy, or instead, do you want development ?” — often came, at least to start with, from East Asian countries, and their voice grew in influence as several of these countries were immensely successful — through the 1970s and 1980s and even later — in promoting economic growth without pursuing democracy. To deal with these issues we have to pay particular attention to both the content of what can be called development and to the interpretation of democracy (in particular to the respective roles of voting and of public reasoning). The assessment of development cannot be divorced from the lives that people can lead and the real freedom that they enjoy. Development can scarcely be seen merely in terms of enhancement of inanimate objects of convenience, such as a rise in the GNP (or in personal incomes), or industrialization — important as they may be as means to the real ends. Their value must depend on what they do to the lives and freedom of the people involved, which must be central to the idea of development. If development is understood in a broader way, with a focus on human lives, then it becomes immediately clear that the relation between development and democracy has to be seen partly in terms of their constitutive connection, rather than only through their external links. Even though the question has often been asked whether political freedom is “conducive to development”, we must not miss the crucial recognition that political liberties and democratic rights are among the “constituent components” of development. Their relevance for development does not have to be established indirectly through their contribution to the growth of GNP.\"\n\nWhat does a “constitutive” connection between democracy and development imply ?",
    "o": [
      "The relation between them has to be seen through external links.",
      "Political and civil rights only can lead to economic development.",
      "Political liberties and democratic rights are essential elements of development.",
      "None of the statements (a), (b) and (c) given above is correct in this context."
    ],
    "a": "C",
    "e": "(c) is correct. Step 1: the passage says political liberties and democratic rights are ' among the constituent components of development '. 'Constitutive' means they are part of what development is, not just a cause of it. Step 2: (a) is wrong: the author says the link should be seen 'partly in terms of their constitutive connection, rather than only through their external links '. Step 3: (b) is wrong because of ' only ': the passage does not say rights alone lead to economic growth; it says their value need not be shown through GNP at all. Since (c) is right, (d) fails. Tip: 'constitutive' = 'part of the make-up'. Think of bricks in a wall, not a tool used to build it. Answer as per the official UPSC answer key. Open this question's page →"
  },
  {
    "n": 36,
    "s": "Reading Comprehension",
    "tp": "Reading Comprehension",
    "mt": "UPSC 2012 CSAT PYQ",
    "d": "Medium",
    "f": "Direct / single-answer",
    "t": "Passage:\n\"The need for Competition Law becomes more evident when foreign direct investment (FDI) is liberalised. The impact of FDI is not always pro-competitive. Very often FDI takes the form of a foreign corporation acquiring a domestic enterprise or establishing a joint venture with one. By making such an acquisition the foreign investor may substantially lessen competition and gain a dominant position in the relevant market, thus charging higher prices. Another scenario is where the affiliates of two separate multinational companies (MNCs) have been established in competition with one another in a particular developing economy, following the liberalisation of FDI. Subsequently, the parent companies overseas merge. With the affiliates no longer remaining independent, competition in the host country may be virtually eliminated and the prices of the products may be artificially inflated. Most of these adverse consequences of mergers and acquisitions by MNCs can be avoided if an effective competition law is in place. Also, an economy that has implemented an effective competition law is in a better position to attract FDI than one that has not. This is not just because most MNCs are expected to be accustomed to the operation of such a law in their home countries and know how to deal with such concerns but also that MNCs expect competition authorities to ensure a level playing field between domestic and foreign firms.\"\n\nWith reference to the passage, consider the following statements :\n1. It is desirable that the impact of Foreign Direct Investment should be pro-competitive.\n2. The entry of foreign investors invariably leads to the inflated prices in domestic markets.Which of the statements given above is/are correct ?",
    "o": [
      "1 only",
      "2 only",
      "Both 1 and 2",
      "Neither 1 nor 2"
    ],
    "a": "A",
    "e": "Only statement 1 is correct (a). Step 1: the passage begins by saying the impact of FDI ' is not always pro-competitive ' and shows how it can harm competition. This implies it is desirable for FDI to be pro-competitive: 1 is right. Step 2: statement 2 says foreign entry invariably inflates prices. The passage says a dominant investor ' may ' charge higher prices and prices ' may be artificially inflated' in certain cases like mergers. 'May' is not 'always', so 2 is wrong. Step 3: hence (b), (c) and (d) fail. Tip: 'invariably', 'always' and 'never' need equally strong words in the passage. If the passage says 'may' or 'can', the strong option fails. Answer as per the official UPSC answer key. Open this question's page →"
  },
  {
    "n": 37,
    "s": "Reading Comprehension",
    "tp": "Reading Comprehension",
    "mt": "UPSC 2012 CSAT PYQ",
    "d": "Medium",
    "f": "Direct / single-answer",
    "t": "Passage:\n\"The need for Competition Law becomes more evident when foreign direct investment (FDI) is liberalised. The impact of FDI is not always pro-competitive. Very often FDI takes the form of a foreign corporation acquiring a domestic enterprise or establishing a joint venture with one. By making such an acquisition the foreign investor may substantially lessen competition and gain a dominant position in the relevant market, thus charging higher prices. Another scenario is where the affiliates of two separate multinational companies (MNCs) have been established in competition with one another in a particular developing economy, following the liberalisation of FDI. Subsequently, the parent companies overseas merge. With the affiliates no longer remaining independent, competition in the host country may be virtually eliminated and the prices of the products may be artificially inflated. Most of these adverse consequences of mergers and acquisitions by MNCs can be avoided if an effective competition law is in place. Also, an economy that has implemented an effective competition law is in a better position to attract FDI than one that has not. This is not just because most MNCs are expected to be accustomed to the operation of such a law in their home countries and know how to deal with such concerns but also that MNCs expect competition authorities to ensure a level playing field between domestic and foreign firms.\"\n\nAccording to the passage, how does a foreign investor dominate the relevant domestic market ?\n1. Multinational companies get accustomed to domestic laws.\n2. Foreign companies establish joint ventures with domestic companies.\n3. Affiliates in a particular market/sector lose their independence as their parent companies overseas merge.\n4. Foreign companies lower the cost of their products as compared to that of products of domestic companies.Which of the statements given above are correct ?",
    "o": [
      "1 and 2 only",
      "2 and 3 only",
      "1, 2 and 3 only",
      "1, 2, 3 and 4"
    ],
    "a": "B",
    "e": "2 and 3 are correct (b). Step 1: the passage says a foreign investor may gain a dominant position by acquiring a domestic firm or setting up a joint venture with one (2). Step 2: it also says when parent MNCs overseas merge , their local affiliates stop competing and competition 'may be virtually eliminated' (3). Step 3: statement 1 is wrong: MNCs are used to competition law in their home countries, and that is a reason they invest, not how they dominate. Statement 4 is wrong: dominance leads to higher prices, not lower costs. So (a), (c) and (d) fail. Tip: answer the exact question ('how does it dominate') and ignore true facts that answer a different one. Answer as per the official UPSC answer key. Open this question's page →"
  },
  {
    "n": 38,
    "s": "Reading Comprehension",
    "tp": "Reading Comprehension",
    "mt": "UPSC 2012 CSAT PYQ",
    "d": "Medium",
    "f": "Direct / single-answer",
    "t": "Passage:\n\"The need for Competition Law becomes more evident when foreign direct investment (FDI) is liberalised. The impact of FDI is not always pro-competitive. Very often FDI takes the form of a foreign corporation acquiring a domestic enterprise or establishing a joint venture with one. By making such an acquisition the foreign investor may substantially lessen competition and gain a dominant position in the relevant market, thus charging higher prices. Another scenario is where the affiliates of two separate multinational companies (MNCs) have been established in competition with one another in a particular developing economy, following the liberalisation of FDI. Subsequently, the parent companies overseas merge. With the affiliates no longer remaining independent, competition in the host country may be virtually eliminated and the prices of the products may be artificially inflated. Most of these adverse consequences of mergers and acquisitions by MNCs can be avoided if an effective competition law is in place. Also, an economy that has implemented an effective competition law is in a better position to attract FDI than one that has not. This is not just because most MNCs are expected to be accustomed to the operation of such a law in their home countries and know how to deal with such concerns but also that MNCs expect competition authorities to ensure a level playing field between domestic and foreign firms.\"\n\nWhat is the inference from this passage ?",
    "o": [
      "Foreign investors and multinational companies always dominate domestic market.",
      "It is not in the best interest of domestic economy to allow mergers of companies.",
      "With competition law, it is easy to ensure a level playing field between domestic and foreign firms.",
      "For countries with open economy, Foreign Direct Investment is essential for growth."
    ],
    "a": "C",
    "e": "(c) is correct. Step 1: the passage says most harms of MNC mergers 'can be avoided if an effective competition law is in place', and that MNCs expect competition authorities to ' ensure a level playing field between domestic and foreign firms'. Step 2: (a) is wrong because of ' always ': the passage only describes situations where foreign firms may dominate. Step 3: (b) is wrong: the passage does not oppose mergers as such; it wants them checked by competition law. (d) is wrong: whether FDI is essential for growth is never discussed. So (a), (b) and (d) fail. Tip: the best inference usually echoes the passage's conclusion (here, the value of competition law). Options with 'always' or new topics are traps. Answer as per the official UPSC answer key. Open this question's page →"
  },
  {
    "n": 39,
    "s": "Logical & Analytical Reasoning",
    "tp": "Logical Reasoning",
    "mt": "UPSC 2012 CSAT PYQ",
    "d": "Medium",
    "f": "Direct / single-answer",
    "t": "Examine the following statements:\n1. I watch TV only if I am bored.\n2. I am never bored when I have my brother's company.\n3. Whenever I go to the theatre, I take my brother along.Which one of the following conclusions is valid in the context of the above statements?",
    "o": [
      "If I am bored, I watch TV.",
      "If I am bored, I seek my brother's company.",
      "If I am not with my brother, then I watch TV.",
      "If I am not bored, I do not watch TV."
    ],
    "a": "D",
    "e": "(d) is correct. Step 1: 'I watch TV only if I am bored' means: if I watch TV, I am bored. Its valid flip (contrapositive) is: if I am not bored , I do not watch TV. That is (d). Step 2: (a) reverses the rule; being bored does not force me to watch TV. Step 3: (b) is wrong: the statements say I am never bored with my brother, not that boredom makes me seek him. (c) is wrong: being without my brother does not prove I am bored, and even boredom does not force TV. So (a), (b) and (c) fail. Tip: 'A only if B' means 'if A then B'. The safe conclusion is 'if not B then not A'; never reverse it to 'if B then A'. Trap 'only if' puts the condition after the arrow: P only if Q means P → Q. Answer as per the official UPSC answer key. Open this question's page →"
  },
  {
    "n": 40,
    "s": "Logical & Analytical Reasoning",
    "tp": "Logical Reasoning",
    "mt": "UPSC 2012 CSAT PYQ",
    "d": "Medium",
    "f": "Direct / single-answer",
    "t": "Only six roads A, B, C, P, Q and R connect a military camp to the rest of the country. Only one out of A, P and R is open at any one time. If B is closed so is Q. Only one of A and B is open during storms. P is closed during floods. In the context, which one of the following statements is correct?",
    "o": [
      "Under normal conditions only three roads are open.",
      "During storms at least one road is open.",
      "During floods only three roads are open.",
      "During calamities all roads are closed."
    ],
    "a": "B",
    "e": "'During storms at least one road is open' is correct (b). Step 1: the rule says 'only one of A and B is open during storms '. So in a storm exactly one of these two roads is open, which means at least one road is open. Step 2: (a) and (c) state exact numbers of open roads (three). The rules never fix these numbers; for example, during floods P is closed, but the others depend on unknown choices. Step 3: (d) says all roads close during calamities, but the storm rule already keeps one road open. So (a), (c) and (d) fail. Tip: in rule puzzles, prefer options that come straight from a rule. Exact counts usually need information the question does not give. Answer as per the official UPSC answer key. Open this question's page →"
  },
  {
    "n": 41,
    "s": "Logical & Analytical Reasoning",
    "tp": "Logical Reasoning",
    "mt": "UPSC 2012 CSAT PYQ",
    "d": "Medium",
    "f": "Direct / single-answer",
    "t": "Examine the following statements:\n1. None but students are the members of the club.\n2. Some members of the club are married.\n3. All married persons are invited for dance.Which one of the conclusions can be drawn from the above statements?",
    "o": [
      "All students are invited for dance.",
      "All married students are invited for dance.",
      "All members of the club are married persons.",
      "None of the above conclusions can be drawn."
    ],
    "a": "B",
    "e": "'All married students are invited' is correct (b). Step 1: statement 3 says all married persons are invited for dance. So any married student, being a married person, is invited: (b) follows. Statement 1 tells us club members are all students, and statement 2 confirms that some of them are married. Step 2: (a) is wrong: unmarried students are not covered by the dance rule. Step 3: (c) is wrong: only some members are married, not all. Since (b) follows, (d) fails. Tip: apply the 'all' statement to any subgroup that fits it. 'All married persons' covers married students, but says nothing about students who are not married. Answer as per the official UPSC answer key. Open this question's page →"
  },
  {
    "n": 42,
    "s": "Data Interpretation",
    "tp": "Data Interpretation",
    "mt": "UPSC 2012 CSAT PYQ",
    "d": "Medium",
    "f": "Direct / single-answer",
    "t": "Four political parties W, X, Y and Z decided to set up a joint candidate for the coming parliamentary election. The formula agreed by them was the acceptance of a candidate of the most of the parties. Four aspiring candidates A, B, C and D approached the parties for their tickets. A was acceptable to W but not to Z. B was acceptable to Y but not to X. C was acceptable to W and Y. D was acceptable to W and X. When candidate B was preferred by W and Z, candidate C was preferred by X and Z and candidate A was acceptable to X but not to Y; who got the ticket?",
    "o": [
      "A",
      "B",
      "C",
      "D"
    ],
    "a": "C",
    "e": "C got the ticket (c). Step 1: list who accepts each candidate. A: W, and later X, so 2 parties (Z and Y reject A). B: Y, and later W and Z, so 3 parties (X rejects B). C: W and Y, and later X and Z, so all 4 parties. D: W and X, so 2 parties. Step 2: the formula was the candidate acceptable to most parties. Step 3: C has the most support (4), so C gets the ticket. A and D have 2 each and B has 3, so (a), (b) and (d) fail. Tip: make a small table of candidates against parties and tick each acceptance as you read. Counting ticks avoids mixing up the later preferences. Answer as per the official UPSC answer key. Open this question's page →"
  },
  {
    "n": 43,
    "s": "Logical & Analytical Reasoning",
    "tp": "Logical Reasoning",
    "mt": "UPSC 2012 CSAT PYQ",
    "d": "Medium",
    "f": "Direct / single-answer",
    "t": "Consider the following statements:\n1. All X-brand cars parked here are white.\n2. Some of them have radial tyres.\n3. All X-brand cars manufactured after 1986 have radial tyres.\n4. All cars are not X-brand.Which one of the following conclusions can be drawn from the above statements?",
    "o": [
      "Only white cars are parked here.",
      "Some white X-brand cars with radial tyres are parked here.",
      "Cars other than X-brand cannot have radial tyres.",
      "Most of the X-brand cars are manufactured before 1986."
    ],
    "a": "B",
    "e": "(b) is correct. Step 1: statement 1 says all X-brand cars parked here are white . Statement 2 says some of them (these parked X-brand cars) have radial tyres. Step 2: so some white X-brand cars with radial tyres are parked here: (b) follows. Step 3: (a) is wrong: the statements cover only X-brand cars; other white or non-white cars may be parked too. (c) is wrong: nothing says non-X-brand cars cannot have radial tyres. (d) is wrong: no data on how many cars were made before 1986. So (a), (c) and (d) fail. Tip: watch what 'them' refers to. Linking statement 2 to statement 1 gives the answer directly. Answer as per the official UPSC answer key. Open this question's page →"
  },
  {
    "n": 44,
    "s": "Reading Comprehension",
    "tp": "Reading Comprehension",
    "mt": "UPSC 2012 CSAT PYQ",
    "d": "Medium",
    "f": "Direct / single-answer",
    "t": "Consider the following statements: The Third World War, if it ever starts will end very quickly with possible end of civilization. It is only the misuse of nuclear power which will trigger it. Based on the above statement, which one of the following inferences is correct?",
    "o": [
      "Nuclear power will be used in Third World War.",
      "There will be no civilization left after third world war.",
      "The growth of nuclear power will destroy civilization in the long run.",
      "The Third World War will not take place."
    ],
    "a": "A",
    "e": "'Nuclear power will be used in the Third World War' is correct (a). Step 1: the statement says it is ' only the misuse of nuclear power' that will trigger the war. So if the war happens, nuclear power must have been misused, that is, used. Step 2: (b) is wrong: the statement says ' possible end of civilization', not certain end. (c) is wrong: it blames misuse, not the growth of nuclear power. Step 3: (d) is wrong: the statement says 'if it ever starts', leaving the war possible. So (b), (c) and (d) fail. Tip: 'only X will trigger Y' means 'if Y, then X happened'. Also watch soft words like 'possible'; options that make them certain go too far. Answer as per the official UPSC answer key. Open this question's page →"
  },
  {
    "n": 45,
    "s": "Quantitative Aptitude & Numeracy",
    "tp": "Quantitative Aptitude",
    "mt": "UPSC 2012 CSAT PYQ",
    "d": "Medium",
    "f": "Direct / single-answer",
    "t": "The elements of the problem figures given below are changing with a certain rule as we observe them from left to right:According to this rule, which of the following would be the next figure if the changes were continued with the same rule?",
    "o": [
      "Figure (a)",
      "Figure (b)",
      "Figure (c)",
      "Figure (d)"
    ],
    "a": "D",
    "e": "Figure (d) is correct. Step 1: watch the black triangle. It moves round the corners anticlockwise : top-left, bottom-left, bottom-right, top-right. Next it returns to the top-left . Step 2: the triangle points up, down, up, down in turn, so next it points up . Step 3: the line turns a little each time: upright, slightly tilted, slanting, nearly flat. Next it becomes flat (horizontal). A flat line with an upward triangle in the top-left corner is (d). So (a), (b) and (c) fail. Tip: in figure series, follow one element at a time (position, direction, angle). Write a short rule for each, then combine the rules to build the next figure. Trap (a) has the right line and corner but the triangle points down. Answer as per the official UPSC answer key. Open this question's page →",
    "img": "https://battleias.com/wp-content/uploads/2012/06/q2012_45o.png"
  },
  {
    "n": 46,
    "s": "Quantitative Aptitude & Numeracy",
    "tp": "Quantitative Aptitude",
    "mt": "UPSC 2012 CSAT PYQ",
    "d": "Medium",
    "f": "Direct / single-answer",
    "t": "Consider the following information regarding the performance of a class of 1000 students in four different tests:TestsIIIIIIIVAverage marks60607080Range of marks30 to 9045 to 7520 to 1000 to 100If a student scores 74 marks in each of the four tests, in which one of the following tests is her performance the best comparatively?",
    "o": [
      "Test I",
      "Test II",
      "Test III",
      "Test IV"
    ],
    "a": "B",
    "e": "1. 74 is good or bad only compared with how others scored. Ask: how close is 74 to the top mark of that test? 2. Test I: top is 90, so 74 is 16 marks short. Test III: 26 short of 100. Test IV: 26 short of 100, and below the average of 80. 3. Test II: top is only 75, so 74 is just 1 mark below the best student, and 14 above the average. 4. Her best showing is in Test II . Answer as per the official UPSC answer key. Open this question's page →"
  },
  {
    "n": 47,
    "s": "Logical & Analytical Reasoning",
    "tp": "Logical Reasoning",
    "mt": "UPSC 2012 CSAT PYQ",
    "d": "Medium",
    "f": "Direct / single-answer",
    "t": "Six squares are coloured, front and back, red (R), blue (B), yellow (Y), green (G), white (W) and orange (O) and are hinged together as shown in the figure given below. If they were folded to form a cube, what would be the face opposite the white face?",
    "o": [
      "R",
      "G",
      "B",
      "O"
    ],
    "a": "C",
    "e": "B is correct (c). Step 1: keep Y as the front face. In the net, G folds to the left, O to the right and W folds under to become the bottom . Step 2: B is attached to the top of G. When G folds to the left side, B lands on the top of the cube. Step 3: top and bottom are opposite, so B is opposite W. R then folds round to the back, opposite Y. So R, G and O are not opposite white, and (a), (b) and (d) fail. Tip: in a cube net, fix one face as the front and fold the others one by one. Two faces that are separated by one square in a straight line of the net are usually opposite. Answer as per the official UPSC answer key. Open this question's page →",
    "img": "https://battleias.com/wp-content/uploads/2012/06/q2012_47.png"
  },
  {
    "n": 48,
    "s": "Quantitative Aptitude & Numeracy",
    "tp": "Quantitative Aptitude",
    "mt": "UPSC 2012 CSAT PYQ",
    "d": "Medium",
    "f": "Direct / single-answer",
    "t": "In the above figure, circle P represents hardworking people, circle Q represents intelligent people, circle R represents truthful people, and circle S represents honest people. Which region represents the people who are intelligent, honest and truthful but not hardworking?",
    "o": [
      "6",
      "7",
      "8",
      "11"
    ],
    "a": "A",
    "e": "Region 6 is correct (a). Step 1: we need people who are intelligent (Q), truthful (R) and honest (S) but not hardworking (outside P) . So the region must lie inside Q, R and S, and outside P. Step 2: region 7 is inside all four circles, so it includes hardworking people: wrong. Region 8 is inside P: wrong. Region 11 is only in P and Q: wrong. Step 3: region 6 is inside Q, R and S and outside P. So (b), (c) and (d) fail. Tip: turn the description into 'inside' and 'outside' lists first. Then test each region number against both lists; one wrong circle rules it out. Answer as per the official UPSC answer key. Open this question's page →",
    "img": "https://battleias.com/wp-content/uploads/2012/06/q2012_48.png"
  },
  {
    "n": 49,
    "s": "Logical & Analytical Reasoning",
    "tp": "Logical Reasoning",
    "mt": "UPSC 2012 CSAT PYQ",
    "d": "Medium",
    "f": "Direct / single-answer",
    "t": "Three views of a cube following a particular motion are given below:What is the letter opposite to A?",
    "o": [
      "H",
      "P",
      "B",
      "M"
    ],
    "a": "A",
    "e": "H is correct (a). Step 1: letters seen together in one view are neighbours , so they cannot be opposite each other. Step 2: view 2 shows H with M and K. View 3 shows H with B and P. So H touches K, M, B and P . Step 3: a face touches four faces and is opposite just one. The only letter H never touches is A , so H is opposite A. B, P and M all touch H's group of neighbours, so (b), (c) and (d) fail. Tip: list each letter's neighbours from all the views. A cube face has exactly four neighbours; the one letter left over is the opposite face. Answer as per the official UPSC answer key. Open this question's page →",
    "img": "https://battleias.com/wp-content/uploads/2012/06/q2012_49.png"
  },
  {
    "n": 50,
    "s": "Quantitative Aptitude & Numeracy",
    "tp": "Quantitative Aptitude",
    "mt": "UPSC 2012 CSAT PYQ",
    "d": "Medium",
    "f": "Direct / single-answer",
    "t": "Which one of the figures shown below occupies the blank space (?) in the matrix given above?",
    "o": [
      "Figure (a)",
      "Figure (b)",
      "Figure (c)",
      "Figure (d)"
    ],
    "a": "D",
    "e": "Figure (d) is correct. Step 1: in each row the first and last circles are the same. Step 2: the middle circle has its black quarter in the opposite corner . Row 1: the ends have top-right black, the middle has bottom-left black. Row 3: the ends have bottom-right black, the middle has top-left black. Step 3: row 2's ends have the top-left quarter black, so the middle must have the bottom-right quarter black. That is (d). So (a), (b) and (c) fail. Tip: in matrix figures, check rows first, then columns. Look for 'same at both ends' and 'opposite in the middle' patterns; they are very common in UPSC CSAT. Answer as per the official UPSC answer key. Open this question's page →",
    "img": "https://battleias.com/wp-content/uploads/2012/06/q2012_50o.png"
  },
  {
    "n": 51,
    "s": "Reading Comprehension",
    "tp": "Reading Comprehension",
    "mt": "UPSC 2012 CSAT PYQ",
    "d": "Medium",
    "f": "Direct / single-answer",
    "t": "Passage:\n\"The poor especially in market economies, need the strength that collectivities offer for creating more economic, social and political space for themselves, for enhancing their socio-economic well-being and voice, and as a protection against free market individualism. It has been argued that a group approach to farming, especially in the form of bottom up agricultural production collectivities, offers substantial scope for poverty alleviation and empowering the poor as well as enhancing agricultural productivity. To realise this potential, however, the groups would need to be voluntary in nature, small in size, participative in decision making and equitable in work sharing and benefit distribution. There are many notable examples of such collectivities to be found in varied contexts, such as in the transition economies. All of them bear witness to the possibility of successful cooperation under given conditions. And although the gender impact of the family cooperatives in the transition economies are uncertain, the Indian examples of women-only groups farming offer considerable potential for benefiting women.\"\n\nAgricultural collectivities such as group based farming can provide the rural poor\n1. empowerment.\n2. increased agricultural productivity.\n3. safeguard against exploitative markets.\n4. surplus production of agricultural commodities.Select the correct answer using the codes given below :",
    "o": [
      "1, 2, 3 and 4",
      "1, 2 and 3 only",
      "2 and 4 only",
      "1, 3 and 4 only"
    ],
    "a": "B",
    "e": "1, 2 and 3 are correct (b). Step 1: the passage says group farming offers scope for ' empowering the poor ' (1) and ' enhancing agricultural productivity ' (2). Step 2: it says collectivities give the poor 'a protection against free market individualism '. That is a safeguard against harsh, exploitative markets (3). Step 3: point 4, surplus production, is never claimed. Higher productivity does not mean a surplus beyond needs. So (a), (c) and (d), which include 4 or leave out 1, fail. Tip: separate what the passage says from what might follow from it. 'More productive' is stated; 'surplus' is your own extra step, and UPSC usually rejects such steps. Answer as per the official UPSC answer key. Open this question's page →"
  },
  {
    "n": 52,
    "s": "Reading Comprehension",
    "tp": "Reading Comprehension",
    "mt": "UPSC 2012 CSAT PYQ",
    "d": "Medium",
    "f": "Direct / single-answer",
    "t": "Passage:\n\"The poor especially in market economies, need the strength that collectivities offer for creating more economic, social and political space for themselves, for enhancing their socio-economic well-being and voice, and as a protection against free market individualism. It has been argued that a group approach to farming, especially in the form of bottom up agricultural production collectivities, offers substantial scope for poverty alleviation and empowering the poor as well as enhancing agricultural productivity. To realise this potential, however, the groups would need to be voluntary in nature, small in size, participative in decision making and equitable in work sharing and benefit distribution. There are many notable examples of such collectivities to be found in varied contexts, such as in the transition economies. All of them bear witness to the possibility of successful cooperation under given conditions. And although the gender impact of the family cooperatives in the transition economies are uncertain, the Indian examples of women-only groups farming offer considerable potential for benefiting women.\"\n\nWhat does the author imply by “gender impact” ?",
    "o": [
      "Women are doubtful participants in cooperatives.",
      "Family cooperatives may not include women.",
      "Women benefiting from group farming.",
      "Women’s role in transition economies is highly restrictive."
    ],
    "a": "C",
    "e": "(c) is correct. Step 1: 'gender impact' means the effect on women (and men). The passage says the gender impact of family cooperatives in transition economies is uncertain, but the Indian women-only groups 'offer considerable potential for benefiting women '. So the author is talking about women benefiting from group farming. Step 2: (a) and (b) are wrong: the passage never says women are doubtful participants or that family cooperatives leave women out. Step 3: (d) is wrong: nothing says women's role in transition economies is highly restrictive; the impact there is only 'uncertain'. So (a), (b) and (d) fail. Tip: 'impact' asks about effects. Pick the option that names an effect the passage mentions. Answer as per the official UPSC answer key. Open this question's page →"
  },
  {
    "n": 53,
    "s": "Reading Comprehension",
    "tp": "Reading Comprehension",
    "mt": "UPSC 2012 CSAT PYQ",
    "d": "Medium",
    "f": "Direct / single-answer",
    "t": "Passage:\n\"The poor especially in market economies, need the strength that collectivities offer for creating more economic, social and political space for themselves, for enhancing their socio-economic well-being and voice, and as a protection against free market individualism. It has been argued that a group approach to farming, especially in the form of bottom up agricultural production collectivities, offers substantial scope for poverty alleviation and empowering the poor as well as enhancing agricultural productivity. To realise this potential, however, the groups would need to be voluntary in nature, small in size, participative in decision making and equitable in work sharing and benefit distribution. There are many notable examples of such collectivities to be found in varied contexts, such as in the transition economies. All of them bear witness to the possibility of successful cooperation under given conditions. And although the gender impact of the family cooperatives in the transition economies are uncertain, the Indian examples of women-only groups farming offer considerable potential for benefiting women.\"\n\nConsider the following assumptions :\n1. It is imperative for transition economies to have agricultural collectivities.\n2. Agricultural productivity can be increased by group approach to farming.With reference to the above passage, which of these assumptions is/are valid ?",
    "o": [
      "1 only",
      "2 only",
      "Both 1 and 2",
      "Neither 1 nor 2"
    ],
    "a": "B",
    "e": "Only assumption 2 is valid (b). Step 1: the passage says group farming 'offers substantial scope for… enhancing agricultural productivity '. So assumption 2 is valid. Step 2: assumption 1 says collectivities are imperative (a must) for transition economies. The passage only mentions transition economies as places where examples of such groups are found. It never says they must have them. Step 3: so 1 is not valid, and (a), (c) and (d) fail. Tip: 'imperative', 'must' and 'essential' are strong words. If the passage only gives examples or says something 'can' happen, such strong statements are not valid assumptions. Match the strength of the option to the strength of the text. Answer as per the official UPSC answer key. Open this question's page →"
  },
  {
    "n": 54,
    "s": "Reading Comprehension",
    "tp": "Reading Comprehension",
    "mt": "UPSC 2012 CSAT PYQ",
    "d": "Medium",
    "f": "Direct / single-answer",
    "t": "Passage:\n\"In a typical Western liberal context, deepening of democracy invariably leads to consolidation of ‘liberal values’. In the Indian context, democratization is translated into greater involvement of people not as ‘individuals’ which is a staple to liberal discourse, but as communities or groups. Individuals are getting involved in the public sphere not as ‘atomized’ individuals but as members of primordial communities drawn on religious or caste identity. Community-identity seems to be the governing force. It is not therefore surprising that the so-called peripheral groups continue to maintain their identities with reference to the social groups (caste, religion or sect) to which they belong while getting involved in the political processes despite the fact that their political goals remain more or less identical. By helping to articulate the political voice of the marginalized, democracy in India has led to ‘a loosening of social strictures’ and empowered the peripherals to be confident of their ability to improve the socio-economic conditions in which they are placed. This is a significant political process that had led to a silent revolution through a meaningful transfer of power from the upper caste elites to various subaltern groups within the democratic framework of public governance.\"\n\nAccording to the passage, what does “deepening of democracy” mean in the Western context ?",
    "o": [
      "Consolidation of group and class identities.",
      "Democratization translated as greater involvement of people.",
      "Democratization as greater involvement of ‘atomized’ individuals in the public sphere.",
      "None of the statements (a), (b) and (c) given above is correct in this context."
    ],
    "a": "C",
    "e": "(c) is correct. Step 1: the passage contrasts the West with India. In India people take part 'not as individuals , which is a staple to liberal discourse, but as communities'. In the West, therefore, deepening democracy means more involvement of people as 'atomized' individuals . Step 2: (a) is wrong: group and caste identities describe the Indian pattern, not the Western one. Step 3: (b) is wrong because it is too general: 'greater involvement of people' fits both India and the West and misses the key word 'individuals'. Since (c) is right, (d) fails. Tip: in contrast passages, the answer for one side is usually the opposite of what is said about the other side. Answer as per the official UPSC answer key. Open this question's page →"
  },
  {
    "n": 55,
    "s": "Reading Comprehension",
    "tp": "Reading Comprehension",
    "mt": "UPSC 2012 CSAT PYQ",
    "d": "Medium",
    "f": "Direct / single-answer",
    "t": "Passage:\n\"In a typical Western liberal context, deepening of democracy invariably leads to consolidation of ‘liberal values’. In the Indian context, democratization is translated into greater involvement of people not as ‘individuals’ which is a staple to liberal discourse, but as communities or groups. Individuals are getting involved in the public sphere not as ‘atomized’ individuals but as members of primordial communities drawn on religious or caste identity. Community-identity seems to be the governing force. It is not therefore surprising that the so-called peripheral groups continue to maintain their identities with reference to the social groups (caste, religion or sect) to which they belong while getting involved in the political processes despite the fact that their political goals remain more or less identical. By helping to articulate the political voice of the marginalized, democracy in India has led to ‘a loosening of social strictures’ and empowered the peripherals to be confident of their ability to improve the socio-economic conditions in which they are placed. This is a significant political process that had led to a silent revolution through a meaningful transfer of power from the upper caste elites to various subaltern groups within the democratic framework of public governance.\"\n\nGreater democratization in India has not necessarily led to",
    "o": [
      "the dilution of caste and communal identities in the public sphere.",
      "irrelevance of community identity as a governing force in Indian politics.",
      "marginalization of elite groups in society.",
      "relative unimportance of hereditary identities over class identities."
    ],
    "a": "B",
    "e": "(b) is correct. Step 1: the passage says ' community-identity seems to be the governing force ' and groups keep their caste or religious identity even as they join politics. So democratization has not made community identity irrelevant. Step 2: (a) is close, since caste identities have also not been diluted, but (b) uses the passage's own words ('governing force') and is the key. Step 3: (c) is wrong: the passage says power has moved from upper-caste elites to subaltern groups, so elites have in fact been weakened. (d) is wrong: the passage does not compare hereditary and class identities. So (a), (c) and (d) fail. Tip: when two options look similar, choose the one closest to the passage's wording. Answer as per the official UPSC answer key. Open this question's page →"
  },
  {
    "n": 56,
    "s": "Reading Comprehension",
    "tp": "Reading Comprehension",
    "mt": "UPSC 2012 CSAT PYQ",
    "d": "Medium",
    "f": "Direct / single-answer",
    "t": "Passage:\n\"In a typical Western liberal context, deepening of democracy invariably leads to consolidation of ‘liberal values’. In the Indian context, democratization is translated into greater involvement of people not as ‘individuals’ which is a staple to liberal discourse, but as communities or groups. Individuals are getting involved in the public sphere not as ‘atomized’ individuals but as members of primordial communities drawn on religious or caste identity. Community-identity seems to be the governing force. It is not therefore surprising that the so-called peripheral groups continue to maintain their identities with reference to the social groups (caste, religion or sect) to which they belong while getting involved in the political processes despite the fact that their political goals remain more or less identical. By helping to articulate the political voice of the marginalized, democracy in India has led to ‘a loosening of social strictures’ and empowered the peripherals to be confident of their ability to improve the socio-economic conditions in which they are placed. This is a significant political process that had led to a silent revolution through a meaningful transfer of power from the upper caste elites to various subaltern groups within the democratic framework of public governance.\"\n\nWhat is the “silent revolution” that has occurred in the Indian democratic process ?",
    "o": [
      "Irrelevance of caste and class hierarchies in political processes.",
      "Loosening of social strictures in voting behaviour and patterns.",
      "Social change through transfer of power from upper caste elites to subaltern groups.",
      "All the statements (a), (b) and (c) given above are correct in this context."
    ],
    "a": "C",
    "e": "(c) is correct. Step 1: the passage says democracy led to 'a silent revolution through a meaningful transfer of power from the upper caste elites to various subaltern groups '. That is exactly (c). Step 2: (a) is wrong: caste is still very relevant; community identity is called 'the governing force'. Step 3: (b) is wrong: 'loosening of social strictures' is mentioned, but not in voting behaviour and patterns ; it refers to the marginalized gaining confidence. Since (a) and (b) fail, (d) fails too. Tip: when the passage defines a quoted phrase in the same sentence ('a silent revolution through…'), the answer is usually that definition. Read the words right after the phrase. Answer as per the official UPSC answer key. Open this question's page →"
  },
  {
    "n": 57,
    "s": "Data Interpretation",
    "tp": "Data Interpretation",
    "mt": "UPSC 2012 CSAT PYQ",
    "d": "Medium",
    "f": "Direct / single-answer",
    "t": "Directions for the following 5 (five) items: Examine the information given in the following paragraph and answer the items that follow:Guest lectures on five subjects viz., Economics, History, Statistics, English and Mathematics have to be arranged in a week from Monday to Friday. Only one lecture can be arranged on each day. Economics cannot be scheduled on Tuesday. Guest faculty for History is available only on Tuesday. Mathematics lecture has to be scheduled immediately after the day of Economics lecture. English lecture has to be scheduled immediately before the day of Economics lecture.Which lecture is scheduled on Monday?",
    "o": [
      "History",
      "Economics",
      "Mathematics",
      "Statistics"
    ],
    "a": "D",
    "e": "Statistics is correct (d). Step 1: History is fixed on Tuesday . Step 2: English must come immediately before Economics, and Mathematics immediately after it. So English, Economics, Mathematics take three days in a row . With Tuesday taken, the only three free days in a row are Wednesday, Thursday, Friday . Economics on Thursday also obeys 'not on Tuesday'. Step 3: so Wednesday English, Thursday Economics, Friday Mathematics, and the only day left, Monday , gets Statistics. Full week: Mon Statistics, Tue History, Wed English, Thu Economics, Fri Mathematics. So (a), (b) and (c) fail. Tip: place the fixed item first, then fit the block of linked items into the gaps that remain. Answer as per the official UPSC answer key. Open this question's page →"
  },
  {
    "n": 58,
    "s": "Quantitative Aptitude & Numeracy",
    "tp": "Quantitative Aptitude",
    "mt": "UPSC 2012 CSAT PYQ",
    "d": "Medium",
    "f": "Direct / single-answer",
    "t": "(Same information as the question above.)Which lecture is scheduled between Statistics and English?",
    "o": [
      "Economics",
      "History",
      "Mathematics",
      "No lecture"
    ],
    "a": "B",
    "e": "History is correct (b). Step 1: from the schedule worked out from the clues: Mon Statistics , Tue History , Wed English , Thu Economics, Fri Mathematics. (History is fixed on Tuesday; English–Economics–Mathematics must run on three days in a row, which can only be Wed–Fri; Statistics takes Monday.) Step 2: Statistics is on Monday and English on Wednesday. Step 3: the lecture between them, on Tuesday, is History. Economics and Mathematics come after English, and there is a lecture between them, so (a), (c) and (d) fail. Tip: in a set of linked questions, build the full timetable once and write it down. Each later question then takes a few seconds and you avoid repeating errors. Answer as per the official UPSC answer key. Open this question's page →"
  },
  {
    "n": 59,
    "s": "Quantitative Aptitude & Numeracy",
    "tp": "Quantitative Aptitude",
    "mt": "UPSC 2012 CSAT PYQ",
    "d": "Medium",
    "f": "Direct / single-answer",
    "t": "(Same information as the question above.)Which lecture is the last one in the week?",
    "o": [
      "History",
      "English",
      "Mathematics",
      "Economics"
    ],
    "a": "C",
    "e": "Mathematics is correct (c). Step 1: History is fixed on Tuesday. English, Economics and Mathematics must run on three days in a row in that order, and the only such free days are Wednesday, Thursday and Friday . Step 2: so Mathematics, the last of the three, falls on Friday . Statistics fills Monday. Step 3: the week is Mon Statistics, Tue History, Wed English, Thu Economics, Fri Mathematics . Friday is the last day, so the last lecture is Mathematics. History, English and Economics are earlier in the week, so (a), (b) and (d) fail. Tip: when three items must come in a row and one day is already taken, list the possible runs of free days. Often only one run fits. Answer as per the official UPSC answer key. Open this question's page →"
  },
  {
    "n": 60,
    "s": "Quantitative Aptitude & Numeracy",
    "tp": "Quantitative Aptitude",
    "mt": "UPSC 2012 CSAT PYQ",
    "d": "Medium",
    "f": "Direct / single-answer",
    "t": "(Same information as the question above.)Which lecture is scheduled on Wednesday?",
    "o": [
      "Statistics",
      "Economics",
      "English",
      "History"
    ],
    "a": "C",
    "e": "English is correct (c). Step 1: History is on Tuesday (only day the faculty is free). Step 2: the block English → Economics → Mathematics needs three days in a row; only Wed–Thu–Fri are free in a row, and this also keeps Economics off Tuesday. Step 3: so English is on Wednesday , Economics Thursday, Mathematics Friday, and Statistics Monday. Statistics is Monday, Economics Thursday and History Tuesday, so (a), (b) and (d) fail. Tip: check your schedule against every clue once before answering. Here: Economics not on Tuesday (✓ Thursday), History Tuesday (✓), English just before Economics (✓), Mathematics just after Economics (✓). One check protects all five linked answers. Answer as per the official UPSC answer key. Open this question's page →"
  },
  {
    "n": 61,
    "s": "Quantitative Aptitude & Numeracy",
    "tp": "Quantitative Aptitude",
    "mt": "UPSC 2012 CSAT PYQ",
    "d": "Medium",
    "f": "Direct / single-answer",
    "t": "(Same information as the question above.)Which lecture is scheduled before the Mathematics lecture?",
    "o": [
      "Economics",
      "History",
      "Statistics",
      "English"
    ],
    "a": "A",
    "e": "Economics is correct (a). Step 1: the clue itself says Mathematics is scheduled ' immediately after the day of Economics'. Step 2: in the full week (Mon Statistics, Tue History, Wed English, Thu Economics , Fri Mathematics ), Economics on Thursday comes just before Mathematics on Friday. Step 3: History (Tuesday), Statistics (Monday) and English (Wednesday) also come before Mathematics in the week, but not just before it. The question means the lecture immediately before, so (b), (c) and (d) fail. Tip: some answers can be read straight from a clue. Before working the whole puzzle, check whether one clue already answers the question. Answer as per the official UPSC answer key. Open this question's page →"
  },
  {
    "n": 62,
    "s": "Quantitative Aptitude & Numeracy",
    "tp": "Quantitative Aptitude",
    "mt": "UPSC 2012 CSAT PYQ",
    "d": "Medium",
    "f": "Direct / single-answer",
    "t": "Two glasses of equal volume are respectively half and three-fourths filled with milk. They are then filled to the brim by adding water. Their contents are then poured into another vessel. What will be the ratio of milk to water in this vessel?",
    "o": [
      "1 : 3",
      "2 : 3",
      "3 : 2",
      "5 : 3"
    ],
    "a": "D",
    "e": "5 : 3 is correct (d). Step 1: take each glass as 4 units so the fractions are easy. Glass 1 is half milk: 2 milk + 2 water. Glass 2 is three-fourths milk: 3 milk + 1 water. Step 2: pour both into the vessel. Milk = 2 + 3 = 5 units. Water = 2 + 1 = 3 units. Step 3: so milk : water = 5 : 3. (a) 1 : 3 and (b) 2 : 3 put water above milk, and (c) 3 : 2 is the wrong split. So (a), (b) and (c) fail. Tip: choose a glass size that clears all fractions (the LCM of the denominators, here 4). Then everything becomes whole numbers and simple adding. Answer as per the official UPSC answer key. Open this question's page →"
  },
  {
    "n": 63,
    "s": "Reading Comprehension",
    "tp": "Reading Comprehension",
    "mt": "UPSC 2012 CSAT PYQ",
    "d": "Medium",
    "f": "Direct / single-answer",
    "t": "Consider the following statements:\n1. All machines consume energy.\n2. Electricity provides energy.\n3. Electrically operated machines are cheap to maintain.\n4. Electrically operated machines do not cause pollution.Which one of the following inferences can be drawn from the above statements?",
    "o": [
      "All machines are run by electric energy.",
      "There is no form of energy other than electricity.",
      "Most machines are operated on electric energy.",
      "Electrically operated machines are preferable to use."
    ],
    "a": "D",
    "e": "(d) is correct. Step 1: statements 3 and 4 give two advantages of electric machines: they are cheap to maintain and do not cause pollution . So electric machines are preferable to use. Step 2: (a) is wrong: statement 1 says all machines use energy, not that all use electricity. (b) is wrong: 'electricity provides energy' does not mean it is the only form of energy. Step 3: (c) is wrong: nothing tells us how many machines run on electricity, so 'most' cannot be inferred. So (a), (b) and (c) fail. Tip: 'X provides energy' does not mean 'only X provides energy'. Inferences that add 'all', 'only' or 'most' need direct support. Answer as per the official UPSC answer key. Open this question's page →"
  },
  {
    "n": 64,
    "s": "Logical & Analytical Reasoning",
    "tp": "Logical Reasoning",
    "mt": "UPSC 2012 CSAT PYQ",
    "d": "Medium",
    "f": "Direct / single-answer",
    "t": "Examine the following statements:\n1. None but the rich can afford air travel.\n2. Some of those who travel by air become sick.\n3. Some of those who become sick require treatment.Which one of the following conclusions can be drawn from the above statements?",
    "o": [
      "All the rich persons travel sick.",
      "Those who travel by air become sick.",
      "All the rich persons become sick.",
      "All those who travel by air are rich."
    ],
    "a": "D",
    "e": "(d) is correct. Step 1: 'None but the rich can afford air travel' means only the rich travel by air. So every air traveller is rich: (d). Step 2: (b) is wrong: only some air travellers become sick, not all. Step 3: (a) and (c) are wrong: nothing says all rich people travel or fall sick; the statements are about air travellers, a part of the rich. So (a), (b) and (c) fail. Tip: 'None but X' = 'only X' = 'everyone who does this is X'. It never means every X does it. Draw the 'air travellers' circle inside the 'rich' circle and the answer is clear; the 'some… sick' circle only overlaps. Answer as per the official UPSC answer key. Open this question's page →"
  },
  {
    "n": 65,
    "s": "Quantitative Aptitude & Numeracy",
    "tp": "Quantitative Aptitude",
    "mt": "UPSC 2012 CSAT PYQ",
    "d": "Medium",
    "f": "Direct / single-answer",
    "t": "In five flats, one above the other, live five professionals. The professor has to go up to meet his IAS officer friend. The doctor is equally friendly to all, and has to go up as frequently as go down. The engineer has to go up to meet his MLA friend above whose flat lives the professor's friend. From the ground floor to the top floor, in what order do the five professionals live?",
    "o": [
      "Engineer, Professor, Doctor, IAS officer, MLA.",
      "Professor, Engineer, Doctor, IAS officer, MLA.",
      "IAS officer, Engineer, Doctor, Professor, MLA.",
      "Professor, Engineer, Doctor, MLA, IAS officer."
    ],
    "a": "D",
    "e": "(d) is correct. Step 1: the doctor goes up as often as down, so he lives in the middle (3rd) flat. Step 2: the engineer goes up to meet the MLA, above whom lives the professor's friend, the IAS officer . So Engineer &lt; MLA &lt; IAS officer. The professor also goes up to the IAS officer, so the IAS officer is near the top. Step 3: with the doctor 3rd, MLA must be 4th and IAS 5th, leaving professor and engineer in flats 1 and 2. Only (d) fits: Professor, Engineer, Doctor, MLA, IAS officer. (a) and (c) put the IAS officer below the MLA, and (b) puts the MLA on top, so they fail. Tip: anyone who goes up and down equally sits in the middle. Answer as per the official UPSC answer key. Open this question's page →"
  },
  {
    "n": 66,
    "s": "Reading Comprehension",
    "tp": "Reading Comprehension",
    "mt": "UPSC 2012 CSAT PYQ",
    "d": "Medium",
    "f": "Direct / single-answer",
    "t": "Passage:\n\"For fourteen and a half months I lived in my little cell or room in the Dehradun jail, and I began to feel as if I was almost a part of it. I was familiar with every bit of it, I knew every mark and dent on the whitewashed walls and on the uneven floor and the ceiling with its moth-eaten rafters. In the little yard outside I greeted little tufts of grass and odd bits of stone as old friends. I was not alone in my cell, for several colonies of wasp and hornets lived there, and many lizards found a home behind the rafters, emerging in the evenings in search of prey.\"\n\nWhich of the following explains best the sentence in the passage “I was almost a part of it” ?",
    "o": [
      "I was not alone in the cell.",
      "I was familiar with every bit of the cell.",
      "I greeted little tufts of grass like old friends.",
      "I felt quite at home in the cell."
    ],
    "a": "B",
    "e": "(b) is correct. Step 1: the very next sentence explains the phrase: 'I was familiar with every bit of it , I knew every mark and dent on the… walls'. Feeling part of the cell means knowing it in every detail. Step 2: (a) 'not alone' refers to the wasps and lizards, a different point. (c) greeting grass as friends is about the yard outside , not the cell. Step 3: (d) 'felt quite at home' is a close distractor, but the passage never says he felt comfortable; it stresses familiarity. So (a), (c) and (d) fail. Tip: when asked to explain a phrase, look at the sentence right after it. Authors often explain their own words there. Answer as per the official UPSC answer key. Open this question's page →"
  },
  {
    "n": 67,
    "s": "Reading Comprehension",
    "tp": "Reading Comprehension",
    "mt": "UPSC 2012 CSAT PYQ",
    "d": "Medium",
    "f": "Direct / single-answer",
    "t": "Passage:\n\"For fourteen and a half months I lived in my little cell or room in the Dehradun jail, and I began to feel as if I was almost a part of it. I was familiar with every bit of it, I knew every mark and dent on the whitewashed walls and on the uneven floor and the ceiling with its moth-eaten rafters. In the little yard outside I greeted little tufts of grass and odd bits of stone as old friends. I was not alone in my cell, for several colonies of wasp and hornets lived there, and many lizards found a home behind the rafters, emerging in the evenings in search of prey.\"\n\nThe passage attempts to describe",
    "o": [
      "the general conditions of the country’s jails.",
      "the prisoner’s capacity to notice the minute details of his surroundings.",
      "the prisoner’s conscious efforts to overcome the loneliness.",
      "the prisoner’s ability to live happily with other creatures."
    ],
    "a": "C",
    "e": "(c) is correct. Step 1: the prisoner knows every dent in the walls, greets 'little tufts of grass and odd bits of stone as old friends ', and notices the wasps, hornets and lizards that share his cell. These details show a man making a conscious effort to cope with loneliness . Step 2: (a) is wrong: he describes one cell , not the country's jails in general. Step 3: (b) is true on the surface, but noticing details is the means, not the purpose. (d) overstates: he does not say he lived happily with the creatures. So (a), (b) and (d) fail. Tip: ask why the author gives these details. The purpose behind them is usually the main idea. Answer as per the official UPSC answer key. Open this question's page →"
  },
  {
    "n": 68,
    "s": "Reading Comprehension",
    "tp": "Reading Comprehension",
    "mt": "UPSC 2012 CSAT PYQ",
    "d": "Medium",
    "f": "Direct / single-answer",
    "t": "Passage:\n\"For fourteen and a half months I lived in my little cell or room in the Dehradun jail, and I began to feel as if I was almost a part of it. I was familiar with every bit of it, I knew every mark and dent on the whitewashed walls and on the uneven floor and the ceiling with its moth-eaten rafters. In the little yard outside I greeted little tufts of grass and odd bits of stone as old friends. I was not alone in my cell, for several colonies of wasp and hornets lived there, and many lizards found a home behind the rafters, emerging in the evenings in search of prey.\"\n\nThe author of the passage seems to suggest that",
    "o": [
      "it is possible to adjust oneself to uncongenial surroundings.",
      "the conditions in Indian prisons are not bad.",
      "it is not difficult to spend one’s time in a prison.",
      "there is a need to improve the conditions in our jails."
    ],
    "a": "A",
    "e": "(a) is correct. Step 1: over fourteen and a half months, the prisoner came to feel 'almost a part of' a bare cell with dents, moth-eaten rafters and insects. This shows a person can adjust to unpleasant surroundings . Step 2: (b) and (d) are wrong: he does not judge whether Indian prisons are good or need improvement. Step 3: (c) is wrong: he never says prison life is easy; the effort to find company in grass and stones shows it was hard. So (b), (c) and (d) fail. Tip: 'the author seems to suggest' asks for the general lesson from the story. Choose the broad idea and reject options about topics (prison policy) the author never discusses. Answer as per the official UPSC answer key. Open this question's page →"
  },
  {
    "n": 69,
    "s": "Reading Comprehension",
    "tp": "Reading Comprehension",
    "mt": "UPSC 2012 CSAT PYQ",
    "d": "Medium",
    "f": "Direct / single-answer",
    "t": "Passage:\n\"We started pitching the highest camp that has ever been made. Everything took five times as long as it would have taken in a place where there was enough air to breathe; but at last we got the tent up, and when we crawled in, it was not too bad. There was only a light wind, and inside it was not too cold for us to take off our gloves. At night most climbers take off their boots; but I prefer to keep them on. Hillary, on the other hand, took his off and laid them next to his sleeping bag.\"\n\nWhat does the expression “pitching the highest camp” imply ?",
    "o": [
      "They reached the summit of the highest mountain in the world.",
      "Those who climbed that far earlier did not pitch any camp.",
      "So far nobody has ever climbed that high.",
      "They were too many climbers and needed to pitch a big camp."
    ],
    "a": "C",
    "e": "(c) is correct. Step 1: the author says they were pitching 'the highest camp that has ever been made '. So nobody had ever camped that high before. Step 2: (a) is wrong: they were still pitching a camp, so they had not yet reached the summit. Step 3: (b) is wrong: the passage does not say earlier climbers reached that height without camping; it implies no one had camped there. (d) is wrong: 'highest' refers to height, not to a big camp for many climbers. So (a), (b) and (d) fail. Tip: read the key word carefully: 'highest' is about altitude. Do not mix up 'high' with 'large'. 'Ever' makes it a record. Answer as per the official UPSC answer key. Open this question's page →"
  },
  {
    "n": 70,
    "s": "Reading Comprehension",
    "tp": "Reading Comprehension",
    "mt": "UPSC 2012 CSAT PYQ",
    "d": "Medium",
    "f": "Direct / single-answer",
    "t": "Passage:\n\"We started pitching the highest camp that has ever been made. Everything took five times as long as it would have taken in a place where there was enough air to breathe; but at last we got the tent up, and when we crawled in, it was not too bad. There was only a light wind, and inside it was not too cold for us to take off our gloves. At night most climbers take off their boots; but I prefer to keep them on. Hillary, on the other hand, took his off and laid them next to his sleeping bag.\"\n\nThey took a long time to finish the work because",
    "o": [
      "they were very tired.",
      "there was not enough air to breathe.",
      "it was very cold.",
      "it was very dark."
    ],
    "a": "B",
    "e": "(b) is correct. Step 1: the passage says everything 'took five times as long as it would have taken in a place where there was enough air to breathe '. So the thin air at that height slowed them down. Step 2: (a) is wrong: tiredness is not given as the reason. Step 3: (c) is wrong: the passage says inside 'it was not too cold '. (d) is wrong: darkness is never mentioned. So (a), (c) and (d) fail. Tip: in 'because' questions, find the sentence that gives the cause directly. Here the comparison with 'a place where there was enough air' tells you the cause was lack of air. Remember: at great heights air is thin and every action takes longer. Answer as per the official UPSC answer key. Open this question's page →"
  },
  {
    "n": 71,
    "s": "Reading Comprehension",
    "tp": "Reading Comprehension",
    "mt": "UPSC 2012 CSAT PYQ",
    "d": "Medium",
    "f": "Direct / single-answer",
    "t": "Passage:\n\"We started pitching the highest camp that has ever been made. Everything took five times as long as it would have taken in a place where there was enough air to breathe; but at last we got the tent up, and when we crawled in, it was not too bad. There was only a light wind, and inside it was not too cold for us to take off our gloves. At night most climbers take off their boots; but I prefer to keep them on. Hillary, on the other hand, took his off and laid them next to his sleeping bag.\"\n\nWhen they crawled into the tent",
    "o": [
      "they took off their gloves because it was not very cold.",
      "they could not take off their gloves because it was very cold.",
      "they took off their gloves though it was very cold.",
      "they did not take off their gloves though it was not cold."
    ],
    "a": "A",
    "e": "(a) is correct. Step 1: the passage says 'inside it was not too cold for us to take off our gloves '. So they took their gloves off because it was not very cold. Step 2: (b) and (c) are wrong: both say it was very cold , the opposite of the text. Step 3: (d) is wrong: it says they did not take off their gloves, which reverses the action. So (b), (c) and (d) fail. Tip: the phrase 'not too cold to do X' means it was warm enough to do X. Options here change one or two small parts (the temperature or the action). Check both parts against the sentence before choosing. Answer as per the official UPSC answer key. Open this question's page →"
  },
  {
    "n": 72,
    "s": "Reading Comprehension",
    "tp": "Reading Comprehension",
    "mt": "UPSC 2012 CSAT PYQ",
    "d": "Medium",
    "f": "Direct / single-answer",
    "t": "Passage:\n\"A local man, staying on the top floor of an old wooden house, was awakened at midnight by a fire. Losing his way in a smoke-filled passage, he missed the stairway and went into another room. He picked up a bundle to protect his face from the fire and immediately fell through the floor below where he managed to escape through a clear doorway. The “bundle” proved to be the baby of the Mayor’s wife. The “hero” was congratulated by all.\"\n\nThe man went into another room because",
    "o": [
      "he did not know where exactly the stairway was.",
      "the passage was full of smoke.",
      "he was extremely nervous.",
      "he stumbled on a bundle."
    ],
    "a": "B",
    "e": "(b) is correct. Step 1: the passage says ' Losing his way in a smoke-filled passage , he missed the stairway'. The smoke made him lose his way, so he went into the wrong room. Step 2: (a) is wrong: he lived in the house, so he knew where the stairway was; he just could not see it in the smoke. Step 3: (c) is wrong: nervousness is not mentioned. (d) is wrong: he picked up the bundle after going into the room, so it was not the cause. So (a), (c) and (d) fail. Tip: check the order of events. An action that happens later can never be the cause of an earlier one. Answer as per the official UPSC answer key. Open this question's page →"
  },
  {
    "n": 73,
    "s": "Reading Comprehension",
    "tp": "Reading Comprehension",
    "mt": "UPSC 2012 CSAT PYQ",
    "d": "Medium",
    "f": "Direct / single-answer",
    "t": "Passage:\n\"A local man, staying on the top floor of an old wooden house, was awakened at midnight by a fire. Losing his way in a smoke-filled passage, he missed the stairway and went into another room. He picked up a bundle to protect his face from the fire and immediately fell through the floor below where he managed to escape through a clear doorway. The “bundle” proved to be the baby of the Mayor’s wife. The “hero” was congratulated by all.\"\n\nThe man was called a hero because he",
    "o": [
      "expressed his willingness to risk his life to save others.",
      "managed to escape from the fire.",
      "showed great courage in fighting the fire.",
      "saved a life."
    ],
    "a": "D",
    "e": "(d) is correct. Step 1: the 'bundle' he grabbed to protect his face turned out to be the Mayor's baby , and both escaped. So he saved a life, and people called him a hero. Step 2: (a) is wrong: he did not choose to risk his life for others; he grabbed the bundle for his own protection. (b) is wrong: escaping alone would not make him a hero. Step 3: (c) is wrong: he did not fight the fire at all. So (a), (b) and (c) fail. Tip: the quotation marks round 'hero' and 'bundle' show irony: he saved the baby by accident . Still, the question asks why he was called a hero, and the answer is that a life was saved. Answer as per the official UPSC answer key. Open this question's page →"
  },
  {
    "n": 74,
    "s": "Decision Making",
    "tp": "Decision Making",
    "mt": "UPSC 2012 CSAT PYQ",
    "d": "Medium",
    "f": "Direct / single-answer",
    "t": "Directions: each item describes a situation and is followed by four possible responses. Indicate the response you find most appropriate. There is no penalty for wrong answers for these items. You have differences of opinion regarding the final report prepared by your subordinate that is to be submitted urgently. The subordinate is justifying the information given in the report. You would...",
    "o": [
      "Convince the subordinate that he is wrong.",
      "Tell him to reconsider the results.",
      "Revise the report on your own.",
      "Tell him not to justify the mistake."
    ],
    "a": "C",
    "e": "(a) and (c) are both correct (UPSC accepted both; no negative marking). Step 1: the report is urgent and you disagree with it. You need a quick, correct result. Step 2: (a) convincing the subordinate with reasons settles the issue and helps him learn. (c) revising the report yourself ensures it goes out correct and on time. Step 3: (b) sending it back to 'reconsider' wastes time when he is already defending it. (d) simply telling him not to justify the mistake is bossy and solves nothing. Tip: for these interpersonal items, pick the response that is lawful, honest and fixes the real problem through proper channels. Avoid options that give in, run away from duty or act without hearing the facts. Answer as per the official UPSC answer key. Open this question's page →"
  },
  {
    "n": 75,
    "s": "Decision Making",
    "tp": "Decision Making",
    "mt": "UPSC 2012 CSAT PYQ",
    "d": "Medium",
    "f": "Direct / single-answer",
    "t": "You are competing with your batch-mate for a prestigious award to be decided based on an oral presentation. Ten minutes are allowed for each presentation. You have been asked by the committee to finish on time. Your friend, however, is allowed more than the stipulated time period. You would...",
    "o": [
      "Lodge a complaint to the chairperson against the discrimination.",
      "Not listen to any justification from the committee.",
      "Ask for withdrawal of your name.",
      "Protest and leave the place."
    ],
    "a": "D",
    "e": "(a) and (d) are both correct (UPSC accepted both; no negative marking). Step 1: you are being treated unequally: your time is limited, your rival's is not. Step 2: (a) a complaint to the chairperson is the proper, formal way to raise discrimination. The key also accepts (d), a protest, as a firm stand against unfairness. Step 3: (b) refusing to hear the committee shuts out dialogue. (c) withdrawing gives up your chance and leaves the unfairness in place. Tip: for these interpersonal items, pick the response that is lawful, honest and fixes the real problem through proper channels. Avoid options that give in, run away from duty or act without hearing the facts. Answer as per the official UPSC answer key. Open this question's page →"
  },
  {
    "n": 76,
    "s": "Quantitative Aptitude & Numeracy",
    "tp": "Quantitative Aptitude",
    "mt": "UPSC 2012 CSAT PYQ",
    "d": "Medium",
    "f": "Direct / single-answer",
    "t": "You are handling a time-bound project. During the project review meeting, you find that the project is likely to get delayed due to lack of cooperation of the team members. You would...",
    "o": [
      "Warn the team members for their non-cooperation.",
      "Look into reasons for non-cooperation.",
      "Ask for the replacement of team members.",
      "Ask for extension of time citing reasons."
    ],
    "a": "B",
    "e": "(a) and (b) are both correct (UPSC accepted both; no negative marking). Step 1: the project is time-bound and is slipping because the team is not cooperating. Step 2: (b) finding out why they are not cooperating lets you fix the root cause. (a) a clear warning makes it plain that non-cooperation must stop. Step 3: (c) asking for new team members wastes time and avoids leadership. (d) asking for an extension accepts the delay instead of solving it. Tip: for these interpersonal items, pick the response that is lawful, honest and fixes the real problem through proper channels. Avoid options that give in, run away from duty or act without hearing the facts. Answer as per the official UPSC answer key. Open this question's page →"
  },
  {
    "n": 77,
    "s": "Quantitative Aptitude & Numeracy",
    "tp": "Quantitative Aptitude",
    "mt": "UPSC 2012 CSAT PYQ",
    "d": "Medium",
    "f": "Direct / single-answer",
    "t": "You are the chairperson of a state sports committee. You have received a complaint and later it was found that an athlete in the junior age category who has won a medal has crossed the age criteria by 5 days. You would...",
    "o": [
      "Ask the screening committee for a clarification.",
      "Ask the athlete to return the medal.",
      "Ask the athlete to get an affidavit from the court declaring his/her age.",
      "Ask the members of the sports committee for their views."
    ],
    "a": "D",
    "e": "(a) and (d) are both correct (UPSC accepted both; no negative marking). Step 1: an athlete was found 5 days over the age limit after winning a medal. You must act fairly and follow due process. Step 2: (a) asking the screening committee to explain how the error happened, and (d) taking the views of the sports committee, both gather facts before a decision. Step 3: (b) taking the medal back at once skips due process. (c) a court affidavit cannot change the athlete's real age. Tip: for these interpersonal items, pick the response that is lawful, honest and fixes the real problem through proper channels. Avoid options that give in, run away from duty or act without hearing the facts. Answer as per the official UPSC answer key. Open this question's page →"
  },
  {
    "n": 78,
    "s": "Quantitative Aptitude & Numeracy",
    "tp": "Quantitative Aptitude",
    "mt": "UPSC 2012 CSAT PYQ",
    "d": "Medium",
    "f": "Direct / single-answer",
    "t": "You are handling a priority project and have been meeting all the deadlines and are therefore planning your leave during the project. Your immediate boss does not grant your leave citing the urgency of the project. You would...",
    "o": [
      "Proceed on leave without waiting for the sanction.",
      "Pretend to be sick and take leave.",
      "Approach higher authority to reconsider the leave application.",
      "Tell the boss that it is not justified."
    ],
    "a": "C",
    "e": "(c) and (d) are both correct (UPSC accepted both; no negative marking). Step 1: your leave was refused because the project is urgent, though you have met all deadlines. Step 2: (d) telling the boss honestly that the refusal is not justified, and (c) asking a higher authority to reconsider, are both honest and within the rules. Step 3: (a) going on leave without sanction breaks service rules. (b) pretending to be sick is dishonest and can lead to disciplinary action. Tip: for these interpersonal items, pick the response that is lawful, honest and fixes the real problem through proper channels. Avoid options that give in, run away from duty or act without hearing the facts. Answer as per the official UPSC answer key. Open this question's page →"
  },
  {
    "n": 79,
    "s": "Decision Making",
    "tp": "Decision Making",
    "mt": "UPSC 2012 CSAT PYQ",
    "d": "Medium",
    "f": "Direct / single-answer",
    "t": "You are involved in setting up a water supply project in a remote area. Full recovery of cost is impossible in any case. The income levels in the area are low and 25% of the population is below poverty line (BPL). When a decision has to be taken on pricing you would...",
    "o": [
      "Recommend that the supply of water be free of charge in all respects.",
      "Recommend that the users pay a one time fixed sum for the installation of taps and the usage of water be free.",
      "Recommend that a fixed monthly charge be levied only on the non-BPL families and for BPL families water should be free.",
      "Recommend that the users pay a charge based on the consumption of water with differentiated charges for non-BPL and BPL families."
    ],
    "a": "C",
    "e": "(c) and (d) are both correct (UPSC accepted both; no negative marking). Step 1: full cost recovery is impossible, incomes are low and 25% of people are BPL. A fair price must protect the poor but still recover some cost. Step 2: (c) free water for BPL and a fixed charge for others, and (d) charges by use with lower rates for BPL, both do this; (d) also discourages waste. Step 3: (a) free water for all recovers nothing and invites waste. (b) a one-time fee with free use does the same. Tip: for these interpersonal items, pick the response that is lawful, honest and fixes the real problem through proper channels. Avoid options that give in, run away from duty or act without hearing the facts. Answer as per the official UPSC answer key. Open this question's page →"
  },
  {
    "n": 80,
    "s": "Quantitative Aptitude & Numeracy",
    "tp": "Quantitative Aptitude",
    "mt": "UPSC 2012 CSAT PYQ",
    "d": "Medium",
    "f": "Direct / single-answer",
    "t": "As a citizen you have some work with a government department. The official calls you again and again; and without directly asking you, sends out feelers for a bribe. You want to get your work done. You would...",
    "o": [
      "Give a bribe.",
      "Behave as if you have not understood the feelers and persist with your application.",
      "Go to the higher officer for help verbally complaining about feelers.",
      "Send in a formal complaint."
    ],
    "a": "B",
    "e": "(b) and (c) are both correct (UPSC accepted both; no negative marking). Step 1: the official is hinting at a bribe but has not asked directly. You want your work done honestly. Step 2: (b) ignoring the hints and pressing your application, or (c) asking a senior officer for help, both refuse the bribe and keep your case moving. Step 3: (a) paying a bribe is a crime under the Prevention of Corruption Act. (d) a formal complaint based only on hints is hard to prove and may delay your work. Tip: for these interpersonal items, pick the response that is lawful, honest and fixes the real problem through proper channels. Avoid options that give in, run away from duty or act without hearing the facts. Answer as per the official UPSC answer key. Open this question's page →"
  }
],
  "2017": CSAT_2017,
  "2015": CSAT_2015,
  "2014": CSAT_2014,
  "2011": [
  {
    "n": 1,
    "s": "Reading Comprehension",
    "tp": "Reading Comprehension",
    "mt": "UPSC 2011 CSAT PYQ",
    "d": "Medium",
    "f": "Direct / single-answer",
    "t": "Passage:\n\"For achieving inclusive growth there is a critical need to rethink the role of the State. The early debate among economists about the size of the Government can be misleading. The need of the hour is to have an enabling Government. India is too large and complex a nation for the State to be able to deliver all that is needed. Asking the Government to produce all the essential goods, create all the necessary jobs, and keep a curb on the prices of all goods is to lead to a large cumbersome bureaucracy and widespread corruption. The aim must be to stay with the objective of inclusive growth that was laid down by the founding fathers of the nation and also to take a more modern view of what the State can realistically deliver. This is what leads to the idea of an enabling State, that is, a Government that does not try to directly deliver to the citizens everything that they need. Instead, it (1) creates an enabling ethos for the market so that individual enterprise can flourish and citizens can, for the most part, provide for the needs of one another, and (2) steps in to help those who do not manage to do well for themselves, for there will always be individuals, no matter what the system, who need support and help. Hence we need a Government that, when it comes to the market, sets effective, incentive-compatible rules and remains on the sidelines with minimal interference, and, at the same time, plays an important role in directly helping the poor by ensuring that they get basic education and health services and receive adequate nutrition and food.\"\n\nAccording to the passage :\n1. The objective of inclusive growth was laid down by the founding fathers of the nation.\n2. Need of the hour is to have an enabling Government.\n3. The Government should engage in maximum interference in market processes.\n4. There is a need to change the size of the Government.Which of the statements given above are correct ?",
    "o": [
      "1 and 2 only",
      "2 and 3 only",
      "1 and 4 only",
      "1, 2, 3 and 4"
    ],
    "a": "A",
    "e": "Statements 1 and 2 are correct (a). Step 1: the passage says we must 'stay with the objective of inclusive growth that was laid down by the founding fathers of the nation'. So statement 1 is stated. Step 2: it says 'the need of the hour is to have an enabling Government '. So statement 2 is stated word for word. Step 3: check the others. Statement 3 is the opposite: the Government should remain 'on the sidelines with minimal interference '. Statement 4 is wrong: the passage says the debate about the size of Government 'can be misleading'. So options (b), (c) and (d) fail. Tip: when a statement uses a strong word like 'maximum', look for the passage's own word. Here 'minimal' kills it at once. Answer as per the official UPSC answer key. Open this question's page →"
  },
  {
    "n": 2,
    "s": "Reading Comprehension",
    "tp": "Reading Comprehension",
    "mt": "UPSC 2011 CSAT PYQ",
    "d": "Medium",
    "f": "Direct / single-answer",
    "t": "Passage:\n\"For achieving inclusive growth there is a critical need to rethink the role of the State. The early debate among economists about the size of the Government can be misleading. The need of the hour is to have an enabling Government. India is too large and complex a nation for the State to be able to deliver all that is needed. Asking the Government to produce all the essential goods, create all the necessary jobs, and keep a curb on the prices of all goods is to lead to a large cumbersome bureaucracy and widespread corruption. The aim must be to stay with the objective of inclusive growth that was laid down by the founding fathers of the nation and also to take a more modern view of what the State can realistically deliver. This is what leads to the idea of an enabling State, that is, a Government that does not try to directly deliver to the citizens everything that they need. Instead, it (1) creates an enabling ethos for the market so that individual enterprise can flourish and citizens can, for the most part, provide for the needs of one another, and (2) steps in to help those who do not manage to do well for themselves, for there will always be individuals, no matter what the system, who need support and help. Hence we need a Government that, when it comes to the market, sets effective, incentive-compatible rules and remains on the sidelines with minimal interference, and, at the same time, plays an important role in directly helping the poor by ensuring that they get basic education and health services and receive adequate nutrition and food.\"\n\nAccording to the passage, the strategy of inclusive growth can be effected by focussing on",
    "o": [
      "meeting all the needs of every citizen in the country.",
      "increasing the regulations over the manufacturing sector.",
      "controlling the distribution of manufactured goods.",
      "delivery of the basic services to the deprived sections of the society."
    ],
    "a": "D",
    "e": "Delivery of basic services to the deprived is correct (d). Step 1: find what the State should do for the poor. The passage says it should play 'an important role in directly helping the poor ' by ensuring basic education and health services and adequate nutrition and food . That is option (d). Step 2: check (a). The passage says India is too large for the State to 'deliver all that is needed', so 'all the needs of every citizen' is wrong. Step 3: check (b) and (c). More regulation and controlling distribution are what the passage rejects; it wants minimal interference in markets. So (a), (b) and (c) fail. Tip: options that sound generous ('all needs') are often the trap. Match the option to the passage's exact list of services. Answer as per the official UPSC answer key. Open this question's page →"
  },
  {
    "n": 3,
    "s": "Reading Comprehension",
    "tp": "Reading Comprehension",
    "mt": "UPSC 2011 CSAT PYQ",
    "d": "Medium",
    "f": "Direct / single-answer",
    "t": "Passage:\n\"For achieving inclusive growth there is a critical need to rethink the role of the State. The early debate among economists about the size of the Government can be misleading. The need of the hour is to have an enabling Government. India is too large and complex a nation for the State to be able to deliver all that is needed. Asking the Government to produce all the essential goods, create all the necessary jobs, and keep a curb on the prices of all goods is to lead to a large cumbersome bureaucracy and widespread corruption. The aim must be to stay with the objective of inclusive growth that was laid down by the founding fathers of the nation and also to take a more modern view of what the State can realistically deliver. This is what leads to the idea of an enabling State, that is, a Government that does not try to directly deliver to the citizens everything that they need. Instead, it (1) creates an enabling ethos for the market so that individual enterprise can flourish and citizens can, for the most part, provide for the needs of one another, and (2) steps in to help those who do not manage to do well for themselves, for there will always be individuals, no matter what the system, who need support and help. Hence we need a Government that, when it comes to the market, sets effective, incentive-compatible rules and remains on the sidelines with minimal interference, and, at the same time, plays an important role in directly helping the poor by ensuring that they get basic education and health services and receive adequate nutrition and food.\"\n\nWhat constitutes an enabling Government ?\n1. A large bureaucracy.\n2. Implementation of welfare programmes through representatives.\n3. Creating an ethos that helps individual enterprise.\n4. Providing resources to those who are underprivileged.\n5. Offering direct help to the poor regarding basic services.Select the correct answer from the codes given below :",
    "o": [
      "1, 2 and 3 only",
      "4 and 5 only",
      "3, 4 and 5 only",
      "1, 2, 3, 4 and 5"
    ],
    "a": "C",
    "e": "Items 3, 4 and 5 are correct (c). Step 1: the passage says an enabling State 'creates an enabling ethos for the market so that individual enterprise can flourish'. That is item 3. Step 2: it 'steps in to help those who do not manage to do well' and directly helps the poor with basic services . Those are items 4 and 5. Step 3: check the rest. Item 1 is wrong: a large bureaucracy is named as a problem leading to corruption. Item 2 is wrong: the passage never mentions working through representatives . So (a), (b) and (d) fail. Tip: anything the passage criticises cannot be part of its ideal. Spot the warnings first, then strike those items. Answer as per the official UPSC answer key. Open this question's page →"
  },
  {
    "n": 4,
    "s": "Reading Comprehension",
    "tp": "Reading Comprehension",
    "mt": "UPSC 2011 CSAT PYQ",
    "d": "Medium",
    "f": "Direct / single-answer",
    "t": "Passage:\n\"For achieving inclusive growth there is a critical need to rethink the role of the State. The early debate among economists about the size of the Government can be misleading. The need of the hour is to have an enabling Government. India is too large and complex a nation for the State to be able to deliver all that is needed. Asking the Government to produce all the essential goods, create all the necessary jobs, and keep a curb on the prices of all goods is to lead to a large cumbersome bureaucracy and widespread corruption. The aim must be to stay with the objective of inclusive growth that was laid down by the founding fathers of the nation and also to take a more modern view of what the State can realistically deliver. This is what leads to the idea of an enabling State, that is, a Government that does not try to directly deliver to the citizens everything that they need. Instead, it (1) creates an enabling ethos for the market so that individual enterprise can flourish and citizens can, for the most part, provide for the needs of one another, and (2) steps in to help those who do not manage to do well for themselves, for there will always be individuals, no matter what the system, who need support and help. Hence we need a Government that, when it comes to the market, sets effective, incentive-compatible rules and remains on the sidelines with minimal interference, and, at the same time, plays an important role in directly helping the poor by ensuring that they get basic education and health services and receive adequate nutrition and food.\"\n\nWhy is the State unable to deliver “all that is needed” ?\n1. It does not have sufficient bureaucracy.\n2. It does not promote inclusive growth.Select the correct answer from the codes given below :",
    "o": [
      "1 only",
      "2 only",
      "Both 1 and 2",
      "Neither 1 nor 2"
    ],
    "a": "D",
    "e": "Neither statement is correct (d). Step 1: find the passage's reason. It says ' India is too large and complex a nation for the State to be able to deliver all that is needed'. Step 2: check statement 1. The passage does not blame a shortage of bureaucracy ; it warns that trying to do everything would create a large, cumbersome bureaucracy and corruption. So 1 is wrong. Step 3: check statement 2. The State failing to promote inclusive growth is not the reason given; inclusive growth remains the goal. So 2 is wrong too. Options (a), (b) and (c) fail. Tip: 'why' questions want the reason the passage actually states. Find that sentence first; anything else, however logical, is outside the passage. Answer as per the official UPSC answer key. Open this question's page →"
  },
  {
    "n": 5,
    "s": "Reading Comprehension",
    "tp": "Reading Comprehension",
    "mt": "UPSC 2011 CSAT PYQ",
    "d": "Medium",
    "f": "Direct / single-answer",
    "t": "Passage:\n\"For achieving inclusive growth there is a critical need to rethink the role of the State. The early debate among economists about the size of the Government can be misleading. The need of the hour is to have an enabling Government. India is too large and complex a nation for the State to be able to deliver all that is needed. Asking the Government to produce all the essential goods, create all the necessary jobs, and keep a curb on the prices of all goods is to lead to a large cumbersome bureaucracy and widespread corruption. The aim must be to stay with the objective of inclusive growth that was laid down by the founding fathers of the nation and also to take a more modern view of what the State can realistically deliver. This is what leads to the idea of an enabling State, that is, a Government that does not try to directly deliver to the citizens everything that they need. Instead, it (1) creates an enabling ethos for the market so that individual enterprise can flourish and citizens can, for the most part, provide for the needs of one another, and (2) steps in to help those who do not manage to do well for themselves, for there will always be individuals, no matter what the system, who need support and help. Hence we need a Government that, when it comes to the market, sets effective, incentive-compatible rules and remains on the sidelines with minimal interference, and, at the same time, plays an important role in directly helping the poor by ensuring that they get basic education and health services and receive adequate nutrition and food.\"\n\nWhat is the essential message being conveyed by the author of the passage ?",
    "o": [
      "The objectives of inclusive growth laid down by the founding fathers of the nation should be remembered.",
      "The Government needs to make available more schools and health services.",
      "The Government needs to establish markets and industries to meet the needs of the poor strata of the society.",
      "There is a need to rethink the role of the State in achieving inclusive growth."
    ],
    "a": "D",
    "e": "Rethinking the role of the State is correct (d). Step 1: read the first line: 'For achieving inclusive growth there is a critical need to rethink the role of the State .' Step 2: see how the rest supports it. The passage explains why the State cannot do everything and describes the enabling State as the new role. So the central message is (d). Step 3: check the others. (a) is a supporting detail about the founding fathers. (b) is too narrow: schools and health are only part of the poor's support. (c) is the opposite: the State should not run markets and industries. So (a), (b) and (c) fail. Tip: the main message is often in the first or last line. A detail, however true, is not the 'essential message'. Answer as per the official UPSC answer key. Open this question's page →"
  },
  {
    "n": 6,
    "s": "Reading Comprehension",
    "tp": "Reading Comprehension",
    "mt": "UPSC 2011 CSAT PYQ",
    "d": "Medium",
    "f": "Direct / single-answer",
    "t": "Passage:\n\"The concept of ‘creative society’ refers to a phase of development of a society in which a large number of potential contradictions become articulate and active. This is most evident when oppressed social groups get politically mobilised and demand their rights. The upsurge of the peasants and tribals, the movements for regional autonomy and self-determination, the environmental movements, and the women’s movements in the developing countries are signs of emergence of creative society in contemporary times. The forms of social movements and their intensity may vary from country to country and place to place within a country. But the very presence of movements for social transformation in various spheres of a society indicates the emergence of a creative society in a country.\"\n\nWhat does the author imply by “creative society” ?\n1. A society where diverse art forms and literary writings seek incentive.\n2. A society where social inequalities are accepted as the norm.\n3. A society where a large number of contradictions are recognised.\n4. A society where the exploited and the oppressed groups grow conscious of their human rights and upliftment.Select the correct answer using the codes given below :",
    "o": [
      "1, 2 and 3 only",
      "4 only",
      "3 and 4 only",
      "2 and 4 only"
    ],
    "a": "C",
    "e": "Items 3 and 4 are correct (c). Step 1: the passage defines a creative society as one where 'a large number of potential contradictions become articulate and active '. That matches item 3. Step 2: it says this is most evident 'when oppressed social groups get politically mobilised and demand their rights '. That matches item 4. Step 3: check the traps. Item 1 picks up the word 'creative' and talks about art and literature , which the passage never mentions. Item 2 says inequalities are accepted , but the passage says they are challenged . So (a), (b) and (d) fail. Tip: watch for options that play on the everyday meaning of a word. Here 'creative' does not mean artistic; the passage gives its own meaning. Answer as per the official UPSC answer key. Open this question's page →"
  },
  {
    "n": 7,
    "s": "Reading Comprehension",
    "tp": "Reading Comprehension",
    "mt": "UPSC 2011 CSAT PYQ",
    "d": "Medium",
    "f": "Direct / single-answer",
    "t": "Passage:\n\"The concept of ‘creative society’ refers to a phase of development of a society in which a large number of potential contradictions become articulate and active. This is most evident when oppressed social groups get politically mobilised and demand their rights. The upsurge of the peasants and tribals, the movements for regional autonomy and self-determination, the environmental movements, and the women’s movements in the developing countries are signs of emergence of creative society in contemporary times. The forms of social movements and their intensity may vary from country to country and place to place within a country. But the very presence of movements for social transformation in various spheres of a society indicates the emergence of a creative society in a country.\"\n\nWhat according to the passage are the manifestations of social movements ?\n1. Aggressiveness and being incendiary.\n2. Instigation by external forces.\n3. Quest for social equality and individual freedom.\n4. Urge for granting privileges and self-respect to disparaged sections of the society.Select the correct answer using the codes given below :",
    "o": [
      "1 and 3 only",
      "2 and 4 only",
      "3 and 4 only",
      "1, 2, 3 and 4"
    ],
    "a": "C",
    "e": "Items 3 and 4 are correct (c). Step 1: list the movements the passage names: upsurges of peasants and tribals , movements for regional autonomy and self-determination , environmental movements and women's movements. Step 2: see what they show. They express a quest for equality and freedom (item 3) and an urge for rights and dignity for disparaged groups (item 4). Step 3: check the others. Item 1, aggressiveness , and item 2, external instigation , are never mentioned. So (a), (b) and (d) fail. Tip: do not import ideas the passage does not contain. If a word like 'incendiary' or 'external forces' never appears, the item is out. Answer as per the official UPSC answer key. Open this question's page →"
  },
  {
    "n": 8,
    "s": "Reading Comprehension",
    "tp": "Reading Comprehension",
    "mt": "UPSC 2011 CSAT PYQ",
    "d": "Medium",
    "f": "Direct / single-answer",
    "t": "Passage:\n\"The concept of ‘creative society’ refers to a phase of development of a society in which a large number of potential contradictions become articulate and active. This is most evident when oppressed social groups get politically mobilised and demand their rights. The upsurge of the peasants and tribals, the movements for regional autonomy and self-determination, the environmental movements, and the women’s movements in the developing countries are signs of emergence of creative society in contemporary times. The forms of social movements and their intensity may vary from country to country and place to place within a country. But the very presence of movements for social transformation in various spheres of a society indicates the emergence of a creative society in a country.\"\n\nWith reference to the passage, consider the following statements :\n1. To be a creative society, it is essential to have a variety of social movements.\n2. To be a creative society, it is imperative to have potential contradictions and conflicts.Which of the statements given above is/are correct ?",
    "o": [
      "1 only",
      "2 only",
      "Both 1 and 2",
      "Neither 1 nor 2"
    ],
    "a": "C",
    "e": "Both statements are correct (c). Step 1: the passage says 'the very presence of movements for social transformation in various spheres ' indicates a creative society. So a variety of social movements is essential: statement 1 follows. Step 2: the definition itself rests on ' potential contradictions becom[ing] articulate and active'. Without contradictions and conflicts, there is no creative society: statement 2 follows. Step 3: since both come straight from the definition, options (a), (b) and (d) fail. Tip: when a passage defines a term, every key part of the definition becomes a necessary condition. Check each statement against those parts. Answer as per the official UPSC answer key. Open this question's page →"
  },
  {
    "n": 9,
    "s": "Logical & Analytical Reasoning",
    "tp": "Logical Reasoning",
    "mt": "UPSC 2011 CSAT PYQ",
    "d": "Medium",
    "f": "Direct / single-answer",
    "t": "Consider the following three statements:\n1. Only students can participate in the race.\n2. Some participants in the race are girls.\n3. All girl participants in the race are invited for coaching.Which one of the following conclusions can be drawn from the above statements?",
    "o": [
      "All participants in the race are invited for coaching.",
      "All students are invited for coaching.",
      "All participants in the race are students.",
      "None of the statements (a), (b) and (c) given above is correct."
    ],
    "a": "C",
    "e": "All participants are students is correct (c). Step 1: 'Only students can participate' means every participant is a student . That is option (c), drawn directly. Step 2: check (a). Only girl participants are invited for coaching; boys who participate may not be. So 'all participants are invited' goes too far. Step 3: check (b). Not every student takes part in the race, and only girl participants are invited, so 'all students are invited' is also wrong. So (a), (b) and (d) fail. Tip: 'only A can do B' means 'everyone who does B is A'. Turn 'only' into 'all ... are' and the answer pops out. Answer as per the official UPSC answer key. Open this question's page →"
  },
  {
    "n": 10,
    "s": "Logical & Analytical Reasoning",
    "tp": "Logical Reasoning",
    "mt": "UPSC 2011 CSAT PYQ",
    "d": "Medium",
    "f": "Direct / single-answer",
    "t": "The following item consists of four statements. Of these four statements, two cannot both be true, but both can be false. Study the statements carefully and identify the two that satisfy the above condition.\n1. All animals are carnivorous.\n2. Some animals are not carnivorous.\n3. Animals are not carnivorous.\n4. Some animals are carnivorous.",
    "o": [
      "1 and 3",
      "1 and 2",
      "2 and 3",
      "3 and 4"
    ],
    "a": "A",
    "e": "Statements 1 and 3 are correct (a). Step 1: we need two statements that cannot both be true but can both be false . Step 2: 'All animals are carnivorous' (1) and 'Animals are not carnivorous', meaning none are (3), cannot both be true. But if only some animals eat meat, both are false. So 1 and 3 fit. Step 3: check the other pairs. 1 and 2 are exact opposites: one must be true. 3 and 4 are also exact opposites. 2 and 4 can both be true. So (b), (c) and (d) fail. Tip: 'All' and 'None' are contraries : never both true, can both be false. 'All' and 'Some not' are contradictories : exactly one is true. Answer as per the official UPSC answer key. Open this question's page →"
  },
  {
    "n": 11,
    "s": "Logical & Analytical Reasoning",
    "tp": "Logical Reasoning",
    "mt": "UPSC 2011 CSAT PYQ",
    "d": "Medium",
    "f": "Direct / single-answer",
    "t": "The following item consists of four statements. Of these four statements, two cannot both be true, but both can be false. Study the statements carefully and identify the two that satisfy the above condition.\n1. All trains are run by diesel engine.\n2. Some trains are run by diesel engine.\n3. No train is run by diesel engine.\n4. Some trains are not run by diesel engine.",
    "o": [
      "1 and 2",
      "2 and 3",
      "1 and 3",
      "1 and 4"
    ],
    "a": "C",
    "e": "Statements 1 and 3 are correct (c). Step 1: we need two statements that cannot both be true but can both be false. Step 2: 'All trains are run by diesel' (1) and 'No train is run by diesel' (3) clash, so they cannot both be true. If only some trains use diesel and others are electric, both are false. So 1 and 3 fit. Step 3: check others. 1 and 4 are exact opposites: one must be true. 2 and 3 are also exact opposites. 1 and 2 can both be true. So (a), (b) and (d) fail. Tip: this is the same pattern as the question before. Learn it once: All vs None is always the answer to 'cannot both be true, can both be false'. Answer as per the official UPSC answer key. Open this question's page →"
  },
  {
    "n": 12,
    "s": "Quantitative Aptitude & Numeracy",
    "tp": "Quantitative Aptitude",
    "mt": "UPSC 2011 CSAT PYQ",
    "d": "Medium",
    "f": "Direct / single-answer",
    "t": "Consider the four age pyramids given below namely A, B, C and D representing four different countries.Which one of them indicates the declining population?",
    "o": [
      "A",
      "B",
      "C",
      "D"
    ],
    "a": "C",
    "e": "C is correct (c). Step 1: in an age pyramid , the bottom bars show children and the top bars show old people. Step 2: a wide bottom means many children are being born, so the population will grow. Pyramids A, B and D have this shape. Step 3: in C, the bottom is narrower than the middle : fewer children are being born than there are adults now. Fewer children today means fewer parents tomorrow, so the population will decline . So (a), (b) and (d) fail. Tip: read a pyramid from the bottom up. A narrowing base is the sign of an ageing, shrinking population, as in Japan or Italy today. Answer as per the official UPSC answer key. Open this question's page →",
    "img": "https://battleias.com/wp-content/uploads/2011/06/q2011_12.png"
  },
  {
    "n": 13,
    "s": "Quantitative Aptitude & Numeracy",
    "tp": "Quantitative Aptitude",
    "mt": "UPSC 2011 CSAT PYQ",
    "d": "Medium",
    "f": "Direct / single-answer",
    "t": "The following figure has four curves namely A, B, C and D. Study the figure and answer the item that follows.Which curve indicates the exponential growth?",
    "o": [
      "A",
      "B",
      "C",
      "D"
    ],
    "a": "C",
    "e": "C is correct (c). Step 1: exponential growth means the quantity grows by the same percentage each period, so the curve rises slowly at first and then faster and faster . Step 2: check the curves. B is a straight line , which shows steady (linear) growth. A rises but bends over and flattens at the top, which shows growth slowing to a limit. Step 3: C keeps bending upward , getting steeper each period. That is the exponential shape. So (a), (b) and (d) fail. Tip: straight line = constant addition; upward curve = constant multiplication; S-shaped or flattening curve = growth hitting a limit. Many readers pick D because it looks like the sharp J-shaped curve; the official answer is (c), as printed. Answer as per the official UPSC answer key. Open this question's page →",
    "img": "https://battleias.com/wp-content/uploads/2011/06/q2011_13.png"
  },
  {
    "n": 14,
    "s": "Data Interpretation",
    "tp": "Data Interpretation",
    "mt": "UPSC 2011 CSAT PYQ",
    "d": "Medium",
    "f": "Direct / single-answer",
    "t": "Directions for the following 2 (two) items: The following pie charts show the break-up of disease categories recorded in the patients from two towns, Town A and Town B. Pie charts plot the disease categories as percentage of the total number of patients. Based on these, answer the two items that follow the charts.Which of the two towns has a higher number of persons with Diabetes?",
    "o": [
      "Town A",
      "Town B",
      "Same in Town A and Town B",
      "No inference can be drawn"
    ],
    "a": "D",
    "e": "No inference can be drawn is correct (d). Step 1: the pie charts give only percentages : diabetes is 18% of patients in Town A and 24% in Town B. Step 2: we are not told how many patients each town has. Step 3: 24% of a small number can be less than 18% of a big number. For example, 24% of 100 is 24, but 18% of 1,000 is 180. So we cannot say which town has more diabetics. Options (a), (b) and (c) fail. Tip: a percentage alone never tells you the actual number. Always ask 'percentage of what total?' before comparing two groups. Answer as per the official UPSC answer key. Open this question's page →",
    "img": "https://battleias.com/wp-content/uploads/2011/06/q2011_14-1024x538.png"
  },
  {
    "n": 15,
    "s": "Data Interpretation",
    "tp": "Data Interpretation",
    "mt": "UPSC 2011 CSAT PYQ",
    "d": "Medium",
    "f": "Direct / single-answer",
    "t": "(Same pie charts as the question above.)What can we say about persons with more than one disease from these graphs?",
    "o": [
      "There are likely to be persons with more than one disease in Town A.",
      "There are likely to be persons with more than one disease in Town B.",
      "There are likely to be persons with more than one disease in both Towns A and B.",
      "No inference can be drawn."
    ],
    "a": "B",
    "e": "Town B is correct (b). Step 1: add the slices of Town A: 13 + 18 + 13 + 22 + 34 = 100% . So each patient is counted exactly once. Step 2: add the slices of Town B: 20 + 24 + 19 + 30 + 28 = 121% . That is more than 100%. Step 3: the extra 21% can only come from patients counted in two disease groups . So Town B is likely to have persons with more than one disease. So (a), (c) and (d) fail. Tip: when pie-chart slices add up to more than 100%, some items are counted twice. That simple sum is the whole question. Answer as per the official UPSC answer key. Open this question's page →"
  },
  {
    "n": 16,
    "s": "Logical & Analytical Reasoning",
    "tp": "Logical Reasoning",
    "mt": "UPSC 2011 CSAT PYQ",
    "d": "Medium",
    "f": "Direct / single-answer",
    "t": "Consider the following Velocity-Time graph. It shows two trains starting simultaneously on parallel tracks.With reference to the above graph, which one of the following statements is not correct?",
    "o": [
      "Train B has an initial acceleration greater than that of Train A.",
      "Train B is faster than Train A at all times.",
      "Both trains have the same velocity at time t0.",
      "Both trains travel the same distance in time t0 units."
    ],
    "a": "D",
    "e": "Option (d) is the statement that is not correct. Step 1: on a velocity–time graph , the slope shows acceleration. At the start B's line climbs more steeply , so (a) is correct. Both lines meet at t₀ , so they have the same velocity then, and (c) is correct. Step 2: B's line stays above A's until t₀, so B is faster at all times up to t₀, and (b) is accepted. Step 3: distance is the area under the velocity line. B's line is above A's the whole way, so B covers more ground. 'Both travel the same distance' is wrong. Tip: on a speed graph, the meeting point means same speed , not same distance. Distance is area, not height. Some readers also object to (b), since the speeds are equal at the instant t0; the official answer is (d), as printed. Answer as per the official UPSC answer key. Open this question's page →",
    "img": "https://battleias.com/wp-content/uploads/2011/06/q2011_16.png"
  },
  {
    "n": 17,
    "s": "Reading Comprehension",
    "tp": "Reading Comprehension",
    "mt": "UPSC 2011 CSAT PYQ",
    "d": "Medium",
    "f": "Direct / single-answer",
    "t": "Passage:\n\"Ecosystems provide people with a variety of goods and services; food, clean water, clean air, flood control, soil stabilization, pollination, climate regulation, spiritual fulfilment and aesthetic enjoyment, to name just a few. Most of these benefits either are irreplaceable or the technology necessary to replace them is prohibitively expensive. For example, potable fresh water can be provided by desalinating sea-water, but only at great cost. The rapidly expanding human population has greatly modified the Earth’s ecosystems to meet their increased requirements of some of the goods and services, particularly food, fresh water, timber, fibre and fuel. These modifications have contributed substantially to human well being and economic development. The benefits have not been equally distributed. Some people have actually been harmed by these changes. Moreover, short-term increases in some ecosystem goods and services have come at the cost of the long-term degradation of others. For example, efforts to increase the production of food and fibre have decreased the ability of some ecosystems to provide clean water, regulate flooding and support biodiversity.\"\n\nWith reference to the passage, consider the following statements.Expanding human population has an adverse effect on :\n1. Spiritual fulfilment\n2. Aesthetic enjoyment\n3. Potable fresh water\n4. Production of food and fibre\n5. BiodiversityWhich of the statements given above are correct ?",
    "o": [
      "1, 2 and 3 only",
      "2, 4 and 5 only",
      "3 and 5 only",
      "1, 2, 3, 4 and 5"
    ],
    "a": "C",
    "e": "Items 3 and 5 are correct (c). Step 1: the passage says efforts to increase food and fibre 'have decreased the ability of some ecosystems to provide clean water , regulate flooding and support biodiversity '. That gives items 3 and 5. Step 2: check item 4. Production of food and fibre actually rose ; it was the cause, not the victim. Step 3: check items 1 and 2. Spiritual fulfilment and aesthetic enjoyment appear only in the opening list of services; the passage never says population growth harmed them. So (a), (b) and (d) fail. Tip: a word appearing in the passage is not enough. Check whether the passage says what the option claims about it. Answer as per the official UPSC answer key. Open this question's page →"
  },
  {
    "n": 18,
    "s": "Reading Comprehension",
    "tp": "Reading Comprehension",
    "mt": "UPSC 2011 CSAT PYQ",
    "d": "Medium",
    "f": "Direct / single-answer",
    "t": "Passage:\n\"Ecosystems provide people with a variety of goods and services; food, clean water, clean air, flood control, soil stabilization, pollination, climate regulation, spiritual fulfilment and aesthetic enjoyment, to name just a few. Most of these benefits either are irreplaceable or the technology necessary to replace them is prohibitively expensive. For example, potable fresh water can be provided by desalinating sea-water, but only at great cost. The rapidly expanding human population has greatly modified the Earth’s ecosystems to meet their increased requirements of some of the goods and services, particularly food, fresh water, timber, fibre and fuel. These modifications have contributed substantially to human well being and economic development. The benefits have not been equally distributed. Some people have actually been harmed by these changes. Moreover, short-term increases in some ecosystem goods and services have come at the cost of the long-term degradation of others. For example, efforts to increase the production of food and fibre have decreased the ability of some ecosystems to provide clean water, regulate flooding and support biodiversity.\"\n\nThe passage mentions that “some people have actually been harmed by these changes”. What does it imply ?\n1. The rapid expansion of population has adversely affected some people.\n2. Sufficient efforts have not been made to increase the production of food and fibre.\n3. In the short term some people may be harmed, but in the long term everyone will benefit from modifications in the Earth’s ecosystems.Which of the statement given above is/are correct ?",
    "o": [
      "1 only",
      "2 only",
      "1 and 3 only",
      "None of the statements given above"
    ],
    "a": "A",
    "e": "Statement 1 only is correct (a). Step 1: the passage says the rapidly expanding population 'greatly modified' ecosystems, and 'some people have actually been harmed by these changes'. So population-driven change hurt some people: statement 1. Step 2: statement 2 is wrong: the passage says efforts to increase food and fibre were made. Step 3: statement 3 is wrong: the passage warns of 'the long-term degradation ' of ecosystems, not long-term benefit for everyone. So (b), (c) and (d) fail. Tip: when an option promises a happy ending ('everyone will benefit'), check the passage's tone. Here it is a warning, so the optimistic option is out. Answer as per the official UPSC answer key. Open this question's page →"
  },
  {
    "n": 19,
    "s": "Reading Comprehension",
    "tp": "Reading Comprehension",
    "mt": "UPSC 2011 CSAT PYQ",
    "d": "Medium",
    "f": "Direct / single-answer",
    "t": "Passage:\n\"Ecosystems provide people with a variety of goods and services; food, clean water, clean air, flood control, soil stabilization, pollination, climate regulation, spiritual fulfilment and aesthetic enjoyment, to name just a few. Most of these benefits either are irreplaceable or the technology necessary to replace them is prohibitively expensive. For example, potable fresh water can be provided by desalinating sea-water, but only at great cost. The rapidly expanding human population has greatly modified the Earth’s ecosystems to meet their increased requirements of some of the goods and services, particularly food, fresh water, timber, fibre and fuel. These modifications have contributed substantially to human well being and economic development. The benefits have not been equally distributed. Some people have actually been harmed by these changes. Moreover, short-term increases in some ecosystem goods and services have come at the cost of the long-term degradation of others. For example, efforts to increase the production of food and fibre have decreased the ability of some ecosystems to provide clean water, regulate flooding and support biodiversity.\"\n\nWith reference to the passage, consider the following statements :\n1. It is imperative to modify the Earth’s ecosystems for the well being of mankind.\n2. Technology can never replace all the goods and services provided by ecosystems.Which of the statements given above is/are correct ?",
    "o": [
      "1 only",
      "2 only",
      "Both 1 and 2",
      "Neither 1 nor 2"
    ],
    "a": "D",
    "e": "Neither statement is correct (d). Step 1: statement 1 says it is imperative to modify ecosystems. The passage only records that modifications happened and helped development; it never says they are necessary, and it stresses the harm. So 1 is wrong. Step 2: statement 2 says technology can never replace ecosystem services. The passage says most are irreplaceable or the technology is ' prohibitively expensive ', and gives desalination as a costly but working replacement. So 'never' overstates it. Step 3: options (a), (b) and (c) fail. Tip: strong words like 'imperative', 'never' and 'always' are red flags. Check whether the passage is that absolute. Answer as per the official UPSC answer key. Open this question's page →"
  },
  {
    "n": 20,
    "s": "Reading Comprehension",
    "tp": "Reading Comprehension",
    "mt": "UPSC 2011 CSAT PYQ",
    "d": "Medium",
    "f": "Direct / single-answer",
    "t": "Passage:\n\"A moral act must be our own act; must spring from our own will. If we act mechanically, there is no moral content in our act. Such action would be moral, if we think it proper to act like a machine and do so. For, in doing so, we use our discrimination. We should bear in mind the distinction between acting mechanically and acting intentionally. It may be moral of a king to pardon a culprit. But the messenger carrying out the order of pardon plays only a mechanical part in the king’s moral act. But if the messenger were to carry out the king’s order considering it to be his duty, his action would be a moral one. How can a man understand morality who does not use his own intelligence and power of thought, but lets himself be swept along like a log of wood by a current ? Sometimes a man defies convention and acts on his own with a view to absolute good.\"\n\nWhich of the following statements best describe/describes the thought of the writer ?\n1. A moral act calls for using our discretion.\n2. Man should react to a situation immediately.\n3. Man must do his duty.\n4. Man should be able to defy convention in order to be moral.Select the correct answer from the codes given below :",
    "o": [
      "1 only",
      "1 and 3 only",
      "2 and 3 only",
      "1 and 4 only"
    ],
    "a": "D",
    "e": "Statements 1 and 4 are correct per UPSC's key (d), though statement 3 is arguable . Step 1: the passage says a moral act uses ' our discrimination ' and must spring from our own will: statement 1. Step 2: it says a man sometimes ' defies convention and acts on his own with a view to absolute good': statement 4. Step 3: statement 2 is wrong; the passage never asks for immediate reaction. Statement 3 is the doubt: the messenger acting from duty is called moral, so duty matters, but the writer stresses conscious choice , not duty as such; UPSC left it out. So (a), (b) and (c) fail on the key. Tip: pick statements that capture the writer's core idea , here thinking for oneself, rather than examples used along the way. Answer as per the official UPSC answer key. Open this question's page →"
  },
  {
    "n": 21,
    "s": "Reading Comprehension",
    "tp": "Reading Comprehension",
    "mt": "UPSC 2011 CSAT PYQ",
    "d": "Medium",
    "f": "Direct / single-answer",
    "t": "Passage:\n\"A moral act must be our own act; must spring from our own will. If we act mechanically, there is no moral content in our act. Such action would be moral, if we think it proper to act like a machine and do so. For, in doing so, we use our discrimination. We should bear in mind the distinction between acting mechanically and acting intentionally. It may be moral of a king to pardon a culprit. But the messenger carrying out the order of pardon plays only a mechanical part in the king’s moral act. But if the messenger were to carry out the king’s order considering it to be his duty, his action would be a moral one. How can a man understand morality who does not use his own intelligence and power of thought, but lets himself be swept along like a log of wood by a current ? Sometimes a man defies convention and acts on his own with a view to absolute good.\"\n\nWhich of the following statements is the nearest definition of moral action, according to the writer ?",
    "o": [
      "It is a mechanical action based on official orders from superiors.",
      "It is an action based on our sense of discretion.",
      "It is a clever action based on the clarity of purpose.",
      "It is religious action based on understanding."
    ],
    "a": "B",
    "e": "An action based on our sense of discretion is correct (b). Step 1: the passage says 'a moral act must be our own act; must spring from our own will ', and 'we use our discrimination '. Discrimination here means judgement or discretion. That is (b). Step 2: check (a). The messenger who acts mechanically on orders is the writer's example of a non-moral act, so (a) is the opposite. Step 3: check (c) and (d). ' Clever ' action and ' religious ' action are never mentioned. So (a), (c) and (d) fail. Tip: in old-style English, 'discrimination' means the ability to judge well, not unfair treatment. Knowing this unlocks the answer. Answer as per the official UPSC answer key. Open this question's page →"
  },
  {
    "n": 22,
    "s": "Reading Comprehension",
    "tp": "Reading Comprehension",
    "mt": "UPSC 2011 CSAT PYQ",
    "d": "Medium",
    "f": "Direct / single-answer",
    "t": "Passage:\n\"A moral act must be our own act; must spring from our own will. If we act mechanically, there is no moral content in our act. Such action would be moral, if we think it proper to act like a machine and do so. For, in doing so, we use our discrimination. We should bear in mind the distinction between acting mechanically and acting intentionally. It may be moral of a king to pardon a culprit. But the messenger carrying out the order of pardon plays only a mechanical part in the king’s moral act. But if the messenger were to carry out the king’s order considering it to be his duty, his action would be a moral one. How can a man understand morality who does not use his own intelligence and power of thought, but lets himself be swept along like a log of wood by a current ? Sometimes a man defies convention and acts on his own with a view to absolute good.\"\n\nThe passage contains a statement “lets himself be swept along like a log of wood by a current”. Among the following statements, which is/are nearest in meaning to this ?\n1. A person does not use his own reason.\n2. He is susceptible to influence/pressure.\n3. He cannot withstand difficulties/challenges.\n4. He is like a log of wood.Select the correct answer using the codes given below :",
    "o": [
      "1 only",
      "1 and 2 only",
      "2 and 3 only",
      "1 and 4 only"
    ],
    "a": "B",
    "e": "Statements 1 and 2 are correct (b). Step 1: the passage asks how a man can understand morality 'who does not use his own intelligence and power of thought'. That matches statement 1. Step 2: being 'swept along like a log of wood by a current' means drifting with whatever pushes him: being open to outside influence or pressure , statement 2. Step 3: statement 3, about difficulties , is not the idea. Statement 4 reads the simile literally ; the man is not actually a log. So (a), (c) and (d) fail. Tip: a simile compares one quality, not everything. Ask what quality the image shares; here it is passivity. Answer as per the official UPSC answer key. Open this question's page →"
  },
  {
    "n": 23,
    "s": "Logical & Analytical Reasoning",
    "tp": "Logical Reasoning",
    "mt": "UPSC 2011 CSAT PYQ",
    "d": "Medium",
    "f": "Direct / single-answer",
    "t": "Consider the following distance-time graph. The graph shows three athletes A, B, and C running side by side for a 30 km race.With reference to the above graph, consider the following statements:\n1. The race was won by A.\n2. B was ahead of A up to 25 km mark.\n3. C ran very slowly from the beginning.Which of the statements given above is/are correct?",
    "o": [
      "1 only",
      "1 and 2 only",
      "2 and 3 only",
      "1, 2 and 3"
    ],
    "a": "B",
    "e": "1. Here time is on the up-down axis, so a lower line means less time taken for the same distance (faster). 2. At 30 km, A's line is lowest (about 28 min); B takes about 35 min and C never reaches 30 km. A wins: 1 is correct. 3. Up to about 25 km, B's line is below A's, so B reached each mark sooner: 2 is correct. 4. At the start C's line is the lowest of all, so C was the fastest early on: 3 is wrong. 5. Answer: 1 and 2 only . Answer as per the official UPSC answer key. Open this question's page →",
    "img": "https://battleias.com/wp-content/uploads/2011/06/q2011_23.png"
  },
  {
    "n": 24,
    "s": "Quantitative Aptitude & Numeracy",
    "tp": "Quantitative Aptitude",
    "mt": "UPSC 2011 CSAT PYQ",
    "d": "Medium",
    "f": "Direct / single-answer",
    "t": "Consider the following figures:What is the missing number?",
    "o": [
      "7",
      "8",
      "9",
      "10"
    ],
    "a": "C",
    "e": "9 is correct (c). Step 1: look at the first figure. The top numbers are 2 and 6. The bottom-left number 80 = (2 + 6) × 10. The bottom-right number 24 = 6 × 4. Step 2: apply the same rule to the second figure. The bottom-right is 36, and it equals the missing number × 4. So the missing number = 36 ÷ 4 = 9 . Step 3: check the bottom-left: (3 + 9) × 10 = 120, which matches the figure. So (a), (b) and (d) fail. Tip: find the rule in the complete figure first, then test it on every number in the second figure. If one number fits and another does not, the rule is wrong. Answer as per the official UPSC answer key. Open this question's page →",
    "img": "https://battleias.com/wp-content/uploads/2011/06/q2011_24.png"
  },
  {
    "n": 25,
    "s": "Quantitative Aptitude & Numeracy",
    "tp": "Quantitative Aptitude",
    "mt": "UPSC 2011 CSAT PYQ",
    "d": "Medium",
    "f": "Direct / single-answer",
    "t": "Study the following figure:A person goes from A to B always moving to the right or downwards along the lines. How many different routes can he adopt?Select the correct answer from the codes given below:",
    "o": [
      "4",
      "5",
      "6",
      "7"
    ],
    "a": "C",
    "e": "6 routes is correct (c). Step 1: from A to B on this grid, every route needs exactly 2 steps right (R) and 2 steps down (D), in some order. Step 2: list the orders: RRDD, RDRD, RDDR, DRRD, DRDR, DDRR. That is 6 routes. Step 3: check with a formula: the number of ways to arrange 2 R's and 2 D's is 4! ÷ (2! × 2!) = 24 ÷ 4 = 6. So (a), (b) and (d) fail. Tip: for grid routes moving only right and down, count the steps of each kind, then use (total steps)! ÷ (rights! × downs!). For bigger grids, this saves a lot of drawing. Answer as per the official UPSC answer key. Open this question's page →",
    "img": "https://battleias.com/wp-content/uploads/2011/06/q2011_25.png"
  },
  {
    "n": 26,
    "s": "Quantitative Aptitude & Numeracy",
    "tp": "Quantitative Aptitude",
    "mt": "UPSC 2011 CSAT PYQ",
    "d": "Medium",
    "f": "Direct / single-answer",
    "t": "Consider the following figure and answer the item that follows:What is the total number of triangles in the above grid?",
    "o": [
      "27",
      "26",
      "23",
      "22"
    ],
    "a": "C",
    "e": "1. Count the smallest triangles (one small cell each): 8 point up and 4 point down = 12. 2. Count triangles made of 4 small cells (2 small sides long): 6 point up and 1 points down (in the middle) = 7. 3. Count triangles 3 small sides long: one at each bottom corner and one upright through the middle = 3. 4. The whole big triangle: 1. 5. Total = 12 + 7 + 3 + 1 = 23 . Answer as per the official UPSC answer key. Open this question's page →",
    "img": "https://battleias.com/wp-content/uploads/2011/06/q2011_26.png"
  },
  {
    "n": 27,
    "s": "Reading Comprehension",
    "tp": "Reading Comprehension",
    "mt": "UPSC 2011 CSAT PYQ",
    "d": "Medium",
    "f": "Direct / single-answer",
    "t": "Passage:\n\"A country under foreign domination seeks escape from the present in dreams of a vanished age, and finds consolation in visions of past greatness. That is a foolish and dangerous pastime in which many of us indulge. An equally questionable practice for us in India is to imagine that we are still spiritually great though we have come down in the world in other respects. Spiritual or any other greatness cannot be founded on lack of freedom and opportunity, or on starvation and misery. Many western writers have encouraged that notion that Indians are other-worldly. I suppose the poor and unfortunate in every country become to some extent other-worldly, unless they become revolutionaries, for this world is evidently not meant for them. So also subject peoples. As a man grows to maturity he is not entirely engrossed in, or satisfied with, the external objective world. He seeks also some inner meaning, some psychological and physical satisfactions. So also with peoples and civilizations as they mature and grow adult. Every civilization and every people exhibit these parallel streams of an external life and an internal life. Where they meet or keep close to each other, there is an equilibrium and stability. When they diverge conflict arises and the crises that torture the mind and spirit.\"\n\nThe passage mentions that “this world is evidently not meant for them”. It refers to people who\n1. seek freedom from foreign domination.\n2. live in starvation and misery.\n3. become revolutionaries.Which of the statements given above is/are correct ?",
    "o": [
      "1 and 2 only",
      "2 only",
      "2 and 3 only",
      "3 only"
    ],
    "a": "B",
    "e": "Statement 2 only is correct (b). Step 1: find the sentence: 'the poor and unfortunate in every country become to some extent other-worldly, unless they become revolutionaries, for this world is evidently not meant for them '. So 'them' means the poor and unfortunate, people living in starvation and misery : statement 2. Step 2: statement 3 is wrong: revolutionaries are the exception ('unless'), not the people meant. Step 3: statement 1 is wrong: subject peoples are added only afterwards with 'So also'; they are compared, not referred to by 'them'. So (a), (c) and (d) fail. Tip: for 'it refers to' questions, find the pronoun and trace it back to the nearest matching noun in the same sentence. Answer as per the official UPSC answer key. Open this question's page →"
  },
  {
    "n": 28,
    "s": "Reading Comprehension",
    "tp": "Reading Comprehension",
    "mt": "UPSC 2011 CSAT PYQ",
    "d": "Medium",
    "f": "Direct / single-answer",
    "t": "Passage:\n\"A country under foreign domination seeks escape from the present in dreams of a vanished age, and finds consolation in visions of past greatness. That is a foolish and dangerous pastime in which many of us indulge. An equally questionable practice for us in India is to imagine that we are still spiritually great though we have come down in the world in other respects. Spiritual or any other greatness cannot be founded on lack of freedom and opportunity, or on starvation and misery. Many western writers have encouraged that notion that Indians are other-worldly. I suppose the poor and unfortunate in every country become to some extent other-worldly, unless they become revolutionaries, for this world is evidently not meant for them. So also subject peoples. As a man grows to maturity he is not entirely engrossed in, or satisfied with, the external objective world. He seeks also some inner meaning, some psychological and physical satisfactions. So also with peoples and civilizations as they mature and grow adult. Every civilization and every people exhibit these parallel streams of an external life and an internal life. Where they meet or keep close to each other, there is an equilibrium and stability. When they diverge conflict arises and the crises that torture the mind and spirit.\"\n\nConsider the following assumptions :\n1. A country under foreign domination cannot indulge in spiritual pursuit.\n2. Poverty is an impediment in the spiritual pursuit.\n3. Subject peoples may become other-worldly.With reference to the passage, which of the above assumptions is/are valid ?",
    "o": [
      "1 and 2 only",
      "2 only",
      "2 and 3 only",
      "3 only"
    ],
    "a": "C",
    "e": "Assumptions 2 and 3 are valid (c). Step 1: the passage says 'spiritual or any other greatness cannot be founded on ... starvation and misery'. So poverty blocks spiritual pursuit: assumption 2. Step 2: after describing how the poor turn other-worldly, it adds ' So also subject peoples '. So subject peoples may become other-worldly: assumption 3. Step 3: assumption 1 is wrong: the passage says a dominated country does seek consolation in visions of past spiritual greatness, so it does indulge in such pursuits; 'cannot' is too strong. So (a), (b) and (d) fail. Tip: 'cannot' is an absolute. If the passage shows people doing something, even foolishly, 'cannot' fails. Answer as per the official UPSC answer key. Open this question's page →"
  },
  {
    "n": 29,
    "s": "Reading Comprehension",
    "tp": "Reading Comprehension",
    "mt": "UPSC 2011 CSAT PYQ",
    "d": "Medium",
    "f": "Direct / single-answer",
    "t": "Passage:\n\"A country under foreign domination seeks escape from the present in dreams of a vanished age, and finds consolation in visions of past greatness. That is a foolish and dangerous pastime in which many of us indulge. An equally questionable practice for us in India is to imagine that we are still spiritually great though we have come down in the world in other respects. Spiritual or any other greatness cannot be founded on lack of freedom and opportunity, or on starvation and misery. Many western writers have encouraged that notion that Indians are other-worldly. I suppose the poor and unfortunate in every country become to some extent other-worldly, unless they become revolutionaries, for this world is evidently not meant for them. So also subject peoples. As a man grows to maturity he is not entirely engrossed in, or satisfied with, the external objective world. He seeks also some inner meaning, some psychological and physical satisfactions. So also with peoples and civilizations as they mature and grow adult. Every civilization and every people exhibit these parallel streams of an external life and an internal life. Where they meet or keep close to each other, there is an equilibrium and stability. When they diverge conflict arises and the crises that torture the mind and spirit.\"\n\nThe passage thematically centres on",
    "o": [
      "the state of mind of oppressed people.",
      "starvation and misery.",
      "the growth of civilization.",
      "body, mind and spirit of people in general."
    ],
    "a": "A",
    "e": "The state of mind of oppressed people is correct (a). Step 1: the passage begins with a country under foreign domination escaping into dreams of past greatness. Step 2: it then explains how the poor and subject peoples turn other-worldly, and ends with the conflict that tortures 'the mind and spirit'. All of this is about how oppressed people think and feel. Step 3: check the others. (b) starvation and misery is one cause mentioned, not the theme. (c) the growth of civilisation appears only as a comparison. (d) is too general; the passage is about oppressed people, not people in general. So (b), (c) and (d) fail. Tip: the theme should cover the beginning, middle and end of the passage. A word that appears once is usually a detail. Answer as per the official UPSC answer key. Open this question's page →"
  },
  {
    "n": 30,
    "s": "Reading Comprehension",
    "tp": "Reading Comprehension",
    "mt": "UPSC 2011 CSAT PYQ",
    "d": "Medium",
    "f": "Direct / single-answer",
    "t": "Passage:\n\"A country under foreign domination seeks escape from the present in dreams of a vanished age, and finds consolation in visions of past greatness. That is a foolish and dangerous pastime in which many of us indulge. An equally questionable practice for us in India is to imagine that we are still spiritually great though we have come down in the world in other respects. Spiritual or any other greatness cannot be founded on lack of freedom and opportunity, or on starvation and misery. Many western writers have encouraged that notion that Indians are other-worldly. I suppose the poor and unfortunate in every country become to some extent other-worldly, unless they become revolutionaries, for this world is evidently not meant for them. So also subject peoples. As a man grows to maturity he is not entirely engrossed in, or satisfied with, the external objective world. He seeks also some inner meaning, some psychological and physical satisfactions. So also with peoples and civilizations as they mature and grow adult. Every civilization and every people exhibit these parallel streams of an external life and an internal life. Where they meet or keep close to each other, there is an equilibrium and stability. When they diverge conflict arises and the crises that torture the mind and spirit.\"\n\nAccording to the passage, the torture of the mind and spirit is caused",
    "o": [
      "by the impact of foreign domination.",
      "by the desire to escape from foreign domination and find consolation in visions of past greatness.",
      "due to lack of equilibrium between an external life and an internal life.",
      "due to one’s inability to be either revolutionary or other-worldly."
    ],
    "a": "C",
    "e": "Lack of equilibrium between external and internal life is correct (c). Step 1: find the phrase. The passage says every people has ' parallel streams of an external life and an internal life '. Step 2: 'Where they meet or keep close to each other, there is an equilibrium and stability. When they diverge conflict arises and the crises that torture the mind and spirit .' So the cause is the loss of balance between the two lives: (c). Step 3: (a) and (b) mention foreign domination, which appears in the first paragraph, not as the cause of this torture. (d) is invented. So (a), (b) and (d) fail. Tip: when a question quotes a phrase, find that exact phrase and read the sentence just before it. The cause is usually right there. Answer as per the official UPSC answer key. Open this question's page →"
  },
  {
    "n": 31,
    "s": "Reading Comprehension",
    "tp": "Reading Comprehension",
    "mt": "UPSC 2011 CSAT PYQ",
    "d": "Medium",
    "f": "Direct / single-answer",
    "t": "Directions for the following 3 (three) items: Read the passage given below, study the graph that follows and answer the three items given below the figure.During a party, a person was exposed to contaminated water. A few days later, he developed fever and loose motions. He suffered for some days before going to a doctor for treatment. On starting the treatment, he soon became better and recovered completely a few days later. The following graph shows different phases of the person's disease condition as regions A, B, C, D and E of the curve.Which region/regions of the curve correspond/corresponds to incubation phase of the infection?",
    "o": [
      "A only",
      "B only",
      "B and C",
      "No part of the curve indicates the incubation phase"
    ],
    "a": "A",
    "e": "A only is correct (a). Step 1: the incubation phase is the quiet time after germs enter the body and before the person falls ill. Step 2: look at the curve. In region A , the bacteria count is low and almost flat : the germs have entered from the contaminated water but are only settling in, and there are no symptoms yet. Step 3: in B the count climbs fast, which means illness has begun, so B is not incubation. So (b), (c) and (d) fail. Tip: link each part of a disease curve to a stage of the story: exposure and quiet growth, then symptoms, then the peak, then recovery after treatment. Answer as per the official UPSC answer key. Open this question's page →",
    "img": "https://battleias.com/wp-content/uploads/2011/06/q2011_31.png"
  },
  {
    "n": 32,
    "s": "Reading Comprehension",
    "tp": "Reading Comprehension",
    "mt": "UPSC 2011 CSAT PYQ",
    "d": "Medium",
    "f": "Direct / single-answer",
    "t": "(Same passage and graph as the question above.)Which region of the curve indicates that the person began showing the symptoms of infection?",
    "o": [
      "A",
      "B",
      "C",
      "D"
    ],
    "a": "B",
    "e": "B is correct (b). Step 1: symptoms such as fever and loose motions start when the bacteria begin to multiply quickly and the body reacts. Step 2: on the graph, the curve starts climbing fast in region B , right after the flat incubation stretch A. That is where he began to show symptoms. Step 3: A is the quiet incubation phase; C and D are the later stages when he was already ill, before and around the peak. So (a), (c) and (d) fail. Tip: the start of a steep rise marks the start of trouble. Find where the curve first turns sharply upward. Answer as per the official UPSC answer key. Open this question's page →"
  },
  {
    "n": 33,
    "s": "Reading Comprehension",
    "tp": "Reading Comprehension",
    "mt": "UPSC 2011 CSAT PYQ",
    "d": "Medium",
    "f": "Direct / single-answer",
    "t": "(Same passage and graph as the question above.)Which region of the curve indicates that the treatment yielded effective relief?",
    "o": [
      "C",
      "D",
      "E",
      "The curve does not indicate the treatment"
    ],
    "a": "C",
    "e": "E is correct (c). Step 1: effective relief means the bacteria count is falling and the person is getting better. Step 2: on the graph, the curve goes down only in region E , after he started treatment. Step 3: in C and D the count is still high or near its peak, so the person is still ill; treatment had not yet worked there. (d) is wrong because the falling part of the curve clearly shows the effect of treatment. So (a), (b) and (d) fail. Tip: improvement on a germ-count graph always means a falling line. Look for the only part of the curve that heads down. Answer as per the official UPSC answer key. Open this question's page →"
  },
  {
    "n": 34,
    "s": "Quantitative Aptitude & Numeracy",
    "tp": "Quantitative Aptitude",
    "mt": "UPSC 2011 CSAT PYQ",
    "d": "Medium",
    "f": "Direct / single-answer",
    "t": "There are four routes to travel from city A to city B and six routes from city B to city C. How many routes are possible to travel from the city A to city C?",
    "o": [
      "24",
      "12",
      "10",
      "8"
    ],
    "a": "A",
    "e": "24 routes is correct (a). Step 1: there are 4 routes from A to B. Step 2: for each of those, there are 6 routes from B to C. Step 3: so the total number of A-to-C routes is 4 × 6 = 24 . Adding them (4 + 6 = 10) would be wrong, because every first route pairs with every second route. So (b), (c) and (d) fail. Tip: this is the multiplication rule of counting. When one choice is followed by another, multiply the number of ways. Add only when you choose one path or another, not one then another. Answer as per the official UPSC answer key. Open this question's page →"
  },
  {
    "n": 35,
    "s": "Quantitative Aptitude & Numeracy",
    "tp": "Quantitative Aptitude",
    "mt": "UPSC 2011 CSAT PYQ",
    "d": "Medium",
    "f": "Direct / single-answer",
    "t": "A contract on construction job specifies a penalty for delay in completion of the work beyond a certain date is as follows: Rs. 200 for the first day, Rs. 250 for the second day, Rs. 300 for the third day etc., the penalty for each succeeding day being Rs. 50 more than that of the preceding day. How much penalty should the contractor pay if he delays the work by 10 days?",
    "o": [
      "Rs. 4950",
      "Rs. 4250",
      "Rs. 3600",
      "Rs. 650"
    ],
    "a": "B",
    "e": "Rs. 4,250 is correct (b). Step 1: the penalties form a series rising by Rs. 50 each day: 200, 250, 300 and so on. The 10th day's penalty = 200 + 9 × 50 = Rs. 650 . Step 2: the total of an evenly rising series = number of days × (first + last) ÷ 2 = 10 × (200 + 650) ÷ 2 = 10 × 425 = Rs. 4,250 . Step 3: (d) Rs. 650 is only the last day's penalty, a trap. (a) and (c) come from wrong sums. So (a), (c) and (d) fail. Tip: for any steady increase, the average of the first and last term, times the number of terms, gives the total. No need to add ten numbers. Trap Rs. 650 is only the 10th day , not the total. Answer as per the official UPSC answer key. Open this question's page →"
  },
  {
    "n": 36,
    "s": "Quantitative Aptitude & Numeracy",
    "tp": "Quantitative Aptitude",
    "mt": "UPSC 2011 CSAT PYQ",
    "d": "Medium",
    "f": "Direct / single-answer",
    "t": "Consider the figure given below and answer the item that follows:In the figure shown above, OP1 and OP2 are two plane mirrors kept perpendicular to each other. S is the direction of a beam of light falling on the mirror OP1. The direction of the reflected beam of light from the mirror OP2 will be",
    "o": [
      "Perpendicular to the direction S.",
      "At 45° to the direction S.",
      "Opposite and parallel to the direction S.",
      "At 60° to the direction S."
    ],
    "a": "C",
    "e": "Opposite and parallel to S is correct (c). Step 1: think of the beam as having two parts: an up-down part and a left-right part. Step 2: the first mirror OP₁ reverses one part, and the second mirror OP₂, at 90° to the first, reverses the other part. Step 3: with both parts reversed , the beam goes straight back the way it came, travelling opposite and parallel to S, just shifted sideways. So (a), (b) and (d) fail. Tip: two mirrors at right angles always send light back parallel to where it came from. This is how corner reflectors on bicycles and the reflectors left on the Moon work. Answer as per the official UPSC answer key. Open this question's page →",
    "img": "https://battleias.com/wp-content/uploads/2011/06/q2011_36.png"
  },
  {
    "n": 37,
    "s": "Quantitative Aptitude & Numeracy",
    "tp": "Quantitative Aptitude",
    "mt": "UPSC 2011 CSAT PYQ",
    "d": "Medium",
    "f": "Direct / single-answer",
    "t": "Consider the following figure and answer the item that follows:What is the minimum number of different colours required to paint the figure given above such that no two adjacent regions have the same colour?",
    "o": [
      "3",
      "4",
      "5",
      "6"
    ],
    "a": "A",
    "e": "1. Going out from the centre: centre circle, plain ring, ring cut into 6, plain ring, ring cut into 8. 2. Colour the ring of 6 red, blue, red, blue, red, blue. 6 is even, so the last piece does not touch a piece of its own colour. Do the same for the ring of 8. 3. Each plain ring touches both red and blue pieces, so it needs a third colour, green. 4. The centre circle touches only the green ring next to it, so it can be red. 5. Minimum colours = 3 . Answer as per the official UPSC answer key. Open this question's page →",
    "img": "https://battleias.com/wp-content/uploads/2011/06/q2011_37.png"
  },
  {
    "n": 38,
    "s": "Quantitative Aptitude & Numeracy",
    "tp": "Quantitative Aptitude",
    "mt": "UPSC 2011 CSAT PYQ",
    "d": "Medium",
    "f": "Direct / single-answer",
    "t": "Consider the following figure and answer the item that follows:A square is divided into four rectangles as shown above. The lengths of the sides of rectangles are natural numbers. The areas of two rectangles are indicated in the figure. What is the length of each side of the square?",
    "o": [
      "10",
      "11",
      "15",
      "Cannot be determined as the given data are insufficient"
    ],
    "a": "B",
    "e": "1. Call the side of the square s. The '15' box is a wide by b tall; the '48' box is then (s − a) wide by (s − b) tall. 2. Whole-number sides for 15: 1 × 15 or 3 × 5. 3. Try 3 and 5 with s = 11: the other box is (11 − 5) × (11 − 3) = 6 × 8 = 48. It fits. 4. Check the other options: s = 10 gives 5 × 7 = 35, not 48; s = 15 gives 10 × 12 = 120 (or 0 if 1 × 15 is used). Neither fits. 5. So each side is 11 . Answer as per the official UPSC answer key. Open this question's page →",
    "img": "https://battleias.com/wp-content/uploads/2011/06/q2011_38.png"
  },
  {
    "n": 39,
    "s": "Quantitative Aptitude & Numeracy",
    "tp": "Quantitative Aptitude",
    "mt": "UPSC 2011 CSAT PYQ",
    "d": "Medium",
    "f": "Direct / single-answer",
    "t": "A person has only Rs. 1 and Rs. 2 coins with her. If the total number of coins that she has is 50 and the amount of money with her is Rs. 75, then the number of Rs. 1 and Rs. 2 coins are, respectively",
    "o": [
      "15 and 35",
      "35 and 15",
      "30 and 20",
      "25 and 25"
    ],
    "a": "D",
    "e": "25 and 25 is correct (d). Step 1: suppose all 50 coins were Rs. 1 coins. That gives only Rs. 50 . Step 2: she has Rs. 75, which is Rs. 25 more. Each time a Rs. 1 coin is swapped for a Rs. 2 coin, the total rises by Rs. 1. So there must be 25 Rs. 2 coins. Step 3: the rest, 50 − 25 = 25 , are Rs. 1 coins. Check: 25 × 1 + 25 × 2 = 75. So (a), (b) and (c) fail. Tip: the 'assume all are the cheaper kind' trick solves most two-item coin and ticket problems in seconds. Or just test each option quickly. Answer as per the official UPSC answer key. Open this question's page →"
  },
  {
    "n": 40,
    "s": "Quantitative Aptitude & Numeracy",
    "tp": "Quantitative Aptitude",
    "mt": "UPSC 2011 CSAT PYQ",
    "d": "Medium",
    "f": "Direct / single-answer",
    "t": "Three persons start walking together and their steps measure 40 cm, 42 cm and 45 cm respectively. What is the minimum distance each should walk so that each can cover the same distance in complete steps?",
    "o": [
      "25 m 20 cm",
      "50 m 40 cm",
      "75 m 60 cm",
      "100 m 80 cm"
    ],
    "a": "A",
    "e": "25 m 20 cm is correct (a). Step 1: each person must cover the same distance in whole steps , so the distance must be a multiple of 40, 42 and 45. The minimum is their LCM . Step 2: break into primes: 40 = 2³ × 5; 42 = 2 × 3 × 7; 45 = 3² × 5. LCM = 2³ × 3² × 5 × 7 = 2,520 cm . Step 3: 2,520 cm = 25 m 20 cm . The other options are 2, 3 and 4 times this, so they are not the minimum. So (b), (c) and (d) fail. Tip: 'minimum common distance' or 'first time together' means LCM. Take the highest power of each prime factor. Answer as per the official UPSC answer key. Open this question's page →"
  },
  {
    "n": 41,
    "s": "Quantitative Aptitude & Numeracy",
    "tp": "Quantitative Aptitude",
    "mt": "UPSC 2011 CSAT PYQ",
    "d": "Medium",
    "f": "Direct / single-answer",
    "t": "If a bus travels 160 km in 4 hours and a train travels 320 km in 5 hours at uniform speeds, then what is the ratio of the distances travelled by them in one hour?",
    "o": [
      "8 : 5",
      "5 : 8",
      "4 : 5",
      "1 : 2"
    ],
    "a": "B",
    "e": "5 : 8 is correct (b). Step 1: the bus covers 160 km in 4 hours, so in one hour it covers 160 ÷ 4 = 40 km . Step 2: the train covers 320 km in 5 hours, so in one hour it covers 320 ÷ 5 = 64 km . Step 3: the ratio is 40 : 64. Divide both by 8: 5 : 8 . (a) reverses the order, a common trap. So (a), (c) and (d) fail. Tip: always keep the ratio in the order the question asks (bus first, train second). Reversed answers are always among the options. Answer as per the official UPSC answer key. Open this question's page →"
  },
  {
    "n": 42,
    "s": "Quantitative Aptitude & Numeracy",
    "tp": "Quantitative Aptitude",
    "mt": "UPSC 2011 CSAT PYQ",
    "d": "Medium",
    "f": "Direct / single-answer",
    "t": "There are 100 students in a particular class. 60% students play cricket, 30% students play football and 10% students play both the games. What is the number of students who play neither cricket nor football?",
    "o": [
      "25",
      "20",
      "18",
      "15"
    ],
    "a": "B",
    "e": "20 students is correct (b). Step 1: 60 play cricket and 30 play football. But the 10 who play both are counted twice. Step 2: students playing at least one game = 60 + 30 − 10 = 80 . Step 3: students playing neither = 100 − 80 = 20 . So (a), (c) and (d) fail. Tip: for two overlapping groups, total in either = A + B − both. Drawing two overlapping circles (a Venn diagram) makes this clear at a glance. Answer as per the official UPSC answer key. Open this question's page →"
  },
  {
    "n": 43,
    "s": "Quantitative Aptitude & Numeracy",
    "tp": "Quantitative Aptitude",
    "mt": "UPSC 2011 CSAT PYQ",
    "d": "Medium",
    "f": "Direct / single-answer",
    "t": "A village having a population of 4000 requires 150 litres of water per head per day. It has a tank measuring 20 m × 15 m × 6 m. The water of this tank will last for",
    "o": [
      "2 days",
      "3 days",
      "4 days",
      "5 days"
    ],
    "a": "B",
    "e": "3 days is correct (b). Step 1: the tank's volume = 20 × 15 × 6 = 1,800 m³ . Since 1 m³ = 1,000 litres, it holds 18,00,000 litres . Step 2: the village needs 4,000 people × 150 litres = 6,00,000 litres every day. Step 3: the water lasts 18,00,000 ÷ 6,00,000 = 3 days . So (a), (c) and (d) fail. Tip: always convert units before dividing. Remember that 1 cubic metre is 1,000 litres; forgetting this gives answers that are a thousand times too big or too small. Write the units next to each number as you go. Answer as per the official UPSC answer key. Open this question's page →"
  },
  {
    "n": 44,
    "s": "Reading Comprehension",
    "tp": "Reading Comprehension",
    "mt": "UPSC 2011 CSAT PYQ",
    "d": "Medium",
    "f": "Direct / single-answer",
    "t": "Passage:\n\"A species that exerts an influence out of proportion to its abundance in an ecosystem is called a keystone species. The keystone species may influence both the species richness of communities and the flow of energy and materials through ecosystems. The sea star Pisaster ochraceus, which lives in rocky intertidal ecosystems on the Pacific coast of North America, is also an example of a keystone species. Its preferred prey is the mussel Mytilus californianus. In the absence of sea stars, these mussels crowd out other competitors in a broad belt of the intertidal zone. By consuming mussels, sea star creates bare spaces that are taken over by a variety of other species. A study at the University of Washington demonstrated the influence of Pisaster on species richness by removing sea stars from selected parts of the intertidal zone repeatedly over a period of five years. Two major changes occurred in the areas from which sea stars were removed. First, the lower edge of the mussel bed extended farther down into the intertidal zone, showing that sea stars are able to eliminate mussels completely where they are covered with water most of the time. Second, and more dramatically, 28 species of animals and algae disappeared from the sea star removal zone. Eventually only Mytilus, the dominant competitor, occupied the entire substratum. Through its effect on competitive relationships, predation by Pisaster largely determines which species live in these rocky intertidal ecosystems.\"\n\nWhat is the crux of the passage ?",
    "o": [
      "Sea star has a preferred prey.",
      "A preferred prey determines the survival of a keystone species.",
      "Keystone species ensures species diversity.",
      "Sea star is the only keystone species on the Pacific coast of North America."
    ],
    "a": "C",
    "e": "Keystone species ensures species diversity is correct (c). Step 1: the passage says a keystone species influences ' species richness '. Step 2: when sea stars were removed, 28 species of animals and algae disappeared, and only the mussel took over. So the keystone predator keeps many species alive: (c). Step 3: (a) is a detail, the sea star's preferred prey. (b) reverses the relation. (d) is wrong: the passage says the sea star is ' also an example', so it is not the only one. So (a), (b) and (d) fail. Tip: the crux is the general idea that the example proves. Here the sea star story proves the keystone idea. Answer as per the official UPSC answer key. Open this question's page →"
  },
  {
    "n": 45,
    "s": "Reading Comprehension",
    "tp": "Reading Comprehension",
    "mt": "UPSC 2011 CSAT PYQ",
    "d": "Medium",
    "f": "Direct / single-answer",
    "t": "Passage:\n\"A species that exerts an influence out of proportion to its abundance in an ecosystem is called a keystone species. The keystone species may influence both the species richness of communities and the flow of energy and materials through ecosystems. The sea star Pisaster ochraceus, which lives in rocky intertidal ecosystems on the Pacific coast of North America, is also an example of a keystone species. Its preferred prey is the mussel Mytilus californianus. In the absence of sea stars, these mussels crowd out other competitors in a broad belt of the intertidal zone. By consuming mussels, sea star creates bare spaces that are taken over by a variety of other species. A study at the University of Washington demonstrated the influence of Pisaster on species richness by removing sea stars from selected parts of the intertidal zone repeatedly over a period of five years. Two major changes occurred in the areas from which sea stars were removed. First, the lower edge of the mussel bed extended farther down into the intertidal zone, showing that sea stars are able to eliminate mussels completely where they are covered with water most of the time. Second, and more dramatically, 28 species of animals and algae disappeared from the sea star removal zone. Eventually only Mytilus, the dominant competitor, occupied the entire substratum. Through its effect on competitive relationships, predation by Pisaster largely determines which species live in these rocky intertidal ecosystems.\"\n\nWith reference to the passage, consider the following statements :\n1. Mussels are generally the dominant species in intertidal ecosystems.\n2. The survival of sea stars is generally determined by the abundance of mussels.Which of the statements given above is/are correct ?",
    "o": [
      "1 only",
      "2 only",
      "Both 1 and 2",
      "Neither 1 nor 2"
    ],
    "a": "D",
    "e": "Neither statement is correct (d). Step 1: statement 1 says mussels are generally dominant. The passage says they crowd out others only ' in the absence of sea stars '. So they are not generally dominant: 1 is wrong. Step 2: statement 2 says sea-star survival depends on mussels. The passage shows the reverse: sea stars control mussels , not mussels controlling sea stars. So 2 is wrong. Step 3: options (a), (b) and (c) fail. Tip: watch for conditions. 'In the absence of X' cannot become 'generally'. Also check the direction of cause and effect. Answer as per the official UPSC answer key. Open this question's page →"
  },
  {
    "n": 46,
    "s": "Reading Comprehension",
    "tp": "Reading Comprehension",
    "mt": "UPSC 2011 CSAT PYQ",
    "d": "Medium",
    "f": "Direct / single-answer",
    "t": "Passage:\n\"A species that exerts an influence out of proportion to its abundance in an ecosystem is called a keystone species. The keystone species may influence both the species richness of communities and the flow of energy and materials through ecosystems. The sea star Pisaster ochraceus, which lives in rocky intertidal ecosystems on the Pacific coast of North America, is also an example of a keystone species. Its preferred prey is the mussel Mytilus californianus. In the absence of sea stars, these mussels crowd out other competitors in a broad belt of the intertidal zone. By consuming mussels, sea star creates bare spaces that are taken over by a variety of other species. A study at the University of Washington demonstrated the influence of Pisaster on species richness by removing sea stars from selected parts of the intertidal zone repeatedly over a period of five years. Two major changes occurred in the areas from which sea stars were removed. First, the lower edge of the mussel bed extended farther down into the intertidal zone, showing that sea stars are able to eliminate mussels completely where they are covered with water most of the time. Second, and more dramatically, 28 species of animals and algae disappeared from the sea star removal zone. Eventually only Mytilus, the dominant competitor, occupied the entire substratum. Through its effect on competitive relationships, predation by Pisaster largely determines which species live in these rocky intertidal ecosystems.\"\n\nWhich of the following is/are implied by the passage ?\n1. Mussels are always hard competitors for sea stars.\n2. Sea stars of the Pacific coast have reached the climax of their evolution.\n3. Sea stars constitute an important component in the energy flow in intertidal ecosystem.Which of the statements given above is/are correct ?",
    "o": [
      "1 and 2 only",
      "2 only",
      "1 and 3 only",
      "3 only"
    ],
    "a": "D",
    "e": "Statement 3 only is correct (d). Step 1: the passage says keystone species influence 'the flow of energy and materials through ecosystems', and the sea star is a keystone species. So it is an important part of energy flow: statement 3. Step 2: statement 1 is wrong: mussels are the sea star's prey , not its competitors; mussels compete with other species for space. Step 3: statement 2 is wrong: the passage never discusses evolution or a 'climax'. So (a), (b) and (c) fail. Tip: check each role carefully. Prey and competitor are different relationships, and options love to swap them. Answer as per the official UPSC answer key. Open this question's page →"
  },
  {
    "n": 47,
    "s": "Reading Comprehension",
    "tp": "Reading Comprehension",
    "mt": "UPSC 2011 CSAT PYQ",
    "d": "Medium",
    "f": "Direct / single-answer",
    "t": "Passage:\n\"A species that exerts an influence out of proportion to its abundance in an ecosystem is called a keystone species. The keystone species may influence both the species richness of communities and the flow of energy and materials through ecosystems. The sea star Pisaster ochraceus, which lives in rocky intertidal ecosystems on the Pacific coast of North America, is also an example of a keystone species. Its preferred prey is the mussel Mytilus californianus. In the absence of sea stars, these mussels crowd out other competitors in a broad belt of the intertidal zone. By consuming mussels, sea star creates bare spaces that are taken over by a variety of other species. A study at the University of Washington demonstrated the influence of Pisaster on species richness by removing sea stars from selected parts of the intertidal zone repeatedly over a period of five years. Two major changes occurred in the areas from which sea stars were removed. First, the lower edge of the mussel bed extended farther down into the intertidal zone, showing that sea stars are able to eliminate mussels completely where they are covered with water most of the time. Second, and more dramatically, 28 species of animals and algae disappeared from the sea star removal zone. Eventually only Mytilus, the dominant competitor, occupied the entire substratum. Through its effect on competitive relationships, predation by Pisaster largely determines which species live in these rocky intertidal ecosystems.\"\n\nConsider the following assumptions :\n1. The food chains/food web in an ecosystem are influenced by keystone species.\n2. The presence of keystone species is a specific characteristic of aquatic ecosystems.\n3. If the keystone species is completely removed from an ecosystem, it will lead to the collapse of the ecosystem.With reference to the passage, which of the above assumptions is/are valid ?",
    "o": [
      "1 only",
      "2 and 3 only",
      "1 and 3 only",
      "1, 2 and 3"
    ],
    "a": "C",
    "e": "Assumptions 1 and 3 are valid per UPSC's key (c). Step 1: the passage says predation by the sea star 'largely determines which species live ' there, so keystone species shape the food web: assumption 1. Step 2: when sea stars were removed, 28 species vanished and only mussels remained, a collapse of the community: UPSC accepts assumption 3, though 'collapse of the ecosystem' slightly overstates a single study. Step 3: assumption 2 is wrong: one marine example cannot show that keystone species are found only in aquatic ecosystems. So (a), (b) and (d) fail. Tip: one example never proves 'specific to' or 'only'. Generalising from a single case is the trap. Answer as per the official UPSC answer key. Open this question's page →"
  },
  {
    "n": 48,
    "s": "Logical & Analytical Reasoning",
    "tp": "Logical Reasoning",
    "mt": "UPSC 2011 CSAT PYQ",
    "d": "Medium",
    "f": "Direct / single-answer",
    "t": "Consider the following argument: \"In order to be a teacher one must graduate from college. All poets are poor. Some Mathematicians are poets. No college graduate is poor.\" Which one of the following is not a valid conclusion regarding the above argument?",
    "o": [
      "Some Mathematicians are not teachers.",
      "Some teachers are not Mathematicians.",
      "Teachers are not poor.",
      "Poets are not teachers."
    ],
    "a": "B",
    "e": "Option (b) is the conclusion that is not valid. Step 1: chain the facts. Teacher → college graduate → not poor . Poets are poor , so poets are not teachers (d is valid) and teachers are not poor (c is valid). Step 2: some mathematicians are poets, and those poets are not teachers, so some mathematicians are not teachers (a is valid). Step 3: nothing tells us whether any teacher is a mathematician or not. So ' some teachers are not mathematicians ' cannot be concluded: (b) is not valid. Tip: write each statement as an arrow and follow the chain. A conclusion is valid only if every link is given; if a link is missing, it does not follow. Answer as per the official UPSC answer key. Open this question's page →"
  },
  {
    "n": 49,
    "s": "Quantitative Aptitude & Numeracy",
    "tp": "Quantitative Aptitude",
    "mt": "UPSC 2011 CSAT PYQ",
    "d": "Medium",
    "f": "Direct / single-answer",
    "t": "A student on her first 3 tests received an average score of N points. If she exceeds her previous average score by 20 points on her fourth test, then what is the average score for the first 4 tests?",
    "o": [
      "N + 20",
      "N + 10",
      "N + 4",
      "N + 5"
    ],
    "a": "D",
    "e": "N + 5 is correct (d). Step 1: the first three tests total 3N . Step 2: the fourth score is N + 20 . The new total is 3N + N + 20 = 4N + 20 . Step 3: the new average = (4N + 20) ÷ 4 = N + 5 . In simple words, the extra 20 points are shared over four tests, adding 5 to the average. So (a), (b) and (c) fail. Tip: when one new value is above the old average, the average rises by (excess ÷ new count). Here 20 ÷ 4 = 5. Answer as per the official UPSC answer key. Open this question's page →"
  },
  {
    "n": 50,
    "s": "Quantitative Aptitude & Numeracy",
    "tp": "Quantitative Aptitude",
    "mt": "UPSC 2011 CSAT PYQ",
    "d": "Medium",
    "f": "Direct / single-answer",
    "t": "In a group of persons, 70% of the persons are male and 30% of the persons are married. If two-sevenths of the males are married, what fraction of the females is single?",
    "o": [
      "2/7",
      "1/3",
      "3/7",
      "2/3"
    ],
    "a": "D",
    "e": "2/3 is correct (d). Step 1: take 100 people. Males = 70, females = 30. Married = 30 in total. Step 2: two-sevenths of males are married: 2/7 × 70 = 20 married males. So married females = 30 − 20 = 10 . Step 3: single females = 30 − 10 = 20 . The fraction of females who are single = 20 ÷ 30 = 2/3 . So (a), (b) and (c) fail. Tip: for percentage puzzles, assume a total of 100. It turns every percentage into a simple number you can add and subtract. Trap the fraction is of the females , not of the whole group. Answer as per the official UPSC answer key. Open this question's page →"
  },
  {
    "n": 51,
    "s": "Logical & Analytical Reasoning",
    "tp": "Logical Reasoning",
    "mt": "UPSC 2011 CSAT PYQ",
    "d": "Medium",
    "f": "Direct / single-answer",
    "t": "The houses of A and B face each other on a road going north-south, A's being on the western side. A comes out of his house, turns left, travels 5 km, turns right, travels 5 km to the front of D's house. B does exactly the same and reaches the front of C's house. In this context, which one of the following statements is correct?",
    "o": [
      "C and D live on the same street.",
      "C's house faces south.",
      "The houses of C and D are less than 20 km apart.",
      "None of the above"
    ],
    "a": "C",
    "e": "Less than 20 km apart is correct (c). Step 1: A lives on the west side, so he faces east when he comes out. Turning left means going north 5 km; turning right then means going east 5 km. So D's house is 5 km north and 5 km east of A. Step 2: B lives on the east side and faces west . Left means south 5 km; right then means west 5 km. So C's house is 5 km south and 5 km west of B. Step 3: C and D are about 10 km apart north–south and roughly 10 km apart east–west, so the straight distance is about 14 km , well under 20 km. (a) and (b) cannot be fixed from the data. So (a), (b) and (d) fail. Tip: draw it. Mark which way each person faces first; 'left' depends on that. Answer as per the official UPSC answer key. Open this question's page →"
  },
  {
    "n": 52,
    "s": "Reading Comprehension",
    "tp": "Reading Comprehension",
    "mt": "UPSC 2011 CSAT PYQ",
    "d": "Medium",
    "f": "Direct / single-answer",
    "t": "Passage:\n\"Now India’s children have a right to receive at least eight years of education, the gnawing question is whether it will remain on paper or become a reality. One hardly needs a reminder that this right is different from the others enshrined in the Constitution, that the beneficiary – a six year old child cannot demand it, nor can she or he fight a legal battle when the right is denied or violated. In all cases, it is the adult society which must act on behalf of the child. In another peculiarity, where a child’s right to education is denied, no compensation offered later can be adequate or relevant. This is so because childhood does not last. If a legal battle fought on behalf of a child is eventually won, it may be of little use to the boy or girl because the opportunity missed at school during childhood cannot serve the same purpose later in life. This may be painfully true for girls because our society permits them only a short childhood, if at all. The Right to Education (RTE) has become law at a point in India’s history when the ghastly practice of female infanticide has resurfaced in the form of foeticide. This is “symptomatic of a deeper turmoil” in society which is compounding the traditional obstacles to the education of girls. Tenacious prejudice against the intellectual potential of girls runs across our cultural diversity and the system of education has not been able to address it.\"\n\nWith reference to the passage, consider the following statements :\n1. When children are denied education, adult society does not act on behalf of them.\n2. Right to Education as a law cannot be enforced in the country.Which of the statements given above is/are correct ?",
    "o": [
      "1 only",
      "2 only",
      "Both 1 and 2",
      "Neither 1 nor 2"
    ],
    "a": "D",
    "e": "Neither statement is correct (d). Step 1: statement 1 says adult society does not act for children. The passage says adult society ' must act on behalf of the child'. That is a duty, not a description of failure, so 1 is wrong. Step 2: statement 2 says RTE cannot be enforced . The passage only asks whether it will 'remain on paper or become a reality'; it worries about implementation , not that enforcement is impossible. So 2 is wrong. Step 3: options (a), (b) and (c) fail. Tip: 'must' expresses what should happen, not what does happen. Do not turn a duty into a fact, or a worry into an impossibility. Answer as per the official UPSC answer key. Open this question's page →"
  },
  {
    "n": 53,
    "s": "Reading Comprehension",
    "tp": "Reading Comprehension",
    "mt": "UPSC 2011 CSAT PYQ",
    "d": "Medium",
    "f": "Direct / single-answer",
    "t": "Passage:\n\"Now India’s children have a right to receive at least eight years of education, the gnawing question is whether it will remain on paper or become a reality. One hardly needs a reminder that this right is different from the others enshrined in the Constitution, that the beneficiary – a six year old child cannot demand it, nor can she or he fight a legal battle when the right is denied or violated. In all cases, it is the adult society which must act on behalf of the child. In another peculiarity, where a child’s right to education is denied, no compensation offered later can be adequate or relevant. This is so because childhood does not last. If a legal battle fought on behalf of a child is eventually won, it may be of little use to the boy or girl because the opportunity missed at school during childhood cannot serve the same purpose later in life. This may be painfully true for girls because our society permits them only a short childhood, if at all. The Right to Education (RTE) has become law at a point in India’s history when the ghastly practice of female infanticide has resurfaced in the form of foeticide. This is “symptomatic of a deeper turmoil” in society which is compounding the traditional obstacles to the education of girls. Tenacious prejudice against the intellectual potential of girls runs across our cultural diversity and the system of education has not been able to address it.\"\n\nAccording to the passage, what could be the traditional obstacles to the education of girls ?\n1. Inability of parents to fight a legal battle when the Right to Education is denied to their children.\n2. The traditional way of thinking about girls’ role in society.\n3. The prejudice against the intellectual potential of girls.\n4. Improper system of education.Select the correct answer from the codes given below :",
    "o": [
      "1 and 2 only",
      "2, 3 and 4 only",
      "1, 3 and 4 only",
      "1, 2, 3 and 4"
    ],
    "a": "B",
    "e": "Items 2, 3 and 4 are correct (b). Step 1: the passage says society 'permits [girls] only a short childhood ', a traditional view of girls' role: item 2. Step 2: it names a ' tenacious prejudice against the intellectual potential of girls ': item 3. Step 3: it says ' the system of education has not been able to address it ': item 4. Item 1 is wrong: the inability to fight a legal battle is said of all children , not as a traditional obstacle to girls. So (a), (c) and (d) fail. Tip: check whom each idea is about. The legal-battle point applies to every child, so it is not a girls-specific obstacle. Answer as per the official UPSC answer key. Open this question's page →"
  },
  {
    "n": 54,
    "s": "Reading Comprehension",
    "tp": "Reading Comprehension",
    "mt": "UPSC 2011 CSAT PYQ",
    "d": "Medium",
    "f": "Direct / single-answer",
    "t": "Passage:\n\"Now India’s children have a right to receive at least eight years of education, the gnawing question is whether it will remain on paper or become a reality. One hardly needs a reminder that this right is different from the others enshrined in the Constitution, that the beneficiary – a six year old child cannot demand it, nor can she or he fight a legal battle when the right is denied or violated. In all cases, it is the adult society which must act on behalf of the child. In another peculiarity, where a child’s right to education is denied, no compensation offered later can be adequate or relevant. This is so because childhood does not last. If a legal battle fought on behalf of a child is eventually won, it may be of little use to the boy or girl because the opportunity missed at school during childhood cannot serve the same purpose later in life. This may be painfully true for girls because our society permits them only a short childhood, if at all. The Right to Education (RTE) has become law at a point in India’s history when the ghastly practice of female infanticide has resurfaced in the form of foeticide. This is “symptomatic of a deeper turmoil” in society which is compounding the traditional obstacles to the education of girls. Tenacious prejudice against the intellectual potential of girls runs across our cultural diversity and the system of education has not been able to address it.\"\n\nOn the basis of the passage, consider the following statements :\n1. Right to Education is a legal right and not a fundamental right.\n2. For realising the goal of universal education, the education system in the country must be made identical to that of developed countries.Which of the statements given above is/are correct ?",
    "o": [
      "1 only",
      "2 only",
      "Both 1 and 2",
      "Neither 1 nor 2"
    ],
    "a": "D",
    "e": "Neither statement is correct (d). Step 1: statement 1 says RTE is only a legal right, not a fundamental one. The passage says this right is 'different from the others enshrined in the Constitution ', which treats it as one of the constitutional rights. So 1 is wrong. (In fact, Article 21A , added in 2002, makes it a fundamental right.) Step 2: statement 2 talks about copying developed countries , which the passage never mentions. So 2 is wrong. Step 3: options (a), (b) and (c) fail. Tip: if the passage never mentions something, a statement built on it cannot be 'on the basis of the passage'. Strike it at once. Answer as per the official UPSC answer key. Open this question's page →"
  },
  {
    "n": 55,
    "s": "Reading Comprehension",
    "tp": "Reading Comprehension",
    "mt": "UPSC 2011 CSAT PYQ",
    "d": "Medium",
    "f": "Direct / single-answer",
    "t": "Passage:\n\"Now India’s children have a right to receive at least eight years of education, the gnawing question is whether it will remain on paper or become a reality. One hardly needs a reminder that this right is different from the others enshrined in the Constitution, that the beneficiary – a six year old child cannot demand it, nor can she or he fight a legal battle when the right is denied or violated. In all cases, it is the adult society which must act on behalf of the child. In another peculiarity, where a child’s right to education is denied, no compensation offered later can be adequate or relevant. This is so because childhood does not last. If a legal battle fought on behalf of a child is eventually won, it may be of little use to the boy or girl because the opportunity missed at school during childhood cannot serve the same purpose later in life. This may be painfully true for girls because our society permits them only a short childhood, if at all. The Right to Education (RTE) has become law at a point in India’s history when the ghastly practice of female infanticide has resurfaced in the form of foeticide. This is “symptomatic of a deeper turmoil” in society which is compounding the traditional obstacles to the education of girls. Tenacious prejudice against the intellectual potential of girls runs across our cultural diversity and the system of education has not been able to address it.\"\n\nWhich one of the following statements conveys the key message of the passage ?",
    "o": [
      "India has declared that education is compulsory for its children.",
      "Adult society is not keen on implementing the Right to Education.",
      "The right to education, particularly of a girl child, needs to be safeguarded.",
      "The system of education should address the issue of Right to Education."
    ],
    "a": "C",
    "e": "Option (c) is the key message. Step 1: the passage says a child cannot demand the right or fight for it, so adults must act. Step 2: it says a lost childhood cannot be compensated later, and that this is ' painfully true for girls ', who face foeticide and prejudice. Step 3: all of this adds up to one message: the right to education, especially for girls , must be safeguarded : (c). (a) is only background. (b) is not stated; the passage says adults must act, not that they are unwilling. (d) is vague and misses the girl-child focus. Tip: the key message ties together all the main points. Here: children cannot defend the right, loss cannot be undone, girls suffer most. Answer as per the official UPSC answer key. Open this question's page →"
  },
  {
    "n": 56,
    "s": "Reading Comprehension",
    "tp": "Reading Comprehension",
    "mt": "UPSC 2011 CSAT PYQ",
    "d": "Medium",
    "f": "Direct / single-answer",
    "t": "Passage:\n\"Now India’s children have a right to receive at least eight years of education, the gnawing question is whether it will remain on paper or become a reality. One hardly needs a reminder that this right is different from the others enshrined in the Constitution, that the beneficiary – a six year old child cannot demand it, nor can she or he fight a legal battle when the right is denied or violated. In all cases, it is the adult society which must act on behalf of the child. In another peculiarity, where a child’s right to education is denied, no compensation offered later can be adequate or relevant. This is so because childhood does not last. If a legal battle fought on behalf of a child is eventually won, it may be of little use to the boy or girl because the opportunity missed at school during childhood cannot serve the same purpose later in life. This may be painfully true for girls because our society permits them only a short childhood, if at all. The Right to Education (RTE) has become law at a point in India’s history when the ghastly practice of female infanticide has resurfaced in the form of foeticide. This is “symptomatic of a deeper turmoil” in society which is compounding the traditional obstacles to the education of girls. Tenacious prejudice against the intellectual potential of girls runs across our cultural diversity and the system of education has not been able to address it.\"\n\nWhich one of the following statements conveys the inference of the passage ?",
    "o": [
      "The society has a tenacious prejudice against the intellectual potential of girls.",
      "Adults cannot be relied upon to fight on behalf of children for their Right to Education.",
      "The legal fight to get education for children is often protracted and prohibitive.",
      "There is no sufficient substitute for education received in childhood."
    ],
    "a": "D",
    "e": "There is no substitute for childhood education is correct (d). Step 1: an inference is something that follows from the passage but is not said word for word. Step 2: the passage says 'no compensation offered later can be adequate', and the missed opportunity 'cannot serve the same purpose later in life'. From this we infer that nothing can replace education missed in childhood: (d). Step 3: (a) is stated directly , so it is not an inference. (b) and (c) go beyond the passage; it never says adults are unreliable or that legal fights are prohibitive. So (a), (b) and (c) fail. Tip: in inference questions, a statement copied from the passage is usually not the answer. Look for the idea the passage clearly implies. Answer as per the official UPSC answer key. Open this question's page →"
  },
  {
    "n": 57,
    "s": "Reading Comprehension",
    "tp": "Reading Comprehension",
    "mt": "UPSC 2011 CSAT PYQ",
    "d": "Medium",
    "f": "Direct / single-answer",
    "t": "Read the following passage and answer the 3 (three) items that follow:A, B, C, D and E are members of the same family. There are two fathers, two sons, two wives, three males and two females. The teacher was the wife of a lawyer who was the son of a doctor. E is not a male, neither also a wife of a professional. C is the youngest person in the family and D is the eldest. B is a male.How is D related to E?",
    "o": [
      "Husband",
      "Son",
      "Father",
      "Wife"
    ],
    "a": "A",
    "e": "1. Three generations: doctor → his son the lawyer → the lawyer's child. The eldest, D, is the doctor; the youngest, C, is the grandchild. 2. Two sons means the lawyer and C are both sons, so C is male. With B male, the males are D, the lawyer and C, so the lawyer is B. 3. The two females are then A and E. The teacher is the lawyer's wife, and E is not the wife of a professional, so the teacher is A (B's wife). The other wife, E, is D's wife. 4. So D is E's husband . The wording \"neither also a wife of a professional\" is loose; the official answer is (a), as printed. Answer as per the official UPSC answer key. Open this question's page →"
  },
  {
    "n": 58,
    "s": "Quantitative Aptitude & Numeracy",
    "tp": "Quantitative Aptitude",
    "mt": "UPSC 2011 CSAT PYQ",
    "d": "Medium",
    "f": "Direct / single-answer",
    "t": "(Same information as the question above.)Who are the females in the group?",
    "o": [
      "C and E",
      "C and D",
      "E and A",
      "D and E"
    ],
    "a": "C",
    "e": "E and A is correct (c). Step 1: the family has three males and two females , with two fathers, two sons and two wives. Step 2: work out the males. B is male (given). The teacher is the wife of a lawyer , who is the son of a doctor , so there are two professional men, father and son. D is the eldest, so D is the grandfather-doctor; B is his son, the lawyer; and C , the youngest, is B's son. So the males are D, B and C . Step 3: that leaves E and A as the two females. The clue that E is 'not a male' confirms E is one of them. So (a), (b) and (d) fail. Tip: once you know the males, the rest are females. Solve the clue chain (teacher → lawyer → doctor) first, then use 'eldest' and 'youngest' to place people. Answer as per the official UPSC answer key. Open this question's page →"
  },
  {
    "n": 59,
    "s": "Quantitative Aptitude & Numeracy",
    "tp": "Quantitative Aptitude",
    "mt": "UPSC 2011 CSAT PYQ",
    "d": "Medium",
    "f": "Direct / single-answer",
    "t": "(Same information as the question above.)Whose wife is the teacher?",
    "o": [
      "C",
      "D",
      "A",
      "B"
    ],
    "a": "D",
    "e": "B's wife is correct (d). Step 1: the clue says 'The teacher was the wife of a lawyer who was the son of a doctor '. Step 2: from the earlier solution, D is the eldest and the doctor, and B , a male, is his son and the lawyer. Step 3: so the teacher is the wife of B . (a) C is the youngest, a child, not the lawyer. (b) D is the doctor, not the lawyer. (c) A is a female. So (a), (b) and (c) fail. Tip: in family puzzles, chain the relationship words: teacher → wife of lawyer → lawyer is son of doctor. Each link narrows the field. Answer as per the official UPSC answer key. Open this question's page →"
  },
  {
    "n": 60,
    "s": "Quantitative Aptitude & Numeracy",
    "tp": "Quantitative Aptitude",
    "mt": "UPSC 2011 CSAT PYQ",
    "d": "Medium",
    "f": "Direct / single-answer",
    "t": "In a survey regarding a proposed measure to be introduced, 2878 persons took part of which 1652 were males. 1226 persons voted against the proposal of which 796 were males. 1425 persons voted for the proposal. 196 females were undecided.How many females voted for the proposal?",
    "o": [
      "430",
      "600",
      "624",
      "640"
    ],
    "a": "B",
    "e": "600 is correct (b). Step 1: females in the survey = 2,878 − 1,652 = 1,226 . Step 2: females who voted against = total against − males against = 1,226 − 796 = 430 . Step 3: 196 females were undecided. So females who voted for = 1,226 − 430 − 196 = 600 . So (a), (c) and (d) fail. Tip: build a small table with rows Male/Female and columns For/Against/Undecided. Fill in what is given, and every missing cell comes from simple subtraction. Answer as per the official UPSC answer key. Open this question's page →"
  },
  {
    "n": 61,
    "s": "Quantitative Aptitude & Numeracy",
    "tp": "Quantitative Aptitude",
    "mt": "UPSC 2011 CSAT PYQ",
    "d": "Medium",
    "f": "Direct / single-answer",
    "t": "(Same information as the question above.)How many males were undecided?",
    "o": [
      "31",
      "227",
      "426",
      "581"
    ],
    "a": "A",
    "e": "31 is correct (a). Step 1: everyone who was undecided = total − against − for = 2,878 − 1,226 − 1,425 = 227 . Step 2: 196 of the undecided were females. Step 3: so undecided males = 227 − 196 = 31 . Check with the male row: males for = 1,425 − 600 = 825; 825 + 796 + 31 = 1,652. It matches. So (b), (c) and (d) fail. Tip: always check your answer with a second route through the table. If the row and column totals agree, you are right. Answer as per the official UPSC answer key. Open this question's page →"
  },
  {
    "n": 62,
    "s": "Quantitative Aptitude & Numeracy",
    "tp": "Quantitative Aptitude",
    "mt": "UPSC 2011 CSAT PYQ",
    "d": "Medium",
    "f": "Direct / single-answer",
    "t": "(Same information as the question above.)How many females were not in favour of the proposal?",
    "o": [
      "430",
      "496",
      "586",
      "1226"
    ],
    "a": "A",
    "e": "430 is correct (a). Step 1: 'not in favour' here means those who voted against , as UPSC's key takes it. Step 2: females against = total against − males against = 1,226 − 796 = 430 . Step 3: if you also added the 196 undecided females, you would get 626, which is not an option, confirming the intended reading. (b), (c) and (d) do not match. So (b), (c) and (d) fail. Tip: when a phrase is ambiguous ('not in favour' could include undecided), check which reading gives an option. The options often tell you the intended meaning. Answer as per the official UPSC answer key. Open this question's page →"
  },
  {
    "n": 63,
    "s": "Quantitative Aptitude & Numeracy",
    "tp": "Quantitative Aptitude",
    "mt": "UPSC 2011 CSAT PYQ",
    "d": "Medium",
    "f": "Direct / single-answer",
    "t": "In a queue, Mr. X is fourteenth from the front and Mr. Y is seventeenth from the end, while Mr. Z is exactly in between Mr. X and Mr. Y. If Mr. X is ahead of Mr. Y and there are 48 persons in the queue, how many persons are there between Mr. X and Mr. Z?",
    "o": [
      "6",
      "7",
      "8",
      "9"
    ],
    "a": "C",
    "e": "8 is correct (c). Step 1: Y is 17th from the end in a queue of 48, so Y is 48 − 17 + 1 = 32nd from the front. Step 2: X is 14th . The people between X and Y are in places 15 to 31, which is 17 people. Z is exactly in the middle of them, so Z is in place 15 + 8 = 23rd . Step 3: the people between X (14th) and Z (23rd) are in places 15 to 22, which is 8 people. So (a), (b) and (d) fail. Tip: convert every position to 'from the front' first, using position from front = total − position from end + 1. Then count gaps carefully. Answer as per the official UPSC answer key. Open this question's page →"
  },
  {
    "n": 64,
    "s": "Reading Comprehension",
    "tp": "Reading Comprehension",
    "mt": "UPSC 2011 CSAT PYQ",
    "d": "Medium",
    "f": "Direct / single-answer",
    "t": "Passage:\n\"He walked several miles that day but could not get anything to eat or drink except some dry bread and some water, which he got from cottagers and farmers. As night fell, he slept under a haystack lying in a meadow. He felt frightened at first, for the wind blew awfully over the empty fields. He felt cold and hungry, and was feeling more lonely than he had ever felt before. He, however, soon fell asleep, being much tired with his long walk. When he got up next day, he was feeling terribly hungry so he purchased a loaf of bread with a few coins that he had.\"\n\nWhen the night fell, he slept",
    "o": [
      "in the open field.",
      "under a pile of dry grass.",
      "in a farmer’s cottage.",
      "under a tree."
    ],
    "a": "B",
    "e": "Under a pile of dry grass is correct (b). Step 1: the passage says 'he slept under a haystack lying in a meadow'. Step 2: a haystack is a large pile of dried grass (hay) stored for animals. So 'under a pile of dry grass' means the same thing: (b). Step 3: (a) is wrong: the meadow is only where the haystack stood, and he was under the haystack, not in the open. (c) is wrong: he got food from cottagers but did not sleep in a cottage. (d) is wrong: no tree is mentioned. Tip: these questions test vocabulary. Replace the passage's word with its plain meaning, then match the option. Answer as per the official UPSC answer key. Open this question's page →"
  },
  {
    "n": 65,
    "s": "Reading Comprehension",
    "tp": "Reading Comprehension",
    "mt": "UPSC 2011 CSAT PYQ",
    "d": "Medium",
    "f": "Direct / single-answer",
    "t": "Passage:\n\"He walked several miles that day but could not get anything to eat or drink except some dry bread and some water, which he got from cottagers and farmers. As night fell, he slept under a haystack lying in a meadow. He felt frightened at first, for the wind blew awfully over the empty fields. He felt cold and hungry, and was feeling more lonely than he had ever felt before. He, however, soon fell asleep, being much tired with his long walk. When he got up next day, he was feeling terribly hungry so he purchased a loaf of bread with a few coins that he had.\"\n\nHe soon fell asleep because",
    "o": [
      "he was exhausted.",
      "he was all alone.",
      "he had not slept for days.",
      "he was very frightened."
    ],
    "a": "A",
    "e": "He was exhausted is correct (a). Step 1: the passage says 'He, however, soon fell asleep, being much tired with his long walk '. Being much tired means exhausted : (a). Step 2: (b) and (d) are wrong: being alone and frightened were what he felt at first , and these feelings would have kept him awake, not made him sleep. The word 'however' shows the contrast. Step 3: (c) is wrong: the passage never says he had not slept for days. Tip: look for 'because', 'being' or 'as' near the event. Here 'being much tired' gives the direct reason. Answer as per the official UPSC answer key. Open this question's page →"
  },
  {
    "n": 66,
    "s": "Reading Comprehension",
    "tp": "Reading Comprehension",
    "mt": "UPSC 2011 CSAT PYQ",
    "d": "Medium",
    "f": "Direct / single-answer",
    "t": "Passage:\n\"He walked several miles that day but could not get anything to eat or drink except some dry bread and some water, which he got from cottagers and farmers. As night fell, he slept under a haystack lying in a meadow. He felt frightened at first, for the wind blew awfully over the empty fields. He felt cold and hungry, and was feeling more lonely than he had ever felt before. He, however, soon fell asleep, being much tired with his long walk. When he got up next day, he was feeling terribly hungry so he purchased a loaf of bread with a few coins that he had.\"\n\nWith reference to the passage, consider the following statements :\n1. He was walking through the countryside.\n2. The cottagers and farmers gave him enough food so that he could sleep at night without feeling hungry.Which of the statements given above is/are correct ?",
    "o": [
      "1 only",
      "2 only",
      "Both 1 and 2",
      "Neither 1 nor 2"
    ],
    "a": "A",
    "e": "Statement 1 only is correct (a). Step 1: the passage mentions cottagers, farmers , a haystack , a meadow and empty fields . These place him in the countryside : statement 1. Step 2: statement 2 is wrong: he got only ' dry bread and some water ', and at night he 'felt cold and hungry '. So he did not get enough food to sleep without hunger. Step 3: options (b), (c) and (d) fail. Tip: test each statement against a specific line. Statement 2 is directly contradicted by 'felt cold and hungry'. Answer as per the official UPSC answer key. Open this question's page →"
  },
  {
    "n": 67,
    "s": "Reading Comprehension",
    "tp": "Reading Comprehension",
    "mt": "UPSC 2011 CSAT PYQ",
    "d": "Medium",
    "f": "Direct / single-answer",
    "t": "Passage:\n\"I opened the bag and packed the boots in; and then, just as I was going to close it, a horrible idea occurred to me. Had I packed my toothbrush ? I don’t know how it is, but I never do know whether I’ve packed my toothbrush. My toothbrush is a thing that haunts me when I’m travelling, and makes my life a misery. I dream that I haven’t packed it, and wake up in a cold perspiration, and get out of bed and hunt for it. And, in the morning, I pack it before I have used it, and it is always the last thing I turn out of the bag; and then I repack and forget it, and have to rush upstairs for it at the last moment and carry it to the railway station, wrapped up in my pocket-handkerchief.\"\n\nWhen he was going to close the bag, the idea that occurred to him was",
    "o": [
      "unpleasant",
      "sad",
      "fantastic",
      "amusing"
    ],
    "a": "A",
    "e": "Unpleasant is correct (a). Step 1: the passage says 'a horrible idea occurred to me': that he might not have packed his toothbrush. Step 2: 'horrible' means very bad or disturbing, which is closest to unpleasant : (a). Step 3: (b) sad is the wrong kind of feeling; he was worried, not sorrowful. (c) fantastic is wrong. (d) amusing is how the reader may find it, since the passage is comic, but the narrator himself did not find it funny. Tip: answer from the character's point of view, not yours as a reader. The narrator calls it 'horrible', so pick the matching feeling. Answer as per the official UPSC answer key. Open this question's page →"
  },
  {
    "n": 68,
    "s": "Reading Comprehension",
    "tp": "Reading Comprehension",
    "mt": "UPSC 2011 CSAT PYQ",
    "d": "Medium",
    "f": "Direct / single-answer",
    "t": "Passage:\n\"I opened the bag and packed the boots in; and then, just as I was going to close it, a horrible idea occurred to me. Had I packed my toothbrush ? I don’t know how it is, but I never do know whether I’ve packed my toothbrush. My toothbrush is a thing that haunts me when I’m travelling, and makes my life a misery. I dream that I haven’t packed it, and wake up in a cold perspiration, and get out of bed and hunt for it. And, in the morning, I pack it before I have used it, and it is always the last thing I turn out of the bag; and then I repack and forget it, and have to rush upstairs for it at the last moment and carry it to the railway station, wrapped up in my pocket-handkerchief.\"\n\nWhat makes his life miserable whenever he undertakes travelling ?",
    "o": [
      "Going to railway station.",
      "Forgetting the toothbrush.",
      "Packing his bag.",
      "Bad dreams."
    ],
    "a": "B",
    "e": "Forgetting the toothbrush is correct (b). Step 1: the passage says 'My toothbrush is a thing that haunts me when I'm travelling, and makes my life a misery '. His fear is about forgetting it. Step 2: so the cause of his misery is the worry of forgetting the toothbrush : (b). Step 3: (a) and (c), going to the station and packing, are where the worry plays out, not the cause. (d) bad dreams are only one symptom of the same worry. So (a), (c) and (d) fail. Tip: separate the cause from its effects. The dreams and the last-minute rush are effects; the toothbrush worry is the cause. Answer as per the official UPSC answer key. Open this question's page →"
  },
  {
    "n": 69,
    "s": "Reading Comprehension",
    "tp": "Reading Comprehension",
    "mt": "UPSC 2011 CSAT PYQ",
    "d": "Medium",
    "f": "Direct / single-answer",
    "t": "Passage:\n\"I opened the bag and packed the boots in; and then, just as I was going to close it, a horrible idea occurred to me. Had I packed my toothbrush ? I don’t know how it is, but I never do know whether I’ve packed my toothbrush. My toothbrush is a thing that haunts me when I’m travelling, and makes my life a misery. I dream that I haven’t packed it, and wake up in a cold perspiration, and get out of bed and hunt for it. And, in the morning, I pack it before I have used it, and it is always the last thing I turn out of the bag; and then I repack and forget it, and have to rush upstairs for it at the last moment and carry it to the railway station, wrapped up in my pocket-handkerchief.\"\n\nHis toothbrush is finally",
    "o": [
      "in his bag.",
      "in his bed.",
      "in his handkerchief",
      "lost"
    ],
    "a": "C",
    "e": "In his handkerchief is correct (c). Step 1: follow the toothbrush through the story. He packs it, takes it out last, repacks and forgets it, then rushes upstairs for it. Step 2: finally he carries it 'to the railway station, wrapped up in my pocket-handkerchief '. So it ends up in his handkerchief: (c). Step 3: (a) is wrong: it was taken out of the bag and not put back. (b) is wrong: it was not left in bed. (d) is wrong: it was not lost. Tip: 'finally' asks for the last position in the sequence. Read to the end of the passage before answering. Answer as per the official UPSC answer key. Open this question's page →"
  },
  {
    "n": 70,
    "s": "Reading Comprehension",
    "tp": "Reading Comprehension",
    "mt": "UPSC 2011 CSAT PYQ",
    "d": "Medium",
    "f": "Direct / single-answer",
    "t": "Passage:\n\"In spring, polar bear mothers emerge from dens with three month old cubs. The mother bear has fasted for as long as eight months but that does not stop the young from demanding full access to her remaining reserves. If there are triplets, the most persistent stands to gain an extra meal and it may have the meal at the expense of others. The smallest of the litter forfeits many meals to stronger siblings. Females are protective of their cubs but tend to ignore family rivalry over food. In 21 years of photographing polar bears, I’ve only once seen the smallest of triplets survive till autumn.\"\n\nFemale polar bears give birth during",
    "o": [
      "spring",
      "summer",
      "autumn",
      "winter"
    ],
    "a": "D",
    "e": "Winter is correct (d). Step 1: the passage says 'In spring , polar bear mothers emerge from dens with three month old cubs'. Step 2: if the cubs are three months old in spring, they were born about three months earlier , which is winter : (d). Step 3: (a) spring is when they come out of the den, not when they are born. (b) and (c), summer and autumn, do not fit the timeline. So (a), (b) and (c) fail. Tip: when a passage gives an age at a certain time, count backwards. The emergence date is not the birth date. Answer as per the official UPSC answer key. Open this question's page →"
  },
  {
    "n": 71,
    "s": "Reading Comprehension",
    "tp": "Reading Comprehension",
    "mt": "UPSC 2011 CSAT PYQ",
    "d": "Medium",
    "f": "Direct / single-answer",
    "t": "Passage:\n\"In spring, polar bear mothers emerge from dens with three month old cubs. The mother bear has fasted for as long as eight months but that does not stop the young from demanding full access to her remaining reserves. If there are triplets, the most persistent stands to gain an extra meal and it may have the meal at the expense of others. The smallest of the litter forfeits many meals to stronger siblings. Females are protective of their cubs but tend to ignore family rivalry over food. In 21 years of photographing polar bears, I’ve only once seen the smallest of triplets survive till autumn.\"\n\nMother bear",
    "o": [
      "takes sides over cubs.",
      "lets the cubs fend for themselves.",
      "feeds only their favourites.",
      "sees that all cubs get an equal share."
    ],
    "a": "B",
    "e": "Lets the cubs fend for themselves is correct (b). Step 1: the passage says mother bears 'are protective of their cubs but tend to ignore family rivalry over food '. Step 2: so the cubs must compete among themselves for meals: they fend for themselves : (b). Step 3: (a) and (c) are wrong: the strongest cub wins by its own persistence , not because the mother takes sides or picks favourites. (d) is wrong: the smallest cub ' forfeits many meals ', so shares are not equal. Tip: when the passage says 'ignore', the right option shows non-interference. Options that make the mother active are the traps. Answer as per the official UPSC answer key. Open this question's page →"
  },
  {
    "n": 72,
    "s": "Reading Comprehension",
    "tp": "Reading Comprehension",
    "mt": "UPSC 2011 CSAT PYQ",
    "d": "Medium",
    "f": "Direct / single-answer",
    "t": "Passage:\n\"In spring, polar bear mothers emerge from dens with three month old cubs. The mother bear has fasted for as long as eight months but that does not stop the young from demanding full access to her remaining reserves. If there are triplets, the most persistent stands to gain an extra meal and it may have the meal at the expense of others. The smallest of the litter forfeits many meals to stronger siblings. Females are protective of their cubs but tend to ignore family rivalry over food. In 21 years of photographing polar bears, I’ve only once seen the smallest of triplets survive till autumn.\"\n\nWith reference to the passage, the following assumptions have been made :\n1. Polar bears fast as long as eight months due to non-availability of prey.\n2. Polar bears always give birth to triplets.Which of the assumptions given above is/are valid ?",
    "o": [
      "1 only",
      "2 only",
      "Both 1 and 2",
      "Neither 1 nor 2"
    ],
    "a": "D",
    "e": "Neither assumption is valid (d). Step 1: assumption 1 gives a reason for the eight-month fast: no prey. The passage says the mother 'has fasted for as long as eight months' but never gives the cause . So 1 is not valid. Step 2: assumption 2 says polar bears always give birth to triplets. The passage says ' If there are triplets', which shows that litter sizes vary . So 2 is not valid. Step 3: options (a), (b) and (c) fail. Tip: 'if' signals a possibility, not a rule, so 'always' fails. And a fact stated without its cause cannot support an assumption about the cause. Answer as per the official UPSC answer key. Open this question's page →"
  },
  {
    "n": 73,
    "s": "Decision Making",
    "tp": "Decision Making",
    "mt": "UPSC 2011 CSAT PYQ",
    "d": "Medium",
    "f": "Direct / single-answer",
    "t": "Directions: each item describes a situation and is followed by four possible responses. Indicate the response you find most appropriate. There is no penalty for wrong answers for these items. You have been asked to give an explanation for not attending an important official meeting. Your immediate boss who has not informed you about the meeting is now putting pressure on you not to place an allegation against him/her. You would",
    "o": [
      "send a written reply explaining the fact.",
      "seek an appointment with the top boss to explain the situation.",
      "admit your fault to save the situation.",
      "put the responsibility on the coordinator of the meeting for not informing."
    ],
    "a": "B",
    "e": "UPSC's key lists two responses (a) and (b), and these items carried no negative marking . Step 1: the boss did not inform you, and now pressures you to hide this. Step 2: (a) sending a written reply that states the facts, and (b) explaining the situation to the top boss in person, both keep to the truth without making accusations beyond the facts. Step 3: (c) is wrong: admitting a fault that is not yours is dishonest. (d) is wrong: blaming the coordinator shifts responsibility unfairly. Tip: for these interpersonal items, pick the response that is lawful, honest and keeps the public work going. Avoid options that give in to pressure, pass the buck or abandon duty. Answer as per the official UPSC answer key. Open this question's page →"
  },
  {
    "n": 74,
    "s": "Quantitative Aptitude & Numeracy",
    "tp": "Quantitative Aptitude",
    "mt": "UPSC 2011 CSAT PYQ",
    "d": "Medium",
    "f": "Direct / single-answer",
    "t": "A local thug (bad element) has started illegal construction on your vacant plot. He has refused your request to vacate and threatened you of dire consequences in case you do not sell the property at a cheap price to him. You would",
    "o": [
      "sell the property at a cheap price to him.",
      "go to the police for necessary action.",
      "ask for help from your neighbours.",
      "negotiate with the goon to get a higher price."
    ],
    "a": "B",
    "e": "UPSC's key lists (b) and (d), with no negative marking ; (b) is the best response. Step 1: a thug is building illegally on your plot and threatening you. Step 2: going to the police (b) is the lawful and safe course; the police must act against encroachment and criminal intimidation. Step 3: (a) selling cheap gives in to the threat and rewards crime. (c) neighbours may help but cannot enforce the law. (d) negotiating a higher price, also in the key, avoids conflict but still yields to an illegal demand, so (b) is the safer answer to mark. Tip: for these interpersonal items, pick the response that is lawful, honest and keeps the public work going. Avoid options that give in to pressure, pass the buck or abandon duty. Answer as per the official UPSC answer key. Open this question's page →"
  },
  {
    "n": 75,
    "s": "Quantitative Aptitude & Numeracy",
    "tp": "Quantitative Aptitude",
    "mt": "UPSC 2011 CSAT PYQ",
    "d": "Medium",
    "f": "Direct / single-answer",
    "t": "You have to accomplish a very important task for your Headquarters within the next two days. Suddenly you meet with an accident. Your office insists that you complete the task. You would",
    "o": [
      "ask for an extension of deadline.",
      "inform Headquarters of your inability to finish on time.",
      "suggest alternate person to Headquarters who may do the needful.",
      "stay away till you recover."
    ],
    "a": "C",
    "e": "UPSC's key lists (a) and (c), with no negative marking . Step 1: you are injured, but the task for Headquarters is important. Step 2: (a) asking for an extension keeps you responsible for the task with a realistic timeline, and (c) suggesting an alternate person ensures the work gets done on time. Both keep the task alive. Step 3: (b) only reports inability without a solution. (d) staying away abandons the task and leaves Headquarters stranded. Tip: for these interpersonal items, pick the response that is lawful, honest and keeps the public work going. Avoid options that give in to pressure, pass the buck or abandon duty. Answer as per the official UPSC answer key. Open this question's page →"
  },
  {
    "n": 76,
    "s": "Quantitative Aptitude & Numeracy",
    "tp": "Quantitative Aptitude",
    "mt": "UPSC 2011 CSAT PYQ",
    "d": "Medium",
    "f": "Direct / single-answer",
    "t": "You are an officer in-charge for providing basic medical facilities to the survivors of an earthquake affected area. Despite your best possible effort, people put allegations against you for making money out of the funds given for relief. You would",
    "o": [
      "let an enquiry be set up to look into the matter.",
      "ask your senior to appoint some other person in your place.",
      "not pay attention to allegations.",
      "stop undertaking any initiative till the matter is resolved."
    ],
    "a": "C",
    "e": "UPSC's key lists (a) and (c), with no negative marking ; (a) is the best response. Step 1: you are working hard on earthquake relief, but people allege you are misusing funds. Step 2: (a) letting an enquiry be set up shows transparency and clears your name through a fair process. (c) not being distracted lets the relief work continue for survivors. Step 3: (b) asking to be replaced and (d) stopping work both hurt the survivors who need help now. Tip: for these interpersonal items, pick the response that is lawful, honest and keeps the public work going. Avoid options that give in to pressure, pass the buck or abandon duty. Answer as per the official UPSC answer key. Open this question's page →"
  },
  {
    "n": 77,
    "s": "Quantitative Aptitude & Numeracy",
    "tp": "Quantitative Aptitude",
    "mt": "UPSC 2011 CSAT PYQ",
    "d": "Medium",
    "f": "Direct / single-answer",
    "t": "You have been made responsible to hire boats at a short notice to be used for an area under flood. On seeing the price mentioned by the boat owners you found that the lowest price was approximately three times more than the approved rate of the Government. You would",
    "o": [
      "reject the proposal and call for a fresh price.",
      "accept the lowest price.",
      "refer the matter to the Government and wait.",
      "threaten the boat owners about a possible cancellation of the licence."
    ],
    "a": "B",
    "e": "UPSC's key lists (b) and (d), with no negative marking . Step 1: a flood is an emergency, and boats are needed now , but the lowest price is about three times the approved rate. Step 2: (b) accepting the lowest price saves lives without delay; emergency rules allow this with proper recording. (d) warning owners that exploiting a disaster may cost them their licence can bring the price down quickly. Step 3: (a) a fresh call for prices and (c) waiting for Government approval both lose precious time while people are stranded. Tip: for these interpersonal items, pick the response that is lawful, honest and keeps the public work going. Avoid options that give in to pressure, pass the buck or abandon duty. Answer as per the official UPSC answer key. Open this question's page →"
  },
  {
    "n": 78,
    "s": "Quantitative Aptitude & Numeracy",
    "tp": "Quantitative Aptitude",
    "mt": "UPSC 2011 CSAT PYQ",
    "d": "Medium",
    "f": "Direct / single-answer",
    "t": "You are the officer-in-charge of a village administering distribution of vaccine in an isolated epidemic hit village, and you are left with only one vaccine. There is a requirement of that vaccine from the Gram Pradhan and also a poor villager. You are being pressurised by the Gram Pradhan to issue the vaccine to him. You would",
    "o": [
      "initiate the procedure to expedite the next supply without issuing the vaccine to either.",
      "arrange vaccine for the poor villager from the distributor of another area.",
      "ask both to approach a doctor and get an input about the urgency.",
      "arrange vaccine for the Gram Pradhan from the distributor of another area."
    ],
    "a": "B",
    "e": "UPSC's key lists (b) and (d), with no negative marking . Step 1: there is only one vaccine, two people need it, and the Gram Pradhan is using pressure. Step 2: (b) and (d) both arrange a second dose from another area's distributor, so both people get vaccinated. Option (b), arranging for the poor villager from outside while the local dose goes by need, resists undue pressure. Step 3: (a) leaves both unprotected during an epidemic. (c) delays care and passes the decision to someone else. Tip: for these interpersonal items, pick the response that is lawful, honest and keeps the public work going. Avoid options that give in to pressure, pass the buck or abandon duty. Answer as per the official UPSC answer key. Open this question's page →"
  },
  {
    "n": 79,
    "s": "Quantitative Aptitude & Numeracy",
    "tp": "Quantitative Aptitude",
    "mt": "UPSC 2011 CSAT PYQ",
    "d": "Medium",
    "f": "Direct / single-answer",
    "t": "You have taken up a project to create night shelters for homeless people during the winter season. Within a week of establishing the shelters, you have received complaints from the residents of the area about the increase in theft cases with a demand to remove the shelters. You would",
    "o": [
      "ask them to lodge a written complaint in the police station.",
      "assure residents of an enquiry into the matter.",
      "ask residents to consider the humanitarian effort made.",
      "continue with the project and ignore their complaint."
    ],
    "a": "B",
    "e": "UPSC's key lists (b) and (c), with no negative marking . Step 1: residents complain about thefts and want the night shelters removed. Step 2: (b) assuring an enquiry takes their complaint seriously, and (c) asking them to consider the humanitarian purpose explains why the shelters matter for homeless people in winter. Both keep the shelters running while addressing concerns. Step 3: (d) ignoring the complaint damages trust. (a) only redirects residents to the police without any action of your own. Tip: for these interpersonal items, pick the response that is lawful, honest and keeps the public work going. Avoid options that give in to pressure, pass the buck or abandon duty. Answer as per the official UPSC answer key. Open this question's page →"
  },
  {
    "n": 80,
    "s": "Reading Comprehension",
    "tp": "Reading Comprehension",
    "mt": "UPSC 2011 CSAT PYQ",
    "d": "Medium",
    "f": "Direct / single-answer",
    "t": "You, as an administrative authority, have been approached, by the daughter-in-law of an influential person regarding harassment by her in-laws on account of insufficient dowry. Her parents are not able to approach you because of social pressures. You would",
    "o": [
      "call the in-laws for an explanation.",
      "counsel the lady to adjust, given such a circumstance.",
      "take action after her parents approach you.",
      "ask her to lodge a complaint with the police."
    ],
    "a": "D",
    "e": "UPSC's key lists (a) and (d), with no negative marking . Step 1: a woman reports dowry harassment by influential in-laws. Dowry demands are crimes under the Dowry Prohibition Act and Section 85 of the Bharatiya Nyaya Sanhita (formerly 498A IPC). Step 2: (a) calling the in-laws for an explanation acts at once, and (d) helping her lodge a police complaint starts legal protection. Step 3: (b) telling her to adjust leaves her in danger. (c) waiting for her parents ignores her own complaint; she is an adult entitled to act. Tip: for these interpersonal items, pick the response that is lawful, honest and keeps the public work going. Avoid options that give in to pressure, pass the buck or abandon duty. Answer as per the official UPSC answer key. Open this question's page →"
  }
]
};
