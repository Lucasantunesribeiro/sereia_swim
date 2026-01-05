// Sereia Swim & Fitness - Content Data

import kidsSwimming from "@/assets/kids-swimming.jpg";
import adultSwimming from "@/assets/adult-swimming.jpg";
import hydroClass from "@/assets/hydro-class.jpg";
import fitnessRoom from "@/assets/fitness-room.jpg";

export interface Modality {
  id: string;
  title: string;
  description: string;
  image: string;
  ageGroups: string[];
  benefits: string[];
}

export const MODALITIES: Modality[] = [
  {
    id: "natacao-infantil",
    title: "Natação Infantil",
    description: "Aulas lúdicas e seguras para crianças a partir de 6 meses. Desenvolvimento motor e adaptação ao meio aquático.",
    image: kidsSwimming,
    ageGroups: ["Bebês (6m-3 anos)", "Crianças (4-7 anos)", "Pré-adolescentes (8-12 anos)"],
    benefits: ["Desenvolvimento motor", "Segurança aquática", "Socialização", "Disciplina"],
  },
  {
    id: "natacao-adulto",
    title: "Natação Adulto",
    description: "Do iniciante ao avançado. Aprenda a nadar ou aperfeiçoe sua técnica com acompanhamento profissional.",
    image: adultSwimming,
    ageGroups: ["Adultos iniciantes", "Intermediário", "Avançado"],
    benefits: ["Condicionamento físico", "Baixo impacto", "Reduz estresse", "Fortalece musculatura"],
  },
  {
    id: "hidroginastica",
    title: "Hidroginástica",
    description: "Exercícios aeróbicos e de resistência na água. Ideal para todas as idades e condições físicas.",
    image: hydroClass,
    ageGroups: ["Adultos", "Terceira idade", "Gestantes"],
    benefits: ["Baixo impacto articular", "Queima calórica", "Melhora equilíbrio", "Socialização"],
  },
  {
    id: "funcional",
    title: "Funcional & Fitness",
    description: "Treinamento funcional e musculação em nossa sala equipada. Combine com atividades aquáticas.",
    image: fitnessRoom,
    ageGroups: ["A partir de 16 anos"],
    benefits: ["Força e resistência", "Flexibilidade", "Emagrecimento", "Definição muscular"],
  },
];

export interface ScheduleItem {
  time: string;
  monday: string;
  tuesday: string;
  wednesday: string;
  thursday: string;
  friday: string;
  saturday: string;
}

export const SCHEDULE: ScheduleItem[] = [
  { time: "06:00", monday: "Natação Adulto", tuesday: "Hidroginástica", wednesday: "Natação Adulto", thursday: "Hidroginástica", friday: "Natação Adulto", saturday: "-" },
  { time: "07:00", monday: "Hidroginástica", tuesday: "Natação Adulto", wednesday: "Hidroginástica", thursday: "Natação Adulto", friday: "Hidroginástica", saturday: "Natação Livre" },
  { time: "08:00", monday: "Natação Infantil", tuesday: "Natação Infantil", wednesday: "Natação Infantil", thursday: "Natação Infantil", friday: "Natação Infantil", saturday: "Natação Infantil" },
  { time: "09:00", monday: "Natação Infantil", tuesday: "Hidroginástica", wednesday: "Natação Infantil", thursday: "Hidroginástica", friday: "Natação Infantil", saturday: "Hidroginástica" },
  { time: "10:00", monday: "Hidroginástica", tuesday: "Natação Adulto", wednesday: "Hidroginástica", thursday: "Natação Adulto", friday: "Hidroginástica", saturday: "Natação Livre" },
  { time: "14:00", monday: "Natação Infantil", tuesday: "Natação Infantil", wednesday: "Natação Infantil", thursday: "Natação Infantil", friday: "Natação Infantil", saturday: "-" },
  { time: "15:00", monday: "Natação Infantil", tuesday: "Natação Infantil", wednesday: "Natação Infantil", thursday: "Natação Infantil", friday: "Natação Infantil", saturday: "-" },
  { time: "17:00", monday: "Natação Adulto", tuesday: "Hidroginástica", wednesday: "Natação Adulto", thursday: "Hidroginástica", friday: "Natação Adulto", saturday: "-" },
  { time: "18:00", monday: "Hidroginástica", tuesday: "Natação Adulto", wednesday: "Hidroginástica", thursday: "Natação Adulto", friday: "Hidroginástica", saturday: "-" },
  { time: "19:00", monday: "Natação Adulto", tuesday: "Natação Adulto", wednesday: "Natação Adulto", thursday: "Natação Adulto", friday: "Natação Adulto", saturday: "-" },
  { time: "20:00", monday: "Hidroginástica", tuesday: "Natação Livre", wednesday: "Hidroginástica", thursday: "Natação Livre", friday: "Hidroginástica", saturday: "-" },
];

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  content: string;
  rating: number;
}

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "1",
    name: "Maria Silva",
    role: "Mãe do João, 6 anos",
    content: "Meu filho tinha medo de água e em 3 meses já está nadando! Os professores são incríveis e super pacientes.",
    rating: 5,
  },
  {
    id: "2",
    name: "Carlos Mendes",
    role: "Aluno de hidroginástica",
    content: "Depois de um problema no joelho, a hidroginástica foi a melhor escolha. Zero impacto e muita qualidade de vida.",
    rating: 5,
  },
  {
    id: "3",
    name: "Ana Paula",
    role: "Aluna de natação adulto",
    content: "Aprendi a nadar aos 45 anos! Nunca é tarde. A equipe me acolheu e hoje nado 1km sem parar.",
    rating: 5,
  },
  {
    id: "4",
    name: "Roberto Lima",
    role: "Pai da Laura, 4 anos",
    content: "Ambiente familiar, piscina limpa e aquecida. Minha filha ama as aulas e já desenvolveu muito a coordenação.",
    rating: 5,
  },
];

export interface Plan {
  id: string;
  name: string;
  price: number;
  period: string;
  description: string;
  features: string[];
  highlighted?: boolean;
}

export const PLANS: Plan[] = [
  {
    id: "basico",
    name: "Básico",
    price: 149,
    period: "/mês",
    description: "Ideal para quem quer começar",
    features: [
      "1 modalidade à escolha",
      "2x por semana",
      "Acesso aos vestiários",
      "Toalha de cortesia",
    ],
  },
  {
    id: "intermediario",
    name: "Intermediário",
    price: 229,
    period: "/mês",
    description: "O mais escolhido pelas famílias",
    features: [
      "2 modalidades à escolha",
      "3x por semana",
      "Acesso aos vestiários",
      "Toalha de cortesia",
      "1 convidado por mês",
      "Avaliação física",
    ],
    highlighted: true,
  },
  {
    id: "premium",
    name: "Premium",
    price: 349,
    period: "/mês",
    description: "Acesso total e benefícios exclusivos",
    features: [
      "Todas as modalidades",
      "Acesso ilimitado",
      "Acesso aos vestiários",
      "Toalha de cortesia",
      "2 convidados por mês",
      "Avaliação física mensal",
      "Desconto em produtos",
      "Natação livre",
    ],
  },
];

export interface FAQ {
  question: string;
  answer: string;
}

export const FAQS: FAQ[] = [
  {
    question: "A partir de qual idade as crianças podem fazer natação?",
    answer: "Aceitamos bebês a partir de 6 meses de idade, sempre acompanhados por um responsável na água. A partir dos 4 anos, as crianças podem participar de aulas sem os pais na piscina.",
  },
  {
    question: "A piscina é aquecida?",
    answer: "Sim! Nossa piscina é aquecida e mantida entre 29°C e 31°C durante todo o ano, proporcionando conforto para bebês, crianças e adultos.",
  },
  {
    question: "Preciso saber nadar para fazer hidroginástica?",
    answer: "Não é necessário saber nadar. As aulas de hidroginástica são realizadas em profundidade que permite apoiar os pés no fundo, e nossos professores estão sempre atentos à segurança.",
  },
  {
    question: "Como funciona a aula experimental?",
    answer: "A aula experimental é gratuita e sem compromisso. Basta entrar em contato pelo WhatsApp, escolher o horário e trazer roupa de banho, touca e chinelo. Nós fornecemos toalha!",
  },
  {
    question: "Posso combinar natação com a sala de fitness?",
    answer: "Com certeza! Nosso plano Intermediário e Premium permitem combinar modalidades. É uma ótima forma de ter um treino completo: força na sala e cardio na piscina.",
  },
  {
    question: "Vocês têm estacionamento?",
    answer: "Sim, temos estacionamento próprio gratuito para alunos, com vagas para carros e motos.",
  },
];

export const STRUCTURE_IMAGES = [
  { src: "/placeholder.svg", alt: "Piscina principal aquecida", title: "Piscina Aquecida" },
  { src: "/placeholder.svg", alt: "Vestiários modernos", title: "Vestiários" },
  { src: "/placeholder.svg", alt: "Sala de fitness equipada", title: "Sala Fitness" },
  { src: "/placeholder.svg", alt: "Recepção acolhedora", title: "Recepção" },
];
