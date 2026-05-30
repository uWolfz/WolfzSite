// ===========================================================
// REDES SOCIAIS — atualize números aqui (sujeitos a período)
// Handle padronizado: @uWolfz
// ===========================================================
export interface SocialPlatform {
  key: string;
  icon: string;
  name: string;
  handle: string;
  url: string;
  headline: string;
  usage: string;
  metrics: { value: string; label: string }[];
}

export const totalFollowers = "+102.9K seguidores somados";

export const socialStats: SocialPlatform[] = [
  {
    key: "youtube",
    icon: "Youtube",
    name: "YouTube",
    handle: "@uWolfz",
    url: "https://youtube.com/@uwolfz",
    headline: "43.1K inscritos",
    usage: "Lives, vídeos, narração, cortes e conteúdo competitivo.",
    metrics: [
      { value: "2.2M", label: "impressões" },
      { value: "3.3M", label: "minutos assistidos" },
      { value: "387K", label: "visualizações" },
    ],
  },
  {
    key: "instagram",
    icon: "Instagram",
    name: "Instagram",
    handle: "@uWolfz",
    url: "https://instagram.com/uwolfz",
    headline: "33.8K seguidores",
    usage: "Reels, stories, campanhas, bastidores e ativações de marca.",
    metrics: [
      { value: "123K", label: "interações" },
      { value: "1.9M", label: "impressões" },
      { value: "931K", label: "contas alcançadas" },
      { value: "12.6K", label: "visitas ao perfil" },
    ],
  },
  {
    key: "tiktok",
    icon: "Music2",
    name: "TikTok",
    handle: "@uWolfz",
    url: "https://www.tiktok.com/@uwolfz",
    headline: "14.4K seguidores",
    usage: "Vídeos curtos, cortes, trends, highlights e alcance orgânico.",
    metrics: [
      { value: "523K", label: "curtidas totais" },
      { value: "362K", label: "visualizações" },
      { value: "55K", label: "curtidas" },
    ],
  },
  {
    key: "twitter",
    icon: "Twitter",
    name: "X/Twitter",
    handle: "@uWolfz",
    url: "https://twitter.com/uwolfz",
    headline: "11.6K seguidores",
    usage: "Opinião, comunidade, atualizações ao vivo e relacionamento.",
    metrics: [
      { value: "19.5K", label: "engajamentos" },
      { value: "4.8%", label: "taxa de engajamento" },
      { value: "3.5K", label: "visitas ao perfil" },
    ],
  },
  {
    key: "linkedin",
    icon: "Linkedin",
    name: "LinkedIn",
    handle: "Iago Wolfz Matheus",
    url: "https://www.linkedin.com/in/iagowolfzmatheus/",
    headline: "Perfil profissional",
    usage: "Carreira, networking e parcerias comerciais no mercado gamer.",
    metrics: [
      { value: "Carreira", label: "trajetória" },
      { value: "Networking", label: "mercado gamer" },
      { value: "Parcerias", label: "marcas e eventos" },
    ],
  },
];
