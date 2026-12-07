export const names = ["Lia", "Rafael", "Dona Amélia", "Caio", "Aurora"];
export const titles = [
  "A chave",
  "O álbum",
  "Depois da chuva",
  "Portas abertas",
  "A mesa de Aurora",
];
export const visits: [number, number[], string, string, string][] = [
  [
    0,
    [0, 5],
    "Preciso de silêncio pra estudar. Dá pra guardar a mesa da janela?",
    "Reservar até as cinco",
    "Juntar as mesas pra turma",
  ],
  [
    1,
    [0],
    "Minha bicicleta furou e ainda tenho uma caixa da sua avó. Posso deixar aqui?",
    "Guardar a caixa",
    "Ajudar a terminar a rota",
  ],
  [
    2,
    [1, 4, 3],
    "A receita do chocolate está atrás de uma foto. Reconhece essa menina de tranças?",
    "É a vó! Vamos montar um mural?",
    "Vamos copiar a receita no caderno",
  ],
  [
    3,
    [0, 4],
    "Eu ensaiava aqui com a Aurora. Agora só de pensar em ter plateia já tremo.",
    "Ensaiar com a porta fechada",
    "Começar com dois amigos",
  ],
  [
    0,
    [1, 5],
    "Passei na prova! O pessoal quer ajudar na reabertura. O que a gente faz?",
    "Escrever os convites",
    "Organizar um grupo de estudo",
  ],
  [
    1,
    [0, 6, 7],
    "A chuva levou a placa da entrada. Tenho uma hora antes da próxima entrega.",
    "Pintar outra juntos",
    "Pendurar uma luz na porta",
  ],
  [
    3,
    [0, 2],
    "Amanhã eu queria tentar de verdade. E se ninguém vier?",
    "Chamar a turma da Lia",
    "Fazer um encontro de família",
  ],
  [
    2,
    [1, 4, 6],
    "A Aurora não responde minhas mensagens. Ela acha que você vai trabalhar sozinha como ela.",
    "Pedir ajuda no atendimento",
    "Convidar a vó pra conversar",
  ],
  [
    1,
    [0, 5, 6, 7],
    "Todo mundo quer saber se aqui vai abrir no domingo. O que eu digo?",
    "Domingo é descanso",
    "Vamos fazer um rodízio",
  ],
  [
    4,
    [0, 4, 3],
    "Helena, eu fechei porque já não tinha tempo de sentar com ninguém. Hoje você tem um minuto?",
    "Sentar com a vó",
    "Chamar todos pra mesa",
  ],
];
export function memory(n: number, f: number[]) {
  switch (n) {
    case 2:
      return f[1] === 0
        ? "Achei nosso álbum na caixa que você guardou!"
        : "Rafael trouxe o álbum depois da última entrega.";
    case 4:
      return f[0] === 0
        ? "Aquela mesa quietinha salvou minha semana."
        : "Conheci dois colegas naquela mesa grande.";
    case 5:
      return f[1] === 1
        ? "Você me ajudou na rota. Hoje é minha vez."
        : "Obrigado por cuidar da encomenda.";
    case 6:
      return f[3] === 0
        ? "Depois daquele ensaio em segredo, respirei melhor."
        : "Meus amigos ficaram até o fim do ensaio!";
    case 7:
      return f[2] === 0
        ? "Ela viu as fotos do mural."
        : "Ela leu a receita no seu caderno.";
    case 8:
      return f[5] === 0
        ? "A placa nova ficou linda!"
        : "Aquela luz dá pra ver lá da esquina!";
    case 9:
      return f[7] === 0
        ? "Amélia me contou que agora ela ajuda no balcão."
        : "Amélia disse que você queria conversar.";
    default:
      return "";
  }
}
export const fresh = () => ({
  day: 0,
  choices: Array<number>(10).fill(-1),
  paid: Array<number>(10).fill(-1),
});
export function load() {
  try {
    const data = JSON.parse(localStorage.getItem("cafe-story-1") || "null");
    if (
      data?.paid?.length === 10 &&
      data.choices?.length === 10 &&
      Number.isInteger(data.day) &&
      data.day >= 0 &&
      data.day <= 5
    )
      return data as ReturnType<typeof fresh>;
  } catch {}
  return fresh();
}
