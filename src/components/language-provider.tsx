"use client";

import { createContext, useContext, useMemo } from "react";

export type Language = "en" | "fr";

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
      available: "Available for new projects",
      location: "Morocco · France · Worldwide",
      identity: "Yassine Benazzou · Websites & digital solutions for businesses",
      headlineLead: "Turn Your Online Presence Into a",
      headlineAccent: "Business Advantage.",
      headline: "Turn Your Online Presence Into a Business Advantage.",
      supporting: "Websites That Build Trust and Bring You Closer to Your Customers.",
      description:
        "I help businesses establish a strong online presence, showcase their value, and turn website visitors into potential customers through strategic website design and development.",
      primaryCta: "Let's Discuss Your Project",
      secondaryCta: "Explore My Work",
      whatsappCta: "Prefer WhatsApp? Message me",
      valuesAria: "What your website should do for you",
      valueTitles: ["Build Trust", "Reach More Customers", "Grow Your Online Presence"],
      valueTexts: [
        "A professional image from the very first visit.",
        "Clear pages that make it easy to contact you.",
        "A website that keeps working for your business.",
      ],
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
      eyebrow: "My Approach",
      headline:
        "I don't just build websites. I create digital solutions that help businesses move forward: a clear message, trust from the first visit, and an easy way for customers to reach you.",
    },
    projects: {
      eyebrow: "Selected Work",
      title: "Business Websites Built Around Real Needs.",
      subtitle:
        "Healthcare, e-commerce, automotive, tourism, and interior design businesses that needed a clearer, more professional presence online.",
      viewAll: "View All Projects",
      viewLive: "View Live Website",
      caseDetails: "Read the Case Study",
      studioShowcase: "Studio Showcase",
      techLabel: "Focus & Stack",
      backToProjects: "Back to Work",
    },
    services: {
      eyebrow: "Services",
      title: "Digital Solutions for Growing Businesses.",
      subtitle:
        "Business websites, lead generation pages, online stores, and custom tools, built around what your business needs, in English or French.",
      explore: "View Service Details",
      inquire: "Request a Quote",
      viewAll: "All Services",
    },
    about: {
      eyebrow: "About Me",
      title: "A Digital Partner Who Starts With Your Business.",
      badge: "Based in El Jadida, Morocco · Worldwide",
      paragraphs: [
        "I'm Yassine Benazzou, based in El Jadida, Morocco. I work with small and medium-sized businesses, founders, and local brands in Morocco, France, and abroad.",
        "Before any design or code, I take time to understand what you offer, who your customers are, and what should happen when they visit your site. Then I bring design, development, SEO, and performance together to build it.",
      ],
      stackTitle: "What I bring together",
      strengths: [
        "Business understanding",
        "Strategic thinking",
        "Modern website design",
        "Technical expertise",
        "SEO & performance",
        "User experience",
      ],
      moreAboutCta: "Read Full Profile",
      cta: "Let's Discuss Your Project",
    },
    process: {
      eyebrow: "How We Work Together",
      title: "Four Clear Steps, From First Call to Launch.",
      subtitle:
        "You always know where the project stands, what comes next, and what I need from you.",
      cta: "Let's Discuss Your Project",
      stepLabel: "Step",
    },
    testimonials: {
      eyebrow: "Case Studies",
      title: "The Need, the Solution, and What Was Delivered.",
      subtitle:
        "Every project starts from a business need. Here is what each client needed and what I built. Client feedback lives on my Google Business page.",
      googleTitle: "Read or Leave Feedback on Google",
      googleDescription:
        "Worked with me on a website? Leave a review on Google to help other business owners.",
      googleButton: "Open Google Reviews",
      deliverableLabel: "Delivered Scope",
      liveBadge: "Live Site",
      showcaseBadge: "Studio Showcase",
      challengeLabel: "The need",
      solutionLabel: "The solution",
      deliveredLabel: "Delivered",
      techLabel: "Built with",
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
      title: "Let's Talk About Your Business and Your Project.",
      subtitle:
        "Tell me what your business does and what you want your website to achieve. I'll reply with clear recommendations, options, and a custom quote.",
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
        "Websites and digital solutions that help businesses in Morocco, France, and worldwide build trust and reach more customers.",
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
  content: SiteContent;
};

const LanguageContext = createContext<LanguageContextValue | null>(null);

/**
 * The language comes from the URL (`/fr/...` or a French-only page), decided on the server.
 * French strings are passed in by the server layout only on French pages, so English pages
 * do not ship them and French pages are fully rendered in French on the server.
 */
export function LanguageProvider({
  language,
  frContent,
  children,
}: {
  language: Language;
  frContent?: SiteContent | null;
  children: React.ReactNode;
}) {
  const value = useMemo(
    () => ({
      language,
      content: language === "fr" && frContent ? frContent : enTranslations,
    }),
    [language, frContent],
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
