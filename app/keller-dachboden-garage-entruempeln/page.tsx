import type { Metadata } from "next";

import { ServicePage } from "@/components/ServicePage";
import { kellerEntruempelung as page } from "@/lib/spezialseiten";
import { openGraph } from "@/lib/meta";

export const metadata: Metadata = {
  title: { absolute: page.title },
  description: page.description,
  alternates: { canonical: page.path },
  openGraph: openGraph(page.path, page.title, page.description),
};

export default function Page() {
  return <ServicePage page={page} />;
}
