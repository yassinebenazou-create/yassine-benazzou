import Script from "next/script";
import { Footer } from "@/components/footer";
import { JsonLd } from "@/components/json-ld";
import { LanguageProvider, type Language } from "@/components/language-provider";
import { Navbar } from "@/components/navbar";
import { organizationJsonLd } from "@/lib/seo";

export function SiteShell({
  children,
  language,
}: {
  children: React.ReactNode;
  language: Language;
}) {
  return (
    <body className="min-h-full bg-[#ffffff] text-slate-900">
      <noscript>
        <iframe
          src="https://www.googletagmanager.com/ns.html?id=GTM-P4M5HVH3"
          height="0"
          width="0"
          style={{ display: "none", visibility: "hidden" }}
          title="Google Tag Manager"
        />
      </noscript>
      <LanguageProvider initialLanguage={language}>
        <JsonLd data={organizationJsonLd()} />
        <Navbar />
        <main>{children}</main>
        <Footer />
      </LanguageProvider>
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
