const assetUrls = import.meta.glob<string>("../assets/*.asset.json", {
  eager: true,
  import: "url",
});

function asset(name: string): string {
  const url = assetUrls[`../assets/${name}.webp.asset.json`];
  if (!url) throw new Error(`Imagem não encontrada: ${name}`);
  return url;
}

export const images = {
  capa: asset("atlas-capa"),
  apresentacao: asset("atlas-apresentacao"),
  garantia: asset("selo-garantia"),
};

export const plans = {
  completo: {
    name: "Plano Completo",
    title: "Atlas Visual de Mapas Astrais + 5 Bônus",
    price: "27,90",
    value: 27.9,
    checkoutUrl: "https://pay.wiapy.com/lW2uUlPuGpf1",
    contentId: "atlas-completo",
    trackingName: "Atlas Visual de Mapas Astrais - Plano Completo",
    features: [
      "120 fichas A4 em PDF",
      "10 módulos com 12 fichas cada",
      "Método de Leitura em 6 Passos",
      "Diagramas e exemplos práticos",
      "Bônus 1 — Flashcards",
      "Bônus 2 — Plano de 21 Dias",
      "Bônus 3 — Desafios Comentados",
      "Bônus 4 — Diário de Prática",
      "Bônus 5 — Roteiro de Comunicação",
      "Material digital para consulta individual",
      "Garantia de 7 dias, conforme condições do checkout",
    ],
  },
  essencial: {
    name: "Plano Essencial",
    title: "O Atlas Visual por dentro",
    price: "17,90",
    value: 17.9,
    checkoutUrl: "https://pay.wiapy.com/8-AITthlsMA",
    contentId: "atlas-essencial",
    trackingName: "Atlas Visual de Mapas Astrais - Plano Essencial",
    features: [
      "120 fichas visuais",
      "10 módulos organizados",
      "Acesso imediato por e-mail",
      "Garantia de 7 dias",
    ],
  },
} as const;

export type Plan = (typeof plans)[keyof typeof plans];

const sheetTitles = [
  "Anatomia de um mapa astral",
  "O círculo zodiacal de 360°",
  "Gêmeos: comunicação e diversidade",
  "Câncer: proteção e pertencimento",
  "Sagitário: exploração e significado",
  "Saturno: estrutura e responsabilidade",
  "Plutão: transformação e intensidade",
  "Casa 5: criatividade e expressão pessoal",
  "Casa 12: recolhimento e vida interior",
  "Quadratura: relação angular de 90°",
  "Como encontrar o regente de uma casa",
  "Dispositor e cadeias de disposições",
  "Como reconhecer temas que se repetem",
  "Ascendente e Descendente",
  "Os três dados fundamentais",
  "Hora local, fuso horário e UTC",
  "Erro frequente: horário de verão",
  "O que é zodíaco tropical",
  "Sistema de casas Placidus",
  "Mercúrio: pensamento e comunicação",
];

export const sheets = sheetTitles.map((title, index) => ({
  title,
  src: asset(`ficha-${String(index + 1).padStart(2, "0")}`),
}));

export const pains = [
  "Você olha a roda natal e se perde entre tantos símbolos.",
  "Conhece signos e planetas, mas confunde funções, casas e regências.",
  "Trava na hora de juntar planeta, signo, casa e aspectos em uma frase coerente.",
  "Estuda por dezenas de fontes e não sabe por onde começar uma leitura.",
];

export const methodSteps = [
  { name: "Identificar", text: "Localize o planeta ou ponto do mapa que será lido." },
  { name: "Qualificar", text: "Veja como o signo qualifica essa função." },
  { name: "Contextualizar", text: "Observe em qual casa esse fator atua." },
  { name: "Relacionar", text: "Acrescente os aspectos e as regências." },
  { name: "Priorizar", text: "Reconheça os temas que se repetem." },
  { name: "Sintetizar", text: "Organize tudo em uma interpretação coerente." },
];

export const modules = [
  {
    tag: "Módulos 01 e 02",
    title: "Anatomia do Mapa e Dados de Nascimento",
    count: "24 fichas",
    text: "Reconheça a roda zodiacal, símbolos, graus, casas e ângulos — e entenda a importância da data, hora, local e configuração correta do mapa natal.",
  },
  {
    tag: "Módulos 03 e 04",
    title: "Planetas e Signos",
    count: "24 fichas",
    text: "Estude as funções simbólicas dos planetas e as qualidades dos 12 signos, aprendendo a diferenciá-los antes de combinar seus significados.",
  },
  {
    tag: "Módulos 05 e 06",
    title: "Casas Astrológicas e Aspectos",
    count: "24 fichas",
    text: "Compreenda os contextos das 12 casas e reconheça conjunções, sextis, quadraturas, trígonos, oposições, orbes e configurações de aspectos.",
  },
  {
    tag: "Módulos 07 e 08",
    title: "Regências e Síntese Interpretativa",
    count: "24 fichas",
    text: "Regentes, dignidades, dispositores e retrogradação, seguidos de exercícios para conectar planeta, signo, casa e aspectos pelo Método de Leitura em 6 Passos.",
  },
  {
    tag: "Módulo 09",
    title: "Prática Guiada de Interpretação Natal",
    count: "12 fichas",
    text: "Preparação da leitura, organização das informações, identificação de temas prioritários e três estudos de caso para praticar.",
  },
  {
    tag: "Módulo 10",
    title: "Erros Frequentes, Limites e Ética",
    count: "12 fichas",
    text: "Evite interpretações isoladas, reconheça incertezas de cálculo, compreenda limites técnicos e comunique leituras com mais responsabilidade.",
  },
];

export const topics = [
  "Anatomia da roda zodiacal",
  "Signos, glifos e posições em graus",
  "Dados e hora de nascimento",
  "Zodíaco tropical e sistemas de casas",
  "Sol, Lua e planetas pessoais",
  "Júpiter, Saturno e planetas exteriores",
  "Os 12 signos e suas qualidades",
  "Elementos e modalidades dos signos",
  "As Casas 1 a 6",
  "As Casas 7 a 12",
  "Conjunção, sextil e quadratura",
  "Trígono, oposição e orbes",
  "Regências tradicionais e modernas",
  "Domicílio, exaltação, detrimento e queda",
  "Dispositores e regente do Ascendente",
  "Condições planetárias e retrogradação",
  "Como combinar planeta e signo",
  "Como combinar planeta e casa",
  "Como integrar planeta, signo e casa",
  "Como acrescentar aspectos à leitura",
  "Como reconhecer temas recorrentes",
  "Como organizar uma interpretação escrita",
  "Estudos de caso e checklists práticos",
  "Erros comuns, limites e ética na leitura",
];

export const audience = [
  "Estudantes iniciantes que querem entender a roda natal sem se perder em tantos símbolos.",
  "Quem já conhece signos e planetas, mas ainda confunde funções, casas e regências.",
  "Estudantes intermediários que precisam organizar uma sequência de interpretação.",
  "Quem sente dificuldade para combinar planeta, signo, casa e aspectos em uma frase coerente.",
  "Quem procura materiais visuais para revisar rapidamente conceitos astrológicos.",
  "Quem deseja praticar com exemplos resolvidos, estudos de caso e checklists.",
];

export const bonuses = [
  {
    title: "Flashcards",
    image: asset("bonus-flashcards"),
    text: "54 cartões de revisão com perguntas e respostas sobre símbolos, signos, planetas, casas, aspectos, regências e interpretação natal.",
    benefit: "Revise os conceitos essenciais sem precisar reler todo o atlas.",
  },
  {
    title: "Plano de 21 Dias",
    image: asset("bonus-plano-21-dias"),
    text: "Um cronograma prático para percorrer os 120 mapas em 20 dias de estudo, com o Dia 21 reservado à revisão e aplicação integrada.",
    benefit: "Saiba o que estudar a cada dia e mantenha uma sequência de aprendizagem.",
  },
  {
    title: "Desafios Comentados",
    image: asset("bonus-desafios"),
    text: "9 exercícios progressivos com respostas explicadas sobre graus, horários, casas, aspectos, orbes, regências e interpretação.",
    benefit: "Coloque os conceitos em prática e entenda o raciocínio por trás de cada resposta.",
  },
  {
    title: "Diário de Prática",
    image: asset("bonus-diario"),
    text: "Um caderno reutilizável para registrar interpretações, organizar observações, acompanhar dúvidas e identificar os pontos que precisam de revisão.",
    benefit: "Acompanhe seu próprio processo de estudo e transforme erros em próximos passos.",
  },
  {
    title: "Roteiro de Comunicação",
    image: asset("bonus-roteiro"),
    text: "Modelos de explicação e frases práticas para apresentar os fatores do mapa, conectar significados e comunicar incertezas sem fatalismo.",
    benefit: "Aprenda a colocar a interpretação em palavras simples, coerentes e responsáveis.",
  },
];

export const testimonials = [
  {
    quote:
      "Eu sempre travava na hora de juntar planeta, signo e casa numa mesma frase. Com as fichas na mesa, tudo ficou muito mais simples e prático de entender.",
    initials: "DR",
    name: "Daniela Rocha",
    role: "Estudante de Astrologia",
  },
  {
    quote:
      "O material é direto ao ponto e sem enrolação. Sempre que vou analisar um mapa natal, abro o PDF e consulto rapidinho o que preciso.",
    initials: "MB",
    name: "Mateus Barreto",
    role: "Praticante de Astrologia",
  },
  {
    quote:
      "As linhas visuais dos aspectos e as diferenças entre as casas me salvaram. Finalmente parei de confundir significado de casa com signo!",
    initials: "CS",
    name: "Carolina Silveira",
    role: "Aluna de formação",
  },
  {
    quote:
      "O roteiro de 6 passos me deu uma ordem certinha para começar. Antes eu olhava o mapa e ficava completamente perdida sem saber por onde iniciar.",
    initials: "LF",
    name: "Lúcia Fernandes",
    role: "Estudante iniciante",
  },
  {
    quote:
      "Uso as fichas impressas para acompanhar meus estudos. É muito gostoso de ler, bem organizado e com explicações que qualquer um entende.",
    initials: "AV",
    name: "André Villaça",
    role: "Atendimentos iniciais",
  },
  {
    quote:
      "Os 5 bônus valem demais, principalmente os flashcards para memorizar regências e símbolos. Recomendo para quem quer aprender de verdade.",
    initials: "JP",
    name: "Jorge Peralta",
    role: "Estudante autônomo",
  },
  {
    quote:
      "Ter os 10 módulos organizados em um único lugar mudou meu jeito de estudar. Ficou fácil achar qualquer informação em poucos segundos.",
    initials: "VS",
    name: "Valentina Soares",
    role: "Entusiasta de Astrologia",
  },
  {
    quote:
      "Achei a linguagem muito clara e acessível. Consegui tirar dúvidas antigas sobre graus, orbes e aspectos que nenhum livro explicava direito.",
    initials: "RS",
    name: "Ricardo Salinas",
    role: "Praticante de leitura natal",
  },
];

export const accessSteps = [
  {
    title: "Escolha seu acesso",
    text: "Confira os dois planos e os materiais incluídos em cada um.",
  },
  { title: "Finalize sua compra", text: "Faça o pagamento único pelo checkout do Atlas Visual." },
  {
    title: "Receba seus arquivos",
    text: "Após a confirmação, siga as instruções de entrega enviadas pela plataforma.",
  },
  { title: "Abra o atlas", text: "Acesse as fichas em PDF pelo celular, tablet ou computador." },
  {
    title: "Estude com um roteiro",
    text: "Comece pelos fundamentos e use os bônus para revisar e praticar.",
  },
];

export const faqs = [
  {
    q: "O Atlas Visual é físico ou digital?",
    a: "É um produto digital entregue em arquivos PDF. As 120 fichas principais foram planejadas em formato A4 e podem ser consultadas em dispositivos compatíveis. Nenhum material físico é enviado.",
  },
  {
    q: "O que vou receber na compra?",
    a: "O pacote completo inclui 120 fichas visuais de Astrologia Natal, organizadas em 10 módulos de 12 fichas, além dos cinco bônus: Flashcards, Plano de 21 Dias, Desafios Comentados, Diário de Prática e Roteiro de Comunicação.",
  },
  {
    q: "Preciso já saber Astrologia?",
    a: "Não é necessário ter conhecimento avançado. O material foi organizado para estudantes iniciantes e intermediários, começando pelos elementos básicos do mapa e avançando até a interpretação integrada.",
  },
  {
    q: "Preciso imprimir as fichas?",
    a: "Não. Você pode consultar o material digitalmente pelo celular, tablet ou computador. A impressão é opcional para uso pessoal.",
  },
  {
    q: "Como funciona o Método de Leitura em 6 Passos?",
    a: "É um roteiro de estudo que ajuda a organizar a interpretação por meio de seis etapas: identificar, qualificar, contextualizar, relacionar, priorizar e sintetizar. Ele ajuda a conectar informações sem depender apenas de combinações memorizadas.",
  },
  {
    q: "O material ensina planetas, signos, casas e aspectos?",
    a: "Sim. Os dez módulos abordam esses fundamentos e também dados de nascimento, sistemas de casas, regências, dignidades, dispositores, estudos de caso e cuidados de interpretação.",
  },
  {
    q: "Os cinco bônus estão incluídos?",
    a: "Sim, no Plano Completo. Você recebe Flashcards para revisão, Plano de 21 Dias para organizar os estudos, Desafios Comentados para praticar, Diário de Prática para acompanhar o aprendizado e Roteiro de Comunicação para explicar interpretações.",
  },
  {
    q: "O atlas faz previsões ou determina meu futuro?",
    a: "Não. O material tem finalidade educativa. Ele ensina conceitos e procedimentos da astrologia natal como sistema simbólico de interpretação, sem afirmar que esses significados determinam acontecimentos, características pessoais ou resultados.",
  },
  {
    q: "Posso compartilhar ou revender os PDFs?",
    a: "Não. A aquisição é destinada ao uso individual. O compartilhamento, a distribuição, a publicação ou a revenda dos arquivos dependem de autorização expressa do titular dos direitos.",
  },
  {
    q: "Qual é a garantia?",
    a: "A garantia proposta para o produto é de 7 dias, contados a partir da compra, conforme a política efetivamente disponibilizada no checkout.",
  },
];
