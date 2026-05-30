// ===========================================================
// SERVIÇOS — edite títulos, descrições e chips de aplicação
// icon: nome do ícone lucide-react (ver mapa em Sections.tsx)
// ===========================================================
export interface Service {
  icon: string;
  title: string;
  description: string;
  applications: string[];
}

export const services: Service[] = [
  {
    icon: "Mic",
    title: "Narração de campeonatos de eSports",
    description:
      "Narração online, presencial ou híbrida para campeonatos, ligas, finais, seletivas, watch parties e transmissões oficiais.",
    applications: ["CS2", "COD Mobile", "Warzone", "Valorant", "R6", "EA FC", "Free Fire", "Fortnite", "Rocket League"],
  },
  {
    icon: "Presentation",
    title: "Apresentação de eventos",
    description:
      "Host e apresentador para palcos, arenas, ativações, lançamentos, painéis, eventos gamer e experiências de marca.",
    applications: ["Palco", "Arena", "Ativações", "Painéis", "Lançamentos"],
  },
  {
    icon: "Video",
    title: "Locução para vídeos",
    description:
      "Voz e narração para vídeos institucionais, trailers, anúncios, highlights, clutches, chamadas e peças digitais.",
    applications: ["Trailers", "Anúncios", "Highlights", "Vídeos curtos"],
  },
  {
    icon: "Megaphone",
    title: "Publicidade e influência",
    description:
      "Campanhas com linguagem nativa para o público gamer em reels, stories, lives, vídeos, inserções e ativações.",
    applications: ["Reels", "Stories", "Lives", "YouTube", "CTA"],
  },
  {
    icon: "Tv",
    title: "Produção de eventos de eSports",
    description:
      "Planejamento, operação e transmissão de campeonatos em parceria com a Arretados, produtora especializada em eSports.",
    applications: ["Campeonatos", "Transmissão", "Operação", "Conteúdo"],
  },
  {
    icon: "Users",
    title: "Palestras e painéis",
    description:
      "Participação em eventos e conversas sobre carreira, comunidade, criação de conteúdo, bastidores e mercado de eSports.",
    applications: ["Carreira", "Comunidade", "Conteúdo", "Mercado"],
  },
  {
    icon: "Radio",
    title: "Cobertura e watch party",
    description:
      "Cobertura de eventos, bastidores, watch parties e conteúdos em tempo real para ampliar alcance e conexão.",
    applications: ["Bastidores", "Eventos", "Reacts", "Comunidade"],
  },
  {
    icon: "GraduationCap",
    title: "Consultoria e aulas",
    description:
      "Aulas, análises e consultorias para jogadores, times e projetos competitivos com foco em evolução e estrutura.",
    applications: ["VOD review", "Leitura de jogo", "Times", "Jogadores"],
  },
];
