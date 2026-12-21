import type { Metadata } from "next";
import { setBuilding } from "@/lib/building";

/**
 * Version 4 (client, 21 Dec): Version 1 exactly, with the new two-tower building (renders, film) and the sales email's
 * content. Its pages wrap Version 1's pages (see src/app/(site)/[locale]/v4); this marks their metadata as Version 4 and
 * keeps them out of search engines while the client reviews it.
 */
export function v4Metadata<P>(generate: (props: P) => Promise<Metadata>) {
  return async (props: P): Promise<Metadata> => {
    // The metadata can render before the page: set the building here too, so data it caches is the new building's.
    setBuilding("v18");
    const m = await generate(props);
    const title = typeof m.title === "string" ? `${m.title} · Version 4` : m.title;
    return { ...m, title, robots: { index: false, follow: false }, alternates: undefined };
  };
}
