"use client";

import { FEATURES, FOCUS_ITEMS, HIGHLIGHTS } from "@/constants/about";

const About = () => {
  return (
    <section
      id="about"
      className="border-border w-full border-y pt-15 pb-8 md:pt-30 md:pb-16"
    >
      {/* Heading — sits above the two-column layout */}
      <h2
        data-aos="fade-up"
        className="text-text-primary mb-8 text-3xl font-semibold tracking-[-0.96px] sm:text-4xl lg:mb-10 xl:text-5xl xl:leading-12"
      >
        About Me
      </h2>

      {/* Two-column layout: heading is outside so right column starts below it */}
      <div className="flex flex-col gap-10 lg:flex-row lg:items-start lg:gap-16">
        {/* Left Column — paragraphs + feature cards */}
        <div className="flex flex-col gap-8 lg:flex-1">
          <div
            data-aos="fade-up"
            data-aos-delay="100"
            className="text-text-muted flex flex-col gap-4 text-lg leading-7 font-normal sm:gap-6"
          >
            <p>
              I&apos;m a UX/UI designer focused on solving real business
              problems through thoughtful, user-centered design. My approach
              combines strategic thinking with craft — ensuring every decision
              serves both the user and the business goal.
            </p>
            <p>
              With experience across fintech, healthcare, and e-commerce,
              I&apos;ve learned that the best design isn&apos;t about trends —
              it&apos;s about understanding people, context, and constraints. I
              work closely with product teams, engineers, and stakeholders to
              ship products that actually work.
            </p>
            <p>
              I believe in calm interfaces, clear communication, and designs
              that respect people&apos;s time and attention.
            </p>
          </div>

          {/* Feature Cards */}
          <div className="grid grid-cols-2 gap-4">
            {FEATURES.map((feature, i) => (
              <div
                key={feature.title}
                data-aos="fade-up"
                data-aos-delay={i * 100}
                className="border-border hover:border-text-primary/30 flex flex-col gap-3 rounded-2xl border p-4.5 transition-colors duration-300"
              >
                <span className="text-text-muted">{feature.icon}</span>
                <div>
                  <p className="text-text-primary text-sm font-bold sm:text-lg">
                    {feature.title}
                  </p>
                  <p className="text-text-muted text-xs leading-5 sm:text-sm">
                    {feature.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Column — focus list + highlights list */}
        <div className="flex flex-col gap-8 lg:w-90 lg:gap-12 xl:w-120">
          {/* What I focus on */}
          <div data-aos="fade-up" data-aos-delay="200">
            <h3 className="text-text-primary mb-4 text-lg font-semibold sm:text-xl">
              What I focus on
            </h3>
            <ul className="flex flex-col gap-3">
              {FOCUS_ITEMS.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span className="bg-text-muted mt-2 h-1.5 w-1.5 shrink-0 rounded-full" />
                  <span className="text-text-muted text-sm leading-6 sm:text-base">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Experience highlights */}
          <div data-aos="fade-up" data-aos-delay="300">
            <h3 className="text-text-primary mb-4 text-lg font-semibold sm:text-xl">
              Experience highlights
            </h3>
            <ul className="flex flex-col gap-3">
              {HIGHLIGHTS.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span className="bg-text-muted mt-2 h-1.5 w-1.5 shrink-0 rounded-full" />
                  <span className="text-text-muted text-sm leading-6 sm:text-base">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
