export type Stat = {
  target: number;
  suffix: string;
  label: string;
};

export const STATS: Stat[] = [
  { target: 50, suffix: "+", label: "Projects Completed" },
  { target: 5, suffix: "+", label: "Years Experience" },
  { target: 45, suffix: "+", label: "Happy Clients" },
  { target: 98, suffix: "%", label: "Client Satisfaction" },
];

export const STATS_DURATION = 1500;
