"use client";

import { useEffect, useMemo, useState } from "react";

type Category = {
  id: string;
  number: number;
  name: string;
  icon: string;
  note: string;
};

type Saying = {
  id: number;
  categoryId: string;
  num: number;
  en: string;
  pt: string;
  situation: string;
  example: string;
  examplePt: string;
};

const CATEGORIES: Category[] = [
  { id: "cat-1", number: 1, name: "Wisdom and life lessons", icon: "🦉", note: "" },
  { id: "cat-2", number: 2, name: "Caution and common sense", icon: "🛡️", note: "" },
  { id: "cat-3", number: 3, name: "Human behavior and relationships", icon: "🤝", note: "" },
  { id: "cat-4", number: 4, name: "Work, success and perseverance", icon: "🚀", note: "" },
  { id: "cat-5", number: 5, name: "Short, witty and sarcastic sayings", icon: "😏", note: "" },
];

const SAYINGS: Saying[] = [
  { id: 1, categoryId: "cat-1", num: 1, en: "Better safe than sorry.", pt: "É melhor prevenir do que remediar.", situation: "Uma amiga vai viajar e vê previsão de chuva. Você sugere que ela leve um guarda-chuva, mesmo sem certeza de que vai chover.", example: "Take an umbrella. Better safe than sorry.", examplePt: "Leve um guarda-chuva. É melhor prevenir do que remediar." },
  { id: 2, categoryId: "cat-1", num: 2, en: "Actions speak louder than words.", pt: "Atitudes valem mais do que palavras.", situation: "Um colega diz que vai ajudar a equipe, mas nunca aparece quando alguém precisa. Você lembra que promessas precisam vir acompanhadas de atitudes.", example: "He says he supports us, but actions speak louder than words.", examplePt: "Ele diz que nos apoia, mas atitudes valem mais do que palavras." },
  { id: 3, categoryId: "cat-1", num: 3, en: "Practice what you preach.", pt: "Pratique aquilo que você prega.", situation: "Um gerente cobra pontualidade de todos, mas costuma chegar atrasado. A equipe pode dizer que ele deveria seguir o próprio conselho.", example: "If you want us to be on time, practice what you preach.", examplePt: "Se você quer que a gente seja pontual, pratique aquilo que você prega." },
  { id: 4, categoryId: "cat-1", num: 4, en: "Do as I say, not as I do.", pt: "Faça o que eu digo, não o que eu faço.", situation: "Um pai pede aos filhos que não comam doces antes do jantar, enquanto ele mesmo está comendo chocolate. Ele reconhece a própria contradição com humor.", example: "I know I'm eating chocolate, but do as I say, not as I do.", examplePt: "Eu sei que estou comendo chocolate, mas faça o que eu digo, não o que eu faço." },
  { id: 5, categoryId: "cat-1", num: 5, en: "Honesty is the best policy.", pt: "A honestidade é sempre o melhor caminho.", situation: "Uma funcionária comete um erro em um relatório e pensa em escondê-lo. A colega a aconselha a contar a verdade e corrigir o problema.", example: "Tell your manager what happened. Honesty is the best policy.", examplePt: "Conte ao seu gerente o que aconteceu. A honestidade é sempre o melhor caminho." },
  { id: 6, categoryId: "cat-1", num: 6, en: "Two wrongs don't make a right.", pt: "Dois erros não fazem um acerto.", situation: "Alguém quer se vingar de uma ofensa fazendo algo igualmente cruel. Um amigo lembra que revidar não torna a situação justa.", example: "Don't ruin his project just because he ruined yours. Two wrongs don't make a right.", examplePt: "Não estrague o projeto dele só porque ele estragou o seu. Dois erros não fazem um acerto." },
  { id: 7, categoryId: "cat-1", num: 7, en: "Live and learn.", pt: "Vivendo e aprendendo.", situation: "Depois de reservar um hotel sem conferir a localização, você percebe que ele fica longe de tudo e decide pesquisar melhor na próxima viagem.", example: "I should have checked the location first. Live and learn.", examplePt: "Eu devia ter conferido a localização antes. Vivendo e aprendendo." },
  { id: 8, categoryId: "cat-1", num: 8, en: "You can't have your cake and eat it too.", pt: "Não dá para ter tudo ao mesmo tempo.", situation: "Uma pessoa quer aceitar um emprego em outra cidade, mas também quer continuar morando perto de casa. Você explica que talvez ela precise escolher.", example: "You want the new job but don't want to move? You can't have your cake and eat it too.", examplePt: "Você quer o emprego novo, mas não quer se mudar? Não dá para ter tudo ao mesmo tempo." },
  { id: 9, categoryId: "cat-1", num: 9, en: "The grass is always greener on the other side.", pt: "A grama do vizinho é sempre mais verde.", situation: "Uma amiga acha que a vida dos colegas nas redes sociais é perfeita. Você lembra que as pessoas costumam mostrar só o lado bom.", example: "You think everyone else's job is perfect, but the grass is always greener on the other side.", examplePt: "Você acha que o emprego de todo mundo é perfeito, mas a grama do vizinho é sempre mais verde." },
  { id: 10, categoryId: "cat-1", num: 10, en: "If it ain't broke, don't fix it.", pt: "Em time que está ganhando não se mexe.", situation: "A equipe quer trocar um processo simples que funciona bem só para experimentar uma ferramenta nova. Alguém sugere não complicar o que já dá certo.", example: "The current system works well. If it ain't broke, don't fix it.", examplePt: "O sistema atual funciona bem. Em time que está ganhando não se mexe." },
  { id: 47, categoryId: "cat-1", num: 11, en: "In the blink of an eye.", pt: "Num piscar de olhos.", situation: "Você conta que o show passou muito rápido e que, quando percebeu, já era hora de ir embora.", example: "The concert was over in the blink of an eye.", examplePt: "O show acabou num piscar de olhos." },
  { id: 48, categoryId: "cat-1", num: 12, en: "Train of thought.", pt: "Linha de raciocínio / sequência de pensamentos.", situation: "No meio de uma explicação, alguém interrompe você e, quando a conversa volta ao assunto, você não lembra mais o que ia dizer.", example: "Sorry, I lost my train of thought. What was I saying?", examplePt: "Desculpe, perdi minha linha de raciocínio. O que eu estava dizendo?" },
  { id: 11, categoryId: "cat-2", num: 1, en: "Look before you leap.", pt: "Pense antes de agir.", situation: "Um amigo quer assinar um contrato sem ler as condições. Você pede que ele confira os detalhes antes de tomar uma decisão.", example: "Read the contract carefully. Look before you leap.", examplePt: "Leia o contrato com atenção. Pense antes de agir." },
  { id: 12, categoryId: "cat-2", num: 2, en: "Don't count your chickens before they hatch.", pt: "Não conte com algo antes de acontecer.", situation: "Uma pessoa comemora uma promoção antes de receber a confirmação oficial. Você recomenda esperar o resultado definitivo.", example: "Wait for the official offer. Don't count your chickens before they hatch.", examplePt: "Espere a proposta oficial. Não conte com algo antes de acontecer." },
  { id: 13, categoryId: "cat-2", num: 3, en: "A word to the wise is enough.", pt: "Para bom entendedor, meia palavra basta.", situation: "Um colega está prestes a repetir um erro que já causou problemas. Você dá um aviso curto, esperando que ele entenda a dica.", example: "The last person who ignored that warning got in trouble. A word to the wise is enough.", examplePt: "A última pessoa que ignorou esse aviso se meteu em problemas. Para bom entendedor, meia palavra basta." },
  { id: 14, categoryId: "cat-2", num: 4, en: "Better late than never.", pt: "Antes tarde do que nunca.", situation: "Uma amiga finalmente começa a estudar inglês, embora diga que deveria ter começado anos atrás. Você a incentiva a continuar.", example: "You finally signed up for classes? Better late than never.", examplePt: "Finalmente se matriculou nas aulas? Antes tarde do que nunca." },
  { id: 15, categoryId: "cat-2", num: 5, en: "Don't put all your eggs in one basket.", pt: "Não coloque todos os ovos na mesma cesta.", situation: "Alguém pretende investir todas as economias em uma única empresa. Você sugere dividir o investimento para reduzir o risco.", example: "Consider a few different investments. Don't put all your eggs in one basket.", examplePt: "Considere alguns investimentos diferentes. Não coloque todos os ovos na mesma cesta." },
  { id: 44, categoryId: "cat-2", num: 6, en: "Easier said than done.", pt: "Falar é fácil, difícil fazer.", situation: "Um amigo diz que basta manter a calma durante uma apresentação importante. Você concorda que, na prática, é bem mais difícil.", example: "Staying calm sounds simple, but it's easier said than done.", examplePt: "Manter a calma parece simples, mas falar é fácil, difícil fazer." },
  { id: 45, categoryId: "cat-2", num: 7, en: "Out of sight, out of mind.", pt: "O que os olhos não veem, o coração não sente.", situation: "Depois de guardar os biscoitos fora da vista, você percebe que parou de pensar neles e brinca com essa ideia.", example: "I put the cookies in the cupboard. Out of sight, out of mind.", examplePt: "Guardei os biscoitos no armário. O que os olhos não veem, o coração não sente." },
  { id: 16, categoryId: "cat-3", num: 1, en: "People who live in glass houses shouldn't throw stones.", pt: "Quem tem telhado de vidro não deve jogar pedras.", situation: "Uma pessoa critica os atrasos dos colegas, embora ela mesma chegue atrasada com frequência. Alguém aponta a hipocrisia.", example: "You miss deadlines too, so people who live in glass houses shouldn't throw stones.", examplePt: "Você também perde prazos, então quem tem telhado de vidro não deve jogar pedras." },
  { id: 17, categoryId: "cat-3", num: 2, en: "Birds of a feather flock together.", pt: "Diga-me com quem andas e te direi quem és.", situation: "Você nota que dois amigos têm os mesmos hábitos e interesses e comenta que pessoas parecidas costumam se aproximar.", example: "They both love hiking and old movies. Birds of a feather flock together.", examplePt: "Os dois adoram fazer trilhas e filmes antigos. Diga-me com quem andas e te direi quem és." },
  { id: 18, categoryId: "cat-3", num: 3, en: "You reap what you sow.", pt: "Você colhe o que planta.", situation: "Um estudante que se dedicou durante o semestre consegue uma boa nota. A família diz que o resultado veio do esforço dele.", example: "She studied consistently and earned that result. You reap what you sow.", examplePt: "Ela estudou com dedicação e conquistou esse resultado. Você colhe o que planta." },
  { id: 19, categoryId: "cat-3", num: 4, en: "What goes around comes around.", pt: "Aqui se faz, aqui se paga.", situation: "Um colega que costumava tratar os outros com desrespeito agora precisa da ajuda deles. Você comenta que as atitudes têm consequências.", example: "He was unkind to everyone, and now nobody will help him. What goes around comes around.", examplePt: "Ele foi grosseiro com todo mundo, e agora ninguém quer ajudá-lo. Aqui se faz, aqui se paga." },
  { id: 20, categoryId: "cat-3", num: 5, en: "Like father, like son.", pt: "Tal pai, tal filho.", situation: "Um menino começa a consertar bicicletas e demonstra a mesma habilidade que o pai mecânico. Você comenta sobre a semelhança entre os dois.", example: "He learned to fix bikes just like his dad. Like father, like son.", examplePt: "Ele aprendeu a consertar bicicletas como o pai. Tal pai, tal filho." },
  { id: 21, categoryId: "cat-3", num: 6, en: "It takes two to tango.", pt: "Uma relação ou conflito depende da participação dos dois.", situation: "Duas pessoas discutem e cada uma culpa a outra. Você lembra que, para resolver o conflito, ambas precisam participar.", example: "You both need to listen and compromise. It takes two to tango.", examplePt: "Vocês dois precisam ouvir e ceder um pouco. Uma relação ou conflito depende da participação dos dois." },
  { id: 22, categoryId: "cat-3", num: 7, en: "You can't judge a book by its cover.", pt: "Não julgue pelas aparências.", situation: "Uma candidata parece tímida na entrevista, mas apresenta ideias excelentes. Você aconselha a equipe a não tirar conclusões pela primeira impressão.", example: "She seemed quiet at first, but she led the whole project. You can't judge a book by its cover.", examplePt: "Ela pareceu quieta no começo, mas liderou o projeto inteiro. Não julgue pelas aparências." },
  { id: 23, categoryId: "cat-3", num: 8, en: "Sit on the fence.", pt: "Ficar em cima do muro.", situation: "Durante uma discussão sobre duas opções, alguém evita dizer qual prefere para não desagradar nenhum dos lados.", example: "We need your opinion, not for you to sit on the fence.", examplePt: "Precisamos da sua opinião, não que você fique em cima do muro." },
  { id: 41, categoryId: "cat-3", num: 9, en: "Give someone an inch, and they'll take a mile.", pt: "Você dá a mão, e a pessoa quer o braço.", situation: "Você faz um pequeno favor para um conhecido, e ele passa a pedir cada vez mais, como se você estivesse sempre disponível.", example: "I let him borrow my car once, and now he asks every weekend. Give someone an inch, and they'll take a mile.", examplePt: "Emprestei meu carro uma vez, e agora ele pede todo fim de semana. Você dá a mão, e a pessoa quer o braço." },
  { id: 43, categoryId: "cat-3", num: 10, en: "I am feeling under the weather.", pt: "Não estou me sentindo muito bem.", situation: "Um colega pergunta por que você vai sair mais cedo. Você explica, de maneira informal, que não está se sentindo bem.", example: "I'm going to head home. I'm feeling under the weather.", examplePt: "Vou para casa. Não estou me sentindo muito bem." },
  { id: 46, categoryId: "cat-3", num: 11, en: "Great minds think alike.", pt: "Grandes mentes pensam igual.", situation: "Você e uma amiga aparecem com a mesma ideia para um presente e brincam que pensaram exatamente a mesma coisa.", example: "I was thinking of getting her a cookbook too. Great minds think alike!", examplePt: "Eu também estava pensando em dar um livro de receitas para ela. Grandes mentes pensam igual!" },
  { id: 24, categoryId: "cat-4", num: 1, en: "No pain, no gain.", pt: "Sem esforço, não há recompensa.", situation: "Uma pessoa está cansada durante o treino e pensa em parar. O instrutor a incentiva a continuar com segurança para alcançar seus objetivos.", example: "Keep going at your own pace. No pain, no gain.", examplePt: "Continue no seu ritmo. Sem esforço, não há recompensa." },
  { id: 25, categoryId: "cat-4", num: 2, en: "The early bird catches the worm.", pt: "Deus ajuda quem cedo madruga.", situation: "Você aconselha um amigo a chegar cedo à feira para conseguir os melhores produtos antes que acabem.", example: "Let's get to the market when it opens. The early bird catches the worm.", examplePt: "Vamos chegar à feira quando abrir. Deus ajuda quem cedo madruga." },
  { id: 26, categoryId: "cat-4", num: 3, en: "Where there's a will, there's a way.", pt: "Querer é poder!", situation: "Uma estudante quer fazer um curso, mas acha que sua rotina cheia vai impedi-la. Você sugere procurar uma forma de encaixar os estudos.", example: "You can study online after work. Where there's a will, there's a way.", examplePt: "Você pode estudar on-line depois do trabalho. Querer é poder!" },
  { id: 27, categoryId: "cat-4", num: 4, en: "Don't bite off more than you can chew.", pt: "Não dê um passo maior que a perna.", situation: "Um colega aceita mais tarefas do que consegue concluir no prazo. Você o aconselha a assumir apenas o que dá conta.", example: "Take one project at a time. Don't bite off more than you can chew.", examplePt: "Pegue um projeto de cada vez. Não dê um passo maior que a perna." },
  { id: 28, categoryId: "cat-4", num: 5, en: "Every cloud has a silver lining.", pt: "Há males que vêm para o bem.", situation: "Depois de perder o emprego, uma pessoa encontra uma vaga que combina mais com seus objetivos. Um amigo a ajuda a enxergar o lado positivo.", example: "Losing that job led you to a better opportunity. Every cloud has a silver lining.", examplePt: "Perder aquele emprego levou você a uma oportunidade melhor. Há males que vêm para o bem." },
  { id: 29, categoryId: "cat-4", num: 6, en: "When the going gets tough, the tough get going.", pt: "Quando as coisas ficam difíceis, os fortes seguem em frente.", situation: "Um projeto importante enfrenta vários problemas perto do prazo. A equipe decide se organizar e continuar trabalhando em vez de desistir.", example: "We've hit a few problems, but when the going gets tough, the tough get going.", examplePt: "Tivemos alguns problemas, mas quando as coisas ficam difíceis, os fortes seguem em frente." },
  { id: 30, categoryId: "cat-4", num: 7, en: "Practice makes perfect.", pt: "A prática leva à perfeição.", situation: "Uma aluna de piano fica frustrada por errar uma música nova. O professor lembra que repetir os trechos ajuda a melhorar.", example: "Keep practicing that difficult part. Practice makes perfect.", examplePt: "Continue praticando esse trecho difícil. A prática leva à perfeição." },
  { id: 31, categoryId: "cat-4", num: 8, en: "So far, so good.", pt: "Por enquanto, tudo bem.", situation: "Durante uma viagem de carro, alguém pergunta se está tudo correndo bem. Você responde que sim até aquele momento.", example: "How's the road trip going? So far, so good.", examplePt: "Como está indo a viagem de carro? Por enquanto, tudo bem." },
  { id: 42, categoryId: "cat-4", num: 9, en: "Some misfortunes turn out for the best.", pt: "Alguns infortúnios acabam sendo para o melhor.", situation: "Você perde o trem e, enquanto espera o próximo, encontra por acaso um antigo amigo na estação. A situação ruim acaba trazendo algo bom.", example: "Missing that train helped us reconnect. Some misfortunes turn out for the best.", examplePt: "Perder aquele trem nos ajudou a nos reencontrar. Alguns infortúnios acabam sendo para o melhor." },
  { id: 32, categoryId: "cat-5", num: 1, en: "Easy come, easy go.", pt: "O que vem fácil, vai fácil.", situation: "Alguém ganha um prêmio em dinheiro e gasta tudo rapidamente. Um amigo comenta que o dinheiro chegou e foi embora com a mesma facilidade.", example: "He won some money and spent it all in a week. Easy come, easy go.", examplePt: "Ele ganhou um dinheiro e gastou tudo em uma semana. O que vem fácil, vai fácil." },
  { id: 33, categoryId: "cat-5", num: 2, en: "Talk is cheap.", pt: "Falar é fácil.", situation: "Uma pessoa promete há meses que vai ajudar na mudança, mas nunca aparece para ajudar. Você comenta que é hora de agir, não só prometer.", example: "You keep saying you'll help, but talk is cheap.", examplePt: "Você continua dizendo que vai ajudar, mas falar é fácil." },
  { id: 34, categoryId: "cat-5", num: 3, en: "It is what it is.", pt: "É o que é; fazer o quê?", situation: "O voo atrasa por causa do mau tempo e não há nada que você possa fazer. Você aceita a situação e pensa no próximo passo.", example: "The flight is delayed again. It is what it is.", examplePt: "O voo atrasou de novo. É o que é; fazer o quê?" },
  { id: 35, categoryId: "cat-5", num: 4, en: "That's the pot calling the kettle black.", pt: "É o sujo falando do mal lavado.", situation: "Uma pessoa bagunceira critica a casa desorganizada de outra. Você aponta, com ironia, que ela está fazendo exatamente a mesma coisa.", example: "You're criticizing his messy desk? That's the pot calling the kettle black.", examplePt: "Você está criticando a mesa bagunçada dele? É o sujo falando do mal lavado." },
  { id: 36, categoryId: "cat-5", num: 5, en: "Ignorance is bliss.", pt: "A ignorância é uma bênção.", situation: "Uma pessoa prefere não conferir os comentários negativos sobre um filme antes de assisti-lo, para aproveitar a experiência sem preconceitos.", example: "I don't want to read the reviews before the movie. Ignorance is bliss.", examplePt: "Não quero ler as críticas antes do filme. A ignorância é uma bênção." },
  { id: 37, categoryId: "cat-5", num: 6, en: "Desperate times call for desperate measures.", pt: "Tempos desesperados exigem medidas desesperadas.", situation: "Uma equipe precisa entregar um trabalho urgente e decide fazer uma reunião fora do horário habitual para resolver tudo a tempo.", example: "The deadline is tomorrow, so we're working late. Desperate times call for desperate measures.", examplePt: "O prazo é amanhã, então vamos trabalhar até mais tarde. Tempos desesperados exigem medidas desesperadas." },
  { id: 38, categoryId: "cat-5", num: 7, en: "You win some, you lose some.", pt: "Às vezes você ganha, às vezes perde.", situation: "Depois de perder uma partida disputada, seu amigo fica decepcionado. Você o consola dizendo que nem sempre dá para vencer.", example: "We played well, but they were better today. You win some, you lose some.", examplePt: "Jogamos bem, mas eles foram melhores hoje. Às vezes você ganha, às vezes perde." },
  { id: 39, categoryId: "cat-5", num: 8, en: "Figure it out!", pt: "Dê seus pulos! / Dê um jeito!", situation: "Um chefe impaciente responde assim quando alguém pede ajuda para resolver um problema. A expressão pode soar rude ou autoritária.", example: "I can't solve this alone. — Figure it out!", examplePt: "Não consigo resolver isso sozinho. — Dê um jeito!" },
  { id: 40, categoryId: "cat-5", num: 9, en: "Don't beat around the bush.", pt: "Não fique enrolando! / Vá direto ao ponto!", situation: "Durante uma conversa séria, alguém demora para contar o que aconteceu. Você pede que vá direto ao assunto.", example: "We don't have much time, so don't beat around the bush.", examplePt: "Não temos muito tempo, então não fique enrolando." },
];

const STORAGE_KEY = "idiomvault_single_card_v2";
const BASE_BUTTON =
  "py-3.5 px-3 rounded-2xl border font-bold text-xs sm:text-sm flex items-center justify-center gap-1.5 transition active:scale-95 shadow-sm";

function shuffleArray<T,>(items: T[]) {
  const shuffled = [...items];
  for (let index = shuffled.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    [shuffled[index], shuffled[swapIndex]] = [shuffled[swapIndex], shuffled[index]];
  }
  return shuffled;
}

function SpeakerIcon() {
  return (
    <svg className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" />
    </svg>
  );
}

export default function Home() {
  const [activeCategory, setActiveCategory] = useState("all");
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [isShuffled, setIsShuffled] = useState(false);
  const [direction, setDirection] = useState<"EN_TO_PT" | "PT_TO_EN">("EN_TO_PT");
  const [masteredIds, setMasteredIds] = useState<Set<number>>(() => new Set());
  const [darkMode, setDarkMode] = useState(false);
  const [hasLoadedPreferences, setHasLoadedPreferences] = useState(false);
  const [toast, setToast] = useState("");
  const [openTip, setOpenTip] = useState<"situation" | "example" | null>(null);

  const deck = useMemo(() => {
    const filtered =
      activeCategory === "all"
        ? SAYINGS
        : SAYINGS.filter((saying) => saying.categoryId === activeCategory);
    return isShuffled ? shuffleArray(filtered) : filtered;
  }, [activeCategory, isShuffled]);

  const current = deck[currentIndex] ?? deck[0];
  const category = CATEGORIES.find((item) => item.id === current?.categoryId);
  const isEnglishFront = direction === "EN_TO_PT";
  const frontText = current ? (isEnglishFront ? current.en : current.pt) : "";
  const backText = current ? (isEnglishFront ? current.pt : current.en) : "";
  const isMastered = current ? masteredIds.has(current.id) : false;
  const progress = deck.length ? ((currentIndex + 1) / deck.length) * 100 : 0;

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const saved = JSON.parse(raw) as { masteredIds?: unknown; darkMode?: unknown };
        if (Array.isArray(saved.masteredIds)) {
          setMasteredIds(new Set(saved.masteredIds.filter((id): id is number => Number.isInteger(id))));
        }
        if (typeof saved.darkMode === "boolean") {
          setDarkMode(saved.darkMode);
        } else {
          setDarkMode(window.matchMedia("(prefers-color-scheme: dark)").matches);
        }
      } else {
        setDarkMode(window.matchMedia("(prefers-color-scheme: dark)").matches);
      }
    } catch (error) {
      console.warn("Could not read saved preferences:", error);
    } finally {
      setHasLoadedPreferences(true);
    }
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", darkMode);
    document.documentElement.classList.toggle("light", !darkMode);
  }, [darkMode]);

  useEffect(() => {
    if (!hasLoadedPreferences) return;
    try {
      window.localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ masteredIds: Array.from(masteredIds), darkMode }),
      );
    } catch (error) {
      console.warn("Could not persist saved preferences:", error);
    }
  }, [darkMode, hasLoadedPreferences, masteredIds]);

  useEffect(() => {
    setCurrentIndex(0);
    setIsFlipped(false);
  }, [activeCategory, isShuffled]);

  useEffect(() => {
    setOpenTip(null);
  }, [current?.id, isFlipped]);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(""), 2500);
    return () => window.clearTimeout(timer);
  }, [toast]);

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      const target = event.target;
      if (
        target instanceof HTMLElement &&
        (target.isContentEditable ||
          ["INPUT", "TEXTAREA", "SELECT", "BUTTON", "A"].includes(target.tagName))
      ) {
        return;
      }

      if (event.code === "Space") {
        event.preventDefault();
        setIsFlipped((flipped) => !flipped);
      } else if (event.key === "ArrowRight") {
        event.preventDefault();
        setIsFlipped(false);
        setCurrentIndex((index) => (index + 1) % deck.length);
      } else if (event.key === "ArrowLeft") {
        event.preventDefault();
        setIsFlipped(false);
        setCurrentIndex((index) => (index - 1 + deck.length) % deck.length);
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [deck.length]);

  function speak(text: string, language: string) {
    if (!("speechSynthesis" in window)) {
      setToast("Audio pronunciation is not supported in this browser.");
      return;
    }
    try {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = language;
      utterance.rate = 0.95;
      window.speechSynthesis.speak(utterance);
    } catch (error) {
      console.error("Could not play pronunciation:", error);
      setToast("Unable to play audio.");
    }
  }

  async function copySaying() {
    if (!current) return;
    try {
      await navigator.clipboard.writeText(`${current.en} – ${current.pt}`);
      setToast("Copied to clipboard!");
    } catch (error) {
      console.error("Could not copy expression:", error);
      setToast("Failed to copy text. Check clipboard permissions.");
    }
  }

  function toggleMastered() {
    if (!current) return;
    setMasteredIds((ids) => {
      const updated = new Set(ids);
      if (updated.has(current.id)) {
        updated.delete(current.id);
        setToast("Removed from mastered list");
      } else {
        updated.add(current.id);
        setToast("Marked as mastered! ✓");
      }
      return updated;
    });
  }

  const categoryOptions = [
    { id: "all", icon: "📚", title: `All (${SAYINGS.length})` },
    ...CATEGORIES.map((item) => ({
      id: item.id,
      icon: item.icon,
      title: `${item.number}. ${item.name} (${SAYINGS.filter((s) => s.categoryId === item.id).length})`,
    })),
  ];
  const activeCategoryIndex = categoryOptions.findIndex((option) => option.id === activeCategory);

  function moveCategory(step: number) {
    const nextIndex = (activeCategoryIndex + step + categoryOptions.length) % categoryOptions.length;
    setActiveCategory(categoryOptions[nextIndex].id);
  }

  return (
    <div className="flex min-h-screen flex-col bg-slate-50 font-sans text-slate-900 antialiased transition-colors duration-200 selection:bg-indigo-500 selection:text-white dark:bg-slate-950 dark:text-slate-100">
      {toast && (
        <div role="status" className="fixed bottom-5 right-5 z-50 rounded-xl border border-slate-700/70 bg-slate-900 px-4 py-2.5 text-xs font-semibold text-white shadow-lg dark:bg-slate-800 sm:text-sm">
          {toast}
        </div>
      )}

      <header className="sticky top-0 z-30 w-full border-b border-slate-200/80 bg-white/80 backdrop-blur-md dark:border-slate-800/80 dark:bg-slate-900/80">
        <div className="mx-auto flex h-14 max-w-4xl items-center justify-between gap-3 px-4 sm:h-16 sm:px-6">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-600 to-violet-600 text-white shadow-sm">
              <svg className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 5h12M9 3v2m1.048 9.5A18.022 18.022 0 016.412 9m6.088 9h7M11 21l5-10 5 10M12.751 5C11.783 10.77 8.07 15.61 3 18.129" />
              </svg>
            </div>
            <span className="bg-gradient-to-r from-indigo-600 to-violet-600 bg-clip-text text-base font-extrabold tracking-tight text-transparent dark:from-indigo-400 dark:to-violet-400 sm:text-lg">
              DannerIdiomas
            </span>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                setDirection((value) => (value === "EN_TO_PT" ? "PT_TO_EN" : "EN_TO_PT"));
                setIsFlipped(false);
              }}
              className="flex items-center gap-1.5 rounded-xl bg-slate-100 px-3 py-1.5 text-xs font-bold text-slate-700 transition hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700 sm:text-sm"
              title="Switch front and back languages"
            >
              {isEnglishFront ? "🇺🇸 EN → 🇧🇷 PT" : "🇧🇷 PT → 🇺🇸 EN"}
            </button>
            <button
              type="button"
              onClick={() => setDarkMode((value) => !value)}
              aria-label="Toggle dark mode"
              className="rounded-xl bg-slate-100 p-2 text-slate-700 transition hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
            >
              {darkMode ? (
                <svg className="h-5 w-5 text-amber-400" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
                </svg>
              ) : (
                <svg className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
                </svg>
              )}
            </button>
          </div>
        </div>
        <div className="border-t border-slate-100 bg-slate-50/70 dark:border-slate-800/70 dark:bg-slate-900/50">
          <div className="mx-auto flex max-w-4xl items-center gap-1 px-2 py-2.5 sm:px-4">
            <button
              type="button"
              onClick={() => moveCategory(-1)}
              aria-label="Categoria anterior"
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-lg text-slate-500 transition hover:bg-slate-200 dark:text-slate-300 dark:hover:bg-slate-800"
            >
              ←
            </button>
            <nav
              aria-label="Expression categories"
              className="no-scrollbar flex flex-1 items-center justify-start gap-2 overflow-x-auto px-1"
            >
              {categoryOptions.map((option) => (
                <button
                  type="button"
                  key={option.id}
                  onClick={() => setActiveCategory(option.id)}
                  aria-label={option.title}
                  title={option.title}
                  aria-pressed={activeCategory === option.id}
                  className={
                    activeCategory === option.id
                      ? "flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-indigo-600 text-base shadow-sm ring-2 ring-indigo-200 transition dark:ring-indigo-800"
                      : "flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-slate-200 bg-white text-base transition hover:border-indigo-400 dark:border-slate-700 dark:bg-slate-800"
                  }
                >
                  {option.icon}
                </button>
              ))}
            </nav>
            <button
              type="button"
              onClick={() => moveCategory(1)}
              aria-label="Próxima categoria"
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-lg text-slate-500 transition hover:bg-slate-200 dark:text-slate-300 dark:hover:bg-slate-800"
            >
              →
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col items-center justify-center gap-5 px-4 py-6 sm:px-6 sm:py-8">
        {category?.note && (
          <div className="w-full rounded-xl border border-violet-200/80 bg-violet-50 px-4 py-2 text-center text-xs font-medium text-violet-800 dark:border-violet-800/60 dark:bg-violet-950/40 dark:text-violet-200 sm:text-sm">
            {category.note}
          </div>
        )}

        <div className="w-full space-y-2">
          <div className="flex items-center justify-between text-xs font-bold sm:text-sm">
            <span className="text-sm text-slate-800 dark:text-slate-100 sm:text-base">
              Card {currentIndex + 1} of {deck.length}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-700 dark:border-emerald-800/60 dark:bg-emerald-950/70 dark:text-emerald-300">
              <span>✓</span>
              <span>Mastered: {masteredIds.size} / {SAYINGS.length}</span>
            </span>
          </div>
          <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
            <div
              className="h-full rounded-full bg-gradient-to-r from-indigo-600 to-violet-600 transition-all duration-300"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        <div className="perspective-1000 w-full">
          <div
            className={`preserve-3d relative min-h-[340px] w-full cursor-pointer select-none sm:min-h-[400px] ${isFlipped ? "is-flipped" : ""}`}
            onClick={() => setIsFlipped((value) => !value)}
            role="group"
            tabIndex={0}
            aria-label="Flashcard. Press Space to flip."
            onKeyDown={(event) => {
              if (event.target === event.currentTarget && event.key === "Enter") {
                setIsFlipped((value) => !value);
              }
            }}
          >
            <div className="backface-hidden absolute inset-0 flex flex-col justify-between rounded-3xl border-2 border-slate-200/90 bg-white p-6 shadow-xl shadow-slate-200/60 transition-colors hover:border-indigo-400 dark:border-slate-800 dark:bg-slate-900 dark:shadow-none dark:hover:border-indigo-600 sm:p-10">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-indigo-200/60 bg-indigo-50 px-3 py-1 text-xs font-bold text-indigo-700 dark:border-indigo-800/60 dark:bg-indigo-950/80 dark:text-indigo-300">
                  {category ? `${category.icon} ${category.number}. ${category.name}` : ""}
                </span>
                <div className="flex items-center gap-2">
                  {isMastered && (
                    <span className="rounded-full bg-emerald-100 px-2.5 py-1 text-xs font-bold text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300">
                      ✓ Mastered
                    </span>
                  )}
                  <button
                    type="button"
                    onClick={(event) => {
                      event.stopPropagation();
                      speak(frontText, isEnglishFront ? "en-US" : "pt-BR");
                    }}
                    className="rounded-xl bg-slate-100 p-2.5 text-slate-700 transition hover:bg-indigo-100 active:scale-95 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-indigo-900/60"
                    title="Listen to pronunciation"
                    aria-label="Listen to pronunciation"
                  >
                    <SpeakerIcon />
                  </button>
                </div>
              </div>
              <div className="my-auto space-y-3 py-6 text-center">
                <span className="inline-block text-[11px] font-extrabold uppercase tracking-widest text-slate-400 dark:text-slate-500">
                  {isEnglishFront ? "🇺🇸 English Saying" : "🇧🇷 Expressão em Português"}
                </span>
                <h1 className="text-2xl font-extrabold leading-tight tracking-tight text-slate-900 dark:text-white sm:text-4xl">
                  {frontText}
                </h1>
              </div>
              <div className="flex items-center justify-center gap-2 text-xs font-medium text-slate-400 dark:text-slate-500">
                <span className="text-indigo-500">⟳</span>
                <span>Click card or press <kbd className="rounded border border-slate-300 bg-slate-100 px-1.5 py-0.5 font-mono text-[11px] dark:border-slate-700 dark:bg-slate-800">Space</kbd> to flip</span>
              </div>
            </div>

            <div className="backface-hidden rotate-y-180 absolute inset-0 flex flex-col justify-between rounded-3xl border-2 border-indigo-400 bg-gradient-to-br from-indigo-50 via-white to-violet-50 p-6 shadow-xl shadow-indigo-500/10 dark:border-indigo-500/70 dark:from-slate-900 dark:via-indigo-950/40 dark:to-slate-900 sm:p-10">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-indigo-600 px-3 py-1 text-xs font-extrabold uppercase tracking-wider text-white">
                  {isEnglishFront ? "🇧🇷 Tradução em Português" : "🇺🇸 English Saying"}
                </span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={(event) => {
                      event.stopPropagation();
                      speak(backText, isEnglishFront ? "pt-BR" : "en-US");
                    }}
                    className="rounded-xl border border-slate-200 bg-white p-2.5 text-slate-700 transition hover:bg-indigo-100 active:scale-95 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-indigo-900/60"
                    title="Ouvir pronúncia"
                    aria-label="Listen to pronunciation"
                  >
                    <SpeakerIcon />
                  </button>
                  <button
                    type="button"
                    onClick={(event) => {
                      event.stopPropagation();
                      void copySaying();
                    }}
                    className="rounded-xl border border-slate-200 bg-white p-2.5 text-slate-700 transition hover:bg-indigo-100 active:scale-95 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-indigo-900/60"
                    title="Copy saying and translation"
                    aria-label="Copy saying and translation"
                  >
                    <svg className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                    </svg>
                  </button>
                </div>
              </div>
              <div className="my-auto space-y-5 py-6">
                <div className="space-y-2 text-center">
                  <h2 className="text-2xl font-extrabold leading-tight tracking-tight text-indigo-700 dark:text-indigo-300 sm:text-4xl">
                    {backText}
                  </h2>
                  <p className="text-xs font-medium text-slate-500 dark:text-slate-400 sm:text-sm">
                    &quot;{frontText}&quot;
                  </p>
                </div>
                <div className="flex items-center justify-center gap-3">
                  <span className="group relative">
                    <button
                      type="button"
                      aria-expanded={openTip === "situation"}
                      aria-controls={`situation-${current?.id}`}
                      onClick={(event) => {
                        event.stopPropagation();
                        setOpenTip((value) => value === "situation" ? null : "situation");
                      }}
                      onKeyDown={(event) => {
                        if (event.key === "Escape") setOpenTip(null);
                      }}
                      className="rounded-full border border-indigo-200 bg-white/80 px-3 py-1.5 text-xs font-bold text-indigo-700 shadow-sm transition hover:border-indigo-400 hover:bg-indigo-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-indigo-500 dark:border-indigo-800 dark:bg-slate-900/80 dark:text-indigo-300 dark:hover:bg-indigo-950"
                    >
                      📍 Quando usar
                    </button>
                    <span
                      id={`situation-${current?.id}`}
                      role="region"
                      aria-label="Situação de uso"
                      className={`absolute bottom-full left-0 z-20 mb-3 w-64 rounded-2xl border border-indigo-200 bg-white p-4 text-left text-xs font-medium leading-relaxed text-slate-700 shadow-xl dark:border-indigo-800 dark:bg-slate-900 dark:text-slate-200 sm:w-72 ${
                        openTip === "situation" ? "block" : "hidden group-hover:block group-focus-within:block"
                      }`}
                    >
                      {current?.situation}
                    </span>
                  </span>
                  <span className="group relative">
                    <button
                      type="button"
                      aria-expanded={openTip === "example"}
                      aria-controls={`example-${current?.id}`}
                      onClick={(event) => {
                        event.stopPropagation();
                        setOpenTip((value) => value === "example" ? null : "example");
                      }}
                      onKeyDown={(event) => {
                        if (event.key === "Escape") setOpenTip(null);
                      }}
                      className="rounded-full border border-violet-200 bg-white/80 px-3 py-1.5 text-xs font-bold text-violet-700 shadow-sm transition hover:border-violet-400 hover:bg-violet-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-violet-500 dark:border-violet-800 dark:bg-slate-900/80 dark:text-violet-300 dark:hover:bg-violet-950"
                    >
                      💬 Na prática
                    </button>
                    <span
                      id={`example-${current?.id}`}
                      role="region"
                      aria-label="Exemplo de uso"
                      className={`absolute bottom-full right-0 z-20 w-64 rounded-2xl border border-violet-200 bg-white p-4 text-left shadow-xl dark:border-violet-800 dark:bg-slate-900 sm:w-72 ${
                        openTip === "example" ? "block" : "hidden group-hover:block group-focus-within:block"
                      }`}
                    >
                      <button
                        type="button"
                        onClick={(event) => {
                          event.stopPropagation();
                          if (current) speak(current.example, "en-US");
                        }}
                        className="absolute right-2 top-2 rounded-lg p-1.5 text-indigo-600 transition hover:bg-indigo-100 active:scale-95 dark:text-indigo-300 dark:hover:bg-indigo-900/60"
                        title="Ouvir exemplo em inglês"
                        aria-label="Ouvir exemplo em inglês"
                      >
                        <SpeakerIcon />
                      </button>
                      <p className="pr-7 text-xs font-semibold leading-relaxed text-slate-800 dark:text-slate-100 sm:text-sm">
                        {current?.example}
                      </p>
                      <p className="mt-2 border-t border-slate-200 pt-2 text-xs leading-relaxed text-slate-500 dark:border-slate-700 dark:text-slate-400 sm:text-sm">
                        {current?.examplePt}
                      </p>
                    </span>
                  </span>
                </div>
              </div>
              <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                <button
                  type="button"
                  onClick={(event) => {
                    event.stopPropagation();
                    toggleMastered();
                  }}
                  className={`flex items-center gap-1.5 rounded-xl border px-4 py-2 text-xs font-bold transition active:scale-95 sm:text-sm ${
                    isMastered
                      ? "border-emerald-600 bg-emerald-600 text-white shadow-sm"
                      : "border-slate-300 bg-white text-slate-700 hover:border-emerald-500 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                  }`}
                >
                  <span>{isMastered ? "✓" : "○"}</span>
                  <span>{isMastered ? "Mastered" : "Mark as Mastered"}</span>
                </button>
                <span className="text-xs font-medium text-slate-400 dark:text-slate-500">Click card to flip back ↺</span>
              </div>
            </div>
          </div>
        </div>

        <div className="grid w-full grid-cols-12 gap-2.5 pt-1 sm:gap-3">
          <button
            type="button"
            onClick={() => {
              setIsFlipped(false);
              setCurrentIndex((index) => (index - 1 + deck.length) % deck.length);
            }}
            className={`${BASE_BUTTON} col-span-4 bg-white text-slate-700 hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800 sm:col-span-3`}
          >
            <span>←</span><span>Previous</span>
          </button>
          <button
            type="button"
            onClick={() => setIsFlipped((value) => !value)}
            className={`${BASE_BUTTON} col-span-4 bg-white text-indigo-600 hover:bg-indigo-50 dark:border-slate-800 dark:bg-slate-900 dark:text-indigo-400 dark:hover:bg-indigo-950/50 sm:col-span-3`}
          >
            <span>⟳</span><span>Flip Card</span>
          </button>
          <button
            type="button"
            onClick={() => {
              setIsShuffled((value) => !value);
              setToast(isShuffled ? "Original order restored" : "Shuffle mode ON 🔀");
            }}
            title="Toggle shuffle mode"
            className={`${BASE_BUTTON} col-span-4 ${
              isShuffled
                ? "border-indigo-600 bg-indigo-600 text-white"
                : "bg-white text-slate-700 hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
            } sm:col-span-2`}
          >
            <span>🔀</span><span className="hidden sm:inline">Shuffle</span>
          </button>
          <button
            type="button"
            onClick={() => {
              setIsFlipped(false);
              setCurrentIndex((index) => (index + 1) % deck.length);
            }}
            className="col-span-12 flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-indigo-600 to-violet-600 px-6 py-3.5 text-sm font-extrabold text-white shadow-lg shadow-indigo-500/25 transition hover:from-indigo-500 hover:to-violet-500 active:scale-95 sm:col-span-4 sm:text-base"
          >
            <span>Next</span><span className="text-lg leading-none">→</span>
          </button>
        </div>

        <p className="text-center text-[11px] text-slate-400 dark:text-slate-500 sm:text-xs">
          Shortcuts: <kbd className="rounded bg-slate-200/70 px-1.5 py-0.5 font-mono dark:bg-slate-800">←</kbd> Previous &bull;{" "}
          <kbd className="rounded bg-slate-200/70 px-1.5 py-0.5 font-mono dark:bg-slate-800">Space</kbd> Flip &bull;{" "}
          <kbd className="rounded bg-slate-200/70 px-1.5 py-0.5 font-mono dark:bg-slate-800">→</kbd> Next
        </p>
      </main>
    </div>
  );
}
