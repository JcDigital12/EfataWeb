// Todos los textos, números, colores y tiempos en un solo lugar.
// Un cambio del cliente = una línea aquí.
export const FPS = 60;
export const TOTAL = 1800; // 30 s
export const STAGE_W = 1920;
export const STAGE_H = 1080;

export const COLORS = {
  deep: "#050F1E",
  navy: "#0A2543",
  navy2: "#13305C",
  navy3: "#0E2D52",
  panel: "#0D2747",
  line: "rgba(255,255,255,0.10)",
  gold: "#F1AF34",
  gold2: "#FFD27A",
  white: "#FFFFFF",
  text: "#E8EDF5",
  muted: "#A9B6CA",
  dim: "#5F7190",
  green: "#3DDC84",
};

// Escenas (cuadros globales). Deben sumar TOTAL.
export const SCENES = {
  hook: { from: 0, dur: 150 },
  problem: { from: 150, dur: 150 },
  demo: { from: 300, dur: 900 },
  payoff: { from: 1200, dur: 600 },
};

export const COPY = {
  hook: ["Tus", "clientes", "te", "buscan", "|", "en", "el", "celular."],
  search: "panadería cerca de mí",
  results: [
    { name: "Panadería La Esquina", stars: "4.8" },
    { name: "Dulces Doña Ana", stars: "4.7" },
    { name: "Pan del Valle", stars: "4.6" },
  ],
  you: "Tu negocio",
  noSite: "Sin página web",
  problem: ["Sin", "página", "web,", "|", "no", "te", "encuentran."],
  question: "¿Necesitas una página web para tu negocio?",
  meet: "Conoce",
  brand: "Efatá",
  brand2: "Web",
  chatHello: "¡Hola! Cuéntame de tu negocio.",
  chatUser: "Tengo una panadería y quiero mi página web.",
  chatReply: "¡Perfecto! Te preparo tu página y tu cotización gratis.",
  toggle: "Conectar WhatsApp y email",
  hub: "Tu página",
  nodes: ["Formulario de cotización", "WhatsApp", "Galería de fotos", "Google"],
  working: "Trabajando para tu negocio",
  services: [
    { title: "Página web", doing: "Diseñando…", done: "Lista" },
    { title: "Video para Reels", doing: "Editando…", done: "Listo" },
    { title: "Mantenimiento", doing: "Revisando…", done: "Al día" },
  ],
  dashTitle: "Tu negocio",
  dashSub: "Esta semana",
  counterLabel: "Visitas a tu página",
  counterTo: 199,
  feed: [
    { t: "Nueva cotización", s: "Boda · 120 invitados" },
    { t: "Mensaje de WhatsApp", s: "¿Hacen entregas en Caguas?" },
    { t: "Nueva cotización", s: "Cumpleaños · 40 invitados" },
  ],
  open247: "Abierta 24/7",
  tagline: "Abrimos las puertas de tu negocio",
  cta: "Cotiza gratis · efataweb.com",
  whatsapp: "WhatsApp 787-247-9935",
};

// Clics (cuadros globales) para los sonidos
export const CLICKS = [662, 830];
