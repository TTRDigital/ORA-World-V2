import { cache } from "react";

/**
 * Which building a page shows (client, 21 Dec: "another version of the site, since the new look is a different
 * building"). Version 1 shows the original towers ("current"); Version 4 (/en/v4) is the same site with the new
 * two-tower design from Forma Nova Architects' "Site Plan V2 w/ Towers V18" ("v18").
 *
 * The Version 4 pages call setBuilding("v18") before they render. The value lives in React's per-request cache, so it
 * holds for every server component of that page and never leaks into another request. Outside a server render it is
 * always "current".
 */
export type Building = "current" | "v18";

const store = cache(() => ({ building: "current" as Building }));

export function setBuilding(b: Building) {
  store().building = b;
}

export function building(): Building {
  try {
    return store().building;
  } catch {
    return "current";
  }
}

export const isV18 = () => building() === "v18";

/** Films that show the original towers (checked frame by frame, 21 Dec). Version 4 never plays them. */
const OLD_BUILDING_FILMS = [
  "/videos/clips/p08-aerial-cove",
  "/videos/clips/p09-towers-street",
  "/videos/clips/p10-pool-cabana",
  "/videos/clips/p11-putting-green",
  "/videos/clips/p12-entrance",
  "/videos/amenity-cove",
  "/videos/amenity-entrance",
  "/videos/amenity-pool",
  "/videos/fitness-putting",
  "/videos/fitness-walk",
  "/videos/hero-landscape",
  "/videos/hero-portrait",
];

export const showsOldBuilding = (src?: string | null) =>
  !!src && OLD_BUILDING_FILMS.some((f) => src.startsWith(f));

/**
 * On Version 4, leaves out a card's or an image's film (and its poster) when the film shows the original towers, so
 * the still underneath (already swapped for a new-building render) is shown instead.
 */
export function withoutOldFilms<T extends { video?: string; poster?: string }>(item: T): T {
  if (!isV18() || !showsOldBuilding(item.video)) return item;
  const { video: _v, poster: _p, ...rest } = item;
  void _v;
  void _p;
  return rest as T;
}
