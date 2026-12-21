import Page, {
  generateMetadata as metadata,
  generateStaticParams,
} from "../../../../residences/plans/[plan]/page";
import { setBuilding } from "@/lib/building";
import { v4Metadata } from "@/lib/v4";

/** Version 4 (client, 21 Dec): Version 1's residences/plans/[plan] page with the new two-tower building. */
export const generateMetadata = v4Metadata(metadata);
export { generateStaticParams };
export default async function V4Page(props: Parameters<typeof Page>[0]) {
  setBuilding("v18");
  return Page(props);
}
