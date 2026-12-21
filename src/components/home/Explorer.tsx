import type { Locale } from "@/content/types";
import { getCollections, getHome } from "@/lib/content";
import { t } from "@/lib/localize";
import { Module } from "@/components/ui/Module";
import { ExplorerStage } from "./ExplorerStage";
import { isV18 } from "@/lib/building";

/** Version 4 (client, 21 Dec): the two towers of the new design; no villas. */
const V4 = {
  intro: {
    en: "Residences and penthouses in two 29-story towers, above a podium with the hotel and the amenities. Hover or tap a band of the towers to explore each collection.",
    es: "Residencias y penthouses en dos torres de 29 pisos, sobre un podio con el hotel y las amenidades. Pase el cursor o toque una franja de las torres para explorar cada colección.",
  },
  note: {
    en: "The drawing is illustrative, after the architects' schematic design of the two 29-story towers. The preliminary Phase 1 floor plans place the residences on floors 5 to 17 of Tower 1 and the two-level penthouse on floor 18; floor numbers will follow the final design.",
    es: "El dibujo es ilustrativo, según el diseño esquemático de las dos torres de 29 pisos. Los planos preliminares de la Fase 1 sitúan las residencias en los pisos 5 al 17 de la Torre 1 y el penthouse de dos niveles en el piso 18; los números de piso seguirán el diseño final.",
  },
};

/** Module 3: residence explorer. An illustrative tower stack whose bands select a collection. */
export async function Explorer({ locale }: { locale: Locale }) {
  const [home, collections] = await Promise.all([getHome(), getCollections()]);
  const c = home.explorer;
  if (!c.enabled || collections.length === 0) return null;
  const v18 = isV18();
  return (
    <Module
      id="explorer"
      tone="bone"
      label={t(c.label, locale)}
      headline={t(c.headline, locale)}
      intro={t(v18 ? V4.intro : c.intro, locale)}
    >
      <ExplorerStage
        locale={locale}
        collections={collections}
        note={t(v18 ? V4.note : c.note, locale)}
        twin={v18}
      />
    </Module>
  );
}
