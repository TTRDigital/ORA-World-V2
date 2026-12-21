import { LinkRewriter } from "@/components/v2/LinkRewriter";

/**
 * Version 4 (client, 21 Dec): the same site as Version 1, with the new two-tower building. It keeps Version 1's own
 * header and footer; the link rewriter points their links, and the page links, at the Version 4 pages.
 */
export default function V4Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      {children}
      <LinkRewriter v="v4" />
    </>
  );
}
