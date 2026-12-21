import type { Locale } from "@/content/types";
import { CipSection } from "@/components/cip/CipSection";
import { Picture } from "@/components/ui/Picture";
import { PillLink } from "@/components/ui/Pill";
import { tdmV18 } from "@/content/seed/images";

/**
 * Version 4 (client, 21 Dec): the story of the sales email "An Invitation to Own Something Extraordinary in Puerto
 * Rico" (27 Nov), short (client, 21 Dec: "too much text"), low on the page just before Our mission and the form.
 * No prices.
 */
const COPY = {
  eyebrow: { en: "By invitation only", es: "Solo por invitación" },
  title: {
    en: "An invitation to own something extraordinary",
    es: "Una invitación a ser dueño de algo extraordinario",
  },
  intro: {
    en: "Sales are by invitation only. Before the public launch, a select group can reserve their residence under our introductory offering, with a refundable reservation.",
    es: "Las ventas son solo por invitación. Antes del lanzamiento público, un grupo selecto puede reservar su residencia con nuestra oferta introductoria y una reserva reembolsable.",
  },
  body: {
    en: "Two 29-story towers by the sea, with a world-renowned architect and a premier hotel operator being brought on.",
    es: "Dos torres de 29 pisos frente al mar, con un arquitecto de renombre mundial y un operador hotelero de primer nivel en camino.",
  },
  vision: [
    { en: "Water views and large private terraces", es: "Vistas al agua y amplias terrazas privadas" },
    { en: "Private elevators in select residences", es: "Ascensor privado en residencias selectas" },
    { en: "Resort amenities and hotel service", es: "Amenidades de resort y servicio de hotel" },
    { en: "Wellness and longevity programs", es: "Programas de bienestar y longevidad" },
  ],
  invite: { en: "Request your invitation", es: "Solicite su invitación" },
  reserve: { en: "Reserve your residence", es: "Reserve su residencia" },
  note: {
    en: "Pricing is expected to rise once the architect and hotel operator are announced.",
    es: "Se espera que los precios suban cuando se anuncien el arquitecto y el operador hotelero.",
  },
};

type L = { en: string; es: string };

export function InvitationSection({ locale }: { locale: Locale }) {
  const x = (l: L) => l[locale];
  return (
    <CipSection
      id="invitation"
      n=""
      eyebrow={x(COPY.eyebrow)}
      title={x(COPY.title)}
      intro={x(COPY.intro)}
      body={x(COPY.body)}
      bullets={COPY.vision.map(x)}
      note={x(COPY.note)}
      cta={
        <div className="flex flex-wrap gap-3">
          <PillLink href="/#inquire" tone="brass">
            {x(COPY.invite)}
          </PillLink>
          <PillLink href="/reserve" tone="ghost">
            {x(COPY.reserve)}
          </PillLink>
        </div>
      }
    >
      <Picture
        image={tdmV18.terraces}
        locale={locale}
        sizes="(max-width: 1023px) calc(100vw - 40px), 640px"
        ratio="1/1"
      />
    </CipSection>
  );
}
