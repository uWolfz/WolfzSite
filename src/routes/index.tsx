import { createFileRoute } from "@tanstack/react-router";
import { Header } from "@/components/site/Header";
import { Hero } from "@/components/site/Hero";
import {
  About,
  Services,
  FeaturedWorks,
  Arretados,
  GamesSection,
  SocialSection,
  AdsSection,
  TalksSection,
  TimelineSection,
  FaqSection,
  ContactSection,
  Footer,
} from "@/components/site/Sections";
import { WhatsAppFloat } from "@/components/site/WhatsAppFloat";
import { faq } from "@/data/extraData";

const title = "Wolfz — Narrador, Caster e Apresentador de eSports";
const description =
  "Site oficial de Wolfz, narrador, caster, apresentador, criador de conteúdo e especialista em eSports. Narração de campeonatos, eventos gamer, publicidade, locução, produção com Arretados e palestras.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "profile" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
    ],
    links: [{ rel: "canonical", href: "/" }],
    links: [{ rel: "canonical", href: "https://wolfz.lovable.app/" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "Person",
              name: "Iago Matheus",
              alternateName: "Wolfz",
              jobTitle: "Narrador de eSports, Caster, Apresentador, Criador de conteúdo",
              address: { "@type": "PostalAddress", addressLocality: "Aracaju", addressRegion: "SE", addressCountry: "BR" },
              sameAs: [
                "https://youtube.com/@uwolfz",
                "https://instagram.com/uwolfz",
                "https://twitter.com/uwolfz",
                "https://www.tiktok.com/@uwolfz",
                "https://www.linkedin.com/in/iagowolfzmatheus/",
              ],
            },
            {
              "@type": "ProfessionalService",
              name: "Wolfz — eSports",
              areaServed: "BR",
              makesOffer: [
                "Narração de eSports", "Apresentação de eventos", "Locução",
                "Publicidade gamer", "Produção de eventos de eSports", "Palestras",
                "Cobertura e watch party",
              ].map((s) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: s } })),
            },
            {
              "@type": "Organization",
              name: "Arretados",
              description: "Produtora audiovisual especializada em eSports",
              sameAs: [
                "https://www.arretados.com.br",
                "https://www.instagram.com/arretados.gg/",
              ],
            },
            {
              "@type": "FAQPage",
              mainEntity: faq.map((f) => ({
                "@type": "Question",
                name: f.q,
                acceptedAnswer: { "@type": "Answer", text: f.a },
              })),
            },
          ],
        }),
      },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      <main>
        <Hero />
        <About />
        <Services />
        <FeaturedWorks />
        <Arretados />
        <GamesSection />
        <SocialSection />
        <AdsSection />
        <TalksSection />
        <TimelineSection />
        <FaqSection />
        <ContactSection />
      </main>
      <Footer />
      <WhatsAppFloat />
    </div>
  );
}
