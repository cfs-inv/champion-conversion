
type FAQItem = {
  question: string;
  answer: string;
};

type LenderInfo = {
  name: string;
  address: string;
  license: string;
};

type Attribution = {
  mainSource: string;
  trafficSource: string;
  brand: string;
  utmSource: string;
};

type PreferredRateStateData = {
  lender: LenderInfo;
  heroImage: string;
  attribution: Attribution;

  headline: string;
  subheading: string;

  highlights: string[];

  program: {
    title: string;
    repaymentPeriod: string;
    maximumAPR: string;
    maximumLTV: string;

    representativeExample: {
      loanAmount: string;
      repaymentPeriod: string;
      APR: string;
      monthlyPayment: string;
      totalRepayment: string;
    };
  };

  eligibility: {
    title: string;
    requirements: string[];
    note: string;
  };

  faqs: FAQItem[];

  disclosures: {
    title: string;
    lenderStatement: string;
  };
};

export const preferredRateData: Record<
  "CA" | "AZ",
  PreferredRateStateData
> = {
  CA: {
    lender: {
      name: "CFS Investments",
      address: "300 N. Broadway, Santa Ana, CA 92701",
      license:
        "California Financing Law License No. 60DBO-35846",
    },

    heroImage: "/images/championCA_en.webp", 

    attribution: {
      mainSource: "CFS Google Ads",
      trafficSource: "preferred-rate-california",
      brand: "Champion",
      utmSource: "Preferred Rate Program",
    },

    headline: "Preferred Rate Program",
    subheading:
      "Explore a financing option designed for qualified borrowers. Review the program requirements and apply to get started.",

    highlights: [
      "APR up to 35%, including all fees",
      "48-month repayment period",
      "Maximum 65% loan-to-value ratio",
      "For qualified applicants",
    ],

    program: {
      title: "Preferred Rate Program: Loan Terms",
      repaymentPeriod: "48 months",
      maximumAPR: "35%",
      maximumLTV: "65%",

      representativeExample: {
        loanAmount: "$5,000",
        repaymentPeriod: "48 months",
        APR: "35%",
        monthlyPayment: "$194.86",
        totalRepayment: "$9,353.11",
      },
    },

    eligibility: {
      title: "Program Eligibility Requirements",

      requirements: [
        "FICO score above 660",
        "Annual income above $100,000 with verifiable documentation",
        "Loan-to-value ratio of 65% or less",
        "At least one year at your current residence",
        "At least one year with your current employer",
      ],

      note:
        "All eligibility requirements must be met. No exceptions.",
    },

    faqs: [
      {
        question: "What is the Preferred Rate Program?",
        answer:
          "The Preferred Rate Program is designed for applicants who meet specific eligibility requirements and qualify for the program's loan terms.",
      },
      {
        question: "What are the eligibility requirements?",
        answer:
          "Applicants must have a FICO score above 660, annual income above $100,000 with verifiable documentation, a loan-to-value ratio of 65% or less, at least one year at their current residence, and at least one year with their current employer. All requirements must be met.",
      },
      {
        question: "What is the maximum APR?",
        answer:
          "The maximum APR for the Preferred Rate Program is 35%, including all fees.",
      },
      {
        question: "How long is the repayment period?",
        answer:
          "The repayment period for the Preferred Rate Program is 48 months.",
      },
      {
        question: "Does meeting the requirements guarantee approval?",
        answer:
          "No. Meeting the program requirements does not guarantee loan approval. Your application must be reviewed before loan terms can be offered.",
      },
    ],

    disclosures: {
      title: "Loan Terms and Disclosures",
      lenderStatement:
        "Loans are made by CFS Investments DBA Champion Cash Loans, 300 N. Broadway, Santa Ana, CA 92701. California Financing Law License No. 60DBO-35846.",
    },
  },

  AZ: {
    lender: {
      name: "Champion Financial Services Corporation",
      address: "1270 E Broadway Rd., Suite 208, Tempe, AZ 85282",
      license: "Arizona License No. SF-1005405",
    },

    heroImage: "/images/championAZ.webp",

    attribution: {
      mainSource: "CFS Google Ads",
      trafficSource: "preferred-rate-arizona",
      brand: "Champion",
      utmSource: "Preferred Rate Program",
    },

    headline: "Preferred Rate Program",
    subheading:
      "Explore a financing option designed for qualified borrowers. Review the program requirements and apply to get started.",

    highlights: [
      "APR up to 35%, including all fees",
      "48-month repayment period",
      "Maximum 65% loan-to-value ratio",
      "For qualified applicants",
    ],

    program: {
      title: "Preferred Rate Program: Loan Terms",
      repaymentPeriod: "48 months",
      maximumAPR: "35%",
      maximumLTV: "65%",

      representativeExample: {
        loanAmount: "$5,000",
        repaymentPeriod: "48 months",
        APR: "35%",
        monthlyPayment: "$194.86",
        totalRepayment: "$9,353.11",
      },
    },

    eligibility: {
      title: "Program Eligibility Requirements",

      requirements: [
        "FICO score above 660",
        "Annual income above $100,000 with verifiable documentation",
        "Loan-to-value ratio of 65% or less",
        "At least one year at your current residence",
        "At least one year with your current employer",
      ],

      note:
        "All eligibility requirements must be met. No exceptions.",
    },

    faqs: [
      {
        question: "What is the Preferred Rate Program?",
        answer:
          "The Preferred Rate Program is designed for applicants who meet specific eligibility requirements and qualify for the program's loan terms.",
      },
      {
        question: "What are the eligibility requirements?",
        answer:
          "Applicants must have a FICO score above 660, annual income above $100,000 with verifiable documentation, a loan-to-value ratio of 65% or less, at least one year at their current residence, and at least one year with their current employer. All requirements must be met.",
      },
      {
        question: "What is the maximum APR?",
        answer:
          "The maximum APR for the Preferred Rate Program is 35%, including all fees.",
      },
      {
        question: "How long is the repayment period?",
        answer:
          "The repayment period for the Preferred Rate Program is 48 months.",
      },
      {
        question: "Does meeting the requirements guarantee approval?",
        answer:
          "No. Meeting the program requirements does not guarantee loan approval. Your application must be reviewed before loan terms can be offered.",
      },
    ],

    disclosures: {
      title: "Loan Terms and Disclosures",
      lenderStatement:
        "Loans are made by CFS Investments DBA Champion Cash Loans, 1270 E Broadway Rd., Suite 208, Tempe, AZ 85282. Arizona License No. SF-1005405.",
    },
  },
};
