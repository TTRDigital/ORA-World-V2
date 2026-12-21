import Page, { generateMetadata as metadata } from "../../../residences/compare/page";
import { setBuilding } from "@/lib/building";
import { v4Metadata } from "@/lib/v4";

/** Version 4 (client, 21 Dec): Version 1's residences/compare page with the new two-tower building. */
export const generateMetadata = v4Metadata(metadata);
export default async function V4Page(props: Parameters<typeof Page>[0]) {
  setBuilding("v18");
  return Page(props);
}
