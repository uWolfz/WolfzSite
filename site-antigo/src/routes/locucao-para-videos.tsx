import { createFileRoute } from "@tanstack/react-router";
import { LandingPage } from "@/components/site/LandingPage";
import { landingSeo, SITE_URL } from "@/data/seoData";

const seo = landingSeo["locucao-para-videos"];

export const Route = createFileRoute("/locucao-para-videos")({
  head: () => ({
    meta: [
      { title: seo.title },
      { name: "description", content: seo.description },
      { property: "og:title", content: seo.title },
      { property: "og:description", content: seo.description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: `${SITE_URL}/locucao-para-videos` },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: seo.title },
      { name: "twitter:description", content: seo.description },
    ],
    links: [{ rel: "canonical", href: `${SITE_URL}/locucao-para-videos` }],
  }),
  component: () => <LandingPage seo={seo} />,
});
