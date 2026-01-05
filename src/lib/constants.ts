// Sereia Swim & Fitness - Configuration Constants

export const SITE_CONFIG = {
  name: "Sereia Swim & Fitness",
  tagline: "Natação, hidro e fitness em um só lugar.",
  description: "Academia com piscina em [Cidade]. Aulas de natação infantil e adulto, hidroginástica e sala fitness. Agende sua aula experimental!",
  phone: "(21) 9XXXX-XXXX",
  whatsapp: "5521900000000", // Placeholder - substituir pelo número real
  email: "contato@sereiaswim.com.br",
  address: {
    street: "Rua das Ondas, 123",
    neighborhood: "Centro",
    city: "Cidade",
    state: "RJ",
    zip: "00000-000",
  },
  social: {
    instagram: "https://instagram.com/sereiaswim",
    facebook: "https://facebook.com/sereiaswim",
  },
  hours: {
    weekdays: "6h às 21h",
    saturday: "8h às 14h",
    sunday: "Fechado",
  },
} as const;

// WhatsApp do Lucas para "Quero um igual"
export const LUCAS_WHATSAPP = "5521996805944";
export const LUCAS_MESSAGE = "Olá Lucas! Vi o site da Sereia Swim e quero um site igual para o meu negócio.";

// WhatsApp da academia
export const WHATSAPP_BASE_URL = "https://wa.me/";
export const DEFAULT_MESSAGE = "Olá! Gostaria de agendar uma aula experimental.";

export const NAV_LINKS = [
  { href: "/", label: "Início" },
  { href: "/aulas", label: "Aulas" },
  { href: "/horarios", label: "Horários" },
  { href: "/estrutura", label: "Estrutura" },
  { href: "/contato", label: "Contato" },
] as const;

export const POOL_FEATURES = [
  "Piscina aquecida",
  "Água tratada com ozônio",
  "Vestiários completos",
  "Duchas quentes",
  "Estacionamento",
  "Acessibilidade",
] as const;
