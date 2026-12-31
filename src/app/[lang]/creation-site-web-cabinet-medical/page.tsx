import Link from "@/components/localized-link";
import { CheckCircle2, MessageCircle } from "lucide-react";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { FaqAccordion } from "@/components/faq-accordion";
import { JsonLd } from "@/components/json-ld";
import { FinalCta } from "@/components/sections/home-sections";
import { ButtonLink, Container, PageHero, SectionHeader } from "@/components/ui";
import { siteConfig, whatsappUrl } from "@/config/site";
import { requireFrench } from "@/i18n/server";
import { breadcrumbJsonLd, createMetadata, faqJsonLd, serviceJsonLd } from "@/lib/seo";

const path = "/creation-site-web-cabinet-medical";
const title = "Création de site web pour cabinet médical, dentiste et praticien de santé au Maroc";
const description =
  "Création site web pour cabinet médical, clinique dentaire, nutritionniste ou kinésithérapeute au Maroc : pages de soins claires, prise de rendez-vous, bilingue FR / EN.";

export const metadata = createMetadata({
  lang: "fr",
  title: "Création site web cabinet médical Maroc",
  absoluteTitle: "Création Site Web Cabinet Médical & Dentiste Maroc | Yassine Benazzou",
  description,
  path,
  locale: "fr_MA",
  keywords: [
    "Création site web cabinet médical Maroc",
    "Site web dentiste Maroc",
    "Site internet clinique dentaire",
    "Site web nutritionniste",
    "Site web médecin Casablanca",
  ],
});

const breadcrumbs = [
  { name: "Accueil", href: "/" },
  { name: "Création site web cabinet médical", href: path },
];

const included = [
  {
    title: "Une page par soin ou spécialité",
    text: "Implants, orthodontie, blanchiment, consultation de nutrition ou bilan : chaque prestation a sa page, rédigée simplement pour les patients et structurée pour Google.",
  },
  {
    title: "Rendez-vous en un geste",
    text: "Boutons d'appel, WhatsApp et formulaire de demande visibles sur chaque page mobile, avec les horaires et l'adresse toujours à portée.",
  },
  {
    title: "Informations pratiques claires",
    text: "Adresse, plan d'accès, horaires, langues parlées et moyens de paiement acceptés, pour éviter les appels inutiles au secrétariat.",
  },
  {
    title: "Français et anglais",
    text: "Une version anglaise pour les patients étrangers et les résidents internationaux, sans dupliquer le travail de mise à jour.",
  },
  {
    title: "Référencement local",
    text: "Titres, balisage et données structurées pensés pour les recherches du type « dentiste à Marrakech » ou « nutritionniste à Agadir », et conseils pour votre fiche Google.",
  },
  {
    title: "Rapide sur mobile",
    text: "La plupart des patients cherchent depuis leur téléphone : le site est léger et s'affiche vite, même sur une connexion mobile moyenne.",
  },
];

const caseStudies = [
  {
    name: "Montblanc Dental Center",
    slug: "montblanc-dental-center",
    place: "Clinique dentaire · Marrakech",
    text: "Site multilingue avec des pages dédiées aux traitements (Invisalign, implants, Hollywood Smile), un accès visible au rendez-vous et les informations pratiques de la clinique.",
  },
  {
    name: "Nutritionniste Agadir",
    slug: "nutritionniste-agadir",
    place: "Diététicienne-nutritionniste · Agadir",
    text: "Site santé calme et rassurant pour la diététicienne Imane Oulhint : programmes, déroulement des consultations, FAQ patients et prise de rendez-vous sur mobile.",
  },
];

const faqs = [
  {
    question: "Avez-vous déjà réalisé des sites pour des professionnels de santé ?",
    answer:
      "Oui. J'ai réalisé le site du Montblanc Dental Center à Marrakech et celui de la diététicienne-nutritionniste Imane Oulhint à Agadir, tous deux avec des pages de soins claires et une prise de rendez-vous sur mobile.",
  },
  {
    question: "Le site respecte-t-il les règles de communication des professions de santé ?",
    answer:
      "Le site est conçu comme un outil d'information pour les patients : présentation des soins, du praticien et des informations pratiques, sans promesse de résultat ni ton publicitaire. Vous validez chaque texte, et il reste de votre responsabilité de vérifier qu'il respecte les règles de votre ordre professionnel.",
  },
  {
    question: "Les patients peuvent-ils prendre rendez-vous directement depuis le site ?",
    answer:
      "Oui. Selon votre organisation, le site propose l'appel direct, un message WhatsApp prérempli, un formulaire de demande ou un lien vers votre outil de prise de rendez-vous en ligne si vous en utilisez déjà un.",
  },
  {
    question: "Mon site peut-il être en français et en anglais ?",
    answer:
      "Oui. Une version anglaise est utile pour les patients étrangers et les résidents internationaux, notamment à Marrakech, Agadir et Casablanca.",
  },
  {
    question: "Combien de temps faut-il pour créer le site d'un cabinet ?",
    answer:
      "Comptez en général 2 à 4 semaines pour un site vitrine de cabinet, selon le nombre de soins à présenter et la disponibilité des textes et des photos.",
  },
  {
    question: "Travaillez-vous avec des cabinets partout au Maroc ?",
    answer:
      "Oui. Je suis basé à El Jadida et je travaille à distance avec des cabinets de toutes les villes du Maroc, avec un suivi direct par WhatsApp et visioconférence.",
  },
];

export default async function Page() {
  await requireFrench();

  return (
    <>
      <JsonLd data={breadcrumbJsonLd(breadcrumbs, "fr")} />
      <JsonLd
        data={serviceJsonLd({
          name: title,
          description,
          path,
          areaServed: "Morocco",
          lang: "fr",
        })}
      />
      <JsonLd data={faqJsonLd(faqs)} />

      <PageHero
        eyebrow="Sites web pour la santé"
        title="Création de site web pour cabinet médical et dentiste au Maroc"
        text="Un site clair qui explique vos soins, rassure vos patients et leur permet de prendre rendez-vous en quelques secondes depuis leur téléphone, en français et en anglais."
      >
        <ButtonLink href="/contact">Demander un devis</ButtonLink>
        <ButtonLink href={whatsappUrl("Bonjour Yassine, je souhaite un site web pour mon cabinet.")} external variant="secondary">
          <MessageCircle className="h-4 w-4 text-sky-600" />
          <span>WhatsApp · {siteConfig.phone}</span>
        </ButtonLink>
      </PageHero>

      <section className="border-b border-slate-200 bg-[#f8fafc] py-20 sm:py-24">
        <Container>
          <Breadcrumbs items={breadcrumbs} />
          <SectionHeader
            eyebrow="Ce que votre site inclut"
            title="Ce dont les patients ont besoin avant de vous appeler"
            text="Un patient compare souvent deux ou trois cabinets sur son téléphone. Celui qui explique clairement ses soins et rend le rendez-vous facile est celui qu'il appelle."
          />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {included.map((item) => (
              <div key={item.title} className="studio-card rounded-[24px] p-7">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="mt-1 h-5 w-5 shrink-0 text-sky-600" />
                  <div>
                    <h2 className="font-display text-lg font-bold text-slate-900">{item.title}</h2>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.text}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="border-b border-slate-200 bg-[#ffffff] py-20 sm:py-24">
        <Container>
          <SectionHeader
            eyebrow="Réalisations santé"
            title="Des sites de santé déjà en ligne"
            text="Deux projets livrés pour des professionnels de santé au Maroc."
          />
          <div className="mt-12 grid gap-5 md:grid-cols-2">
            {caseStudies.map((item) => (
              <div key={item.slug} className="studio-card flex flex-col justify-between rounded-[24px] p-7">
                <div>
                  <p className="text-xs font-medium text-sky-700">{item.place}</p>
                  <h2 className="font-display mt-2 text-xl font-bold text-slate-900">{item.name}</h2>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600">{item.text}</p>
                </div>
                <Link
                  href={`/realisations/${item.slug}`}
                  className="mt-6 inline-flex min-h-10 items-center text-sm font-semibold text-sky-600 hover:text-sky-700"
                >
                  Voir l&apos;étude de cas {item.name}
                </Link>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="border-b border-slate-200 bg-[#f8fafc] py-20 sm:py-24">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[0.4fr_0.6fr] lg:gap-16">
            <div>
              <SectionHeader
                eyebrow="FAQ — Santé"
                title="Questions fréquentes des praticiens"
                text="Délais, rendez-vous en ligne, langues et règles de communication."
              />
              <div className="mt-8 flex flex-wrap gap-2">
                {[
                  { label: "Création site web Marrakech", href: "/creation-site-web-marrakech" },
                  { label: "Création site web Agadir", href: "/creation-site-web-agadir" },
                  { label: "Création site web Casablanca", href: "/creation-site-web-casablanca" },
                  { label: "Création site web El Jadida", href: "/creation-site-web-el-jadida" },
                  { label: "Guide : site web pour cabinet dentaire", href: "/blog/creation-site-web-cabinet-dentaire-maroc" },
                ].map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="rounded-full border border-slate-200 bg-[#ffffff] px-3.5 py-1.5 text-xs font-medium text-slate-700 transition hover:border-sky-400/45 hover:text-sky-700"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            </div>
            <FaqAccordion items={faqs} />
          </div>
        </Container>
      </section>

      <FinalCta />
    </>
  );
}
