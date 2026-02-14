export type NavLink = {
  label: string;
  to: string;
  id: string;
};

export type HeaderSocialLink = {
  href: string;
  src: string;
  alt: string;
};

export const NAV_LINKS: NavLink[] = [
  { label: "Work", to: "/#work", id: "work" },
  { label: "About", to: "/#about", id: "about" },
  { label: "Contact", to: "/#contact", id: "contact" },
];

export const HEADER_SOCIAL_LINKS: HeaderSocialLink[] = [
  {
    href: "https://www.instagram.com/kamron_03_04",
    src: "/svg/instagram.svg",
    alt: "Instagram",
  },
  {
    href: "https://t.me/Kamronbek_03_04",
    src: "/svg/telegram.svg",
    alt: "Telegram",
  },
  {
    href: "https://www.linkedin.com/in/kamronbek-saparbaev-08ba26237/",
    src: "/svg/linkednIn.svg",
    alt: "LinkedIn",
  },
];
