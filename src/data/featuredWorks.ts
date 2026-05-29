// ===========================================================
// TRABALHOS EM DESTAQUE — adicione/edite projetos aqui
// category: Narração | Apresentação | Cobertura | Publicidade | Produção | Evento
// ===========================================================
export interface Work {
  name: string;
  category: string;
  area: string;
  year: string;
  description?: string;
  link?: string;
}

export const featuredWorks: Work[] = [
  { name: "RMR Major GaulêsTV", category: "Narração", area: "CS2", year: "2023" },
  { name: "Palco BGS / Desafio Monster — Hayashii x Stolen", category: "Apresentação", area: "Evento", year: "2023" },
  { name: "Narrador oficial Activision — COD Mobile", category: "Narração", area: "COD Mobile", year: "2024" },
  { name: "Narrador oficial Activision — Warzone", category: "Narração", area: "Warzone", year: "2024" },
  { name: "EWC + GauTV", category: "Narração", area: "Warzone, BO6, R6 e Apex", year: "2024" },
  { name: "CBCS e GamersClub", category: "Narração", area: "CS2", year: "2024" },
  { name: "VCB com Galorys", category: "Narração", area: "Valorant", year: "2024" },
  { name: "Aorus Gaming LATAM", category: "Narração", area: "CS2", year: "2024" },
  { name: "Circuito Estadual Ferjee", category: "Narração", area: "CS2", year: "2024" },
  { name: "Global Pro eSports", category: "Narração", area: "EA FC e Free Fire", year: "2024" },
  { name: "BeGamers XP", category: "Narração", area: "Warzone", year: "2024" },
  { name: "Masters ESL", category: "Narração", area: "COD Mobile", year: "2025" },
  { name: "Host HAVIT", category: "Apresentação", area: "BGS 2025", year: "2025" },
  { name: "Watch Party WSOW 2025", category: "Cobertura", area: "Warzone", year: "2025" },
  { name: "SuperJúri do PEB", category: "Apresentação", area: "Evento", year: "2025" },
  { name: "Lançamento RealMe", category: "Publicidade", area: "Marca", year: "2025" },
  { name: "Cobertura TV Globo / Arena Gamer Shopping Riomar", category: "Cobertura", area: "Evento", year: "2025" },
];