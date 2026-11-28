import type { NavItem, SocialLink } from "@/types";

const name = "Hannan Moorad";
const handle = "HM/DEV";
const email = "hannanmoorad17@gmail.com";
const whatsapp = "https://wa.me/923152814383";
const jobTitle = "Web Developer";
const city = "Karachi";
const country = "Pakistan";

export const siteConfig = {
  name,
  fullName: name,
  handle,
  title: `${name} | ${jobTitle} in ${city}`,
  description: `Web developer in ${city}, ${country} building fast business websites, landing pages, and custom web apps for small businesses and startups.`,
  url: "https://hannanmoorad.com",
  ogImage: "/og-image.png",
  email,
  jobTitle,
  location: `${city}, ${country}`,
  address: { city, countryCode: "PK" },
  socialProfiles: {
    whatsapp,
    email: `mailto:${email}`,
    github: "https://github.com/hannanmoorad",
  },
};

export const navItems: NavItem[] = [
  { label: "Services", href: "/#services" },
  { label: "Projects", href: "/projects" },
  { label: "Contact", href: "/#contact" },
];

export const socialLinks: SocialLink[] = [
  { name: "GitHub", url: siteConfig.socialProfiles.github },
  { name: "WhatsApp", url: siteConfig.socialProfiles.whatsapp },
  { name: "Email", url: siteConfig.socialProfiles.email },
];
