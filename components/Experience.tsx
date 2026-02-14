"use client";

import { EXPERIENCES } from "@/constants/experience";
import Image from "next/image";

const Experience = () => {
  return (
    <section className="border-border w-full border-y pt-15 pb-8 md:pt-30 md:pb-16">
      {/* Section Header */}
      <div className="mb-10 md:mb-16">
        <h2
          data-aos="fade-up"
          className="text-text-primary mb-2 text-3xl font-semibold tracking-[-0.96px] sm:text-4xl lg:mb-4 xl:text-5xl xl:leading-12"
        >
          My Experience
        </h2>
        <p
          data-aos="fade-up"
          data-aos-delay="100"
          className="text-text-muted text-base font-normal sm:text-lg sm:leading-7"
        >
          A journey through design and product development
        </p>
      </div>

      {/* Experience List */}
      <div className="flex flex-col gap-13 lg:gap-16">
        {EXPERIENCES.map((item, i) => (
          <div
            key={item.id}
            data-aos="fade-up"
            data-aos-delay={i * 100}
            className="group relative w-full cursor-default"
          >
            <div className="flex flex-col gap-2">
              <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between sm:gap-6">
                {/* Left */}
                <div className="flex items-center gap-3">
                  <Image
                    src="/svg/job-icon.svg"
                    width={20}
                    height={20}
                    alt="job icon"
                  />
                  <span className="text-text-primary text-base font-bold tracking-[-0.28px] transition-colors duration-500 sm:text-2xl sm:leading-8">
                    {item.company}
                  </span>
                  {item.current && (
                    <span className="border-text-primary text-text-primary rounded-sm border px-2 py-1 text-xs leading-4 font-medium">
                      Current
                    </span>
                  )}
                </div>
                {/* Right */}
                <span className="text-text-muted group-hover:text-text-primary/60 shrink-0 text-sm transition-colors duration-500 sm:text-right sm:text-base sm:leading-6">
                  {item.period}
                </span>
              </div>
              <p className="text-text-muted group-hover:text-text-primary/70 text-base font-medium transition-colors duration-500 sm:text-lg sm:leading-7">
                {item.role}
              </p>
              <p className="text-text-primary text-sm leading-5 font-normal sm:text-base">
                {item.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Experience;
