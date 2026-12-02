import type { Metadata } from "next";

import { RegionPage } from "@/components/RegionPage";
import { landsbergPage as page, regionById } from "@/lib/regions";
import { openGraph } from "@/lib/meta";

const path = regionById(page.region).href;

export const metadata: Metadata = {
  title: { absolute: page.title },
  description: page.description,
  alternates: { canonical: path },
  openGraph: openGraph(path, page.title, page.description),
};

export default function Page() {
  return <RegionPage page={page} />;
}
