/**
 * Contenido y datos de contacto del sitio.
 * Edita este archivo para cambiar textos, enlaces o el número de WhatsApp.
 */

export const site = {
  name: "Veltrix",
  url: "https://veltrix-six-olive.vercel.app",
  description:
    "Veltrix diseña y desarrolla software a medida: plataformas web, apps móviles, IA, cloud y ciberseguridad. Cuéntanos tu idea por WhatsApp.",
  // TODO: reemplazar por el número real. Formato: código de país + número, solo dígitos.
  whatsapp: "573001234567",
  socials: {
    linkedin: "#",
    instagram: "#",
    github: "#",
  },
} as const;

export function whatsappLink(message = "Hola Veltrix, quiero contarles sobre mi proyecto.") {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;
}

export const nav = [
  { label: "Servicios", href: "#servicios" },
  { label: "Proceso", href: "#proceso" },
  { label: "Demo IA", href: "#demo" },
  { label: "Proyectos", href: "#proyectos" },
  { label: "Equipo", href: "#equipo" },
] as const;

export const stack = [
  "Java",
  "Spring Boot",
  "JavaScript",
  "React",
  "Next.js",
  "Node.js",
  "Python",
  "Docker",
  "Azure",
  "Swift",
  "Android",
  "GitHub",
] as const;

export const services = [
  {
    title: "Desarrollo web",
    description: "Plataformas y SaaS rápidos, seguros y listos para escalar.",
    tags: ["React", "Next.js", "Node.js", "Spring Boot"],
  },
  {
    title: "Apps móviles",
    description: "iOS y Android con experiencias fluidas y nativas.",
    tags: ["Swift", "Android", "React Native"],
  },
  {
    title: "IA y automatización",
    description:
      "Modelos, asistentes inteligentes y automatización que eliminan tareas repetitivas e impulsan decisiones.",
    tags: ["Python", "LLMs", "Agentes", "Analítica"],
  },
  {
    title: "Cloud y DevOps",
    description: "Infraestructura automatizada, CI/CD y observabilidad.",
    tags: ["Docker", "Azure", "CI/CD"],
  },
  {
    title: "UX/UI Design",
    description: "Interfaces memorables diseñadas alrededor de tus usuarios.",
    tags: ["Figma", "Prototipos", "Design systems"],
  },
  {
    title: "Ciberseguridad",
    description: "Auditorías y arquitectura segura desde el primer commit.",
    tags: ["Auditorías", "OWASP", "Secure by design"],
  },
] as const;

export const processSteps = [
  {
    title: "Descubrimiento",
    description: "Entendemos tu negocio, tus usuarios y tus objetivos en una llamada.",
    layer: "Base de datos",
  },
  {
    title: "Diseño y arquitectura",
    description: "Prototipos en Figma y la base técnica correcta antes de escribir código.",
    layer: "API",
  },
  {
    title: "Desarrollo",
    description: "Entregas frecuentes para que veas el avance real del producto.",
    layer: "Interfaz",
  },
  {
    title: "Lanzamiento y soporte",
    description: "Despliegue, monitoreo y mejoras continuas.",
    layer: "Producción",
  },
] as const;

export const projects = [
  {
    name: "HireConnect",
    kind: "Plataforma web",
    description:
      "Plataforma de evaluación y selección de talento para reclutadores, desplegada en Azure.",
    tags: ["Azure", "React", "Node.js", "AI / Python"],
    url: "https://hireconnect-expo-cngvhrc4ahere6fp.spaincentral-01.azurewebsites.net/",
    accent: "green",
  },
  {
    name: "Mercatto",
    kind: "Marketplace",
    description:
      "Marketplace multi-vendedor con pasarela de pagos Wompi Bancolombia y despliegue en Vercel.",
    tags: ["Next.js", "Vercel", "Wompi", "Tailwind CSS"],
    url: "https://mercatto-ashy.vercel.app/",
    accent: "lime",
  },
] as const;

export const team = [
  {
    initials: "HB",
    name: "Holman Berdugo",
    role: "Desarrollador Full Stack",
    bio: "Tres años programando en Java durante su formación universitaria. Construye aplicaciones completas: desde la base de datos hasta la interfaz.",
    skills: ["Java", "Python", "SQL", "NoSQL"],
  },
  {
    initials: "DJ",
    name: "Diego Jiménez",
    role: "Automatizaciones y procesos con IA",
    bio: "Fundador de Veltrix Suite (plataforma ARM). Tres años creando proyectos escalables con IA que eliminan las tareas repetitivas de los negocios.",
    skills: ["Automatización con IA", "Procesos"],
  },
  {
    initials: "GG",
    name: "Gustavo Gonzalez",
    role: "Desarrollador Full Stack",
    bio: "Experiencia en desarrollo full stack con Java, Spring Boot, JavaScript y React, desde bases de datos hasta la interfaz.",
    skills: ["Spring Boot", "React", "PostgreSQL"],
  },
  {
    initials: "UX",
    name: "Por confirmar",
    role: "Diseño UX/UI",
    bio: "Aquí irá la experiencia de la persona encargada del diseño de interfaces.",
    skills: ["Figma", "Prototipos"],
  },
] as const;

// TODO: revisar y ajustar estas respuestas con información real del negocio.
export const faq = [
  {
    q: "¿Cuánto cuesta un proyecto?",
    a: "Depende del alcance. Después de una primera conversación te enviamos un presupuesto detallado sin costo.",
  },
  {
    q: "¿Cuánto tarda en responder el equipo?",
    a: "Respondemos todos los mensajes en menos de 24 horas.",
  },
  {
    q: "¿Trabajan con empresas fuera de Colombia?",
    a: "Sí. Trabajamos de forma remota con clientes en cualquier país.",
  },
  {
    q: "¿Puedo ver avances durante el desarrollo?",
    a: "Sí. Trabajamos con entregas frecuentes para que veas y pruebes el producto mientras se construye.",
  },
  {
    q: "¿Qué pasa después del lanzamiento?",
    a: "Podemos acompañarte con soporte, monitoreo y nuevas funcionalidades.",
  },
] as const;
