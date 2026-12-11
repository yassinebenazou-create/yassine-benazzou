import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { createServer } from "node:net";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const nextBin = path.join(root, "node_modules", "next", "dist", "bin", "next");
const canonicalHost = "https://yassinebenazzou.com";

async function findAvailablePort() {
  const server = createServer();
  await new Promise((resolve, reject) => {
    server.once("error", reject);
    server.listen(0, "127.0.0.1", resolve);
  });
  const { port } = server.address();
  await new Promise((resolve, reject) => {
    server.close((error) => (error ? reject(error) : resolve()));
  });
  return port;
}

function getAttribute(tag, name) {
  return tag.match(new RegExp(`\\b${name}="([^"]*)"`, "i"))?.[1];
}

async function main() {
  const port = await findAvailablePort();
  const baseUrl = `http://127.0.0.1:${port}`;
  const server = spawn(
    process.execPath,
    [nextBin, "start", "--hostname", "127.0.0.1", "--port", String(port)],
    {
      cwd: root,
      env: { ...process.env, PORT: String(port) },
      stdio: ["ignore", "pipe", "pipe"],
    },
  );
  let serverOutput = "";
  server.stdout.setEncoding("utf8").on("data", (chunk) => (serverOutput += chunk));
  server.stderr.setEncoding("utf8").on("data", (chunk) => (serverOutput += chunk));

  try {
    let ready = false;
    for (let attempt = 0; attempt < 40; attempt += 1) {
      if (server.exitCode !== null) {
        throw new Error(`Next.js server exited early:\n${serverOutput}`);
      }

      try {
        const response = await fetch(`${baseUrl}/sitemap.xml`);
        if (response.ok) {
          ready = true;
          break;
        }
      } catch {
        await new Promise((resolve) => setTimeout(resolve, 500));
      }
    }
    assert(ready, `Next.js server did not become ready:\n${serverOutput}`);

    const sitemapResponse = await fetch(`${baseUrl}/sitemap.xml`);
    const sitemap = await sitemapResponse.text();
    assert.equal(sitemapResponse.status, 200, "sitemap should return 200");
    assert.match(sitemap, /<urlset\b[^>]*xmlns:xhtml=/, "sitemap should declare xhtml namespace");
    assert.match(sitemap, /<\/urlset>\s*$/, "sitemap should close its urlset");
    assert.doesNotMatch(sitemap, /vercel\.app/i, "sitemap must use the canonical host");

    const robotsResponse = await fetch(`${baseUrl}/robots.txt`);
    const robots = await robotsResponse.text();
    assert.equal(robotsResponse.status, 200, "robots.txt should return 200");
    assert.match(robots, /Sitemap:\s*https:\/\/yassinebenazzou\.com\/sitemap\.xml/i);

    const sitemapEntries = [...sitemap.matchAll(/<url>([\s\S]*?)<\/url>/g)].map(
      ([, entry]) => entry,
    );
    const urls = sitemapEntries
      .map((entry) => entry.match(/<loc>(.*?)<\/loc>/)?.[1])
      .filter(Boolean);
    assert.ok(urls.length > 0, "sitemap should contain URLs");
    assert.equal(new Set(urls).size, urls.length, "sitemap URLs should be unique");

    const pages = new Map();
    const titles = new Set();
    const descriptions = new Set();
    const internalPaths = new Set();

    for (const url of urls) {
      assert.ok(url.startsWith(canonicalHost), `noncanonical sitemap URL: ${url}`);
      const { pathname } = new URL(url);
      const response = await fetch(`${baseUrl}${pathname}`);
      const html = await response.text();
      assert.equal(response.status, 200, `${pathname} should return 200`);

      const language = getAttribute(html.match(/<html\b[^>]*>/i)?.[0] ?? "", "lang");
      const expectedLanguage = pathname === "/fr" || pathname.startsWith("/fr/")
        ? "fr"
        : pathname === "/ar" || pathname.startsWith("/ar/")
          ? "ar"
          : "en";
      assert.equal(language, expectedLanguage, `${pathname} should render in ${expectedLanguage}`);
      if (expectedLanguage === "ar") {
        assert.equal(
          getAttribute(html.match(/<html\b[^>]*>/i)?.[0] ?? "", "dir"),
          "rtl",
          `${pathname} should render right-to-left`,
        );
      }

      const title = html.match(/<title>([\s\S]*?)<\/title>/i)?.[1]?.trim();
      const metaTags = [...html.matchAll(/<meta\b[^>]*>/gi)].map(([tag]) => tag);
      const description = metaTags
        .find((tag) => getAttribute(tag, "name") === "description")
        ?.match(/\bcontent="([^"]*)"/i)?.[1];
      const metaContent = (property) =>
        metaTags
          .find((tag) => getAttribute(tag, "property") === property)
          ?.match(/\bcontent="([^"]*)"/i)?.[1];
      const canonicalTag = [...html.matchAll(/<link\b[^>]*>/gi)]
        .map(([tag]) => tag)
        .find((tag) => getAttribute(tag, "rel") === "canonical");
      const canonical = canonicalTag && getAttribute(canonicalTag, "href");
      const openGraphTitle = metaContent("og:title");
      const openGraphDescription = metaContent("og:description");
      const openGraphUrl = metaContent("og:url");
      const openGraphLocale = metaContent("og:locale");
      const openGraphImage = metaContent("og:image");

      assert.ok(title, `${pathname} should have a title`);
      assert.ok(description, `${pathname} should have a description`);
      assert.ok(openGraphTitle, `${pathname} should have an Open Graph title`);
      assert.equal(openGraphDescription, description, `${pathname} Open Graph description should match`);
      assert.equal(openGraphUrl, canonical, `${pathname} Open Graph URL should match canonical`);
      assert.match(
        openGraphLocale ?? "",
        expectedLanguage === "fr" ? /^fr_(FR|MA)$/ : expectedLanguage === "ar" ? /^ar_MA$/ : /^en_US$/,
        `${pathname} Open Graph locale should match its language`,
      );
      assert.ok(openGraphImage?.startsWith(canonicalHost), `${pathname} Open Graph image should use custom domain`);
      assert.equal(canonical, url, `${pathname} should self-canonicalize`);
      assert.ok(canonical.startsWith(canonicalHost), `${pathname} canonical should use custom domain`);
      assert.doesNotMatch(html, /<meta\b[^>]*name="robots"[^>]*content="[^"]*noindex/i);
      assert.doesNotMatch(html, /http:\/\/localhost:3000/i, `${pathname} must not expose localhost URLs`);

      const localizedTitle = `${language}:${title}`;
      const localizedDescription = `${language}:${description}`;
      assert.ok(!titles.has(localizedTitle), `duplicate title on ${pathname}`);
      assert.ok(!descriptions.has(localizedDescription), `duplicate description on ${pathname}`);
      titles.add(localizedTitle);
      descriptions.add(localizedDescription);

      const alternateTags = [...html.matchAll(/<link\b[^>]*rel="alternate"[^>]*>/gi)].map(
        ([tag]) => tag,
      );
      const alternates = Object.fromEntries(
        alternateTags
          .map((tag) => [getAttribute(tag, "hrefLang"), getAttribute(tag, "href")])
          .filter(([code, href]) => code && href),
      );
      assert.ok(
        Object.keys(alternates).every((code) => ["en", "fr", "ar", "x-default"].includes(code)),
        `${pathname} must not advertise unsupported languages`,
      );

      const sitemapEntry = sitemapEntries.find((entry) => entry.includes(`<loc>${url}</loc>`));
      const sitemapAlternates = Object.fromEntries(
        [...sitemapEntry.matchAll(/<xhtml:link\b[^>]*hreflang="([^"]+)"[^>]*href="([^"]+)"/gi)]
          .map(([, code, href]) => [code, href]),
      );

      if (Object.keys(alternates).length > 0) {
        const localeKey = expectedLanguage;
        assert.ok(alternates[localeKey], `${pathname} hreflang should include its own language`);
        assert.ok(alternates["x-default"], `${pathname} hreflang set should include x-default`);
        for (const code of Object.keys(alternates)) {
          assert.ok(urls.includes(alternates[code]), `${pathname} has missing ${code} alternate`);
          assert.equal(sitemapAlternates[code], alternates[code], `${pathname} sitemap ${code} alternate should match HTML`);
        }
      } else {
        assert.equal(alternateTags.length, 0, `${pathname} should not advertise untranslated alternates`);
        assert.equal(Object.keys(sitemapAlternates).length, 0, `${pathname} sitemap should omit untranslated alternates`);
      }

      const anchors = [...html.matchAll(/<a\b[^>]*>/gi)].map(([tag]) => tag);
      for (const anchor of anchors) {
        const href = getAttribute(anchor, "href")?.replaceAll("&amp;", "&");
        if (!href) continue;

        const target = new URL(href, baseUrl);
        if (
          target.origin === baseUrl &&
          !target.pathname.startsWith("/_next/") &&
          !target.pathname.startsWith("/api/") &&
          !/\.[a-z0-9]+$/i.test(target.pathname)
        ) {
          internalPaths.add(target.pathname);
        }
      }

      pages.set(pathname, { html, title, description, alternates, canonical, language });
    }

    for (const [pathname, page] of pages) {
      for (const [language, alternateUrl] of Object.entries(page.alternates)) {
        if (language === "x-default") continue;
        const alternatePath = new URL(alternateUrl).pathname;
        const alternatePage = pages.get(alternatePath);
        assert.ok(alternatePage, `${pathname} ${language} alternate should be present in sitemap`);
        assert.equal(
          alternatePage.alternates[page.language],
          page.canonical,
          `${pathname} ${language} hreflang should link back`,
        );
      }
    }

    for (const [pathname, page] of pages) {
      if (pathname.startsWith("/ar/services/")) {
        assert.match(page.html, /"@type":"Service"/, `${pathname} should contain localized Service JSON-LD`);
        assert.match(page.html, /"inLanguage":"ar"/, `${pathname} Service JSON-LD should declare Arabic`);
      }
      if (pathname.startsWith("/ar/realisations/")) {
        assert.match(page.html, /"@type":"CreativeWork"/, `${pathname} should contain case-study JSON-LD`);
      }
      if (pathname.startsWith("/ar/blog/")) {
        assert.match(page.html, /"@type":"BlogPosting"/, `${pathname} should contain BlogPosting JSON-LD`);
        assert.match(page.html, /"inLanguage":"ar"/, `${pathname} BlogPosting JSON-LD should declare Arabic`);
      }
    }
    assert.match(
      pages.get("/ar/devis")?.html ?? "",
      /"@type":"FAQPage"/,
      "Arabic estimator should include visible FAQ content and FAQPage JSON-LD",
    );

    for (const path of internalPaths) {
      const response = await fetch(`${baseUrl}${path}`);
      assert.equal(response.status, 200, `internal link ${path} should resolve`);
    }

    for (const path of ["/fr/a-propos", "/fr/tarifs", "/fr/does-not-exist", "/ar/does-not-exist"]) {
      const response = await fetch(`${baseUrl}${path}`);
      assert.equal(response.status, 404, `${path} should return 404`);
    }

    const legacyBlogResponse = await fetch(`${baseUrl}/blog`, { redirect: "manual" });
    assert.equal(legacyBlogResponse.status, 301, "legacy French blog URL should redirect permanently");
    assert.match(legacyBlogResponse.headers.get("location") ?? "", /\/fr\/blog$/);

    const englishService = pages.get("/services/business-website-development")?.html ?? "";
    const frenchService = pages.get("/fr/services/business-website-development")?.html ?? "";
    assert.match(englishService, /href="\/fr\/services\/business-website-development"/);
    assert.match(frenchService, /href="\/services\/business-website-development"/);
    assert.match(pages.get("/ar/services/business-website-development")?.html ?? "", /href="\/services\/business-website-development"/);
    assert.match(pages.get("/ar/services/business-website-development")?.html ?? "", /href="\/fr\/services\/business-website-development"/);
    const drSmileCaseStudy = pages.get("/realisations/dr-smile-dental-clinic")?.html ?? "";
    assert.match(drSmileCaseStudy, /Dr\. Smile Dental Clinic/);
    assert.match(drSmileCaseStudy, /https:\/\/dr-smiledentalclinic\.com\//);
    assert.match(drSmileCaseStudy, /dr-smile-dental-clinic\.webp/);
    assert.match(
      pages.get("/ar/realisations/dr-smile-dental-clinic")?.html ?? "",
      /موقع Dr\. Smile Dental Clinic/,
      "Dr. Smile case study should also have Arabic content",
    );
    const drLoubnaCaseStudy = pages.get("/realisations/dr-loubna-kfafi")?.html ?? "";
    assert.match(drLoubnaCaseStudy, /Dr\. Loubna Kfafi/);
    assert.match(drLoubnaCaseStudy, /https:\/\/drloubnakfafi\.com\//);
    assert.match(drLoubnaCaseStudy, /dr-loubna-kfafi\.webp/);
    assert.match(
      pages.get("/ar/realisations/dr-loubna-kfafi")?.html ?? "",
      /موقع Dr\. Loubna Kfafi/,
      "Dr. Loubna Kfafi case study should also have Arabic content",
    );
    assert.match(pages.get("/")?.html ?? "", /<h1\b[^>]*>[\s\S]*Freelance Web/i);
    assert.match(pages.get("/fr/")?.html ?? "", /<h1\b[^>]*>[\s\S]*Développeur Web/i);
    assert.match(pages.get("/ar/")?.html ?? "", /<h1\b[^>]*>[\s\S]*مطور ويب/);
    assert.match(pages.get("/services")?.title ?? "", /Web Development Services/i);
    assert.match(pages.get("/fr/services")?.title ?? "", /Création de Sites Web/i);
    assert.match(
      pages.get("/devis")?.html ?? "",
      /Website Project Budget Estimator \(Morocco (?:&amp;|&) France\)/,
    );

    console.log(
      `Validated ${urls.length} sitemap URLs and ${internalPaths.size} internal links, plus localized metadata, redirects, 404s, and language switching.`,
    );
  } finally {
    server.kill();
  }
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
