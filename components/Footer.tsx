"use client";

import Link from "next/link";
import { SOCIAL_LINKS } from "@/constants/footer";

export default function Footer() {
  return (
    <footer className="border-border w-full border-t py-10 md:py-16">
      <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
        {/* Left */}
        <div className="flex flex-col gap-4">
          <p
            data-aos="fade-up"
            className="text-text-primary text-2xl font-semibold sm:text-4xl"
          >
            Let&apos;s work together
          </p>
          <p
            data-aos="fade-up"
            data-aos-delay="100"
            className="text-text-muted text-base sm:text-lg sm:leading-7"
          >
            Available for freelance projects and full-time opportunities
          </p>
          <Link
            data-aos="fade-up"
            data-aos-delay="200"
            href="mailto:kamronbeksaparbaev0304@gmail.com"
            className="hover:text-text-muted text-text-primary mt-2 w-fit text-base underline underline-offset-4 transition-colors duration-200 sm:text-lg sm:leading-7"
          >
            kamronbeksaparbaev0304@gmail.com
          </Link>
        </div>

        {/* Right */}
        <div className="flex flex-col gap-4 md:items-end">
          <div className="flex flex-wrap gap-6">
            {SOCIAL_LINKS.map((link, i) => (
              <Link
                key={link.label}
                data-aos="fade-up"
                data-aos-delay={150 + i * 80}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-text-muted hover:text-text-primary text-base transition-colors duration-200"
              >
                {link.label}
              </Link>
            ))}
          </div>
          <p
            data-aos="fade-up"
            data-aos-delay="300"
            className="text-text-muted text-sm"
          >
            © 2026 Kamronbek. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
