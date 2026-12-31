"use client";

import Link from "@/components/localized-link";
import Image from "next/image";
import { ArrowRight, Heart, Mail, MessageCircle } from "lucide-react";
import { BrandLogo } from "@/components/brand-logo";
import { useLanguage } from "@/components/language-provider";
import { Container } from "@/components/ui";
import { navLinks, siteConfig, whatsappUrl } from "@/config/site";
import { services } from "@/data/services";
import { InstagramIcon, LinkedinIcon } from "@/components/social-icons";

/** Regional pages are written in French only, so their labels stay in French. */
const areaLinks = [
  { label: "Création site web Maroc", href: "/creation-site-web-maroc" },
  { label: "Création site web El Jadida", href: "/creation-site-web-el-jadida" },
  { label: "Création site web Casablanca", href: "/creation-site-web-casablanca" },
  { label: "Création site web Rabat", href: "/creation-site-web-rabat" },
  { label: "Création site web Tanger", href: "/creation-site-web-tanger" },
  { label: "Création site web Marrakech", href: "/creation-site-web-marrakech" },
  { label: "Création site web Agadir", href: "/creation-site-web-agadir" },
  { label: "SEO Maroc", href: "/referencement-seo-maroc" },
  { label: "SEO Casablanca", href: "/referencement-seo-casablanca" },
  { label: "SEO Marrakech", href: "/referencement-seo-marrakech" },
  { label: "Développeur web freelance France", href: "/creation-site-web-france" },
];

export function Footer() {
  const { language, content } = useLanguage();
  const isFrench = language === "fr";

  const navLabels: Record<(typeof navLinks)[number]["key"], string> = {
    about: content.nav.about,
    projects: content.nav.projects,
    services: content.nav.services,
    process: content.nav.process,
    blog: content.nav.blog,
  };

  const socialLinks = [
    {
      label: "LinkedIn",
      href: siteConfig.socials.linkedin,
      icon: LinkedinIcon,
    },
    {
      label: "Instagram",
      href: siteConfig.socials.instagram,
      icon: InstagramIcon,
    },
    {
      label: "WhatsApp",
      href: whatsappUrl(),
      icon: MessageCircle,
    },
    ...(!siteConfig.isEmailPlaceholder
      ? [{ label: "Email", href: `mailto:${siteConfig.email}`, icon: Mail }]
      : []),
  ];

  return (
    <footer className="site-footer relative border-t-4 border-[#173652] bg-[#2b2ff0] text-white">
      <Container className="py-14 sm:py-16 lg:py-20">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-[1.7fr_0.8fr_1.2fr_0.8fr] lg:gap-12">
          <div>
            <Link
              href="/"
              className="inline-flex rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <BrandLogo inverse />
            </Link>
            <p className="mt-8 max-w-lg text-base font-semibold leading-8 text-white/95 sm:text-lg">
              {isFrench
                ? "Développeur web freelance au Maroc, spécialisé dans la création de sites web, le design, le référencement SEO, la performance et le responsive design."
                : "Freelance web developer in Morocco, focused on website creation, web design, SEO, performance, and responsive experiences."}
            </p>
            <Link
              href="/devis"
              className="mt-7 inline-flex min-h-12 items-center gap-3 rounded-full bg-white px-6 py-3 text-sm font-bold text-[#2b2ff0] shadow-sm transition hover:-translate-y-0.5 hover:bg-sky-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#2b2ff0]"
            >
              <span>{isFrench ? "Demander un devis" : "Request a Quote"}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <nav aria-label={isFrench ? "Informations" : "Information"}>
            <h2 className="mb-5 text-xl font-bold">
              {isFrench ? "Informations" : "Information"}
            </h2>
            <ul className="space-y-2.5 text-base sm:text-lg">
              <li>
                <Link className="footer-link" href="/">
                  {isFrench ? "Accueil" : "Home"}
                </Link>
              </li>
              {navLinks.map((link) => (
                <li key={link.key}>
                  <Link className="footer-link" href={link.href}>
                    {navLabels[link.key]}
                  </Link>
                </li>
              ))}
              <li>
                <Link className="footer-link" href="/tarifs">
                  {isFrench ? "Tarifs" : "Pricing"}
                </Link>
              </li>
              <li>
                <Link className="footer-link" href="/questions-frequentes" hrefLang="fr">
                  Questions fréquentes
                </Link>
              </li>
            </ul>
          </nav>

          <nav aria-label={isFrench ? "Services" : "Services"}>
            <h2 className="mb-5 text-xl font-bold">
              {isFrench ? "Services" : "Services"}
            </h2>
            <ul className="space-y-2.5 text-base sm:text-lg">
              {services.map((service) => (
                <li key={service.slug}>
                  <Link className="footer-link" href={`/services/${service.slug}`}>
                    {service.title[language]}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label={isFrench ? "Réseaux sociaux" : "Social links"}>
            <h2 className="mb-5 text-xl font-bold">
              {isFrench ? "Réseaux" : "Connect"}
            </h2>
            <ul className="space-y-4">
              {socialLinks.map(({ label, href, icon: Icon }) => (
                <li key={label}>
                  <a
                    className="footer-link inline-flex items-center gap-3 text-base font-semibold sm:text-lg"
                    href={href}
                    target={href.startsWith("mailto:") ? undefined : "_blank"}
                    rel={href.startsWith("mailto:") ? undefined : "noopener noreferrer"}
                  >
                    <Icon className="h-5 w-5 shrink-0" aria-hidden="true" />
                    <span>{label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <nav
          aria-label={isFrench ? "Zones d'intervention" : "Service areas"}
          className="mt-12"
        >
          <h2 className="mb-4 text-xl font-bold">
            {isFrench ? "Zones d'intervention" : "Service areas"}
          </h2>
          <ul className="flex flex-wrap gap-x-6 gap-y-2.5 text-base">
            {areaLinks.map((link) => (
              <li key={link.href}>
                <Link className="footer-link" href={link.href} hrefLang="fr">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="mt-14 border-t border-white/80 pt-6 text-center">
          <p className="flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-sm font-semibold tracking-wide sm:text-base">
            <span>© {new Date().getFullYear()}</span>
            <span aria-hidden="true">·</span>
            <span>{isFrench ? "Créé avec" : "Made with"}</span>
            <Heart className="h-4 w-4 fill-red-500 text-red-500" aria-label="love" />
            <span>{isFrench ? "par" : "by"}</span>
            <span className="text-[#173652]">{siteConfig.fullBrand}</span>
            <span aria-hidden="true">·</span>
            <span>{isFrench ? "Tous droits réservés." : "All rights reserved."}</span>
          </p>
        </div>
      </Container>

      <a
        href={whatsappUrl()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={isFrench ? "Discuter sur WhatsApp" : "Chat on WhatsApp"}
        title={isFrench ? "Discuter sur WhatsApp" : "Chat on WhatsApp"}
        className="fixed bottom-5 right-5 z-40 grid h-14 w-14 place-items-center rounded-full bg-white p-1.5 shadow-[0_12px_32px_-8px_rgba(0,0,0,0.45)] transition hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 sm:bottom-6 sm:right-6"
      >
        <Image
          src="/contact-icons/whatsapp-logo.png"
          alt=""
          width={44}
          height={44}
          className="h-11 w-11 rounded-[0.85rem] object-contain"
        />
      </a>
    </footer>
  );
}
