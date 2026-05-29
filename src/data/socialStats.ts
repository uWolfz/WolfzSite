// ===========================================================
// REDES SOCIAIS — atualize números aqui (sujeitos a período)
// ===========================================================
export interface SocialPlatform {
  key: string;
  name: string;
  url: string;
  headline: string;
  usage: string;
  metrics: { value: string; label: string }[];
}

export const totalFollowers = "≈ 102.9K seguidores somados";

export const socialStats: SocialPlatform[] = [
  {
    key: "youtube",
    name: "YouTube",
    url: "https://youtube.com/@uwolfz",
    headline: "43.1K inscritos",
    usage: "Vídeos, lives, transmissões, conteúdo competitivo e comunidade.",
    metrics: [{ value: "43.1K", label: "inscritos" }],
  },
  {
    key: "instagram",
    name: "Instagram",
    url: "https://instagram.com/uwolfz",
    headline: "33.8K seguidores",
    usage: "Reels, stories, campanhas, bastidores, presença de marca e ativações.",
    metrics: [
      { value: "33.8K", label: "seguidores" },
      { value: "123K", label: "interações" },
      { value: "1.9M", label: "impressões" },
      { value: "931K", label: "contas alcançadas" },
    ],
  },
  {
    key: "twitter",
    name: "X / Twitter",
    url: "https://twitter.com/uwolfz",
    headline: "11.6K seguidores",
    usage: "Opinião, comunidade, live updates, bastidores e relacionamento.",
    metrics: [
      { value: "11.6K", label: "seguidores" },
      { value: "19.5K", label: "engajamentos" },
      { value: "4.8%", label: "taxa de engajamento" },
    ],
  },
  {
    key: "tiktok",
    name: "TikTok",
    url: "https://www.tiktok.com/@uwolfz",
    headline: "14.4K seguidores",
    usage: "Vídeos curtos, cortes, trends, highlights e alcance orgânico.",
    metrics: [
      { value: "14.4K", label: "seguidores" },
      { value: "523K", label: "curtidas totais" },
      { value: "362K", label: "visualizações" },
    ],
  },
];