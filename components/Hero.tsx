"use client";

import { useTheme } from "next-themes";
import Image from "next/image";
import Link from "next/link";

const Hero = () => {
  const { resolvedTheme } = useTheme();
  const isDark = resolvedTheme === "dark";

  return (
    <section className="flex flex-col gap-16 pt-18.25 md:pt-26.5 lg:pt-31.5">
      {/* Main content */}
      <div className="flex flex-1 flex-col items-start gap-10 md:flex-row xl:gap-20">
        {/* Left — text */}
        <div className="flex flex-1 flex-col gap-3 md:gap-6">
          <h1 className="animate-fade-up text-text-primary text-[40px] leading-[1.2] font-semibold tracking-[-0.8px] sm:text-5xl sm:leading-[1.2] xl:text-[80px] xl:leading-22 xl:tracking-[-1.6px]">
            Product-minded UX/UI Designer turning complex systems into calm,
            measurable experiences.
          </h1>

          <p className="animate-fade-up text-text-muted max-w-full text-lg leading-6 [animation-delay:0.15s] sm:max-w-137.5 sm:text-xl sm:leading-7">
            Specialized in fintech, dashboards, and SaaS products. Real impact,
            not just visuals.
          </p>

          {/* Buttons */}
          <div className="animate-fade-up mt-4 flex flex-wrap items-center gap-6 [animation-delay:0.3s]">
            <Link
              href="#contact"
              className="border-text-primary text-text-primary transition-background hover:bg-text-primary hover:text-bg w-[calc(50%-12px)] rounded-lg border px-6 py-4 text-center text-sm font-medium duration-500 ease-in-out sm:w-auto sm:text-base lg:px-8 lg:py-4"
            >
              Contact Me
            </Link>
            <a
              href="/Kamronbek.pdf"
              download
              className="group border-text-primary transition-background bg-text-primary text-bg hover:bg-bg hover:text-text-primary flex w-[calc(50%-12px)] items-center justify-center gap-2 rounded-lg border px-6 py-4 text-sm font-medium duration-500 ease-in-out sm:mx-0 sm:w-auto sm:text-base lg:px-8 lg:py-4"
            >
              <Image
                src="/svg/download-icon.svg"
                alt="download icon"
                width={16}
                height={16}
                className={`transition-all duration-500 ${
                  isDark
                    ? "invert-0 group-hover:invert"
                    : "invert group-hover:invert-0"
                } `}
              />
              Download CV
            </a>
          </div>
        </div>

        {/* Right — photo */}
        <div className="animate-fade-up mx-auto w-64 shrink-0 self-center overflow-hidden rounded-2xl [animation-delay:0.2s] sm:mx-0 sm:w-87.25 md:self-start">
          <Image
            src="/images/hero.png"
            alt="Kamronbek"
            className="h-auto w-full object-cover object-top"
            width={349}
            height={465}
          />
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="flex justify-center pb-10">
        <button
          onClick={() =>
            document
              .getElementById("stats")
              ?.scrollIntoView({ behavior: "smooth" })
          }
          aria-label="Scroll to stats"
          className="cursor-pointer"
        >
          <Image
            src="/svg/arrow-down.svg"
            alt="Scroll down"
            width={24}
            height={24}
            className="animate-bounce"
          />
        </button>
      </div>
    </section>
  );
};

export default Hero;
