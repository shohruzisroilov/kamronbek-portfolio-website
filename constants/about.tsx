import Image from "next/image";

export type Feature = {
  icon: React.ReactNode;
  title: string;
  description: string;
};

export const FEATURES: Feature[] = [
  {
    icon: (
      <Image src="/svg/award-icon.svg" width={20} height={20} alt="Award" />
    ),
    title: "Quality First",
    description: "Attention to detail in every pixel",
  },
  {
    icon: (
      <Image src="/svg/heart-icon.svg" width={20} height={20} alt="Heart" />
    ),
    title: "User-Centered",
    description: "Always designing for real people",
  },
  {
    icon: (
      <Image src="/svg/pilot-icon.svg" width={20} height={20} alt="Pilot" />
    ),
    title: "Fast Delivery",
    description: "Ship quickly, iterate faster",
  },
  {
    icon: <Image src="/svg/star-icon.svg" width={20} height={20} alt="Star" />,
    title: "Clean Design",
    description: "Minimal, calm, and purposeful",
  },
];

export const FOCUS_ITEMS: string[] = [
  "Solving user problems through research and testing",
  "Balancing business goals with user needs",
  "Creating scalable design systems",
  "Collaborating with cross-functional teams",
  "Shipping products, not just mockups",
];

export const HIGHLIGHTS: string[] = [
  "5+ years designing digital products",
  "Led design for 3 successful product launches",
  "Worked with startups and established companies",
  "Mentored junior designers",
];
