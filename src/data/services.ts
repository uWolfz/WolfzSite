// ===========================================================
// SERVIÇOS — edite títulos, descrições e aplicações
// ===========================================================
export interface Service {
  title: string;
  description: string;
  applications?: string[];
}

export const services: Service[] = [
  {
    title: "Narração de campeonatos de eSports",
    description:
      "Narração online ou presencial para campeonatos, ligas, finais, seletivas, watch parties e transmissões oficiais.",
    applications: [
      "CS2",
      "COD Mobile",
      "Warzone",
      "Valorant",
      "R6",
      "EA FC",
      "Free Fire",
      "Fortnite",
      "Rocket League",
      "Jogos mobile e FPS",
    ],
  },
  {
    title: "Apresentação de eventos",
    description:
      "Host, apresentador e mestre de cerimônias para palcos, arenas, ativações, painéis, eventos gamer, lançamentos e experiências de marca.",
  },
  {
    title: "Locução para vídeos",
    description:
      "Locução e narração personalizada para vídeos institucionais, trailers, anúncios, highlights, clutches, conteúdos curtos e materiais promocionais.",
  },
  {
    title: "Publicidade e influência",
    description:
      "Campanhas com linguagem nativa para o público gamer, incluindo reels, stories, lives, vídeos dedicados, inserções, CTA, presença de marca e ativações multiplataforma.",
  },
  {
    title: "Produção de eventos de eSports",
    description:
      "Planejamento, operação e transmissão de campeonatos e experiências competitivas em parceria com a Arretados, produtora audiovisual especializada em eSports.",
  },
  {
    title: "Palestras e painéis",
    description:
      "Participação em eventos, talks e painéis sobre mercado gamer, carreira nos eSports, criação de conteúdo, comunidades competitivas, regionalização e oportunidades para marcas.",
  },
  {
    title: "Cobertura e watch party",
    description:
      "Cobertura de eventos, presença em ativações, watch parties, bastidores e conteúdo em tempo real para ampliar alcance e conexão com o público.",
  },
  {
    title: "Consultoria e aulas",
    description:
      "Aulas, análises e consultorias para jogadores, times e projetos competitivos com foco em evolução, leitura de jogo, comunicação e estrutura competitiva.",
  },
];