import type { Locale } from "@/content/types";
import { CipSection } from "@/components/cip/CipSection";
import { Picture } from "@/components/ui/Picture";
import { PillLink } from "@/components/ui/Pill";
import { tdmV18 } from "@/content/seed/images";

/**
 * Version 4 (client, 21 Dec): the story of the sales email "An Invitation to Own Something Extraordinary in Puerto
 * Rico" (27 Nov), right after the banner: invitation only, the two 29-story towers, the vision, and the refundable
 * reservation under the introductory offering. No prices.
 */
const COPY = {
  eyebrow: { en: "By invitation only", es: "Solo por invitación" },
  title: {
    en: "An invitation to own something extraordinary",
    es: "Una invitación a ser dueño de algo extraordinario",
  },
  intro: {
    en: "At this stage, sales are by invitation only. Before Tesoro Del Mar is formally introduced to the market, a select group can secure their preferred residences under our introductory offering, with a fully refundable reservation.",
    es: "En esta etapa, las ventas son solo por invitación. Antes de que Tesoro Del Mar se presente formalmente al mercado, un grupo selecto puede asegurar su residencia preferida con nuestra oferta introductoria y una reserva totalmente reembolsable.",
  },
  body: {
    en: "Our latest architectural concept: two spectacular 29-story towers, pairing sophisticated contemporary architecture with the natural beauty of Puerto Rico. A world-renowned architect and a premier hotel operator are being engaged to elevate the design, the hospitality and the development's international standing.",
    es: "Nuestro concepto arquitectónico más reciente: dos espectaculares torres de 29 pisos que unen una arquitectura contemporánea sofisticada con la belleza natural de Puerto Rico. Estamos incorporando a un arquitecto de renombre mundial y a un operador hotelero de primer nivel para elevar el diseño, la hospitalidad y la proyección internacional del desarrollo.",
  },
  vision: [
    {
      en: "Luxury residences with spectacular water views and expansive private terraces",
      es: "Residencias de lujo con vistas espectaculares al agua y amplias terrazas privadas",
    },
    {
      en: "Select residences with private elevators and wraparound balconies",
      es: "Residencias selectas con ascensor privado y balcones envolventes",
    },
    {
      en: "Resort-style amenities and personalized hospitality services",
      es: "Amenidades de estilo resort y servicios de hospitalidad personalizados",
    },
    {
      en: "Health, wellness, nutrition and longevity programs",
      es: "Programas de salud, bienestar, nutrición y longevidad",
    },
    {
      en: "Planned private aviation and charter services to the mainland United States",
      es: "Servicios planificados de aviación privada y vuelos chárter hacia Estados Unidos continental",
    },
    {
      en: "Access to the wider ORA World resort community as it grows",
      es: "Acceso a la comunidad resort de ORA World a medida que crece",
    },
  ],
  invite: { en: "Request your invitation", es: "Solicite su invitación" },
  reserve: { en: "Reserve your residence", es: "Reserve su residencia" },
  note: {
    en: "Pricing is expected to increase once the architect and the hotel operator are announced. Reservations are fully refundable under the reservation terms. The floor plans are preliminary and will be refined as the updated architectural design is finalized.",
    es: "Se espera que los precios aumenten cuando se anuncien el arquitecto y el operador hotelero. Las reservas son totalmente reembolsables según los términos de reserva. Los planos son preliminares y se ajustarán a medida que se finalice el diseño arquitectónico actualizado.",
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
        ratio="4/5"
      />
    </CipSection>
  );
}
