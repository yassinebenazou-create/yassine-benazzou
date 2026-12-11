import Link from "next/link";
import Script from "next/script";
import { ArabicLanguageSwitcher } from "@/components/arabic-language-switcher";
import { JsonLd } from "@/components/json-ld";
import { BrandLogo } from "@/components/brand-logo";
import { siteConfig, whatsappUrl } from "@/config/site";
import { services } from "@/data/services";
import { organizationJsonLd } from "@/lib/seo";

function ArabicNavigation() {
  const links = [
    { href: "/ar/a-propos", label: "نبذة عني" },
    { href: "/ar/services", label: "الخدمات" },
    { href: "/ar/realisations", label: "الأعمال" },
    { href: "/ar/process", label: "طريقة العمل" },
    { href: "/ar/blog", label: "المقالات" },
  ];

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-slate-200 bg-white/95 shadow-sm backdrop-blur">
      <nav aria-label="التنقل الرئيسي" className="mx-auto max-w-7xl px-4 py-2 sm:px-6 lg:px-8 lg:py-0">
        <div className="hidden h-20 items-center justify-between gap-4 lg:flex">
          <Link href="/ar/" aria-label="ياسين بنعزو - الصفحة الرئيسية">
            <BrandLogo />
          </Link>
          <div className="flex items-center gap-1">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="whitespace-nowrap rounded-full px-3 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-100 hover:text-sky-700"
              >
                {link.label}
              </Link>
            ))}
          </div>
          <div className="flex items-center gap-2">
            <ArabicLanguageSwitcher />
            <Link
              href="/ar/devis"
              className="whitespace-nowrap rounded-full bg-sky-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-sky-700"
            >
              قدّر ميزانيتك
            </Link>
          </div>
        </div>
        <div className="flex flex-col gap-2 lg:hidden">
          <div className="flex items-center justify-between gap-2">
            <Link href="/ar/" aria-label="ياسين بنعزو - الصفحة الرئيسية">
              <BrandLogo />
            </Link>
            <div className="flex items-center gap-2">
              <ArabicLanguageSwitcher />
              <Link
                href="/ar/devis"
                className="whitespace-nowrap rounded-full bg-sky-600 px-3 py-2.5 text-xs font-semibold text-white transition hover:bg-sky-700 sm:px-4 sm:text-sm"
              >
                قدّر الميزانية
              </Link>
            </div>
          </div>
          <div className="flex items-center gap-1 overflow-x-auto whitespace-nowrap pb-1">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="shrink-0 rounded-full px-3 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-100 hover:text-sky-700"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </nav>
    </header>
  );
}

function ArabicFooter() {
  return (
    <footer className="border-t-4 border-sky-900 bg-sky-600 text-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-3 lg:px-8">
        <div>
          <Link href="/ar/">
            <BrandLogo inverse />
          </Link>
          <p className="mt-6 max-w-lg leading-8 text-white/95">
            مطور ويب مستقل في الجديدة بالمغرب. أعمل على مواقع عملية للشركات في المغرب وفرنسا وعن بُعد.
          </p>
        </div>
        <nav aria-label="روابط الموقع">
          <h2 className="mb-4 text-lg font-bold">روابط الموقع</h2>
          <ul className="space-y-2.5">
            <li><Link className="footer-link" href="/ar/">الرئيسية</Link></li>
            <li><Link className="footer-link" href="/ar/a-propos">نبذة عني</Link></li>
            <li><Link className="footer-link" href="/ar/realisations">الأعمال</Link></li>
            <li><Link className="footer-link" href="/ar/blog">المقالات</Link></li>
            <li><Link className="footer-link" href="/ar/contact">التواصل</Link></li>
          </ul>
        </nav>
        <nav aria-label="الخدمات">
          <h2 className="mb-4 text-lg font-bold">الخدمات</h2>
          <ul className="space-y-2.5">
            {services.map((service) => (
              <li key={service.slug}>
                <Link className="footer-link" href={`/ar/services/${service.slug}`}>
                  {service.slug === "ecommerce"
                    ? "إنشاء متجر إلكتروني"
                    : service.slug === "maintenance-seo"
                      ? "صيانة المواقع وSEO"
                      : service.slug === "landing-page"
                        ? "صفحات الحملات"
                        : service.slug === "website-redesign"
                          ? "إعادة تصميم المواقع"
                          : service.slug === "responsive-web-design"
                            ? "تصميم متجاوب"
                            : "إنشاء موقع للشركات"}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="md:col-span-3">
          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/40 pt-5">
            <p className="text-sm">© {new Date().getFullYear()} {siteConfig.fullBrand} · جميع الحقوق محفوظة.</p>
            <a
              href={whatsappUrl("مرحباً ياسين، أود مناقشة مشروع موقع إلكتروني.")}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-sky-700 transition hover:bg-sky-50"
            >
              تواصل عبر واتساب
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

export function ArabicSiteShell({ children }: { children: React.ReactNode }) {
  return (
    <body className="min-h-full bg-white text-slate-900">
      <noscript>
        <iframe
          src="https://www.googletagmanager.com/ns.html?id=GTM-P4M5HVH3"
          height="0"
          width="0"
          style={{ display: "none", visibility: "hidden" }}
          title="Google Tag Manager"
        />
      </noscript>
      <JsonLd data={organizationJsonLd("ar")} />
      <ArabicNavigation />
      <main className="min-h-screen pt-32 lg:pt-20">{children}</main>
      <ArabicFooter />
      <Script
        id="google-tag-manager"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!=='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','GTM-P4M5HVH3');`,
        }}
      />
      <Script
        id="plerdy-tracking"
        data-plerdy_code="1"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: `(function(w,d){
  if(w.__plerdyCode)return;
  w.__plerdyCode=1;
  w._protocol=w.location.protocol==="https:"?"https://":"http://";
  w._site_hash_code="1205a6d60944d35422c5a1906a6276ec";
  w._suid=84228;
  var s=d.createElement("script");
  s.async=true;
  s.referrerPolicy="strict-origin-when-cross-origin";
  s.src="https://a.plerdy.com/public/js/click/main.js?v="+Math.random();
  d.head.appendChild(s);
})(window,document);`,
        }}
      />
    </body>
  );
}
