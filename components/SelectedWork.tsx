"use client";

import Image from "next/image";
import Link from "next/link";
import { PROJECTS } from "@/constants/projects";

const SelectedWork = () => {
  return (
    <section className="w-full pt-15 pb-16 lg:pb-31.5 xl:pt-30" id="work">
      {/* Section Header */}
      <div className="mb-10 md:mb-16">
        <h2
          data-aos="fade-up"
          data-aos-delay="50"
          className="text-text-primary mb-2 text-3xl font-semibold tracking-[-0.96px] sm:text-4xl lg:mb-4 xl:text-5xl xl:leading-12"
        >
          Selected Work
        </h2>
        <p
          data-aos="fade-up"
          data-aos-delay="100"
          className="text-text-secondary text-base font-normal sm:text-lg sm:leading-7"
        >
          A collection of recent projects and case studies
        </p>
      </div>

      {/* Projects List */}
      <div className="flex flex-col gap-8 md:gap-10">
        {PROJECTS.map((project, i) => (
          <div
            key={project.id}
            data-aos="fade-up"
            data-aos-delay={i * 100}
            className="group pb-2"
          >
            <Link
              href={project.href}
              className="border-border group-hover:border-text-primary/20 block overflow-hidden rounded-2xl border transition-all duration-300 group-hover:-translate-y-2 group-hover:shadow-[0_20px_40px_rgba(0,0,0,0.2)]"
            >
              {/* Image Area */}
              <div className="bg-black-20 relative flex aspect-16/7 w-full items-center justify-center overflow-hidden">
                <span className="border-text-primary/20 bg-bg/50 text-text-primary absolute top-4 left-4 z-10 rounded-full border px-3 py-1.5 text-xs leading-4 font-normal backdrop-blur-sm">
                  {project.category}
                </span>

                {project.images && project.images.length > 0 && (
                  <div className="absolute inset-0 flex items-center justify-center gap-2 pt-4 pb-4 sm:gap-3 sm:pt-6 md:gap-4 md:pt-16 md:pb-8">
                    {project.images.map((src, idx) => (
                      <div
                        key={idx}
                        className="relative h-full shrink-0 transition-transform duration-500 ease-out group-hover:-translate-y-2"
                      >
                        <Image
                          src={src}
                          alt={`${project.title} screen ${idx + 1}`}
                          width={236}
                          height={477}
                          priority={i === 0 && idx === 0}
                          className="h-full w-auto"
                        />
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Card Info */}
              <div className="px-6 pt-4 pb-4 md:px-8 md:py-8">
                <div className="mb-2 flex items-start justify-between gap-4">
                  <h3 className="text-text-primary text-2xl font-semibold sm:text-3xl sm:leading-9">
                    {project.title}
                  </h3>
                  <span className="text-text-secondary group-hover:text-text-primary shrink-0 transition-all duration-300 group-hover:translate-x-1.5 group-hover:-translate-y-1.5">
                    <Image
                      src="/svg/arrow-up.svg"
                      height={24}
                      width={24}
                      alt="arrow-icon"
                      className="dark:brightness-0 dark:invert"
                    />
                  </span>
                </div>
                <p className="text-text-muted mb-2 text-base sm:text-lg sm:leading-7">
                  {project.description}
                </p>
                <p className="text-text-primary mb-4 text-sm leading-5 font-medium">
                  {project.stat}
                </p>
                <div className="text-text-muted flex items-center gap-2 text-sm leading-5 font-normal">
                  <span>{project.meta}</span>
                  <span className="bg-text-muted h-1 w-1 rounded-full" />
                  <span>{project.year}</span>
                </div>
              </div>
            </Link>
          </div>
        ))}
      </div>
    </section>
  );
};

export default SelectedWork;
