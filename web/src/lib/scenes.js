export const SCENES = [
  {
    id: "inicio",
    index: "01",
    path: "/",
    label: "Inicio",
    menuTitle: "Visión & Estudio",
    kicker: "Arquitectura digital · Santiago",
    summary: "Consultora senior de diseño de producto, ingeniería de software y agilidad. Hablas directo con quien construye.",
    stats: ["2 sem / demo", "100% código tuyo", "Senior directo"],
    accent: "#ff6b35",
    sublinks: [
      { label: "Sumar un equipo", scene: "contacto", tema: "equipo" },
      { label: "Pedir un sitio", scene: "contacto", tema: "sitio" },
    ],
  },
  {
    id: "servicios",
    index: "02",
    path: "/servicios",
    label: "Servicios",
    menuTitle: "Capacidades",
    kicker: "Diseño · Software · Agilidad · Talento",
    summary: "Cuatro disciplinas integradas de punta a punta: UX/UI, desarrollo SaaS, agilidad real y hunting técnico senior.",
    stats: ["UX/UI Systems", "SaaS & APIs", "SAFe & Scrum"],
    accent: "#d81159",
    sublinks: [
      { label: "01 Diseño UX/UI", scene: "servicios", sub: "0" },
      { label: "02 Software & APIs", scene: "servicios", sub: "1" },
      { label: "03 Agilidad", scene: "servicios", sub: "2" },
      { label: "04 Talento TI", scene: "servicios", sub: "3" },
    ],
  },
  {
    id: "proyectos",
    index: "03",
    path: "/proyectos",
    label: "Casos",
    menuTitle: "Casos de Éxito",
    kicker: "Banca · Seguros · SaaS · Educación",
    summary: "Soluciones productivas en BancoEstado, Urbanuz, Zurich, Estudio Seguro, USACH y 4Axis.",
    stats: ["6 casos reales", "Integraciones", "Productos SaaS"],
    accent: "#00b4d8",
    sublinks: [
      { label: "BancoEstado", scene: "proyectos", sub: "bancoestado-whatsapp" },
      { label: "Urbanuz Flotas", scene: "proyectos", sub: "urbanuz-flotas" },
      { label: "Zurich", scene: "proyectos", sub: "zurich-agilidad" },
      { label: "USACH", scene: "proyectos", sub: "usach-medicina" },
    ],
  },
  {
    id: "cursos",
    index: "04",
    path: "/cursos",
    label: "Cursos",
    menuTitle: "Academia & Cursos",
    kicker: "Formación ejecutiva & SENCE",
    summary: "10 programas prácticos en Agilidad, SAFe 6.0, Product Management, TDD, Kubernetes, FinOps e IA Generativa.",
    stats: ["10 programas", "Online en vivo", "Código SENCE"],
    accent: "#ff6b35",
    badge: "NUEVO",
    sublinks: [
      { label: "IA & Agentes", scene: "cursos", sub: "ia" },
      { label: "Agilidad & SAFe", scene: "cursos", sub: "agilidad" },
      { label: "DevOps & Cloud", scene: "cursos", sub: "devops" },
      { label: "Campus Virtual ↗", href: "https://campus.braintech.lat" },
    ],
  },
  {
    id: "nosotros",
    index: "05",
    path: "/nosotros",
    label: "Nosotros",
    menuTitle: "Nosotros & Método",
    kicker: "Oficio · Transparencia · Entrega",
    summary: "Somos nuevos como marca y senior en oficio: cuatro compromisos por escrito y ciclos iterativos de dos semanas.",
    stats: ["4 compromisos", "4 etapas claras", "<24h respuesta"],
    accent: "#d81159",
    sublinks: [
      { label: "4 Compromisos", scene: "nosotros", sub: "compromisos" },
      { label: "Método 01→04", scene: "nosotros", sub: "metodo" },
    ],
  },
  {
    id: "contacto",
    index: "06",
    path: "/contacto",
    label: "Contacto",
    menuTitle: "Conversemos",
    kicker: "Respuesta < 24h · Sin intermediarios",
    summary: "Agenda una conversación de 30 minutos o resuelve tus dudas en vivo. Te respondemos con una persona real.",
    stats: ["contacto@braintech.lat", "WhatsApp directo", "Santiago CL"],
    accent: "#00b4d8",
    sublinks: [
      { label: "Enviar brief", scene: "contacto", sub: "form" },
      { label: "Preguntas frecuentes", scene: "contacto", sub: "faq" },
    ],
  },
]

export function getSceneById(id) {
  return SCENES.find((s) => s.id === id) || SCENES[0]
}

export function getSceneByPath(pathname) {
  const clean = (pathname || "/").replace(/\/$/, "") || "/"
  return SCENES.find((s) => s.path === clean) || SCENES[0]
}
