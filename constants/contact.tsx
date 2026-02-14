import Image from "next/image";

export type Contact = {
  icon: React.ReactNode;
  title: string;
  description: string;
  href: string;
};

export const CONTACTS: Contact[] = [
  {
    icon: (
      <Image src="/svg/email-icon.svg" width={20} height={20} alt="Email" />
    ),
    title: "Email",
    description: "kamronbeksaparbaev0304@gmail.com",
    href: "mailto:kamronbeksaparbaev0304@gmail.com",
  },
  {
    icon: (
      <Image
        src="/svg/linkedin-icon.svg"
        width={20}
        height={20}
        alt="LinkedIn"
      />
    ),
    title: "LinkedIn",
    description: "Connect with me",
    href: "https://www.linkedin.com/in/kamronbek-saparbaev-08ba26237/",
  },
  {
    icon: (
      <Image
        src="/svg/telegram-icon.svg"
        width={20}
        height={20}
        alt="Telegram"
      />
    ),
    title: "Telegram",
    description: "@Kamronbek_03_04",
    href: "https://t.me/Kamronbek_03_04",
  },
];
