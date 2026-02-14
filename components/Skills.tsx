"use client";

import { SKILL_CATEGORIES } from "@/constants/skills";

const Skills = () => {
  return (
    <section
      id="skills"
      className="border-border w-full border-y pt-15 pb-8 md:pt-30 md:pb-16"
    >
      {/* Section Header */}
      <div className="mb-10 md:mb-16">
        <h2
          data-aos="fade-up"
          className="text-text-primary mb-2 text-3xl font-semibold tracking-[-0.96px] sm:text-4xl lg:mb-4 xl:text-5xl xl:leading-12"
        >
          Skills &amp; Expertise
        </h2>
        <p
          data-aos="fade-up"
          data-aos-delay="100"
          className="text-text-muted text-base font-normal sm:text-lg sm:leading-7"
        >
          A focused set of capabilities built through real projects
        </p>
      </div>

      {/* Skills Grid */}
      <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 md:gap-14">
        {SKILL_CATEGORIES.map((category, i) => (
          <div key={category.title}>
            <h3
              data-aos="fade-up"
              data-aos-delay={i * 100}
              className="text-text-primary mb-4 text-lg font-semibold sm:text-xl"
            >
              {category.title}
            </h3>
            <div className="flex flex-wrap gap-3">
              {category.skills.map((skill, j) => (
                <span
                  key={skill}
                  data-aos="zoom-in-up"
                  data-aos-delay={i * 100 + j * 60}
                  className="border-border text-text-muted hover:bg-text-primary hover:text-bg cursor-default rounded-lg border px-4 py-2 text-sm leading-5 transition-all duration-300 hover:scale-105"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Skills;
