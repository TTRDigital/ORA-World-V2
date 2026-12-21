"use client";

import { useEffect } from "react";

/**
 * Keeps visitors inside Version B (or C): the shared page content (Living, Longevity, Act 60...) links to Version A
 * paths; inside the version those links point to its own pages instead. Links marked data-keep stay as they are.
 */
type V = "b" | "c" | "d" | "e" | "v4";

/** Version 4 (client, 21 Dec) is Version 1 with the new building: every Version 1 page it has keeps its own path. */
const V4_PAGES = /^\/(en|es)\/(residences(?:\/[^/]+)*|longevity|act-60|living|reserve|faq)\/?$/;

const maps = (v: V): [RegExp, string][] =>
  v === "v4"
    ? [
        [V4_PAGES, "/$1/v4/$2"],
        [/^\/(en|es)\/?$/, "/$1/v4"],
      ]
    : [
        // Versions D and E reuse Version C's inner pages and links: their /c addresses become /d or /e.
        ...(v === "d" || v === "e" ? ([[/^\/(en|es)\/c(\/.*)?$/, `/$1/${v}$2`]] as [RegExp, string][]) : []),
        [/^\/(en|es)\/residences\/plans\/?$/, `/$1/${v}/floor-plans`],
        [
          v === "b"
            ? /^\/(en|es)\/(act-60|finishes|longevity|living)\/?$/
            : /^\/(en|es)\/(act-60|finishes|longevity)\/?$/,
          `/$1/${v}/$2`,
        ],
        ...(v === "c" || v === "d"
          ? ([[/^\/(en|es)\/(living|place)\/?$/, `/$1/${v}/living`]] as [RegExp, string][])
          : []),
        ...(v === "e"
          ? ([[/^\/(en|es)\/(living|place)\/?$/, `/$1/${v}#location`]] as [RegExp, string][])
          : []),
        [/^\/(en|es)\/?$/, `/$1/${v}`],
      ];

export function LinkRewriter({ v = "b" }: { v?: V }) {
  useEffect(() => {
    const MAP = maps(v);
    // Version 4 keeps Version 1's header and footer, so the whole page is rewritten.
    const root = v === "v4" ? document.body : document.querySelector(`[data-version-${v}]`);
    if (!root) return;
    const fix = () =>
      root.querySelectorAll<HTMLAnchorElement>("a[href^='/']:not([data-keep])").forEach((a) => {
        const url = new URL(a.getAttribute("href")!, location.origin);
        if (url.pathname === "/") {
          const lang = document.documentElement.lang === "es" ? "es" : "en";
          a.setAttribute("href", `/${lang}/${v}${url.search}${url.hash}`);
          return;
        }
        for (const [re, to] of MAP) {
          if (re.test(url.pathname)) {
            a.setAttribute("href", url.pathname.replace(re, to) + url.search + url.hash);
            break;
          }
        }
      });
    fix();
    const mo = new MutationObserver(fix);
    mo.observe(root, { childList: true, subtree: true });
    return () => mo.disconnect();
  }, [v]);
  return null;
}
