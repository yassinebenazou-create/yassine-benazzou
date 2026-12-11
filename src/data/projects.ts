export type LocalizedText = {
  en: string;
  fr: string;
};

export type TechnicalHighlight = {
  title: string;
  detail: string;
};

export type Project = {
  slug: string;
  name: string;
  featured: boolean;
  projectType: LocalizedText;
  role: LocalizedText;
  industry: LocalizedText;
  metaTitle: string;
  seoDescription: string;
  image: string;
  url?: string;
  summary: LocalizedText;
  context: LocalizedText;
  needs: { en: string[]; fr: string[] };
  solution: LocalizedText;
  technicalHighlights: {
    en: TechnicalHighlight[];
    fr: TechnicalHighlight[];
  };
  features: { en: string[]; fr: string[] };
  deliverables: { en: string[]; fr: string[] };
  /** Only list technologies that are verified for this specific build */
  technologies: string[];
  /** Non-framework deliverable highlights shown alongside or when stack is not disclosed */
  highlights: { en: string[]; fr: string[] };
  gallery: string[];
  relatedServiceSlug: string;
  relatedSlugs: string[];
  isPlaceholderImage?: boolean;
};

export const featuredProjects: Project[] = [
  {
    slug: "montblanc-dental-center",
    name: "Montblanc Dental Center",
    featured: true,
    projectType: {
      en: "Dental Clinic Website",
      fr: "Site Web de Clinique Dentaire",
    },
    role: {
      en: "Web Design, UX Structure & Development",
      fr: "Design Web, Architecture UX & Développement",
    },
    industry: {
      en: "Healthcare & Dentistry",
      fr: "Santé & Dentisterie",
    },
    metaTitle: "Montblanc Dental Center | Website Case Study",
    seoDescription:
      "Explore the Montblanc Dental Center website project: a multilingual dental clinic website in Marrakech with clear service pages and appointment contact paths.",
    image: "/projects/montblanc-dental-center-homepage.webp",
    url: "https://mbdental.ma/",
    summary: {
      en: "Website for Montblanc Dental Center in Marrakech, presenting its dental and orthodontic services with clear routes to appointment and clinic contact information.",
      fr: "Site web du Montblanc Dental Center à Marrakech, présentant ses soins dentaires et orthodontiques avec un accès direct aux rendez-vous et aux coordonnées du cabinet.",
    },
    context: {
      en: "Patients comparing dental care need to understand available treatments, find the right specialist information, and reach the clinic without friction. The website brings a broad range of services together with clinic details and appointment access.",
      fr: "Les patients qui recherchent des soins dentaires ont besoin de comparer les traitements, de trouver les informations utiles et de contacter facilement le cabinet. Le site réunit les services, les coordonnées de la clinique et l'accès aux rendez-vous.",
    },
    needs: {
      en: [
        "Present the clinic and its dental services clearly",
        "Help visitors explore treatments such as Invisalign, implants, and cosmetic dentistry",
        "Make appointment, phone, and location information easy to find",
      ],
      fr: [
        "Présenter clairement la clinique et ses soins dentaires",
        "Faciliter la découverte des traitements comme Invisalign, les implants et l'esthétique dentaire",
        "Rendre visibles les informations de rendez-vous, de téléphone et d'adresse",
      ],
    },
    solution: {
      en: "A multilingual clinic website with dedicated treatment pages, prominent appointment and contact paths, and practical clinic information for patients in Marrakech.",
      fr: "Un site de clinique multilingue avec des pages dédiées aux traitements, des accès visibles aux rendez-vous et au contact, ainsi que les informations pratiques pour les patients à Marrakech.",
    },
    technicalHighlights: {
      en: [
        {
          title: "Service-led navigation",
          detail: "Organized navigation makes key treatments such as Invisalign, dental implants, Hollywood Smile, and other services easy to discover.",
        },
        {
          title: "Clear appointment and contact paths",
          detail: "Appointment links, phone numbers, clinic address, and opening hours are surfaced across the site.",
        },
        {
          title: "Multilingual access",
          detail: "A language switcher gives visitors an English-language route alongside the French site.",
        },
        {
          title: "Local clinic information",
          detail: "Marrakech location details and clinic-focused content help patients understand where to go and what care is offered.",
        },
      ],
      fr: [
        {
          title: "Navigation organisée par soins",
          detail: "Le menu facilite l'accès aux traitements clés comme Invisalign, les implants dentaires, le Hollywood Smile et les autres soins.",
        },
        {
          title: "Parcours rendez-vous et contact",
          detail: "Les liens de rendez-vous, numéros de téléphone, adresse et horaires sont accessibles sur le site.",
        },
        {
          title: "Accès multilingue",
          detail: "Un sélecteur de langue propose un parcours en anglais en complément du site en français.",
        },
        {
          title: "Informations locales de la clinique",
          detail: "Les informations de localisation à Marrakech et les contenus du cabinet aident les patients à s'orienter et à comprendre les soins proposés.",
        },
      ],
    },
    features: {
      en: [
        "Dental treatment and specialist service pages",
        "French and English language options",
        "Appointment and phone contact access",
        "Clinic address and opening hours",
      ],
      fr: [
        "Pages de soins dentaires et services spécialisés",
        "Options de langue française et anglaise",
        "Accès aux rendez-vous et au contact téléphonique",
        "Adresse et horaires de la clinique",
      ],
    },
    deliverables: {
      en: [
        "Live dental clinic website at mbdental.ma",
        "Structured pages for dental, orthodontic, and cosmetic treatments",
        "Multilingual navigation with clear appointment and clinic contact information",
      ],
      fr: [
        "Site web de clinique dentaire en ligne sur mbdental.ma",
        "Pages structurées pour les soins dentaires, orthodontiques et esthétiques",
        "Navigation multilingue avec accès aux rendez-vous et aux coordonnées de la clinique",
      ],
    },
    technologies: [],
    highlights: {
      en: ["Healthcare Website", "Multilingual UX", "Local Clinic"],
      fr: ["Site Santé", "UX Multilingue", "Clinique Locale"],
    },
    gallery: ["/projects/montblanc-dental-center-homepage.webp"],
    relatedServiceSlug: "business-website-development",
    relatedSlugs: ["nutritionniste-agadir", "dentalclinick", "eleva-design"],
    isPlaceholderImage: false,
  },
  {
    slug: "nutritionniste-agadir",
    name: "Nutritionniste Agadir",
    featured: true,
    projectType: {
      en: "Healthcare Business Website",
      fr: "Site Vitrine Santé",
    },
    role: {
      en: "Web Design, UX Structure & Development",
      fr: "Design Web, Architecture UX & Développement",
    },
    industry: {
      en: "Healthcare & Nutrition",
      fr: "Santé & Nutrition",
    },
    metaTitle: "Nutritionniste Agadir — Case Study | Yassine Benazzou",
    seoDescription:
      "Case study for Nutritionniste Agadir: mobile-first healthcare website for dietician Imane Oulhint with bilingual UX, patient FAQ, and WhatsApp booking.",
    image: "/projects/nutritionniste-agadir.webp",
    url: "https://nutritionniste-agadir.com/",
    summary: {
      en: "Healthcare website for dietician-nutritionist Imane Oulhint in Agadir, presenting personalized nutrition programs, consultations, and direct appointment booking.",
      fr: "Site santé pour la diététicienne-nutritionniste Imane Oulhint à Agadir, présentant les programmes nutritionnels, consultations et prise de rendez-vous.",
    },
    context: {
      en: "Patients looking for a dietician in Agadir typically browse from their phone and need immediate reassurance about qualifications, consultation steps, and how to book. The website needed to present clinical services calmly while making direct appointment inquiries effortless.",
      fr: "Les patients qui recherchent une diététicienne à Agadir consultent majoritairement sur smartphone et cherchent rapidement des informations claires sur le déroulement des consultations. Le site devait inspirer une confiance immédiate et simplifier la prise de rendez-vous.",
    },
    needs: {
      en: [
        "Build immediate clinical trust for visiting patients",
        "Present nutrition services and consultation process clearly",
        "Make appointment booking and WhatsApp inquiries fast on mobile",
      ],
      fr: [
        "Inspirer confiance aux patients dès l'arrivée sur la page",
        "Présenter clairement les accompagnements et consultations",
        "Simplifier la prise de rendez-vous et le contact WhatsApp sur mobile",
      ],
    },
    solution: {
      en: "Structured a calm, patient-first clinic website with clear service sections, multilingual support, patient FAQ, and direct booking calls to action.",
      fr: "Conception d'un site clinique centré patient avec sections de services claires, support multilingue, FAQ patients et boutons de prise de rendez-vous.",
    },
    technicalHighlights: {
      en: [
        {
          title: "Patient-first visual hierarchy",
          detail: "Clean typography, balanced spacing, and clear consultation breakdown designed for reassuring readability on mobile and desktop.",
        },
        {
          title: "Direct appointment & WhatsApp flow",
          detail: "Prominent header and hero booking buttons paired with one-tap WhatsApp access to shorten the path from first visit to appointment request.",
        },
        {
          title: "Multilingual navigation & patient FAQ",
          detail: "Structured language selector and common patient questions to answer practical consultation inquiries upfront.",
        },
        {
          title: "Local SEO page structure",
          detail: "Semantic headings and Agadir service framing organized to help local patients identify the practice clearly.",
        },
      ],
      fr: [
        {
          title: "Hiérarchie visuelle rassurante",
          detail: "Typographie lisible, mise en page aérée et présentation structurée des consultations adaptées à la lecture mobile et ordinateur.",
        },
        {
          title: "Parcours rendez-vous & WhatsApp direct",
          detail: "Boutons de prise de rendez-vous visibles dès l'en-tête et accès WhatsApp en un clic pour faciliter le premier contact patient.",
        },
        {
          title: "Interface multilingue & FAQ patients",
          detail: "Sélecteur de langue et section FAQ dédiée pour répondre directement aux questions pratiques avant la consultation.",
        },
        {
          title: "Structure pensée pour le SEO local",
          detail: "Balisage sémantique propre et présentation claire du cabinet à Agadir pour orienter les recherches locales.",
        },
      ],
    },
    features: {
      en: [
        "Consultation & services presentation",
        "Language switcher & patient FAQ",
        "Responsive mobile-first layout",
        "Direct WhatsApp & booking CTAs",
      ],
      fr: [
        "Présentation claire des consultations",
        "Sélecteur de langue et FAQ patients",
        "Design responsive mobile-first",
        "Boutons directs rendez-vous & WhatsApp",
      ],
    },
    deliverables: {
      en: [
        "Responsive multi-section healthcare website live at nutritionniste-agadir.com",
        "Clear consultation flow, patient FAQ, and multilingual switcher",
        "Direct appointment CTA and WhatsApp integration tested across viewports",
      ],
      fr: [
        "Site vitrine santé responsive en ligne sur nutritionniste-agadir.com",
        "Présentation structurée des soins, FAQ patients et sélecteur de langue",
        "Boutons de prise de rendez-vous et contact WhatsApp vérifiés mobile/desktop",
      ],
    },
    technologies: [],
    highlights: {
      en: ["Healthcare UX", "Appointment Flow", "Local SEO"],
      fr: ["UX Santé", "Prise de Rendez-vous", "SEO Local"],
    },
    gallery: ["/projects/nutritionniste-agadir.webp"],
    relatedServiceSlug: "business-website-development",
    relatedSlugs: ["eleva-design", "atlasquad", "customcar"],
    isPlaceholderImage: false,
  },
  {
    slug: "gostostore",
    name: "Gosto Store",
    featured: true,
    projectType: {
      en: "E-commerce Storefront",
      fr: "Boutique E-commerce",
    },
    role: {
      en: "E-commerce UI Design & Storefront Build",
      fr: "Design E-commerce & Intégration Boutique",
    },
    industry: {
      en: "E-commerce & Mobility",
      fr: "E-commerce & Mobilité",
    },
    metaTitle: "Gosto Store — E-commerce Case Study | Yassine Benazzou",
    seoDescription:
      "Case study for Gosto Store: dark-contrast e-commerce platform in Morocco for electric mobility with category navigation, cart, wishlist, and WhatsApp help.",
    image: "/projects/gostostore.webp",
    url: "https://gostostore.online/",
    summary: {
      en: "Online store in Morocco specializing in electric bikes, electric motorcycles, scooters, strollers, and trampolines with catalog navigation and WhatsApp support.",
      fr: "Boutique e-commerce au Maroc dédiée aux motos, vélos, voitures électriques, trottinettes et loisirs, avec navigation par catégories et commande rapide.",
    },
    context: {
      en: "Selling diverse physical mobility products across Morocco requires clear category discovery, immediate reassurance on nationwide delivery, and quick human assistance for buyers comparing technical specs on mobile.",
      fr: "Vendre des gammes variées de mobilité électrique partout au Maroc demande un catalogue immédiatement lisible, une mise en avant claire de la livraison et un support direct pour accompagner les acheteurs sur mobile.",
    },
    needs: {
      en: [
        "Organize diverse mobility product categories clearly for shoppers",
        "Highlight free delivery across Morocco and direct phone support",
        "Provide fast mobile shopping with cart, wishlist, and WhatsApp order help",
      ],
      fr: [
        "Structurer clairement les gammes de mobilité électrique",
        "Mettre en avant la livraison gratuite au Maroc et le support direct",
        "Fluidifier l'achat mobile avec panier, favoris et assistance WhatsApp",
      ],
    },
    solution: {
      en: "Built a bold dark-and-red e-commerce storefront featuring category mega-navigation, hero collection slides, wishlist/cart actions, and instant WhatsApp assistance.",
      fr: "Développement d'une boutique e-commerce contrastée avec navigation par catégories, vitrine hero, panier/favoris et assistance WhatsApp instantanée.",
    },
    technicalHighlights: {
      en: [
        {
          title: "Structured multi-category navigation",
          detail: "Dedicated header taxonomy covering electric motorcycles, e-bikes, scooters, kids' electric vehicles, strollers, and trampolines.",
        },
        {
          title: "High-contrast storefront UI",
          detail: "Dark editorial product framing with strong red action triggers that keep product silhouettes and order CTAs immediately scannable.",
        },
        {
          title: "Search, wishlist & cart accessibility",
          detail: "Persistent shopping controls paired with a top reassurance bar displaying Morocco delivery terms and direct phone support.",
        },
        {
          title: "WhatsApp-assisted ordering",
          detail: "Floating WhatsApp shortcut allowing shoppers to ask pre-purchase questions directly from product or collection pages.",
        },
      ],
      fr: [
        {
          title: "Navigation catalogue multi-catégories",
          detail: "Menu structuré par familles de produits (motos, vélos, voitures électriques, trottinettes, poussettes et trampolines) pour accéder vite aux fiches.",
        },
        {
          title: "Interface marchande à fort contraste",
          detail: "Mise en scène sombre et appels à l'action contrastés pour faire ressortir les visuels produits et guider vers la commande.",
        },
        {
          title: "Recherche, favoris & panier accessibles",
          detail: "Outils e-commerce regroupés dans l'en-tête avec bandeau d'information sur la livraison au Maroc et le numéro direct.",
        },
        {
          title: "Assistance commande via WhatsApp",
          detail: "Bouton WhatsApp intégré pour lever rapidement les doutes sur les modèles ou la livraison depuis smartphone.",
        },
      ],
    },
    features: {
      en: [
        "Multi-category e-commerce navigation",
        "Cart, wishlist & product search",
        "Hero showcase & direct order CTAs",
        "Mobile shopping & WhatsApp support",
      ],
      fr: [
        "Navigation e-commerce multi-catégories",
        "Panier, liste d'envies et recherche",
        "Slider vitrine et appels à l'action",
        "Ergonomie mobile et support WhatsApp",
      ],
    },
    deliverables: {
      en: [
        "Live multi-category e-commerce store at gostostore.online",
        "Catalog navigation, hero collection switcher, search, wishlist, and cart UI",
        "Mobile shopping layout with direct phone and WhatsApp order assistance",
      ],
      fr: [
        "Boutique e-commerce en ligne sur gostostore.online",
        "Architecture multi-catégories, recherche, favoris, panier et vitrine hero",
        "Expérience mobile et support commande direct par téléphone et WhatsApp",
      ],
    },
    technologies: [],
    highlights: {
      en: ["E-commerce UI", "Product Catalog", "Mobile Shopping"],
      fr: ["Interface E-commerce", "Catalogue Produits", "Achat Mobile"],
    },
    gallery: ["/projects/gostostore.webp"],
    relatedServiceSlug: "ecommerce",
    relatedSlugs: ["customcar", "eleva-design", "nutritionniste-agadir"],
    isPlaceholderImage: false,
  },
  {
    slug: "customcar",
    name: "Customcar",
    featured: true,
    projectType: {
      en: "Next.js Showcase Website",
      fr: "Site Vitrine Next.js",
    },
    role: {
      en: "Next.js Front-End Development & UI Design",
      fr: "Développement Next.js & Design UI",
    },
    industry: {
      en: "Automotive Performance",
      fr: "Performance Automobile",
    },
    metaTitle: "Customcar — Next.js Automotive Case Study | Yassine B.",
    seoDescription:
      "Case study for Customcar: dark automotive performance showcase built with Next.js and Tailwind CSS featuring an interactive slider and WhatsApp booking.",
    image: "/projects/customcar.webp",
    url: "https://customcar.ma/",
    summary: {
      en: "Premium automotive studio website showcasing ECU engine remapping and custom performance services with dark-luxury UI and direct WhatsApp contact.",
      fr: "Site vitrine automobile haut de gamme présentant la reprogrammation moteur sur mesure (ECU Performance) avec interface sombre et contact WhatsApp direct.",
    },
    context: {
      en: "An automotive performance specialist offering ECU remapping and custom upgrades needs a visual presence that reflects technical precision while letting vehicle owners ask for compatibility and quotes immediately from their phone.",
      fr: "Un atelier spécialisé en reprogrammation moteur (ECU) et préparation automobile a besoin d'une vitrine à la hauteur de son exigence technique, tout en permettant aux conducteurs de demander rapidement un devis sur mobile.",
    },
    needs: {
      en: [
        "Present ECU performance and custom auto services with strong visual authority",
        "Work cleanly on mobile while drivers compare services and book slots",
        "Turn visitor interest into direct WhatsApp and quote inquiries",
      ],
      fr: [
        "Valoriser la reprogrammation moteur et l'atelier auto avec un rendu premium",
        "Rester rapide et lisible sur mobile pour les propriétaires de véhicules",
        "Convertir les visites en prises de contact WhatsApp directes",
      ],
    },
    solution: {
      en: "Designed a dark high-contrast automotive platform featuring an interactive hero slider, clear service navigation, and prominent WhatsApp booking triggers.",
      fr: "Conception d'une vitrine automobile sombre à fort contraste avec slider interactif, navigation services claire et bouton WhatsApp visible dès l'en-tête.",
    },
    technicalHighlights: {
      en: [
        {
          title: "Next.js & Tailwind CSS architecture",
          detail: "Component-driven Next.js build styled with Tailwind CSS for clean layout responsiveness, sharp visual hierarchy, and maintainability.",
        },
        {
          title: "Interactive hero service slider",
          detail: "Multi-slide hero presentation highlighting core ECU performance and automotive offerings right above the fold.",
        },
        {
          title: "Persistent header WhatsApp conversion path",
          detail: "Direct WhatsApp phone action integrated in the top navigation bar so drivers can inquire about their vehicle model in one tap.",
        },
        {
          title: "Responsive dark-mode UI system",
          detail: "High-contrast typography and spacing calibrated for crisp readability across mobile, tablet, and desktop screens.",
        },
      ],
      fr: [
        {
          title: "Architecture Next.js & Tailwind CSS",
          detail: "Développement modulaire sous Next.js et Tailwind CSS offrant une interface réactive, maintenable et cohérente sur chaque écran.",
        },
        {
          title: "Slider hero interactif dédié aux prestations",
          detail: "Mise en valeur immédiate de la cartographie moteur et des services spécialisés dès le premier écran.",
        },
        {
          title: "Bouton WhatsApp intégré en en-tête",
          detail: "Accès direct au numéro WhatsApp dans la barre de navigation pour accélérer les demandes de devis par modèle de véhicule.",
        },
        {
          title: "Direction visuelle sombre à fort contraste",
          detail: "Typographie affirmée et contrastes soignés garantissant une lecture confortable sur smartphone comme sur grand écran.",
        },
      ],
    },
    features: {
      en: [
        "Interactive hero showcase slider",
        "ECU & automotive services presentation",
        "Dark luxury responsive interface",
        "Header WhatsApp & inquiry actions",
      ],
      fr: [
        "Slider vitrine interactif",
        "Présentation des prestations ECU & auto",
        "Interface sombre responsive",
        "Contact WhatsApp direct en en-tête",
      ],
    },
    deliverables: {
      en: [
        "Live Next.js & Tailwind CSS website at customcar.ma",
        "Interactive hero showcase, structured services & works sections",
        "Responsive mobile-to-desktop layout with direct WhatsApp contact triggers",
      ],
      fr: [
        "Site vitrine Next.js & Tailwind CSS en ligne sur customcar.ma",
        "Slider hero interactif et sections structurées services / réalisations",
        "Interface responsive complète avec accès contact WhatsApp immédiat",
      ],
    },
    technologies: ["Next.js", "Tailwind CSS", "Responsive Design"],
    highlights: {
      en: ["Automotive UI", "Quote Focused"],
      fr: ["Interface Auto", "Orienté Devis"],
    },
    gallery: ["/projects/customcar.webp"],
    relatedServiceSlug: "business-website-development",
    relatedSlugs: ["eleva-design", "gostostore", "atlasquad"],
    isPlaceholderImage: false,
  },
  {
    slug: "atlasquad",
    name: "AtlasQuad",
    featured: true,
    projectType: {
      en: "Tourism & Booking Showcase",
      fr: "Site Vitrine Tourisme",
    },
    role: {
      en: "React Front-End Development & UI Design",
      fr: "Développement React & Design UI",
    },
    industry: {
      en: "Tourism & Excursions",
      fr: "Tourisme & Excursions",
    },
    metaTitle: "AtlasQuad — React Tourism Case Study | Yassine Benazzou",
    seoDescription:
      "Case study for AtlasQuad Palmeraie in Marrakech: fast React and Tailwind CSS excursion site deployed on Vercel with direct phone and WhatsApp booking.",
    image: "/projects/atlasquad.webp",
    url: "https://atlasquad.com/",
    summary: {
      en: "Excursion website for Atlas Quad Palmeraie in Marrakech, presenting quad biking, Can-Am, motocross, and camel rides with mobile booking access.",
      fr: "Site touristique pour Atlas Quad Palmeraie à Marrakech, présentant les sorties en quad, Can-Am, motocross et balades à dos de chameau avec réservation directe.",
    },
    context: {
      en: "Travelers searching for Marrakech desert and palm-grove excursions compare operators on mobile connections while planning trips or already in the city. The site needed clear tour framing and instant phone/WhatsApp reservation access.",
      fr: "Les voyageurs qui préparent une excursion à Marrakech comparent les prestataires depuis leur téléphone, souvent sur connexion mobile. Le site devait présenter clairement les activités et rendre la réservation immédiate.",
    },
    needs: {
      en: [
        "Present Marrakech outdoor adventures clearly to international travelers",
        "Stay fast and readable on mobile connections on the go",
        "Keep phone and WhatsApp reservation inquiries one tap away",
      ],
      fr: [
        "Présenter les excursions à Marrakech aux voyageurs internationaux",
        "Offrir une navigation rapide et fluide sur smartphone",
        "Rendre la réservation par téléphone ou WhatsApp immédiate",
      ],
    },
    solution: {
      en: "Delivered a responsive English-first tourism showcase organized around clear tour offerings, service highlights, and direct phone and WhatsApp booking prompts.",
      fr: "Réalisation d'une vitrine touristique responsive structurée autour des formules phares, informations pratiques et accès direct par téléphone et WhatsApp.",
    },
    technicalHighlights: {
      en: [
        {
          title: "React, Tailwind CSS & Vercel deployment",
          detail: "Lightweight React front-end built with Tailwind CSS and served via Vercel's global edge network for snappy loading across international visitor regions.",
        },
        {
          title: "International traveler-friendly layout",
          detail: "Clear English-first copy, direct tour navigation (Home, Tours, Services, Contact, About Us), and high-contrast hero imagery.",
        },
        {
          title: "One-tap phone & WhatsApp reservation access",
          detail: "Header phone CTA paired with a persistent WhatsApp inquiry button so travelers can confirm availability without friction.",
        },
        {
          title: "Clean mobile responsiveness",
          detail: "Touch-ready layout adapting cleanly from small smartphone screens to desktop viewports.",
        },
      ],
      fr: [
        {
          title: "Stack React, Tailwind CSS & hébergement Vercel",
          detail: "Front-end React léger stylé avec Tailwind CSS et déployé sur le réseau edge Vercel pour un affichage rapide à l'international.",
        },
        {
          title: "Structure adaptée aux voyageurs internationaux",
          detail: "Contenu orienté clientèle internationale, navigation directe vers les circuits et visuel hero immersif.",
        },
        {
          title: "Réservation rapide par téléphone et WhatsApp",
          detail: "Numéro cliquable dans l'en-tête et accès WhatsApp visible en permanence pour faciliter la confirmation des créneaux.",
        },
        {
          title: "Ergonomie mobile soignée",
          detail: "Mise en page pensée pour les écrans tactiles afin de consulter les circuits confortablement en déplacement.",
        },
      ],
    },
    features: {
      en: [
        "Tour & excursion showcase",
        "Mobile traveler usability",
        "Direct phone & WhatsApp booking",
        "Fast edge deployment",
      ],
      fr: [
        "Présentation des circuits et formules",
        "Navigation fluide sur smartphone",
        "Réservation directe téléphone & WhatsApp",
        "Hébergement edge rapide",
      ],
    },
    deliverables: {
      en: [
        "Live React & Tailwind CSS website deployed on Vercel at atlasquad.com",
        "Structured tours, services, and about sections tailored for travelers",
        "Mobile-ready direct phone and WhatsApp booking triggers",
      ],
      fr: [
        "Site React & Tailwind CSS en ligne sur Vercel via atlasquad.com",
        "Présentation claire des circuits, activités et informations pratiques",
        "Boutons directs téléphone et WhatsApp testés sur mobile et ordinateur",
      ],
    },
    technologies: ["React", "Tailwind CSS", "Vercel"],
    highlights: {
      en: ["Tourism UX", "Direct Booking"],
      fr: ["UX Tourisme", "Réservation Directe"],
    },
    gallery: ["/projects/atlasquad.webp"],
    relatedServiceSlug: "responsive-web-design",
    relatedSlugs: ["nutritionniste-agadir", "eleva-design", "customcar"],
    isPlaceholderImage: false,
  },
  {
    slug: "eleva-design",
    name: "Eleva Design",
    featured: true,
    projectType: {
      en: "Next.js Editorial Website",
      fr: "Site Vitrine Éditorial Next.js",
    },
    role: {
      en: "Next.js TypeScript Development & Editorial UI",
      fr: "Développement Next.js TypeScript & Direction UI",
    },
    industry: {
      en: "Interior Architecture",
      fr: "Architecture Intérieure",
    },
    metaTitle: "Eleva Design — Architecture Case Study | Yassine B.",
    seoDescription:
      "Case study for Eleva Design: Next.js, TypeScript, and Tailwind CSS architectural showcase in Morocco with editorial typography, galleries, and quote flow.",
    image: "/projects/eleva-design.webp",
    url: "https://elevadesign.ma/",
    summary: {
      en: "Editorial showcase website for interior and exterior architecture studio Eleva Design in Casablanca and Morocco, featuring project galleries and quote requests.",
      fr: "Vitrine éditoriale pour le studio d'architecture intérieure et extérieure Eleva Design à Casablanca et au Maroc, avec galerie de projets et demande de devis.",
    },
    context: {
      en: "An interior and exterior architecture studio wins client trust through visual restraint, photography presentation, and clarity of execution. Eleva Design needed an editorial website capable of framing residential and commercial work cleanly while guiding prospects to a quote request.",
      fr: "Un studio d'architecture intérieure et extérieure convainc par la sobriété de sa mise en scène, la qualité visuelle de ses réalisations et la clarté de son accompagnement. Eleva Design avait besoin d'une vitrine éditoriale structurée autour de ses projets et de la demande de devis.",
    },
    needs: {
      en: [
        "Reflect a refined architectural and home decor aesthetic online",
        "Present residential and commercial realizations cleanly",
        "Guide prospective clients toward bespoke quote requests and WhatsApp contact",
      ],
      fr: [
        "Refléter une esthétique architecturale soignée en ligne",
        "Mettre en scène les projets et aménagements avec sobriété",
        "Orienter les prospects vers la demande de devis et WhatsApp",
      ],
    },
    solution: {
      en: "Built a refined architectural layout combining full-bleed project imagery, serif editorial typography, structured services, and a dedicated quote request path.",
      fr: "Création d'une mise en page éditoriale associant visuels plein écran, typographie raffinée, services structurés et parcours de demande de devis.",
    },
    technicalHighlights: {
      en: [
        {
          title: "Next.js, TypeScript & Tailwind CSS codebase",
          detail: "Type-safe Next.js front-end structured for clean component reuse across project showcases, service views, and quote intake.",
        },
        {
          title: "Editorial visual framing",
          detail: "Full-bleed architectural hero imagery paired with serif display typography and uncluttered spacing that lets project photography lead.",
        },
        {
          title: "Curated realizations & services architecture",
          detail: "Clear navigation separating Projects, Realizations, About, Services, and Quote Requests so visitors browse naturally.",
        },
        {
          title: "Direct quote & WhatsApp conversion flow",
          detail: "Dedicated quote entry point in the navigation complemented by quick WhatsApp access on mobile and desktop.",
        },
      ],
      fr: [
        {
          title: "Base technique Next.js, TypeScript & Tailwind CSS",
          detail: "Architecture typée et modulaire sous Next.js facilitant la cohérence entre galeries de projets, services et formulaires.",
        },
        {
          title: "Mise en scène éditoriale soignée",
          detail: "Visuels architecturaux plein écran associés à une typographie serif élégante mettant les réalisations au premier plan.",
        },
        {
          title: "Navigation structurée par parcours client",
          detail: "Rubriques claires (Projets, Nos Réalisations, À Propos, Services, Demande de Devis) facilitant la découverte de l'offre.",
        },
        {
          title: "Double canal demande de devis & WhatsApp",
          detail: "Accès direct à la demande de devis depuis le menu principal et bouton WhatsApp intégré pour les échanges rapides.",
        },
      ],
    },
    features: {
      en: [
        "Full-bleed architectural hero",
        "Curated portfolio & project gallery",
        "Dedicated quote request workflow",
        "Direct WhatsApp contact integration",
      ],
      fr: [
        "Hero architectural plein écran",
        "Galerie de réalisations structurée",
        "Parcours dédié à la demande de devis",
        "Intégration contact WhatsApp direct",
      ],
    },
    deliverables: {
      en: [
        "Live Next.js & TypeScript architectural site at elevadesign.ma",
        "Editorial hero, project galleries, structured services, and quote request page",
        "Responsive multi-device experience with direct WhatsApp contact option",
      ],
      fr: [
        "Site éditorial Next.js & TypeScript en ligne sur elevadesign.ma",
        "Hero plein écran, galeries de réalisations, services et page demande de devis",
        "Interface responsive multi-écrans avec accès WhatsApp direct",
      ],
    },
    technologies: ["Next.js", "TypeScript", "Tailwind CSS"],
    highlights: {
      en: ["Editorial Layout", "Interior Design"],
      fr: ["Direction Éditoriale", "Design d'Intérieur"],
    },
    gallery: ["/projects/eleva-design.webp"],
    relatedServiceSlug: "business-website-development",
    relatedSlugs: ["customcar", "nutritionniste-agadir", "gostostore"],
    isPlaceholderImage: false,
  },
  {
    slug: "dr-smile-dental-clinic",
    name: "Dr. Smile Dental Clinic",
    featured: true,
    projectType: {
      en: "Dental Clinic Website",
      fr: "Site web de clinique dentaire",
    },
    role: {
      en: "Web Design, UX Structure & Development",
      fr: "Design web, structure UX et développement",
    },
    industry: {
      en: "Healthcare & Dentistry",
      fr: "Santé et dentisterie",
    },
    metaTitle: "Dr. Smile Dental Clinic — Website Case Study | Yassine Benazzou",
    seoDescription:
      "Website case study for Dr. Smile Dental Clinic in Agadir, with organized dental services, clinic information, a photo gallery, and appointment contact paths.",
    image: "/projects/dr-smile-dental-clinic.webp",
    url: "https://dr-smiledentalclinic.com/",
    summary: {
      en: "Website for Dr. Smile Dental Clinic in Agadir, presenting its dental and smile-aesthetic services, clinic information, and appointment options.",
      fr: "Site web de Dr. Smile Dental Clinic à Agadir, présentant les soins dentaires et esthétiques, les informations de la clinique et les options de rendez-vous.",
    },
    context: {
      en: "Patients need to understand the clinic's care categories, find practical clinic information, and know how to request an appointment. The website brings these paths together with clinic imagery and patient-focused content.",
      fr: "Les patients doivent comprendre les catégories de soins, trouver les informations pratiques sur la clinique et savoir comment demander un rendez-vous. Le site rassemble ces parcours avec des visuels de la clinique et des contenus dédiés aux patients.",
    },
    needs: {
      en: [
        "Present dental and smile-aesthetic care categories clearly",
        "Help visitors find clinic information and location details",
        "Make appointment and contact options easy to reach",
      ],
      fr: [
        "Présenter clairement les soins dentaires et esthétiques du sourire",
        "Aider les visiteurs à trouver les informations et la localisation de la clinique",
        "Faciliter l'accès aux options de rendez-vous et de contact",
      ],
    },
    solution: {
      en: "A clinic website with organized service categories, an image-led clinic presentation, patient FAQs, and visible appointment and WhatsApp contact paths.",
      fr: "Un site de clinique avec des catégories de soins organisées, une présentation illustrée de la clinique, une FAQ patient et des accès visibles aux rendez-vous et à WhatsApp.",
    },
    technicalHighlights: {
      en: [
        {
          title: "Care-led service navigation",
          detail: "The site groups general and restorative dentistry, smile aesthetics, and facial aesthetic medicine for easier service discovery.",
        },
        {
          title: "Clinic presentation and gallery",
          detail: "Clinic information and real-space imagery help visitors understand the setting and available care.",
        },
        {
          title: "Appointment and contact paths",
          detail: "Appointment calls to action, contact information, and WhatsApp options support patient inquiries.",
        },
      ],
      fr: [
        {
          title: "Navigation organisée par soins",
          detail: "Le site regroupe la dentisterie générale et restauratrice, l'esthétique du sourire et la médecine esthétique du visage.",
        },
        {
          title: "Présentation et galerie de la clinique",
          detail: "Les informations et les visuels des espaces aident les visiteurs à découvrir la clinique et ses soins.",
        },
        {
          title: "Parcours rendez-vous et contact",
          detail: "Les appels à la prise de rendez-vous, les coordonnées et WhatsApp facilitent les demandes des patients.",
        },
      ],
    },
    features: {
      en: [
        "Dental and smile-aesthetic service categories",
        "Clinic information and photo gallery",
        "Patient FAQ and appointment prompts",
        "WhatsApp contact option",
      ],
      fr: [
        "Catégories de soins dentaires et d'esthétique du sourire",
        "Informations sur la clinique et galerie photo",
        "FAQ patient et accès aux rendez-vous",
        "Option de contact par WhatsApp",
      ],
    },
    deliverables: {
      en: [
        "Live dental clinic website at dr-smiledentalclinic.com",
        "Organized care pages and clinic information",
        "Patient-facing appointment, FAQ, and contact paths",
      ],
      fr: [
        "Site de clinique dentaire en ligne sur dr-smiledentalclinic.com",
        "Pages de soins organisées et informations sur la clinique",
        "Parcours patient avec rendez-vous, FAQ et contact",
      ],
    },
    technologies: [],
    highlights: {
      en: ["Dental Clinic", "Healthcare Website", "Agadir"],
      fr: ["Clinique dentaire", "Site santé", "Agadir"],
    },
    gallery: ["/projects/dr-smile-dental-clinic.webp"],
    relatedServiceSlug: "business-website-development",
    relatedSlugs: ["montblanc-dental-center", "nutritionniste-agadir", "dentalclinick"],
    isPlaceholderImage: false,
  },
  {
    slug: "dr-loubna-kfafi",
    name: "Dr. Loubna Kfafi",
    featured: true,
    projectType: {
      en: "Aesthetic Medicine Website",
      fr: "Site web de médecine esthétique",
    },
    role: {
      en: "Web Design, UX Structure & Development",
      fr: "Design web, structure UX et développement",
    },
    industry: {
      en: "Healthcare & Aesthetic Medicine",
      fr: "Santé et médecine esthétique",
    },
    metaTitle: "Dr. Loubna Kfafi — Aesthetic Medicine Website | Yassine Benazzou",
    seoDescription:
      "Website case study for Dr. Loubna Kfafi, presenting aesthetic medicine services, treatment categories, physician information, and appointment contact paths.",
    image: "/projects/dr-loubna-kfafi.webp",
    url: "https://drloubnakfafi.com/",
    summary: {
      en: "Website for Dr. Loubna Kfafi, organizing aesthetic medicine services and treatment information with appointment and contact options.",
      fr: "Site web de Dr. Loubna Kfafi, présentant les services de médecine esthétique et les informations sur les soins avec des accès au rendez-vous et au contact.",
    },
    context: {
      en: "Visitors need to understand the clinic's treatment categories, learn about the physician, and find a clear route to ask questions or request an appointment.",
      fr: "Les visiteurs doivent comprendre les catégories de soins, découvrir la praticienne et trouver un moyen clair de poser une question ou de demander un rendez-vous.",
    },
    needs: {
      en: [
        "Organize facial, hair, body, and intimate care information",
        "Introduce the physician and her approach",
        "Make appointment and contact options easy to find",
      ],
      fr: [
        "Organiser les informations sur les soins du visage, des cheveux, du corps et intimes",
        "Présenter la praticienne et son approche",
        "Faciliter l'accès aux rendez-vous et aux coordonnées",
      ],
    },
    solution: {
      en: "A healthcare website with distinct treatment categories, a physician profile, service details, and clear appointment and WhatsApp contact paths.",
      fr: "Un site santé avec des catégories de soins distinctes, une présentation de la praticienne, des détails sur les services et des accès clairs au rendez-vous et à WhatsApp.",
    },
    technicalHighlights: {
      en: [
        {
          title: "Treatment-category navigation",
          detail: "Facial, hair, body, and intimate care are separated into clear categories for easier browsing.",
        },
        {
          title: "Physician profile and approach",
          detail: "Dedicated content introduces Dr. Kfafi's professional background and the clinic's stated approach.",
        },
        {
          title: "Appointment and contact pathways",
          detail: "Appointment calls to action and contact options are surfaced throughout the visitor journey.",
        },
      ],
      fr: [
        {
          title: "Navigation par catégories de soins",
          detail: "Les soins du visage, des cheveux, du corps et les soins intimes sont organisés en catégories distinctes.",
        },
        {
          title: "Profil et approche de la praticienne",
          detail: "Des contenus dédiés présentent le parcours professionnel de Dr. Kfafi et l'approche annoncée par le cabinet.",
        },
        {
          title: "Parcours rendez-vous et contact",
          detail: "Les appels à la prise de rendez-vous et les options de contact sont visibles tout au long du parcours.",
        },
      ],
    },
    features: {
      en: [
        "Facial, hair, body, and intimate care categories",
        "Physician profile and clinic information",
        "Service details and editorial content",
        "Appointment and WhatsApp contact options",
      ],
      fr: [
        "Catégories de soins du visage, des cheveux, du corps et intimes",
        "Profil de la praticienne et informations sur le cabinet",
        "Détails des services et contenus éditoriaux",
        "Options de rendez-vous et de contact WhatsApp",
      ],
    },
    deliverables: {
      en: [
        "Live aesthetic medicine website at drloubnakfafi.com",
        "Organized service categories and treatment information",
        "Physician profile with appointment and contact paths",
      ],
      fr: [
        "Site de médecine esthétique en ligne sur drloubnakfafi.com",
        "Catégories de services et informations sur les soins organisées",
        "Profil de la praticienne avec accès au rendez-vous et au contact",
      ],
    },
    technologies: [],
    highlights: {
      en: ["Aesthetic Medicine", "Healthcare Website", "Appointment Journey"],
      fr: ["Médecine esthétique", "Site santé", "Parcours rendez-vous"],
    },
    gallery: ["/projects/dr-loubna-kfafi.webp"],
    relatedServiceSlug: "business-website-development",
    relatedSlugs: ["dr-smile-dental-clinic", "nutritionniste-agadir", "montblanc-dental-center"],
    isPlaceholderImage: false,
  },
];

// Preserved secondary entries so existing `/realisations/[slug]` routes continue to resolve
export const additionalProjects: Project[] = [
  {
    slug: "dentalclinick",
    name: "DentalClinick",
    featured: false,
    projectType: {
      en: "Studio Healthcare Concept",
      fr: "Concept Studio Santé",
    },
    role: {
      en: "Concept Architecture & WordPress SEO Blueprint",
      fr: "Architecture Concept & Structure WordPress SEO",
    },
    industry: {
      en: "Healthcare / Dental",
      fr: "Santé & Dentaire",
    },
    metaTitle: "DentalClinick — Studio Concept Study | Yassine Benazzou",
    seoDescription:
      "Studio concept case study for DentalClinick: structured WordPress clinic blueprint with treatment breakdowns, patient FAQ, and responsive booking layout.",
    image: "/projects/dentalclinick.svg",
    summary: {
      en: "Clean clinic concept structured to reassure patients, clarify dental care, and simplify appointment inquiries.",
      fr: "Concept pour cabinet dentaire conçu pour rassurer les patients, clarifier les soins et simplifier les rendez-vous.",
    },
    context: {
      en: "Created as an internal sector concept demonstrating how a dental practice website can organize treatments, hygiene reassurance, and appointment booking cleanly without cluttered medical jargon.",
      fr: "Conçu comme concept sectoriel interne pour illustrer comment un cabinet dentaire peut structurer ses soins, rassurer les patients et fluidifier la prise de rendez-vous sans surcharge visuelle.",
    },
    needs: {
      en: ["Clarify available treatments", "Build patient confidence", "Simplify contact flow"],
      fr: ["Clarifier les soins proposés", "Rassurer les visiteurs", "Simplifier la prise de rendez-vous"],
    },
    solution: {
      en: "Structured clinic overview with treatment sections, patient FAQ, and visible booking buttons.",
      fr: "Structure claire avec présentation du cabinet, soins, FAQ et boutons de contact accessibles.",
    },
    technicalHighlights: {
      en: [
        {
          title: "WordPress content-ready blueprint",
          detail: "Modular section layout conceived for clinic teams who want straightforward editing of care pages and hours.",
        },
        {
          title: "Technical SEO heading hierarchy",
          detail: "Logical page architecture organizing dental treatments, FAQs, and contact details for clean search indexation.",
        },
        {
          title: "Responsive appointment prompts",
          detail: "Accessible call-to-action placement calibrated for mobile visitors searching for urgent or routine appointments.",
        },
      ],
      fr: [
        {
          title: "Structure pensée pour WordPress",
          detail: "Découpage modulaire permettant à un cabinet de mettre à jour ses soins et horaires simplement.",
        },
        {
          title: "Hiérarchie SEO technique claire",
          detail: "Organisation sémantique des pages soins, FAQ patients et coordonnées pour faciliter l'indexation locale.",
        },
        {
          title: "Boutons de rendez-vous accessibles sur mobile",
          detail: "Appels à l'action visibles dès les premiers écrans pour simplifier la prise de contact depuis smartphone.",
        },
      ],
    },
    features: {
      en: ["Clinic overview", "Treatment breakdown", "Patient FAQ", "Responsive layout"],
      fr: ["Présentation cabinet", "Détail des soins", "FAQ patients", "Design responsive"],
    },
    deliverables: {
      en: [
        "Reference clinic wireframes & treatment section architecture (studio concept)",
        "Patient FAQ structure and mobile-first contact flow",
      ],
      fr: [
        "Architecture de référence et découpage des soins (concept studio)",
        "Structure FAQ patients et parcours de prise de rendez-vous mobile-first",
      ],
    },
    technologies: ["WordPress", "Technical SEO", "Responsive Design"],
    highlights: {
      en: ["Healthcare Concept"],
      fr: ["Concept Santé"],
    },
    gallery: ["/projects/dentalclinick.svg"],
    relatedServiceSlug: "business-website-development",
    relatedSlugs: ["nutritionniste-agadir", "decoazan"],
    isPlaceholderImage: true,
  },
  {
    slug: "decoazan",
    name: "DecoAzan",
    featured: false,
    projectType: {
      en: "Studio Showcase Concept",
      fr: "Concept Vitrine Studio",
    },
    role: {
      en: "Concept UI & Next.js Local SEO Blueprint",
      fr: "Direction UI & Structure Next.js SEO Local",
    },
    industry: {
      en: "Decoration & Craft",
      fr: "Décoration & Artisanat",
    },
    metaTitle: "DecoAzan — Craft Showcase Concept | Yassine Benazzou",
    seoDescription:
      "Studio concept case study for DecoAzan: Next.js and Tailwind CSS decor showcase blueprint highlighting collections, workshop story, and custom quote flow.",
    image: "/projects/decoazan.svg",
    summary: {
      en: "Showcase site concept for a decor and craft studio highlighting collections and direct custom quote requests.",
      fr: "Concept vitrine pour une marque de décoration mettant en valeur ses collections et la demande de devis.",
    },
    context: {
      en: "Built as an internal portfolio concept showing how an artisan decor brand can present handcrafted collections visually and route bespoke inquiries cleanly without running a heavy e-commerce backend.",
      fr: "Conçu comme concept vitrine interne pour illustrer comment une marque d'artisanat et de décoration peut valoriser ses pièces sur mesure et capter des demandes de devis sans boutique complexe.",
    },
    needs: {
      en: ["Present handcrafted pieces", "Communicate style clearly", "Capture custom quote briefs"],
      fr: ["Présenter les créations", "Valoriser l'identité visuelle", "Recevoir des demandes de devis"],
    },
    solution: {
      en: "Clean showcase with curated collections, workshop story, and straightforward contact paths.",
      fr: "Vitrine épurée avec galeries de créations, présentation de l'atelier et contact rapide.",
    },
    technicalHighlights: {
      en: [
        {
          title: "Next.js & Tailwind CSS gallery structure",
          detail: "Clean collection grid blueprint optimized for fast browsing of handcrafted pieces across mobile and desktop.",
        },
        {
          title: "Local SEO & craft storytelling layout",
          detail: "Dedicated workshop story and collection framing designed for organic discovery.",
        },
        {
          title: "Direct custom quote path",
          detail: "Streamlined brief entry for clients requesting made-to-measure dimensions or materials.",
        },
      ],
      fr: [
        {
          title: "Structure galerie Next.js & Tailwind CSS",
          detail: "Grille épurée pensée pour parcourir rapidement les collections sur mobile comme sur ordinateur.",
        },
        {
          title: "Mise en valeur atelier & SEO local",
          detail: "Section dédiée au savoir-faire et aux collections pour renforcer la crédibilité organique.",
        },
        {
          title: "Parcours demande de devis sur mesure",
          detail: "Formulaire ciblé pour les clients souhaitant commander des pièces ou dimensions personnalisées.",
        },
      ],
    },
    features: {
      en: ["Collection showcase", "Product highlights", "Quote form flow", "Mobile responsive"],
      fr: ["Catalogue visuel", "Focus collections", "Formulaire de devis", "Affichage mobile"],
    },
    deliverables: {
      en: [
        "Reference decor showcase layout and collection architecture (studio concept)",
        "Responsive craft storytelling and quote request blueprint",
      ],
      fr: [
        "Maquette vitrine décoration et architecture collections (concept studio)",
        "Parcours présentation atelier et demande de devis responsive",
      ],
    },
    technologies: ["Next.js", "Tailwind CSS", "Local SEO"],
    highlights: {
      en: ["Craft Showcase"],
      fr: ["Vitrine Artisanat"],
    },
    gallery: ["/projects/decoazan.svg"],
    relatedServiceSlug: "responsive-web-design",
    relatedSlugs: ["eleva-design", "dentalclinick"],
    isPlaceholderImage: true,
  },
];

additionalProjects.push(
  {
    slug: "zayna-pure",
    name: "Zayna Pure",
    featured: false,
    projectType: { en: "Beauty E-commerce Website", fr: "Boutique en ligne de beauté" },
    role: { en: "E-commerce Website Design & Development", fr: "Design et développement e-commerce" },
    industry: { en: "Organic Cosmetics & Beauty", fr: "Cosmétiques naturels et beauté" },
    metaTitle: "Zayna Pure — Beauty E-commerce Website | Yassine Benazzou",
    seoDescription: "A beauty e-commerce storefront for Zayna Pure, presenting natural cosmetics, hair and body care, product collections, and online shopping.",
    image: "/projects/zayna-pure-homepage.webp",
    url: "https://zaynapure.ma/",
    summary: {
      en: "Online store for Zayna Pure, bringing together natural beauty, hair, body, and therapeutic care products in a product-led shopping experience.",
      fr: "Boutique en ligne Zayna Pure réunissant des produits naturels de beauté, de soins capillaires, corporels et thérapeutiques dans un parcours d'achat centré sur les produits.",
    },
    context: {
      en: "The store needed to make a broad range of cosmetics and care products easy to browse, with clear collections, product listings, and direct purchase paths.",
      fr: "La boutique devait rendre un large choix de cosmétiques et de soins facile à parcourir, avec des collections claires, des fiches produits et un accès direct à l'achat.",
    },
    needs: {
      en: ["Present beauty and care collections clearly", "Help shoppers browse products and packs", "Provide a direct online purchase path"],
      fr: ["Présenter clairement les collections beauté et soins", "Faciliter la découverte des produits et des packs", "Proposer un parcours d'achat en ligne direct"],
    },
    solution: {
      en: "A product-focused storefront with collection navigation, featured packs, product listings, and clear shopping actions.",
      fr: "Une boutique centrée sur les produits, avec navigation par collections, packs mis en avant, listes de produits et actions d'achat visibles.",
    },
    technicalHighlights: {
      en: [
        { title: "Product and collection browsing", detail: "Dedicated collection and product areas help visitors explore beauty, therapeutic, body, and hair care ranges." },
        { title: "Featured product packs", detail: "Curated packs and product sections give shoppers quick routes to popular selections." },
        { title: "Direct shopping actions", detail: "Product listings surface pricing and purchase links to keep the path from discovery to shopping clear." },
      ],
      fr: [
        { title: "Navigation produits et collections", detail: "Des espaces dédiés aident les visiteurs à parcourir les gammes beauté, thérapeutiques, corps et cheveux." },
        { title: "Packs de produits mis en avant", detail: "Les packs et sélections facilitent l'accès aux assortiments proposés." },
        { title: "Accès direct aux achats", detail: "Les listes affichent les prix et les liens d'achat pour faciliter le passage de la découverte à la commande." },
      ],
    },
    features: {
      en: ["Beauty and care collections", "Product and pack listings", "Prices and purchase links", "French and Arabic product content"],
      fr: ["Collections beauté et soins", "Listes de produits et de packs", "Prix et liens d'achat", "Contenus produits en français et en arabe"],
    },
    deliverables: {
      en: ["Live e-commerce storefront at zaynapure.ma", "Organized product and collection browsing", "Featured packs and direct purchase paths"],
      fr: ["Boutique e-commerce en ligne sur zaynapure.ma", "Navigation structurée par produits et collections", "Packs mis en avant et accès direct à l'achat"],
    },
    technologies: [],
    highlights: { en: ["Beauty E-commerce", "Product Catalog", "Online Store"], fr: ["E-commerce beauté", "Catalogue produits", "Boutique en ligne"] },
    gallery: ["/projects/zayna-pure-homepage.webp"],
    relatedServiceSlug: "ecommerce",
    relatedSlugs: ["gostostore", "temghid"],
  },
  {
    slug: "temghid",
    name: "Temghid",
    featured: false,
    projectType: { en: "Furniture E-commerce Website", fr: "Boutique en ligne de mobilier" },
    role: { en: "E-commerce Website Design & Development", fr: "Design et développement e-commerce" },
    industry: { en: "Furniture & Interior Decoration", fr: "Mobilier et décoration intérieure" },
    metaTitle: "Temghid — Furniture E-commerce Website | Yassine Benazzou",
    seoDescription: "An online furniture and home decor storefront for Temghid, with curated collections, product offers, and delivery information for customers across Morocco.",
    image: "/projects/temghid-homepage.webp",
    url: "https://temghid.ma/",
    summary: {
      en: "Furniture and home decor storefront showcasing curated products, monthly offers, best sellers, and delivery information for customers across Morocco.",
      fr: "Boutique de mobilier et de décoration présentant des sélections, offres du mois, meilleures ventes et informations de livraison partout au Maroc.",
    },
    context: {
      en: "Temghid needed a storefront that could present a varied furniture catalog while helping shoppers understand ordering, payment, and nationwide delivery.",
      fr: "Temghid avait besoin d'une boutique pour présenter un catalogue varié de mobilier et expliquer simplement la commande, le paiement et la livraison dans tout le Maroc.",
    },
    needs: {
      en: ["Showcase furniture collections and featured products", "Make offers and best sellers easy to discover", "Explain ordering and delivery across Morocco"],
      fr: ["Mettre en valeur les collections et produits de mobilier", "Faciliter la découverte des offres et meilleures ventes", "Expliquer la commande et la livraison partout au Maroc"],
    },
    solution: {
      en: "A retail storefront combining curated product sections with clear navigation, shopping actions, and a step-by-step explanation of the order and delivery process.",
      fr: "Une boutique associant des sélections de produits, une navigation claire, des accès à l'achat et une présentation des étapes de commande et de livraison.",
    },
    technicalHighlights: {
      en: [
        { title: "Curated furniture catalog", detail: "Collection, monthly offer, and best-selling product sections help visitors browse the assortment." },
        { title: "Clear order and delivery steps", detail: "The site explains the advance payment, delivery timing, and remaining balance process." },
        { title: "Local store information", detail: "Casablanca showroom and contact details support shoppers who want to ask questions or visit in person." },
      ],
      fr: [
        { title: "Catalogue mobilier organisé", detail: "Les collections, offres du mois et meilleures ventes structurent la découverte du catalogue." },
        { title: "Étapes de commande et livraison", detail: "Le site explique l'acompte, les délais de livraison et le règlement du solde." },
        { title: "Informations du magasin", detail: "Le showroom de Casablanca et les coordonnées facilitent les demandes et les visites." },
      ],
    },
    features: {
      en: ["Furniture and decor product catalog", "Monthly offers and best sellers", "Order and delivery information", "Casablanca showroom and contact details"],
      fr: ["Catalogue mobilier et décoration", "Offres du mois et meilleures ventes", "Informations de commande et de livraison", "Coordonnées et showroom à Casablanca"],
    },
    deliverables: {
      en: ["Live furniture storefront at temghid.ma", "Curated product and promotion sections", "Customer-facing ordering, delivery, and showroom information"],
      fr: ["Boutique de mobilier en ligne sur temghid.ma", "Sections produits et promotions organisées", "Informations de commande, livraison et showroom pour les clients"],
    },
    technologies: [],
    highlights: { en: ["Furniture E-commerce", "Product Catalog", "Morocco-wide Delivery"], fr: ["E-commerce mobilier", "Catalogue produits", "Livraison au Maroc"] },
    gallery: ["/projects/temghid-homepage.webp"],
    relatedServiceSlug: "ecommerce",
    relatedSlugs: ["gostostore", "zayna-pure"],
  },
  {
    slug: "lux-time-cars",
    name: "Lux Time Cars",
    featured: false,
    projectType: { en: "Car Rental Website", fr: "Site de location de voitures" },
    role: { en: "Website Design & Development", fr: "Design et développement web" },
    industry: { en: "Car Rental & Mobility", fr: "Location de voitures et mobilité" },
    metaTitle: "Lux Time Cars — Car Rental Website | Yassine Benazzou",
    seoDescription: "Car rental website for Lux Time Cars in Casablanca, showcasing its fleet, rental services, booking options, and delivery across Morocco.",
    image: "/projects/luxtime-cars-homepage.webp",
    url: "https://luxtimecars.com/en",
    summary: {
      en: "Car rental website for Lux Time Cars, presenting its Casablanca fleet, rental services, and booking options with delivery available in several Moroccan cities.",
      fr: "Site de location de voitures Lux Time Cars, présentant sa flotte à Casablanca, ses services et les options de réservation avec livraison dans plusieurs villes du Maroc.",
    },
    context: {
      en: "Visitors need to compare available vehicles, understand rental terms, and arrange delivery or a booking quickly. The site brings the fleet, services, and contact options together in a clear rental journey.",
      fr: "Les visiteurs doivent comparer les véhicules, comprendre les conditions de location et organiser rapidement une livraison ou une réservation. Le site rassemble la flotte, les services et les moyens de contact dans un parcours clair.",
    },
    needs: {
      en: ["Present the rental fleet and services", "Make booking and phone contact easy to find", "Explain delivery options and rental information"],
      fr: ["Présenter la flotte et les services de location", "Faciliter l'accès à la réservation et au contact téléphonique", "Expliquer les options de livraison et les informations de location"],
    },
    solution: {
      en: "A car rental website with prominent booking actions, fleet discovery, service information, and location-focused content for customers in Casablanca and beyond.",
      fr: "Un site de location avec des accès visibles à la réservation, la découverte de la flotte, les informations de service et des contenus locaux pour Casablanca et d'autres villes.",
    },
    technicalHighlights: {
      en: [
        { title: "Fleet discovery", detail: "Vehicle listings and category navigation help visitors explore rental options." },
        { title: "Booking and contact access", detail: "Prominent booking actions and phone contact shorten the path to an inquiry." },
        { title: "Multi-city delivery information", detail: "The site highlights delivery options for Casablanca, Marrakech, Agadir, Rabat, and Tangier." },
      ],
      fr: [
        { title: "Découverte de la flotte", detail: "Les véhicules et catégories aident les visiteurs à parcourir les options de location." },
        { title: "Accès à la réservation et au contact", detail: "Les actions de réservation et le numéro de téléphone facilitent la demande." },
        { title: "Informations de livraison multi-villes", detail: "Le site présente les options de livraison à Casablanca, Marrakech, Agadir, Rabat et Tanger." },
      ],
    },
    features: {
      en: ["Vehicle fleet and rental services", "Booking and phone contact actions", "Multi-city delivery information", "English and French language options"],
      fr: ["Flotte de véhicules et services de location", "Accès à la réservation et au téléphone", "Informations de livraison dans plusieurs villes", "Options en anglais et en français"],
    },
    deliverables: {
      en: ["Live car rental website at luxtimecars.com", "Fleet and service discovery pages", "Booking, contact, and delivery information"],
      fr: ["Site de location en ligne sur luxtimecars.com", "Pages de découverte de la flotte et des services", "Informations de réservation, contact et livraison"],
    },
    technologies: [],
    highlights: { en: ["Car Rental", "Fleet Showcase", "Local Booking"], fr: ["Location de voitures", "Présentation de flotte", "Réservation locale"] },
    gallery: ["/projects/luxtime-cars-homepage.webp"],
    relatedServiceSlug: "business-website-development",
    relatedSlugs: ["atlasquad", "temghid"],
  },
);

export const projects: Project[] = [...featuredProjects, ...additionalProjects];

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}
