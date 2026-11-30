import { JsonLd } from "@/components/json-ld";
import { ProcessView } from "@/components/sections/process-view";
import { breadcrumbJsonLd, createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Our Web Project Process",
  absoluteTitle: "Web Design & Development Process | Yassine Benazzou",
  description:
    "See how a web project moves from discovery and design through development, optimization, and launch.",
  path: "/process",
});

export default function ProcessPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", href: "/" },
          { name: "Process", href: "/process" },
        ])}
      />
      <ProcessView />
    </>
  );
}
