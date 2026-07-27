export type AppStatus = "quieted" | "available";

export type AppEntry = {
  name: string;
  status: AppStatus;
  glyph: string;
};

export type Feature = {
  title: string;
  description: string;
  glyph: string;
};

export type Testimonial = {
  name: string;
  quote: string;
  label: "Sample customer story";
  image: string;
  alt: string;
  videoSrc?: string;
};

export type PricingPlan = {
  id: string;
  name: string;
  price: string;
  deviceLabel: string;
  description: string;
  cta: string;
  featured?: boolean;
};

export type FaqItem = {
  question: string;
  answer: string;
};

export type SiteContent = {
  siteUrl: string;
  brand: {
    name: string;
    displayName: string;
    description: string;
  };
  navigation: Array<{ label: string; href: string }>;
  hero: {
    title: string;
    description: string;
    cta: { label: string; href: string };
    desktopImage: string;
    mobileImage: string;
  };
  workflow: Array<{
    step: string;
    title: string;
    description: string;
    glyph: string;
  }>;
  apps: AppEntry[];
  features: Feature[];
  comparison: {
    leftTitle: string;
    rightTitle: string;
    left: string[];
    right: string[];
  };
  testimonials: Testimonial[];
  plans: PricingPlan[];
  faqs: FaqItem[];
  footer: {
    image: string;
    statement: string;
    links: Array<{ label: string; href: string }>;
  };
};

// All people, quotes, prices, claims, and product behavior below are sample
// content for the template and must be replaced before a real product launch.
export const siteContent = {
  siteUrl: "https://stillline.example",
  brand: {
    name: "Stillline",
    displayName: "STILL·LINE",
    description:
      "An open-source landing page template for products that protect attention.",
  },
  navigation: [
    { label: "How it works", href: "#how-it-works" },
    { label: "Features", href: "#features" },
    { label: "Pricing", href: "#pricing" },
    { label: "FAQ", href: "#faq" },
  ],
  hero: {
    title: "Own your attention.",
    description:
      "Put the distracting parts of your phone out of reach — and bring the rest of your day back into view.",
    cta: { label: "Try Stillline", href: "#demo" },
    desktopImage: "/images/hero-coast-desktop.webp",
    mobileImage: "/images/hero-coast-mobile.webp",
  },
  workflow: [
    {
      step: "01",
      title: "Connect your phone",
      description: "Link your device to set boundaries from your computer.",
      glyph: "phone",
    },
    {
      step: "02",
      title: "Choose your quiet",
      description: "Pick a schedule and duration that fits your focus time.",
      glyph: "clock",
    },
    {
      step: "03",
      title: "Keep what matters",
      description: "Essential tools stay available. Distractions stay out of reach.",
      glyph: "shield",
    },
  ],
  apps: [
    { name: "Instagram", status: "quieted", glyph: "aperture" },
    { name: "YouTube", status: "quieted", glyph: "play" },
    { name: "TikTok", status: "quieted", glyph: "note" },
    { name: "Reddit", status: "quieted", glyph: "orbit" },
    { name: "Games", status: "quieted", glyph: "game" },
    { name: "News", status: "quieted", glyph: "lines" },
    { name: "Maps", status: "available", glyph: "pin" },
    { name: "Messages", status: "available", glyph: "message" },
    { name: "Music", status: "available", glyph: "music" },
    { name: "Calendar", status: "available", glyph: "calendar" },
    { name: "Camera", status: "available", glyph: "camera" },
    { name: "Notes", status: "available", glyph: "notes" },
  ],
  features: [
    {
      title: "Focus sessions",
      description: "Choose a duration and commit.",
      glyph: "clock",
    },
    {
      title: "Schedules",
      description: "Set the rhythm once.",
      glyph: "calendar",
    },
    {
      title: "Essential apps",
      description: "Keep maps, messages, music and more.",
      glyph: "grid",
    },
  ],
  comparison: {
    leftTitle: "Phone-only blockers",
    rightTitle: "STILL·LINE",
    left: ["Easy to dismiss", "Easy to delete", "Easy to postpone"],
    right: [
      "Managed from your computer",
      "Sessions finish when the timer does",
      "Your essentials stay available",
    ],
  },
  testimonials: [
    {
      name: "Maya",
      quote: "I finish work with energy left.",
      label: "Sample customer story",
      image: "/images/story-maya.webp",
      alt: "Fictional sample customer Maya relaxing by a sunny window",
    },
    {
      name: "Jon",
      quote: "My bedtime finally feels like bedtime.",
      label: "Sample customer story",
      image: "/images/story-jon.webp",
      alt: "Fictional sample customer Jon sitting in a quiet room at dusk",
    },
    {
      name: "Elise",
      quote: "The timer removes the negotiation.",
      label: "Sample customer story",
      image: "/images/story-elise.webp",
      alt: "Fictional sample customer Elise outside near a coastal meadow",
    },
  ],
  plans: [
    {
      id: "solo",
      name: "Solo",
      price: "$79",
      deviceLabel: "1 device",
      description: "Focus on your device. Block distractions and stay in control.",
      cta: "Choose Solo",
    },
    {
      id: "together",
      name: "Together",
      price: "$129",
      deviceLabel: "2 devices",
      description: "Focus across two devices. Build better routines together.",
      cta: "Choose Together",
      featured: true,
    },
    {
      id: "household",
      name: "Household",
      price: "$199",
      deviceLabel: "Up to 5 devices",
      description: "Focus for your household. Up to five devices, one plan.",
      cta: "Choose Household",
    },
  ],
  faqs: [
    {
      question: "How does setup work?",
      answer:
        "This template demonstrates a short desktop-led setup flow. Replace the sample copy and interface with your product’s real onboarding steps.",
    },
    {
      question: "Can I keep essential apps?",
      answer:
        "Yes in the demo: the app catalogue separates quieted distractions from available essentials. The behavior is local UI state, not a real device policy.",
    },
    {
      question: "Do focus sessions end early?",
      answer:
        "The sample timer can be paused for demonstration. A production focus product should describe and enforce its real session rules accurately.",
    },
    {
      question: "Can I customise this template?",
      answer:
        "Yes. Edit the typed siteContent configuration, replace the bundled artwork, and adjust the Tailwind theme tokens without rewriting the page sections.",
    },
  ],
  footer: {
    image: "/images/footer-coast.webp",
    statement:
      "An open-source landing page template for products that protect attention.",
    links: [
      { label: "How it works", href: "#how-it-works" },
      { label: "Features", href: "#features" },
      { label: "Pricing", href: "#pricing" },
      { label: "FAQ", href: "#faq" },
      { label: "GitHub", href: "https://github.com/" },
      { label: "License", href: "/LICENSE.txt" },
    ],
  },
} satisfies SiteContent;
