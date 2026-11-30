export type CarStudy = {
  id: string;
  type: string;
  title: string;
  summary: string;
  role: string;
  date: string;
  document: string;
  pages: number;
  context: string;
  action: string;
  result: string;
  note: string;
  prototype?: string;
};

export const requiredStudies: readonly CarStudy[] = [
  {
    id: "safeboda-teardown",
    type: "Individual product teardown",
    title: "SafeBoda: clarity before commitment",
    summary: "An evidence-led review of the iOS booking journey for a cash-conscious student travelling in Kampala.",
    role: "Independent product analysis",
    date: "October 2026",
    document: "/documents/Kamwanga_Rahiim_SafeBoda_Product_Teardown.pdf",
    pages: 8,
    context: "A Kampala student booking a boda from Bugolobi to Nakawa needs to understand the likely fare and know who will provide the ride before accepting a trip with limited cash.",
    action: "I walked through SafeBoda on iOS, captured my own screens, compared transport alternatives, reviewed primary sources, identified trust gaps, prioritised opportunities, and proposed metrics and a test plan.",
    result: "The teardown produced a prioritised recommendation: explain the fare range before ordering, then make matched-rider details and exit terms easier to review. These are proposals for validation, not changes implemented by SafeBoda.",
    note: "No completed ride, user-impact result, or SafeBoda adoption is claimed.",
  },
  {
    id: "denibook-case-study",
    type: "Group capstone case study",
    title: "DeniBook: keeping credit sales accountable",
    summary: "A research-informed product concept for small traders recording credit sales, balances, part-payments, and follow-ups.",
    role: "Group coordinator, prioritisation lead, and prototype contributor",
    date: "November 2026",
    document: "/documents/Kamwanga_Rahiim_DeniBook_Group_Case_Study.pdf",
    pages: 17,
    context: "Three anonymised trader interviews showed that handwritten debt records could be lost, payments could remain late for days or months, and cash gaps could prevent restocking.",
    action: "Within an eight-member team, I coordinated discussions and follow-ups, led RICE-based feature prioritisation, helped focus the MVP on credit-sale and balance tracking, and contributed to the five-screen Figma prototype and user flow.",
    result: "Our team delivered a scoped mini-PRD, prioritised roadmap, technical concept, launch hypothesis, testing plan, and prototype ready for validation. Pilot figures and usability counts remain estimates, not observed outcomes.",
    note: "Interview participants remain anonymous; the project has not yet demonstrated adoption, repayment, or commercial impact.",
    prototype: "https://www.figma.com/design/q0JBA6XnwISQQymVpZFYPr/DeniBook?node-id=0-1",
  },
];
