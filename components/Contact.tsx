"use client";

import Link from "next/link";
import { CONTACTS } from "@/constants/contact";

const Contact = () => {
  return (
    <section
      id="contact"
      className="border-border w-full border-y pt-15 pb-8 md:pt-30 md:pb-16"
    >
      {/* Heading */}
      <div className="mb-6 text-center">
        <h2
          data-aos="fade-up"
          className="text-text-primary mb-4 text-4xl font-semibold tracking-[-1.44px] sm:text-5xl xl:text-7xl xl:leading-tight"
        >
          Let&apos;s work together
        </h2>
        <p
          data-aos="fade-up"
          data-aos-delay="100"
          className="text-text-muted mx-auto text-lg font-normal sm:text-xl sm:leading-7"
        >
          Open to full-time roles, contract work, and consulting projects.
        </p>
        <p
          data-aos="fade-up"
          data-aos-delay="200"
          className="text-text-muted mx-auto mt-10 text-sm sm:text-base"
        >
          Available for remote opportunities and open to relocation. Usually
          replies within 24 hours.
        </p>
      </div>

      {/* Contact Cards */}
      <div className="flex flex-row flex-wrap gap-4 sm:justify-center sm:gap-6 lg:gap-8">
        {CONTACTS.map((contact, i) => (
          <Link
            key={contact.title}
            href={contact.href}
            data-aos="flip-up"
            data-aos-delay={300 + i * 100}
            target={contact.href.startsWith("mailto") ? undefined : "_blank"}
            rel={
              contact.href.startsWith("mailto")
                ? undefined
                : "noopener noreferrer"
            }
            className="border-border group hover:border-text-primary/30 flex w-full flex-col items-center gap-3 rounded-2xl border px-6 py-11 transition-colors duration-300 sm:w-70 lg:w-80"
          >
            <span className="dark:bg-border text-text-primary flex h-12 w-12 items-center justify-center rounded-full bg-black">
              {contact.icon}
            </span>
            <div className="flex flex-col items-center gap-1 text-center">
              <p className="text-text-primary text-base font-semibold lg:text-lg lg:leading-7">
                {contact.title}
              </p>
              <p className="text-text-muted text-sm">{contact.description}</p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
};

export default Contact;
