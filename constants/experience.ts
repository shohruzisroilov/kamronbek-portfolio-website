export type Experience = {
  id: number;
  company: string;
  role: string;
  description: string;
  period: string;
  current: boolean;
};

export const EXPERIENCES: Experience[] = [
  {
    id: 1,
    company: "SQB Bank",
    role: "UX/UI Designer",
    description: "Designing digital banking products, web and mobile applications",
    period: "April 2026 - Now",
    current: true,
  },
  {
    id: 2,
    company: "Bolder Apps",
    role: "UX/UI Designer",
    description: "Leading design for 10+ mobile apps with 500K+ combined users",
    period: "July 2025 - April 2026",
    current: false,
  },
  {
    id: 3,
    company: "Tourism Committee of Uzbekistan",
    role: "Product Designer - Head of IT department",
    description:
      "Built design system, launched 2 major platforms serving 2M+ tourists",
    period: "Feb 2024 - July 2025",
    current: false,
  },
  {
    id: 4,
    company: "Udevs IT company",
    role: "UX/UI Designer",
    description:
      "Designed 8+ client projects across fintech and e-commerce sectors",
    period: "Feb 2023 - Jan 2024",
    current: false,
  },
  {
    id: 5,
    company: "OKS Technologies",
    role: "UX/UI Designer",
    description:
      "Contributed to enterprise dashboard redesign improving efficiency by 35%",
    period: "Jan 2022 - Jan 2023",
    current: false,
  },
  {
    id: 6,
    company: "Freelance Designer",
    role: "UX/UI Designer & Graphic Designer",
    description: "45+ happy clients, specializing in SaaS and startup products",
    period: "Sep 2021 - Now",
    current: true,
  },
];
