export type SkillCategory = {
  title: string;
  skills: string[];
};

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    title: "UX",
    skills: [
      "User Research",
      "Usability Testing",
      "Information Architecture",
      "User Flows",
      "Wireframing",
      "Prototyping",
    ],
  },
  {
    title: "UI",
    skills: [
      "Interface Design",
      "Design Systems",
      "Typography",
      "Color Theory",
      "Responsive Design",
      "Accessibility",
    ],
  },
  {
    title: "Tools",
    skills: ["Figma", "Adobe XD", "Sketch", "Principle", "Framer", "Miro"],
  },
  {
    title: "Product Thinking",
    skills: [
      "Problem Framing",
      "Stakeholder Management",
      "Sprint Planning",
      "Roadmap Planning",
      "Metrics & Analytics",
      "A/B Testing",
    ],
  },
];
