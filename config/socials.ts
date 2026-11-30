import type { SocialLink } from "@/config/types";

export const socialSectionConfig = {
  title: "Socials",
};

export const socialsConfig: SocialLink[] = [
  {
    id: "github",
    platform: "GitHub",
    handle: "@Anurag-singh-RBU",
    href: "https://github.com/Anurag-singh-RBU",
    icon: "github",
    action: "external",
    order: 1,
    enabled: true,
  },
  {
    id: "x",
    platform: "Twitter",
    handle: "@anuragRBU",
    href: "https://x.com/anuragRBU",
    icon: "x",
    action: "external",
    tooltipDefault: "Message on X",
    order: 2,
    enabled: true,
  },
  {
    id: "discord",
    platform: "Discord",
    handle: "@anurag_singh_rbu",
    icon: "discord",
    action: "copy",
    copyValue: "anurag_singh_rbu",
    shortcutKey: "C",
    tooltipDefault: "Copy username",
    order: 3,
    enabled: true,
  },
  {
    id: "email",
    platform: "Email",
    handle: "anuragsingh260805@gmail.com",
    href: "mailto:anuragsingh260805@gmail.com",
    icon: "gmail",
    action: "mailto",
    tooltipDefault: "Send email",
    order: 4,
    enabled: true,
  },
  {
    id: "linkedin",
    platform: "LinkedIn",
    handle: "@anurag-singh-rbu",
    href: "https://www.linkedin.com/in/anurag-singh-rbu/",
    icon: "linkedin",
    action: "external",
    tooltipDefault: "Connect on LinkedIn",
    order: 5,
    enabled: true,
  },
  {
    id: "instagram",
    platform: "Instagram",
    handle: "@anurag26_005",
    href: "https://www.instagram.com/anurag26_005/",
    icon: "instagram",
    action: "external",
    tooltipDefault: "Follow on Instagram",
    order: 6,
    enabled: true,
  }
];
