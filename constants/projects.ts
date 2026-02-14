export type ProcessStep = {
  title: string;
  items: string[];
};

export type KeyScreen = {
  id: number;
  title: string;
  image: string;
};

export type Project = {
  id: number;
  slug: string;
  category: string;
  title: string;
  description: string;
  stat: string;
  meta: string;
  year: string;
  images?: string[];
  href: string;
  myRole: string;
  tools: string;
  timeline: string;
  // Case study fields
  problem?: string;
  solution?: string;
  solutionDesc?: string;
  solutionItems?: string[];
  role?: string;
  responsibilities?: string[];
  process?: ProcessStep[];
  keyScreens?: KeyScreen[];
  outcomeResults?: string[];
  outcomeKeyLearning?: string;
};

export const PROJECTS: Project[] = [
  {
    id: 1,
    slug: "mobil-nasiya",
    category: "Saas • Mobile • Ecommerce",
    title: "Mobil Nasiya",
    description: "Simplified installment purchasing experience",
    stat: "↓ 55% reduction in checkout abandonment",
    meta: "UX/UI Design",
    year: "2025",
    images: [
      "/images/mobil-1.svg",
      "/images/mobil-2.svg",
      "/images/mobil-3.svg",
      "/images/mobil-4.svg",
    ],
    href: "/work/mobil-nasiya",
    myRole: "UX/UI Design",
    tools: "Figma",
    timeline: "2-3 months",
    problem:
      "Users struggled to understand installment terms, compare offers, and complete purchases confidently. The existing experience lacked clarity, trust signals, and smooth checkout flows.",
    solution:
      "Designed a simplified installment purchasing experience that focuses on clarity and trust:",
    solutionDesc:
      "All interactions were structured to make installment purchasing feel understandable, safe, and controlled.",
    solutionItems: [
      "Transparent installment breakdown",
      "Step-based checkout flow",
      "Clear approval status feedback",
      "Reduced cognitive load during financial decisions",
    ],
    role: "Led the end-to-end product design, including research, user flows, wireframes, and final interface design. Worked with stakeholders to simplify complex installment logic into clear, user-friendly steps.",
    process: [
      {
        title: "Research",
        items: [
          "Reviewed user feedback and competitor apps",
          "Identified confusion around payment terms and approval steps",
        ],
      },
      {
        title: "Information Architecture",
        items: [
          "Simplified product browsing",
          "Structured checkout into clear step-by-step flow",
          "Added transparent installment breakdowns",
        ],
      },
      {
        title: "UI Design & Testing",
        items: [
          "Built wireframes for key flows",
          "Designed final UI system",
          "Iterated based on internal feedback",
        ],
      },
    ],
    keyScreens: [
      {
        id: 1,
        title: "Product catalog",
        image: "/images/mobil-1.svg",
      },
      {
        id: 2,
        title: "Product detail with installment breakdown",
        image: "/images/mobil-3.svg",
      },
      {
        id: 3,
        title: "Checkout flow",
        image: "/images/mobil-n-1.svg",
      },
      {
        id: 4,
        title: "Approval/confirmation screen",
        image: "/images/mobil-n-2.svg",
      },
      {
        id: 5,
        title: "Search Page",
        image: "/images/mobil-2.svg",
      },
      {
        id: 6,
        title: "Order status screen",
        image: "/images/mobil-n-3.svg",
      },
    ],
    outcomeResults: [
      "Clearer understanding of installment terms",
      "Faster checkout flow",
      "Reduced user confusion during purchase",
    ],
    outcomeKeyLearning:
      "Transparency and simple step-based flows increase trust in financial transactions.",
  },
  {
    id: 2,
    slug: "her-balance",
    category: "Health & Wellness • Mobile",
    title: "Her Balance",
    description: "Unified cycle-based nutrition and fitness platform",
    stat: "↑ 73% improvement in habit consistency",
    meta: "Product Design",
    year: "2025",
    images: [
      "/images/her-1.svg",
      "/images/her-2.svg",
      "/images/her-3.svg",
      "/images/her-4.svg",
    ],
    href: "/work/her-balance",
    myRole: "UX/UI Design",
    tools: "Figma",
    timeline: "3–4 months",
    problem:
      "Women use multiple apps for cycle tracking, nutrition, and meal planning. This caused fragmented experiences and made functional hormone-sensitive habits hard to manage.",
    solution: "Designed a unified mobile app that combines:",
    solutionDesc:
      "All features are aligned with menstrual or lunar cycle phases.",
    solutionItems: [
      "Cycle tracking",
      "AI-powered recipe importing",
      "Phase-specific meal planning",
      "Fitness and activity tracking",
    ],
    role: "Led UX/UI design across the core user journey. Collaborated with product, engineering, and QA teams to deliver a consistent experience.",
    responsibilities: [
      "Onboarding",
      "Cycle tracking",
      "Recipe management",
      "Meal planning",
      "Dashboard and insights",
    ],
    process: [
      {
        title: "Research & Requirements",
        items: [
          "Analyzed existing cycle and recipe apps",
          "Identified fragmentation issues",
          "Defined unified user journey",
        ],
      },
      {
        title: "Information Architecture",
        items: [
          "Structured app around cycle phases:",
          "Root",
          "Bloom",
          "Shine",
          "Harvest",
          "Created clear dashboard with phase-based insights",
        ],
      },
      {
        title: "Design & Iteration",
        items: [
          "Built onboarding and paywall flows",
          "Designed recipe import and meal planner",
          "Iterated on dashboard and tracking features",
        ],
      },
    ],
    keyScreens: [
      {
        id: 1,
        title: "Onboarding & cycle setup",
        image: "/images/her-n-1.svg",
      },
      {
        id: 2,
        title: "Phase-based dashboard",
        image: "/images/her-1.svg",
      },
      {
        id: 3,
        title: "Recipe import & tagging",
        image: "/images/her-2.svg",
      },
      {
        id: 4,
        title: "Meal planner",
        image: "/images/her-3.svg",
      },
      {
        id: 5,
        title: "Cycle Profile",
        image: "/images/her-n-2.svg",
      },
      {
        id: 6,
        title: "Activity dashboard",
        image: "/images/her-4.svg",
      },
    ],
    outcomeResults: [
      "Unified multiple health workflows into one platform",
      "Reduced need for separate tracking and recipe apps",
      "Created a phase-based experience tailored to users' cycles",
    ],
    outcomeKeyLearning:
      "Integrating related features into one ecosystem reduces cognitive load and improves consistency in health habits.",
  },
  {
    id: 3,
    slug: "million-tv",
    category: "Streaming • Mobile",
    title: "Million TV",
    description: "Streaming experience redesign for modern mobile users",
    stat: "↑ 48% increase in content discovery",
    meta: "UX/UI Design",
    year: "2025",
    images: [
      "/images/million-1.svg",
      "/images/million-2.svg",
      "/images/million-3.svg",
      "/images/million-4.svg",
    ],
    href: "/work/million-tv",
    myRole: "UX/UI Design",
    tools: "Figma",
    timeline: "2-3 months",
    problem:
      "Users struggled to discover content quickly. The previous interface had cluttered navigation, unclear categories, and low engagement with recommended shows.",
    solution:
      "Redesigned the streaming experience to prioritize effortless content discovery:",
    solutionDesc:
      "The experience was optimized to reduce friction and make finding and watching content feel immediate and intuitive.",
    solutionItems: [
      "Personalized home recommendations",
      "Simplified navigation structure",
      "Faster browse and search flow",
      "Clean, distraction-free media player",
    ],
    role: "Led the end-to-end product design process, including research, information architecture, wireframing, prototyping, and final UI design.\n\nWorked with product managers and developers to improve content discovery and engagement.",
    process: [
      {
        title: "Research",
        items: [
          "Reviewed competitor apps",
          "Analyzed user behavior",
          "Identified friction in content discovery",
        ],
      },
      {
        title: "Information Architecture",
        items: [
          "Simplified navigation",
          "Introduced clear content categories",
          "Improved search and recommendation logic",
        ],
      },
      {
        title: "UI Design & Testing",
        items: [
          "Created low-fi wireframes",
          "Built interactive prototypes",
          "Iterated based on feedback",
        ],
      },
    ],
    keyScreens: [
      {
        id: 1,
        title: "Home — Personalized recommendations",
        image: "/images/million-1.svg",
      },
      {
        id: 2,
        title: "Browse — Category-based discovery",
        image: "/images/million-3.svg",
      },
      {
        id: 3,
        title: "Player — Clean viewing experience",
        image: "/images/million-2.svg",
      },
      {
        id: 4,
        title: "Search — Fast content lookup",
        image: "/images/million-3.svg",
      },
      {
        id: 5,
        title: "Tv Channels",
        image: "/images/million-4.svg",
      },
      {
        id: 6,
        title: "Profile",
        image: "/images/million-n-1.svg",
      },
    ],
    outcomeResults: [
      "Content discovery time reduced",
      "Increased engagement with recommended shows",
      "Cleaner navigation with fewer steps",
    ],
    outcomeKeyLearning:
      "Simplifying navigation and focusing on content hierarchy improved user engagement more than adding new features.",
  },
  {
    id: 4,
    slug: "tax-controller-app",
    category: "Fintech • Mobile",
    title: "Tax Controller APP",
    description: "Simplifying tax debt resolution for everyday users",
    stat: "↓ 60% reduction in support tickets",
    meta: "UX/UI Design",
    year: "2025",
    images: [
      "/images/tax-1.svg",
      "/images/tax-2.svg",
      "/images/tax-3.svg",
      "/images/tax-4.svg",
    ],
    href: "/work/tax-controller-app",
    myRole: "Product Design",
    tools: "Figma",
    timeline: "3 months",
    problem:
      "Many users with tax debt feel overwhelmed by complex IRS processes. Existing tools are difficult to understand, and users struggle to know what steps to take.",
    solution:
      "Designed a guided tax resolution platform that reduces anxiety and increases clarity:",
    solutionDesc:
      "The platform transforms a complex IRS process into a manageable, user-centered workflow.",
    solutionItems: [
      "Step-by-step onboarding analysis",
      "Simplified financial dashboard",
      "Structured case management system",
      "Clear progress and status indicators",
    ],
    role: "Led product design from research through final UI. Collaborated with product managers and engineers to design onboarding, dashboards, and resolution flows.",
    responsibilities: [
      "User research",
      "Wireframing",
      "Prototyping",
      "Usability testing",
      "Final UI system",
    ],
    process: [
      {
        title: "Research & Insights",
        items: [
          "Analyzed user support cases",
          "Identified main pain points: confusion, lack of guidance, slow onboarding",
        ],
      },
      {
        title: "Information Architecture",
        items: [
          "Simplified main navigation",
          "Grouped actions by user goals instead of tax terminology",
        ],
      },
      {
        title: "Design & Testing",
        items: [
          "Created low-fi flows",
          "Tested onboarding steps",
          "Built final UI and design system",
        ],
      },
    ],
    keyScreens: [
      {
        id: 1,
        title: "Onboarding — Intro and value proposition",
        image: "/images/tax-n-1.svg",
      },
      {
        id: 2,
        title: "Dashboard — Debt overview and actions",
        image: "/images/tax-1.svg",
      },
      {
        id: 3,
        title: "Analysis Flow — Step-by-step tax input",
        image: "/images/tax-2.svg",
      },
      {
        id: 4,
        title: "Case Management — Organized case list",
        image: "/images/tax-3.svg",
      },
      {
        id: 5,
        title: "Assist — Assistant Request 24/7",
        image: "/images/tax-4.svg",
      },
      {
        id: 6,
        title: "Notifications — Updates and reminders",
        image: "/images/tax-n-2.svg",
      },
    ],
    outcomeResults: [
      "Onboarding completion increased",
      "Faster case setup time",
      "Reduced support questions about process steps",
    ],
    outcomeKeyLearning:
      "Clear step-by-step flows and simple language reduce anxiety and increase completion rates in complex financial products.",
  },
];
