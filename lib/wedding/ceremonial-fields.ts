export const CEREMONIAL_SECTIONS = {
  preCeremony: {
    title: "Pré-cerimônia",
    fields: [
      { key: "makingOffTogether", label: "Casal fará making off junto ou separados?", type: "text" as const },
      { key: "padrinhosMakingOff", label: "Padrinhos juntos durante o making off?", type: "text" as const },
      { key: "firstLook", label: "Teremos First Look ou First Touch?", type: "text" as const },
    ],
  },
  ceremony: {
    title: "Detalhes da cerimônia",
    fields: [
      { key: "entradaJuntos", label: "Casal entrará junto ou separados?", type: "text" as const },
      { key: "quemEntraPrimeiro", label: "Em entrada separada, quem entra primeiro?", type: "text" as const },
      { key: "familiaCortejo", label: "Cortejo com participação da família (pais)?", type: "text" as const },
      { key: "acompanhamento", label: "Entrada acompanhada de alguém?", type: "text" as const },
      { key: "padrinhosEntrada", label: "Entrada de padrinhos individual ou aos pares?", type: "text" as const },
      { key: "daminhasPajens", label: "Teremos daminhas e pajens?", type: "text" as const },
      { key: "outrasEntradas", label: "Outros momentos de entrada na cerimônia?", type: "text" as const },
      { key: "aliancas", label: "Quem entrará com as alianças?", type: "text" as const },
      { key: "portaAliancas", label: "Onde as alianças entrarão (porta alianças)?", type: "text" as const },
      { key: "chuvaPetals", label: "Chuva de pétalas na saída?", type: "text" as const },
      { key: "chuvaArroz", label: "Chuva de arroz?", type: "text" as const },
      { key: "registrosEspeciais", label: "Ocasiões ou pessoas especiais para registrar?", type: "text" as const },
    ],
  },
  reception: {
    title: "Detalhes da recepção",
    fields: [
      { key: "bebidaBrinde", label: "Brinde com qual bebida?", type: "text" as const },
      { key: "brindeFamilia", label: "Brinde do casal ou com a família?", type: "text" as const },
      { key: "primeiraDanca", label: "Teremos primeira dança?", type: "text" as const },
      { key: "especialPrimeiraDanca", label: "Algo especial na primeira dança?", type: "text" as const },
      { key: "buqueNoiva", label: "Momento de buquê para a noiva?", type: "text" as const },
      { key: "lembrancinhas", label: "Lembrancinhas para entregar?", type: "text" as const },
      { key: "outrosEspeciais", label: "Outro acontecimento especial?", type: "text" as const },
      { key: "cumprimentos", label: "Como serão os cumprimentos aos convidados?", type: "text" as const },
      { key: "especialValsa", label: "Algo especial na valsa?", type: "text" as const },
      { key: "participacaoMusical", label: "Noivos terão participação musical?", type: "text" as const },
      { key: "parenteEspecial", label: "Parente com participação especial?", type: "text" as const },
      { key: "kitToillet", label: "Kit toillet nos banheiros?", type: "text" as const },
    ],
  },
  party: {
    title: "Let's Party",
    fields: [
      { key: "estilo", label: "Baladeiros ou românticos?", type: "text" as const },
      { key: "trocaRoupa", label: "Pretendem trocar de roupas?", type: "text" as const },
      { key: "calcado", label: "Pé na areia ou pé calçado?", type: "text" as const },
      { key: "reservaMesas", label: "Reserva de mesas para pais e padrinhos?", type: "text" as const },
      { key: "bebidas", label: "Bebidas servidas (com quantidades)?", type: "text" as const },
      { key: "bebidaNoivo", label: "Bebida preferida do noivo", type: "text" as const },
      { key: "bebidaNoiva", label: "Bebida preferida da noiva", type: "text" as const },
    ],
  },
} as const;

export const PROTOCOL_PHOTO_GROUPS = [
  "Noivos com celebrante",
  "Noivos com os pais",
  "Noivos com daminhas e pajens",
  "Noivos com padrinhos",
  "Noivos com irmãos",
  "Noivos no bolo com os pais",
  "Brinde com todos os pais",
  "Noivos com familiares/amigos",
] as const;
