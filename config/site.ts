import { socialsConfig } from "@/config/socials";
import type { AboutGreetings, AboutItem, FooterConfig, PortfolioConfig } from "@/config/types";

export const aboutGreetings: AboutGreetings = {
  morning: "Good morning !",
  afternoon: "Good afternoon !",
  evening: "Good evening !",
};

export const aboutItems: AboutItem[] = [
  {
    id: "build",
    lead: "I'm Anurag. I build SaaS products",
    illustration: "browser",
    body: "from the first rough idea to product flows, data models, and the moment real people use them.",
  },
  {
    id: "share",
    lead: "I share the decisions, mistakes, and lessons",
    illustration: "notebook",
    body: "along the way, because the process is often more useful than a polished launch announcement.",
  },
  {
    id: "learn",
    lead: "Right now, I'm shipping small, useful software",
    illustration: "plane",
    body: "and becoming a sharper product engineer with every release.",
  },
];

export const footerConfig: FooterConfig = {
  quote: "The soul becomes dyed with the color of its thoughts.",
  attribution: "Marcus Aurelius",
  credit: "Made with",
  artwork: {
    src: "/images/footer-garden-strip.webp",
    width: 1264,
    height: 600,
  },
};

export const siteConfig: PortfolioConfig = {
  meta: {
    url: "https://akoder.xyz",
    title: "Anurag Singh",
    titleTemplate: "%s | Anurag Singh",
    shortTitle: "Anurag Singh",
    description:
      "Anurag builds SaaS products end to end and shares the product decisions, technical tradeoffs, mistakes, and lessons in public.",
    keywords: [
      "SaaS MVP Developer",
      "MVP Development",
      "Founder Support",
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Product Development",
      "India",
      "Aditya",
      "Aditya Ojha",
      "AdityaKodez",
      "SaaS",
    ],
    authors: [{ name: "Anurag Singh", url: "https://akoder.xyz" }],
    creator: "Anurag Singh",
    publisher: "Anurag Singh",
    classification: "Portfolio",
    category: "technology",
    locale: "en_US",
    ogImage: {
      url: "/opengraph-image",
      width: 1200,
      height: 630,
      alt: "Anurag Singh - building SaaS products in public",
    },
    twitterCreator: "@anuragRBU",
    icon: "/favicon.svg",
    appleIcon: "/apple-touch-icon.png",
    googleVerification: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION ?? "",
    manifest: {
      name: "Anurag Singh - Building SaaS in Public",
      short_name: "Anurag",
      description: "Anurag builds SaaS products and shares the process in public.",
      start_url: "/",
      display: "standalone",
      background_color: "#fafafa",
      theme_color: "#18181b",
      icons: [
        {
          src: "/favicon.ico",
          sizes: "any",
          type: "image/x-icon",
        },
        {
          src: "/android-chrome-192x192.png",
          sizes: "192x192",
          type: "image/png",
        },
        {
          src: "/android-chrome-512x512.png",
          sizes: "512x512",
          type: "image/png",
        },
      ],
    },
    robots: {
      rules: {
        userAgent: "*",
        allow: "/",
        disallow: ["/api/"],
      },
      sitemap: "https://akoder.xyz/sitemap.xml",
    },
    sitemap: [
      { url: "https://akoder.xyz", changeFrequency: "monthly", priority: 1 },
      {
        url: "https://akoder.xyz/testimonials",
        changeFrequency: "monthly",
        priority: 0.6,
      },
      {
        url: "https://akoder.xyz/sponsor",
        changeFrequency: "monthly",
        priority: 0.6,
      },
    ],
  },
  personal: {
    fullName: "Anurag Singh",
    firstName: "Anurag",
    avatar: {
      src: "/images/profile-mascot-sticker.webp",
      alt: "Paper-cut sticker of Anurag's spiky-haired avatar",
      fallback: "AS",
    },
    location: {
      label: "New Delhi, India",
      timeZone: "Asia/Kolkata",
    },
    githubUsername: "Anurag-singh-RBU",
  },
  sectionOrder: [
    "projects",
    "experience",
    "socials",
    "skills",
    "about",
    "github",
  ],
  sectionFlags: {
    socials: true,
    skills: true,
    about: true,
    projects: true,
    experience: true,
    services: false,
    workflow: false,
    github: true,
    contact: false,
  },
  banner: {
    imageSrc: "/images/profile-banner-cutout.webp",
    imageAlt: "Paper cutouts of a keyboard, notebook, paper plane, and coffee cup",
    openSourceUrl: "https://github.com/AdityaKodez/adityaojha",
    openSourceTooltip: "This project is open source!",
    themeToggleLabel: "Toggle theme",
    themeShortcut: "D",
    themeTooltip: "Toggle theme",
    switchAudioSrc: "/switch.mp3",
  },
  about: {
    title: "Hello there !",
    body: aboutItems.map(({ lead, body }) => `${lead} ${body}`).join(" "),
  },
  services: {
    title: "What I build best",
    items: [
      "Founder-led SaaS MVPs with auth, onboarding, payments, dashboards, and admin tools.",
      "Internal tools and back-office workflows that need clear roles, clean data models, and fast delivery.",
      "Next.js products that need one strong feature shipped or a messy flow rebuilt without overengineering.",
    ],
  },
  workflow: {
    title: "How I run a project",
    items: [
      {
        label: "Scope",
        description:
          "We agree on one core workflow, fixed deliverables, and what is explicitly out of scope.",
        icon: "scope",
      },
      {
        label: "Communication",
        description:
          "You get short async updates, working demos, and clear blockers instead of vague progress.",
        icon: "communication",
      },
      {
        label: "Handoff",
        description:
          "I ship clean code, deployment support, and next-step recommendations after the first release.",
        icon: "handoff",
      },
    ],
  },
  contact: {
    title: "Follow the build, not just the launch",
    description:
      "On X, I share product progress, technical decisions, failed ideas, and the lessons that only appear after shipping.",
    pricing: [
      {
        label: "Minimum engagement",
        value: "$700",
        note: "A good fit for smaller scoped builds, feature sprints, or setup work.",
      },
      {
        label: "Typical MVP range",
        value: "$2.5k-$5k",
        note: "Most founder MVP builds land here once scope, integrations, and handoff are clear.",
      },
      {
        label: "How pricing works",
        value: "Final quote depends on scope",
        note: "Complex workflows, billing, roles, and admin tooling push projects higher.",
      },
    ],
    channels: socialsConfig.filter((item) =>
      ["email", "x", "discord"].includes(item.id),
    ),
  },
};
