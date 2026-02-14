"use client";

import { useEffect, useRef, useState } from "react";
import { STATS, STATS_DURATION } from "@/constants/stats";

const Stats = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const [counts, setCounts] = useState(STATS.map(() => 0));
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const startAnimation = () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      const startTime = performance.now();

      const animate = (now: number) => {
        const progress = Math.min((now - startTime) / STATS_DURATION, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        setCounts(STATS.map(({ target }) => Math.round(eased * target)));
        if (progress < 1) {
          rafRef.current = requestAnimationFrame(animate);
        }
      };

      rafRef.current = requestAnimationFrame(animate);
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          startAnimation();
        } else {
          if (rafRef.current) cancelAnimationFrame(rafRef.current);
          setCounts(STATS.map(() => 0));
        }
      },
      { threshold: 0.4 },
    );

    observer.observe(section);

    return () => {
      observer.disconnect();
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  return (
    <section
      id="stats"
      ref={sectionRef}
      className="border-border w-full border-t border-b py-15 md:py-30"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 md:px-10 lg:px-16 xl:px-0">
        <div className="grid grid-cols-2 gap-x-12 gap-y-10 md:grid-cols-4">
          {STATS.map(({ suffix, label }, i) => (
            <div
              key={label}
              data-aos="fade-up"
              data-aos-delay={i * 100}
              className="flex flex-col gap-1.5"
            >
              <span className="text-text-primary text-4xl font-semibold md:text-6xl">
                {counts[i]}
                {suffix}
              </span>
              <span className="text-text-secondary text-base leading-6">
                {label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Stats;
