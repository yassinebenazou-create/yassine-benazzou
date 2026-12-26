"use client";

import { Mail, MapPin, Phone } from "lucide-react";
import { ContactForm } from "@/components/contact-form";
import { InstagramIcon, LinkedinIcon } from "@/components/social-icons";
import { useLanguage } from "@/components/language-provider";
import { Container } from "@/components/ui";
import { siteConfig, whatsappUrl } from "@/config/site";

export function ContactPageView() {
  const { language } = useLanguage();
  const french = language === "fr";
  const contactRows = [
    ...(siteConfig.email
      ? [{ icon: Mail, label: french ? "Email" : "Email", value: siteConfig.email, href: `mailto:${siteConfig.email}` }]
      : []),
    { icon: Phone, label: french ? "Téléphone / WhatsApp" : "Phone / WhatsApp", value: siteConfig.phone, href: whatsappUrl() },
    { icon: MapPin, label: french ? "Basé à" : "Based in", value: `${siteConfig.city}, ${siteConfig.country}`, href: undefined },
  ];
  const socials = [
    { label: "LinkedIn", href: siteConfig.socials.linkedin, icon: LinkedinIcon },
    { label: "Instagram", href: siteConfig.socials.instagram, icon: InstagramIcon },
  ];

  return (
    <main className="min-h-screen bg-[#f4f7fb] pb-16 pt-28 sm:pt-36">
      <Container className="grid items-start gap-12 lg:grid-cols-[0.88fr_1.12fr] lg:gap-16">
        <section className="pt-2 lg:pt-8">
          <p className="mb-4 text-sm font-bold uppercase tracking-[0.18em] text-[#2b2ff0]">
            {french ? "Parlons de votre projet" : "Let’s talk about your project"}
          </p>
          <h1 className="max-w-xl text-5xl font-bold leading-[1.05] tracking-tight text-[#173652] sm:text-6xl lg:text-7xl">
            {french ? "Entrons en" : "Let’s get in"}{" "}<br />
            <span className="text-[#2b2ff0]">{french ? "contact" : "touch"}</span>
          </h1>
          <p className="mt-7 max-w-lg text-lg leading-8 text-[#294764] sm:text-xl">
            {french
              ? "Vous avez un projet en tête ? Parlons-en et donnons-lui vie ensemble."
              : "Have a project in mind? Tell me what you’re building and let’s bring it to life together."}
          </p>

          <div className="mt-10 space-y-5">
            {contactRows.map(({ icon: Icon, label, value, href }) => {
              const content = (
                <>
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-[#2b2ff0]/10 text-[#2b2ff0]"><Icon className="h-5 w-5" /></span>
                  <span className="min-w-0">
                    <span className="block text-xs font-semibold uppercase tracking-wider text-slate-500">{label}</span>
                    <span className="mt-1 block break-words text-base font-medium text-[#173652] sm:text-lg">{value}</span>
                  </span>
                </>
              );
              return href ? (
                <a key={label} href={href} target={href.startsWith("http") ? "_blank" : undefined} rel={href.startsWith("http") ? "noopener noreferrer" : undefined} className="flex items-center gap-4 rounded-2xl transition hover:translate-x-1">
                  {content}
                </a>
              ) : <div key={label} className="flex items-center gap-4">{content}</div>;
            })}
          </div>

          <div className="mt-9 flex items-center gap-3">
            {socials.map(({ label, href, icon: Icon }) => (
              <a key={label} href={href} aria-label={label} target="_blank" rel="noopener noreferrer" className="grid h-12 w-12 place-items-center rounded-full bg-[#2b2ff0] text-white transition hover:-translate-y-1 hover:bg-[#1d22c9]">
                <Icon className="h-5 w-5" />
              </a>
            ))}
            <a href={whatsappUrl()} aria-label="WhatsApp" target="_blank" rel="noopener noreferrer" className="grid h-12 w-12 place-items-center rounded-full bg-[#2b2ff0] text-white transition hover:-translate-y-1 hover:bg-[#1d22c9]">
              <Phone className="h-5 w-5" />
            </a>
          </div>
        </section>

        <section id="contact-form" aria-label={french ? "Formulaire de contact" : "Contact form"}>
          <ContactForm />
        </section>
      </Container>
    </main>
  );
}
