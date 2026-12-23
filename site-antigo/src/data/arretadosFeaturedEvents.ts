// ===========================================================
// ARRETADOS — eventos em destaque (mais novos para mais antigos)
// Curadoria: mostrar força, não volume bruto.
// ===========================================================
export interface ArretadosEvent {
  name: string;
  year: string;
  format: string;
  scope: string;
  client?: string;
  tag?: string;
}

export const arretadosFeaturedEvents: ArretadosEvent[] = [
  // 2026
  { name: "Arena Login x Arretados — CS2", year: "2026", format: "Presencial", scope: "Transmissão e operação", client: "Login" },
  { name: "Arena Login x Arretados — Valorant", year: "2026", format: "Presencial", scope: "Transmissão e operação", client: "Login" },
  { name: "Arena Login x Arretados — League of Legends", year: "2026", format: "Presencial", scope: "Transmissão e operação", client: "Login" },
  { name: "Liga das Américas CODM Season 4", year: "2026", format: "Online", scope: "Campeonato próprio, transmissão e operação", tag: "Arretados" },
  { name: "Bomb Challenge #11", year: "2026", format: "Online", scope: "Transmissão e operação", client: "Esports Maker + WooHoo" },
  // 2025
  { name: "Sergipe Gamer", year: "2025", format: "Online/presencial", scope: "Transmissão e operação", client: "FESEE x TV Sergipe" },
  { name: "Virada Tecnológica de Paulínia", year: "2025", format: "Online/presencial", scope: "Transmissão e operação", client: "Prefeitura de Paulínia" },
  { name: "São Cristóvão Game Tec", year: "2025", format: "Online/presencial", scope: "Transmissão e operação", client: "FESEE x Prefeitura de São Cristóvão" },
  { name: "Desafio Monster x Login", year: "2025", format: "Presencial", scope: "Transmissão e operação", client: "Login x Monster" },
  { name: "BeGamers Invitational", year: "2025", format: "Presencial", scope: "Transmissão e operação", client: "BeGamers" },
  { name: "Arretados Open LAN", year: "2025", format: "Presencial", scope: "Campeonato próprio, operação e transmissão", tag: "Arretados" },
  { name: "Arena BeGamers Santa Efigênia", year: "2025", format: "Presencial", scope: "Transmissão ao vivo", client: "BeGamers x InPower" },
];
