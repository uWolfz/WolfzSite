import { Header } from "./Header";
import {
  Services, FeaturedWorks, Arretados, GamesSection, SocialSection,
  AdsSection, TalksSection, TimelineSection, ContactSection, Footer,
} from "./Sections";
import { WhatsAppFloat } from "./WhatsAppFloat";
import { CTA, WhatsAppCTA } from "./CTA";
import { contactLinks } from "@/data/contactLinks";
import type { LandingSeo } from "@/data/seoData";

const map = {
  services: Services,
  works: FeaturedWorks,
  arretados: Arretados,
  social: SocialSection,
  ads: AdsSection,
  talks: TalksSection,
  timeline: TimelineSection,
  games: GamesSection,
} as const;

export function LandingPage({ seo }: { seo: LandingSeo }) {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      <main>
        <section className="relative overflow-hidden px-5 pt-32 pb-14 sm:px-8" style={{ background: "var(--gradient-hero)" }}>
          <div className="absolute inset-0 bg-grid opacity-25" aria-hidden="true" />
          <div className="relative mx-auto max-w-4xl text-center">
            <h1 className="text-3xl font-bold leading-tight sm:text-5xl">{seo.h1}</h1>
            <p className="mx-auto mt-5 max-w-2xl text-lg text-foreground/90">{seo.intro}</p>
            <div className="mt-6 space-y-3 text-muted-foreground">
              {seo.paragraphs.map((p) => <p key={p.slice(0, 20)}>{p}</p>)}
            </div>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <WhatsAppCTA href={contactLinks.whatsapp} variant="white">Entre em contato</WhatsAppCTA>
              <CTA href="/" variant="outline" external={false}>Ver site completo</CTA>
            </div>
          </div>
        </section>
        {seo.sections.map((key) => {
          const Comp = map[key];
          return <Comp key={key} />;
        })}
        <ContactSection />
      </main>
      <Footer />
      <WhatsAppFloat />
    </div>
  );
}
