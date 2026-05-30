// ===========================================================
// SEO — dados das rotas auxiliares (title, description, H1, copy)
// Domínio do projeto: https://wolfz.lovable.app
// ===========================================================
export const SITE_URL = "https://wolfz.lovable.app";

export interface LandingSeo {
  path: string;
  title: string;
  description: string;
  h1: string;
  intro: string;
  paragraphs: string[];
  // seções da home a reaproveitar
  sections: Array<
    | "services"
    | "works"
    | "arretados"
    | "social"
    | "ads"
    | "talks"
    | "timeline"
    | "games"
  >;
}

export const landingSeo: Record<string, LandingSeo> = {
  "narrador-de-esports": {
    path: "/narrador-de-esports",
    title: "Narrador de eSports | Wolfz — Caster para campeonatos gamer",
    description:
      "Wolfz é narrador de eSports para campeonatos, ligas e finais. Narração de COD Mobile, Warzone, CS2 e Valorant, online, presencial ou híbrida.",
    h1: "Narrador de eSports para campeonatos, ligas e finais",
    intro:
      "Narração com ritmo de transmissão, leitura competitiva e comunicação direta para fazer o público entender, torcer e se conectar com o jogo.",
    paragraphs: [
      "Wolfz narra campeonatos, ligas, seletivas, watch parties e transmissões oficiais em diferentes modalidades, do mobile ao FPS.",
      "Atuação online, presencial e híbrida, com base no Nordeste e projetos nacionais e internacionais.",
    ],
    sections: ["services", "works", "games"],
  },
  "caster-esports": {
    path: "/caster-esports",
    title: "Caster de eSports | Wolfz — CS2, Valorant e COD",
    description:
      "Wolfz é caster brasileiro de eSports. Narração de CS2, Valorant, COD Mobile e Warzone para campeonatos oficiais e transmissões ao vivo.",
    h1: "Caster de eSports para transmissões ao vivo",
    intro:
      "Voz, energia e leitura de jogo para transmissões que prendem a atenção do começo ao fim.",
    paragraphs: [
      "Caster para CS2, Valorant, COD Mobile, Warzone e outras modalidades, com vivência competitiva e comunicação natural.",
      "Experiência em majors, circuitos nacionais e ligas regionais.",
    ],
    sections: ["services", "works", "games"],
  },
  "apresentador-eventos-gamer": {
    path: "/apresentador-eventos-gamer",
    title: "Apresentador de eventos gamer | Wolfz — Host para eSports",
    description:
      "Wolfz é apresentador e host para eventos gamer: palcos, arenas, ativações, painéis e lançamentos. Presença de palco para experiências de marca.",
    h1: "Apresentador e host para eventos gamer",
    intro:
      "Presença de palco para conduzir arenas, ativações, lançamentos e experiências de marca com clareza e energia.",
    paragraphs: [
      "Host e mestre de cerimônias para palcos, arenas, painéis e eventos presenciais como BGS e ativações de marca.",
      "Comunicação que conecta público, marca e comunidade.",
    ],
    sections: ["services", "works"],
  },
  "locucao-para-videos": {
    path: "/locucao-para-videos",
    title: "Locução para vídeos gamer | Wolfz — Voz para trailers e anúncios",
    description:
      "Wolfz faz locução para vídeos gamer: institucionais, trailers, anúncios, highlights e peças digitais com voz e narração personalizada.",
    h1: "Locução para vídeos e peças digitais",
    intro:
      "Voz e narração para vídeos institucionais, trailers, anúncios, highlights, chamadas e conteúdos curtos.",
    paragraphs: [
      "Locução com timing e tom ajustados ao público gamer e ao objetivo de cada peça.",
      "Entrega ágil para campanhas, lançamentos e conteúdo de marca.",
    ],
    sections: ["services", "ads"],
  },
  "publicidade-gamer": {
    path: "/publicidade-gamer",
    title: "Publicidade gamer | Wolfz — Campanhas para o público gamer",
    description:
      "Wolfz cria publicidade gamer com linguagem nativa: reels, stories, lives, vídeos dedicados e ativações multiplataforma para marcas.",
    h1: "Publicidade gamer sem linguagem forçada",
    intro:
      "Campanhas com linguagem nativa para gerar atenção, associação e conversão junto ao público gamer.",
    paragraphs: [
      "Reels, stories, lives, vídeos dedicados, inserções e ativações multiplataforma.",
      "Presença de comunidade somada a conteúdo e transmissão.",
    ],
    sections: ["ads", "social", "works"],
  },
  "producao-eventos-esports": {
    path: "/producao-eventos-esports",
    title: "Produção de eventos de eSports | Wolfz x Arretados",
    description:
      "Produção de campeonatos e eventos de eSports com a Arretados: planejamento, operação, transmissão ao vivo e conteúdo, online ou presencial.",
    h1: "Produção de campeonatos e eventos de eSports",
    intro:
      "Planejamento, operação e transmissão de campeonatos e experiências competitivas com a Arretados, produtora especializada em eSports.",
    paragraphs: [
      "Do briefing à entrega: estrutura competitiva, operação, transmissão, talentos e bastidores.",
      "Projetos online, presenciais e híbridos para marcas, prefeituras e comunidades.",
    ],
    sections: ["arretados", "works"],
  },
  "palestras-esports": {
    path: "/palestras-esports",
    title: "Palestras sobre eSports | Wolfz — Painéis e talks gamer",
    description:
      "Wolfz participa de palestras e painéis sobre carreira, comunidade, criação de conteúdo e mercado de eSports em eventos e instituições.",
    h1: "Palestras e painéis sobre eSports",
    intro:
      "Conversas sobre carreira, comunidade, criação de conteúdo, bastidores e mercado gamer.",
    paragraphs: [
      "Temas para eventos, faculdades, marcas e comunidades.",
      "Experiência prática de quem atua em transmissão, palco e produção.",
    ],
    sections: ["talks", "works"],
  },
  arretados: {
    path: "/arretados",
    title: "Arretados | Produtora de eSports ligada ao Wolfz",
    description:
      "Arretados: produtora de campeonatos, transmissões e experiências em eSports. Organização, operação, transmissão ao vivo e conteúdo.",
    h1: "Arretados: produção de eSports do briefing à entrega",
    intro:
      "A produtora ligada ao Wolfz para campeonatos, ligas, transmissões ao vivo e eventos presenciais e híbridos.",
    paragraphs: [
      "Organização de campeonatos, operação de ligas, transmissão e produção, conteúdo e cobertura.",
      "Estrutura para arenas, palcos, lojas, prefeituras, marcas e comunidades.",
    ],
    sections: ["arretados", "works"],
  },
  "redes-sociais": {
    path: "/redes-sociais",
    title: "Redes sociais do Wolfz | @uWolfz — Mídia kit eSports",
    description:
      "Presença digital consolidada do Wolfz: YouTube, Instagram, TikTok, X/Twitter e LinkedIn. Mídia kit com números para marcas e agências.",
    h1: "Presença digital consolidada: @uWolfz",
    intro:
      "Canais próprios para conteúdo, comunidade, campanhas, transmissões e ativações.",
    paragraphs: [
      "+102.9K seguidores somados entre YouTube, Instagram, TikTok e X/Twitter.",
      "Números sujeitos a atualização conforme o período analisado.",
    ],
    sections: ["social", "ads"],
  },
  contato: {
    path: "/contato",
    title: "Contato | Wolfz — Narrador, caster e apresentador de eSports",
    description:
      "Fale com Wolfz por WhatsApp ou e-mail para campeonatos, eventos, campanhas, locuções, palestras, coberturas e produção em eSports.",
    h1: "Vamos conversar?",
    intro:
      "Para campeonatos, eventos, campanhas, locuções, palestras, coberturas ou produção de projetos em eSports.",
    paragraphs: [
      "Atendimento por WhatsApp e e-mail, com proposta montada conforme escopo e formato.",
      "Redes padronizadas como @uWolfz.",
    ],
    sections: ["services"],
  },
};
