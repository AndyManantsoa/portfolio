export interface Experience {
  id: string;
  role: string;
  organization: string;
  location: string;
  period: string;
  responsibilities: string[];
  projectSlug: string;
}

export const experiences: Experience[] = [
  {
    id: "fmf-internship",
    role: "Web Application Developer Intern",
    organization: "Fédération Malagasy de Football (FMF)",
    location: "Antananarivo, Madagascar",
    period: "May 2026 – June 2026",
    responsibilities: [
      "Developed a financial administration application for payment order generation.",
      "Implemented beneficiary and transaction management workflows.",
      "Automated standardized Excel document generation.",
      "Implemented monthly expense tracking.",
      "Developed REST API integrations between frontend and backend.",
    ],
    projectSlug: "dynamic-order-of-payment",
  },
];
