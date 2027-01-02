/**
 * Stock photos from Unsplash (free licence, commercial use allowed), chosen page by page.
 * `next.config.ts` serves each one from a readable address: /photos/<name>-<width>.jpg
 */
export type Photo = {
  /** File name seen by visitors and search engines. */
  name: string;
  /** Unsplash image id. */
  id: string;
  author: string;
  alt: { fr: string; en?: string };
  caption?: { fr: string; en?: string };
};

export const photoWidths = [640, 1080, 1600] as const;

/** Main photo of a page, by path. */
export const pagePhotos: Record<string, Photo> = {
  "/blog/creation-site-web-cabinet-dentaire-maroc": { name: "site-web-cabinet-dentaire-maroc", id: "photo-1629909613654-28e377c37b09", author: "Benyamin Bohlouli", alt: { fr: "Salle de soins lumineuse d'un cabinet dentaire moderne" } },
  "/blog/creation-site-web-expert-comptable": { name: "site-web-expert-comptable", id: "photo-1626266061368-46a8f578ddd6", author: "Towfiqu barbhuiya", alt: { fr: "Un comptable calcule à son bureau" } },
  "/blog/creation-site-internet-avocat": { name: "site-internet-cabinet-avocat", id: "photo-1479142506502-19b3a3b7ff33", author: "Clarisse Meyer", alt: { fr: "Bibliothèque en bois avec des livres reliés anciens" } },
  "/blog/creation-site-internet-artisan": { name: "site-internet-artisan-menuisier", id: "photo-1779031242515-205111711b23", author: "Minh Đức", alt: { fr: "Un menuisier rabote une planche dans son atelier" } },
  "/blog/creation-site-web-magasin-meubles-decoration": { name: "site-web-magasin-meubles-decoration", id: "photo-1631679706909-1844bbd07221", author: "Spacejoy", alt: { fr: "Salon clair avec canapé, table basse et miroirs décoratifs" } },
  "/blog/creation-site-web-location-voiture-maroc": { name: "site-web-location-voiture-maroc", id: "photo-1662577629898-484e7eb1d0d2", author: "Matthias Münning", alt: { fr: "Une main tient une clé devant une voiture blanche" } },
  "/blog/creation-site-web-agence-excursions-maroc": { name: "site-web-agence-excursion-quad-maroc", id: "photo-1701257868711-e9bbfb8b22fc", author: "Artem Zasypalov", alt: { fr: "Deux quads sur une piste de terre rouge au Maroc" } },
  "/blog/creation-site-web-hotel": { name: "site-web-hotel-riad-maroc", id: "photo-1540396515873-dd778f7679e7", author: "Lindsey LaMont", alt: { fr: "Patio fleuri d'un riad à Chefchaouen, avec une table en mosaïque" } },
  "/blog/creer-boutique-en-ligne-maroc-shopify-woocommerce": { name: "creer-boutique-en-ligne-maroc", id: "photo-1770013413878-2530e2c3d82b", author: "Rifki Kurniawan", alt: { fr: "Une commerçante prépare un colis et vérifie la commande sur son téléphone" } },
  "/blog/prix-site-internet-france": { name: "prix-site-internet-devis", id: "photo-1454165804606-c3d57bc86b40", author: "Scott Graham", alt: { fr: "Deux personnes préparent un projet sur papier à côté de leurs ordinateurs" } },
  "/blog/combien-coute-creation-site-web-maroc": { name: "prix-creation-site-web-maroc", id: "photo-1709880945165-d2208c6ad2ec", author: "Jakub Żerdzicki", alt: { fr: "Calculatrice posée sur des graphiques, à côté d'un ordinateur" } },
  "/blog/site-vitrine-ou-site-ecommerce-maroc": { name: "site-vitrine-ou-boutique-en-ligne", id: "photo-1595246135406-803418233494", author: "Mildlee", alt: { fr: "Deux boîtes en carton prêtes pour l'expédition" } },
  "/blog/pourquoi-choisir-nextjs-site-web-entreprise-rapide-seo": { name: "developpement-site-web-nextjs", id: "photo-1498050108023-c5249f4df085", author: "Christopher Gower", alt: { fr: "Ordinateur portable affichant du code sur un bureau blanc" } },
  "/blog/comment-choisir-developpeur-web-freelance": { name: "choisir-developpeur-web-freelance", id: "photo-1565728744382-61accd4aa148", author: "Maranda Vandergriff", alt: { fr: "Deux personnes travaillent ensemble autour d'une table de café" } },
  "/blog/freelance-ou-agence-web-maroc": { name: "freelance-ou-agence-web", id: "photo-1727857934741-93f20b9ffe71", author: "Work With Island", alt: { fr: "Équipe au travail dans un bureau ouvert" } },
  "/blog/prix-publicite-facebook-instagram-maroc": { name: "publicite-instagram-telephone", id: "photo-1562147458-0c12e8d29f50", author: "Gabrielle Henderson", alt: { fr: "Une personne fait défiler des photos de plats sur son téléphone" } },

  "/creation-site-web-casablanca": { name: "creation-site-web-casablanca", id: "photo-1642952568203-7c39131d0bf6", author: "Eka Maitri Viryani", alt: { fr: "La mosquée Hassan II à Casablanca, vue depuis la mer" }, caption: { fr: "Casablanca, mosquée Hassan II" } },
  "/creation-site-web-rabat": { name: "creation-site-web-rabat", id: "photo-1591606968395-e9561e379def", author: "Yous Gil", alt: { fr: "L'esplanade de la tour Hassan à Rabat" }, caption: { fr: "Rabat, tour Hassan" } },
  "/creation-site-web-marrakech": { name: "creation-site-web-marrakech", id: "photo-1597212618440-806262de4f6b", author: "Paul Macallan", alt: { fr: "Le minaret de la Koutoubia à Marrakech devant l'Atlas enneigé" }, caption: { fr: "Marrakech, la Koutoubia et l'Atlas" } },
  "/creation-site-web-tanger": { name: "creation-site-web-tanger", id: "photo-1763084809612-41c2a9ac5790", author: "Alexandro Fernandez", alt: { fr: "Maisons blanches et remparts de Tanger" }, caption: { fr: "Tanger, maisons et remparts" } },
  "/creation-site-web-agadir": { name: "creation-site-web-agadir", id: "photo-1630172006681-a0b1d335c9e3", author: "Hamza Yasri", alt: { fr: "Bateaux à quai à la marina d'Agadir" }, caption: { fr: "Agadir, la marina" } },
  "/creation-site-web-el-jadida": { name: "creation-site-web-el-jadida", id: "photo-1652336019253-249003bf441f", author: "Ayoub Ouazizi", alt: { fr: "Le théâtre Mohamed Afifi à El Jadida, entouré de palmiers" }, caption: { fr: "El Jadida, théâtre Mohamed Afifi" } },
  "/creation-site-web-maroc": { name: "creation-site-web-commerce-maroc", id: "photo-1771148885940-238e38309837", author: "Quentin Touvard", alt: { fr: "Boutique d'épices marocaine avec des boîtes rouges en façade" } },
  "/creation-site-web-france": { name: "developpeur-web-freelance-france", id: "photo-1655962871684-edeea5193f1c", author: "Livia Miron", alt: { fr: "Tours de bureaux à La Défense, près de Paris" }, caption: { fr: "La Défense, près de Paris" } },

  "/referencement-seo-maroc": { name: "referencement-seo-maroc-statistiques", id: "photo-1560472354-b33ff0c44a43", author: "Stephen Phillips", alt: { fr: "Tableau de suivi SEO avec les impressions, le taux de clic et la position" } },
  "/referencement-seo-casablanca": { name: "referencement-seo-casablanca", id: "photo-1758100407916-724c0197a532", author: "Oussama Rahib", alt: { fr: "La mosquée Hassan II à Casablanca au coucher du soleil" }, caption: { fr: "Casablanca au coucher du soleil" } },
  "/referencement-seo-marrakech": { name: "referencement-seo-marrakech", id: "photo-1587974928442-77dc3e0dba72", author: "Calin Stan", alt: { fr: "La place Jemaa el-Fna à Marrakech en fin de journée" }, caption: { fr: "Marrakech, place Jemaa el-Fna" } },

  "/services/business-website-development": { name: "creation-site-vitrine-maquette", id: "photo-1680016661694-1cd3faf31c3a", author: "Amper", alt: { fr: "Maquette de site web affichée sur un ordinateur portable", en: "Website wireframe shown on a laptop" } },
  "/services/ecommerce": { name: "boutique-en-ligne-preparation-colis", id: "photo-1595246135406-803418233494", author: "Mildlee", alt: { fr: "Deux boîtes en carton prêtes pour l'expédition", en: "Two cardboard boxes ready to ship" } },
  "/services/landing-page": { name: "landing-page-croquis", id: "photo-1573867639040-6dd25fa5f597", author: "Hal Gatewood", alt: { fr: "Croquis de pages web dessinés à la main", en: "Hand-drawn web page sketches" } },
  "/services/website-redesign": { name: "refonte-site-web-croquis", id: "photo-1522542550221-31fd19575a2d", author: "Hal Gatewood", alt: { fr: "Structure d'un site dessinée et colorée à l'aquarelle", en: "Website layout sketched and coloured with watercolour" } },
  "/services/responsive-web-design": { name: "site-web-adapte-mobile", id: "photo-1551650975-87deedd944c3", author: "Balázs Kétyi", alt: { fr: "Une main tient un téléphone affichant une application", en: "A hand holding a phone showing an app" } },
  "/services/maintenance-seo": { name: "maintenance-site-web-statistiques", id: "photo-1460925895917-afdab827c52f", author: "Carlos Muza", alt: { fr: "Statistiques de visites affichées sur un ordinateur portable", en: "Visitor statistics on a laptop" } },
  "/services/publicite-facebook-instagram": { name: "publicite-facebook-instagram-maroc", id: "photo-1784729554026-29b8857f85c7", author: "Swello", alt: { fr: "Téléphone affichant un dossier d'applications de réseaux sociaux", en: "Phone showing a folder of social media apps" } },
};

export type ProjectShot = { src: string; alt: string; caption: string; href: string };

/** Real project screenshots shown inside the guides they support. */
export const articleShots: Record<string, ProjectShot> = {
  "creation-site-web-cabinet-dentaire-maroc": { src: "/projects/montblanc-dental-center-homepage.webp", alt: "Page d'accueil du site Montblanc Dental Center", caption: "Montblanc Dental Center, Marrakech : un site que j'ai réalisé", href: "/realisations/montblanc-dental-center" },
  "creation-site-web-magasin-meubles-decoration": { src: "/projects/temghid-homepage.webp", alt: "Page d'accueil de la boutique Temghid", caption: "Temghid, boutique de mobilier : un site que j'ai réalisé", href: "/realisations/temghid" },
  "creation-site-web-location-voiture-maroc": { src: "/projects/luxtime-cars-homepage.webp", alt: "Page d'accueil du site Lux Time Cars", caption: "Lux Time Cars, Casablanca : un site que j'ai réalisé", href: "/realisations/lux-time-cars" },
  "creation-site-web-agence-excursions-maroc": { src: "/projects/atlasquad.webp", alt: "Page d'accueil du site AtlasQuad", caption: "AtlasQuad, Marrakech : un site que j'ai réalisé", href: "/realisations/atlasquad" },
  "creer-boutique-en-ligne-maroc-shopify-woocommerce": { src: "/projects/gostostore.webp", alt: "Page d'accueil de la boutique Gosto Store", caption: "Gosto Store, boutique en ligne : un site que j'ai réalisé", href: "/realisations/gostostore" },
  "creation-site-internet-artisan": { src: "/projects/customcar.webp", alt: "Page d'accueil du site Customcar", caption: "Customcar, préparation automobile : un site que j'ai réalisé", href: "/realisations/customcar" },
  "prix-site-internet-france": { src: "/projects/eleva-design.webp", alt: "Page d'accueil du site Eleva Design", caption: "Eleva Design, architecture intérieure : un site que j'ai réalisé", href: "/realisations/eleva-design" },
  "combien-coute-creation-site-web-maroc": { src: "/projects/nutritionniste-agadir.webp", alt: "Page d'accueil du site Nutritionniste Agadir", caption: "Nutritionniste Agadir : un site que j'ai réalisé", href: "/realisations/nutritionniste-agadir" },
};
