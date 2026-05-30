import { createFileRoute } from "@tanstack/react-router";
import { LandingPage } from "@/components/site/LandingPage";
import { landingSeo, SITE_URL } from "@/data/seoData";

const seo = landingSeo["narrador-de-esports"];

export const Route = createFileRoute("/narrador-de-esports")({
  head: () => ({
    meta: [
      { title: seo.title },
      { name: "description", content: seo.description },
      { property: "og:title", content: seo.title },
      { property: "og:description", content: seo.description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: `${SITE_URL}/narrador-de-esports` },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: seo.title },
      { name: "twitter:description", content: seo.description },
    ],
    links: [{ rel: "canonical", href: `${SITE_URL}/narrador-de-esports` }],
  }),
  component: () => <LandingPage seo={seo} />,
});
