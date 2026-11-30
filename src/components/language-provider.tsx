"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";

export type Language = "en" | "fr";

const STORAGE_KEY = "site-language";

export const languageOptions: {
  code: Language;
  label: string;
  name: string;
  htmlLang: string;
}[] = [
  { code: "en", label: "EN", name: "English", htmlLang: "en" },
  { code: "fr", label: "FR", name: "Français", htmlLang: "fr" },
];

const enTranslations = {
    nav: {
      about: "About",
      projects: "Portfolio",
      services: "Services",
      process: "Process",
      blog: "Blog",
      letsTalk: "Request a Quote",
      openMenu: "Open menu",
      closeMenu: "Close menu",
      languageAria: "Switch language",
    },
    hero: {
      available: "Available for freelance projects",
      location: "Morocco · France · Worldwide",
      identity: "Yassine Benazzou · Freelance Web & Next.js Developer",
      headline: "Freelance Web & Next.js Developer for Business Websites.",
      description:
        "Bespoke website design and Next.js development for companies, PMEs, and founders in Morocco, France, and worldwide.",
      primaryCta: "Request a Website Quote",
      secondaryCta: "View Selected Projects",
      visual: {
        headerTitle: "Selected Client Builds",
        statusBadge: "Portfolio Preview",
        switchLabel: "Preview build",
        pillOne: "Next.js & React Code",
        pillTwo: "Responsive Web Design",
        pillThree: "EN / FR SEO Base",
      },
    },
    trustBar: {
      label: "Client projects & regional markets",
      marketsSummary: "Serving Casablanca, Agadir, El Jadida, Morocco & worldwide",
      reviewsCta: "Google Business Reviews",
    },
    benefits: {
      eyebrow: "Website Development Morocco",
      title: "Business Website Development & Professional Web Design.",
      subtitle:
        "Work directly with a freelance web developer and web designer across UI design, Next.js builds, and SEO.",
      viewServicesCta: "Explore All 6 Services",
      featuredTag: "Core Service",
      soloTitle: "Direct Freelance Developer, Zero Agency Layers",
      soloDescription:
        "No account managers between us. You collaborate directly with the developer designing and coding your website.",
      speedTitle: "Fast Mobile Speed & Clean SEO",
      speedDescription:
        "Responsive website design built for smartphones and desktops with structured metadata for search visibility.",
      commerceTitle: "Websites, Stores & Landing Pages",
      commerceDescription:
        "Custom business websites, online stores, or focused landing pages structured to turn visitors into inquiries.",
      stackTitle: "Technologies Used",
      stackDescription:
        "Next.js, React, TypeScript, Tailwind CSS, WordPress, WooCommerce, and Node.js.",
    },
    statement: {
      eyebrow: "Why Clear Design Matters",
      headline:
        "Most business websites lose visitors in five seconds because the message feels unclear. Professional website design earns trust fast and guides buyers to reach out.",
    },
    projects: {
      eyebrow: "Web Designer Morocco · Portfolio",
      title: "Website Development Projects in Morocco & Abroad.",
      subtitle:
        "Selected websites delivered for healthcare, e-commerce, automotive, tourism, and interior architecture businesses.",
      viewAll: "View Full Archive",
      viewLive: "View Live Website",
      caseDetails: "Read Project Breakdown",
      studioShowcase: "Studio Showcase",
      techLabel: "Focus & Stack",
      backToProjects: "Back to Work",
    },
    services: {
      eyebrow: "Services",
      title: "Website Development & Design Services in Morocco.",
      subtitle:
        "Business website development, e-commerce builds, redesigns, and technical SEO in English or French.",
      explore: "View Service Details",
      inquire: "Request a Quote",
      viewAll: "All Services",
    },
    about: {
      eyebrow: "Freelance Next.js Developer",
      title: "Yassine Benazzou — Freelance Full-Stack & Next.js Developer.",
      badge: "Based in El Jadida, Morocco · Worldwide",
      paragraphs: [
        "I help small businesses, clinics, local brands, and startups launch clear, fast websites built for real inquiries.",
        "Every build pairs clean visual design with Next.js, React, TypeScript, or WordPress engineering.",
      ],
      stackTitle: "Core Stack",
      moreAboutCta: "Read Full Profile",
      cta: "Book Your Discovery Call",
    },
    process: {
      eyebrow: "How It Works",
      title: "Three Clear Steps From Idea to Launch.",
      subtitle:
        "Defined milestones, staging previews, and direct communication at every stage.",
      cta: "Start Step 01",
      stepLabel: "Step",
    },
    testimonials: {
      eyebrow: "Client Work & Reviews",
      title: "Real Projects Built With Clear Scope.",
      subtitle:
        "Review live client builds below or check direct feedback on my Google Business page.",
      googleTitle: "Read or Leave Feedback on Google",
      googleDescription:
        "Worked with me on a website? Leave a review on Google to help other business owners.",
      googleButton: "Open Google Reviews",
      deliverableLabel: "Delivered Scope",
      liveBadge: "Live Site",
      showcaseBadge: "Studio Showcase",
    },
    faq: {
      eyebrow: "FAQ",
      title: "Common Questions on Website Development in Morocco.",
      subtitle:
        "Answers on process, mobile responsiveness, SEO structure, and bilingual EN / FR builds.",
      quickNote: "Prefer a quick chat? Ask your question directly on WhatsApp.",
      whatsappCta: "Message on WhatsApp",
    },
    contact: {
      eyebrow: "Start Your Project",
      title: "Work With a Freelance Web Developer Today.",
      subtitle:
        "Share your goals below and receive clear recommendations, timeline options, and a custom quote.",
      directTitle: "Direct Contact",
      directSubtitle: "Choose the channel that works best for your team.",
      placeholderTag: "Config placeholder",
      channels: {
        whatsapp: "WhatsApp",
        whatsappHint: "Quick chat or voice brief",
        email: "Email",
        emailHint: "Proposals & detailed scopes",
        linkedin: "LinkedIn",
        linkedinHint: "Connect professionally",
        instagram: "Instagram",
        instagramHint: "@yassine.benazzou",
      },
      marketsBanner: "Serving Morocco (Casablanca, Agadir, El Jadida), France, Belgium, Canada, UAE & worldwide.",
      form: {
        title: "Send Your Project Brief",
        fullName: "Full Name",
        fullNamePlaceholder: "Your full name",
        email: "Email Address",
        emailPlaceholder: "you@company.com",
        company: "Business / Company",
        companyOptional: "(optional)",
        companyPlaceholder: "Company or brand name",
        projectType: "Project Type",
        projectTypes: [
          "Business Website Development",
          "E-commerce Website Development",
          "Landing Page Design",
          "Website Redesign",
          "Responsive Web Design",
          "Website Maintenance & SEO",
          "Custom Web Project",
        ],
        budget: "Estimated Budget",
        budgetOptional: "(optional)",
        budgetOptions: [
          "Not decided yet",
          "Under $1,000 (or < 10,000 MAD)",
          "$1,000 – $2,500",
          "$2,500 – $5,000",
          "$5,000+",
        ],
        description: "Project Brief",
        descriptionPlaceholder:
          "Describe what your business offers, your main website goal, and any sites you admire...",
        submit: "Send Project Brief",
        submitting: "Sending brief...",
        validation: {
          nameRequired: "Please enter your full name.",
          emailInvalid: "Please enter a valid email address.",
          descriptionMin: "Please share a short project description (15+ characters).",
          genericError: "Something went wrong. Please retry or contact me directly.",
        },
        successTitle: "Brief Ready to Go",
        successNote:
          "Your inquiry is validated. Use the buttons below to send it directly via WhatsApp or email.",
        successDeliveredNote:
          "Your inquiry was sent successfully. I will reply with next steps shortly.",
        sendViaWhatsapp: "Send via WhatsApp",
        sendViaEmail: "Open Email App",
        sendAnother: "Send another brief",
      },
    },
    footer: {
      tagline:
        "Freelance web developer and web designer in Morocco building fast websites for businesses locally and abroad.",
      navigationTitle: "Studio",
      servicesTitle: "Services",
      locationsTitle: "Morocco Pages",
      rights: "All rights reserved.",
      builtBy: "Designed & coded by Yassine Benazzou.",
    },
    subpages: {
      homeCrumb: "Home",
      servicesCrumb: "Services",
      projectsCrumb: "Work",
      aboutCrumb: "About",
      contactCrumb: "Contact",
      wantSimilar: "Request a Similar Site",
      projectInfo: "Project Overview",
      sector: "Industry",
      technologies: "Technologies",
      deliverables: "Scope & Focus",
      clientNeeds: "Client Goals",
      proposedSolution: "How We Solved It",
      keyFeatures: "Key Deliverables",
      gallery: "Visual Preview",
      serviceDetailsEyebrow: "Included Scope",
      serviceDetailsTitle: "Built for Clarity, Speed, and Leads",
      serviceDetailsText:
        "Every project is scoped cleanly around your goals, content, and launch timeline.",
      faqEyebrow: "FAQ",
      faqTitle: "Common Questions",
      faqText: "Straightforward answers before starting your website.",
    },
} as const;

type Widen<T> = T extends string
  ? string
  : T extends readonly string[]
    ? readonly string[]
    : T extends object
      ? { readonly [K in keyof T]: Widen<T[K]> }
      : T;

export type SiteContent = Widen<typeof enTranslations>;

type LanguageContextValue = {
  language: Language;
  setLanguage: (language: Language) => void;
  content: SiteContent;
};

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguageState] = useState<Language>("en");
  const [frContent, setFrContent] = useState<SiteContent | null>(null);

  const setLanguage = useCallback(
    (nextLanguage: Language) => {
      window.localStorage.setItem(STORAGE_KEY, nextLanguage);
      document.cookie = `site_language=${nextLanguage}; path=/; max-age=31536000; SameSite=Lax`;

      if (nextLanguage === "fr") {
        if (frContent) {
          setLanguageState("fr");
          return;
        }
        void import("./translations-fr").then((mod) => {
          setFrContent(mod.frTranslations);
          setLanguageState("fr");
        });
        return;
      }

      setLanguageState("en");
    },
    [frContent],
  );

  useEffect(() => {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (stored === "fr") {
      void import("./translations-fr").then((mod) => {
        setFrContent(mod.frTranslations);
        setLanguageState("fr");
      });
    }
  }, []);

  useEffect(() => {
    const option = languageOptions.find((item) => item.code === language) ?? languageOptions[0];
    document.documentElement.lang = option.htmlLang;
    document.documentElement.dir = "ltr";
  }, [language]);

  const value = useMemo(
    () => ({
      language,
      setLanguage,
      content: language === "fr" && frContent ? frContent : enTranslations,
    }),
    [language, setLanguage, frContent],
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used inside LanguageProvider");
  }
  return context;
}
