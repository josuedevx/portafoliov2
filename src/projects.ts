import { IconType } from "react-icons";
import {
  LuMailOpen,
  LuHeadphones,
  LuFileSignature,
  LuActivity,
  LuPill,
  LuSearch,
  LuNetwork,
  LuPiggyBank,
} from "react-icons/lu";

interface Project {
  name: string;
  description: string;
  role: string;
  stack: string[];
  icon: IconType;
  image?: string;
  demo?: string;
  repo?: string;
}

export const featured = {
  name: "Invitaciones Modernas Digitales",
  description:
    "Plataforma de invitaciones digitales para gestionar eventos y planes, cobrar con Stripe y confirmar asistencia (RSVP) mediante códigos de acceso.",
  role: "Desarrollo full stack",
  stack: ["Next.js", "Laravel", "MySQL", "Stripe"],
  icon: LuMailOpen,
 image: "digitales.png",
};

export const projects: Project[] = [
  featured,
  {
    name: "MyAudium · Plataforma SaaS de audiolibros",
    description:
      "Desarrollé el catálogo y la reproducción para Link Socially, con una API REST, autenticación JWT, suscripciones y pagos mediante Stripe Checkout y webhooks.",
    role: "Desarrollo full stack",
    stack: ["Node.js", "Express", "MySQL", "JWT", "Stripe"],
    icon: LuHeadphones,
    image: "audiobooks.png",
  },
  {
    name: "Shutter Terms",
    description:
      "Plataforma para firmar contratos de servicios fotográficos, organizar eventos en un calendario y configurar paquetes y servicios adicionales.",
    role: "Desarrollo full stack",
    stack: ["Next.js", "React", "TypeScript", "Node.js", "Express"],
    icon: LuFileSignature,
    image: "contracts.png"
  },
  {
    name: "Monitoreo de sitios en Plesk",
    description:
      "Verifica la disponibilidad de los dominios alojados en Plesk y envía alertas automáticas por Microsoft Teams cuando un sitio deja de responder.",
    role: "Desarrollo e infraestructura",
    stack: ["Cloudflare Workers", "Plesk", "Microsoft Teams"],
    icon: LuActivity,
    image: "plesk.png"
  },
  {
    name: "DosisClara · Web y app móvil",
    description:
      "PWA y aplicación móvil para organizar tratamientos médicos. Calcula horarios, envía recordatorios y permite registrar tomas sin conexión.",
    role: "Desarrollo web y móvil",
    stack: ["React", "React Native/Expo", "PWA", "IndexedDB"],
    icon: LuPill,
    image: "dosisclaraweb.png",
    repo: "https://github.com/josuedevx/dosis-clara",
    demo: "https://dosis-clara.vercel.app/",
  },
  {
    name: "Keywords Generator",
    description:
      "Herramienta SEO que combina extracción de datos web, Gemini IA y la API de Google Keyword Planner para automatizar la investigación de palabras clave.",
    role: "Desarrollo full stack",
    stack: ["PHP", "MySQL", "OAuth 2.0", "Gemini IA"],
    icon: LuSearch,
    image: "keygenerador.png",
  },
  {
    name: "Plataformas empresariales en Turing",
    description:
      "Lideré el desarrollo de más de 10 plataformas en Google Cloud con autenticación federada Okta/PingOne (SAML/JWT) para más de 1,200 usuarios, un portal con más de 5,000 PDF y dashboards analíticos integrados.",
    role: "Desarrollo y liderazgo técnico",
    stack: ["React", "Node.js", "Google Cloud", "PingOne", "Docker"],
    icon: LuNetwork,
  },
  {
    name: "Mi Ahorro Inteligente",
    description:
      "PWA de finanzas personales para fijar metas de ahorro, registrar ingresos y gastos y consultar gráficos. Los datos se guardan localmente en IndexedDB.",
    role: "Desarrollo frontend",
    stack: ["React", "Vite", "Chart.js", "IndexedDB"],
    icon: LuPiggyBank,
    image: "ahorro.png",
    repo: "https://github.com/josuedevx/app-ahorro",
    demo: "https://app-ahorro-sable.vercel.app/",
  },
];
