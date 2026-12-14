export type ProjectCategory = 'all' | 'fullstack' | 'go-bots' | 'automation-ai';

export interface ProjectCaseStudy {
  id: string;
  repoName: string;
  title: string;
  subtitle: string;
  category: Exclude<ProjectCategory, 'all'>;
  categoryLabel: string;
  year: string;
  summary: string;
  challenge: string;
  solution: string;
  image: string;
  imageAlt: string;
  githubUrl: string;
  liveUrl?: string;
  featuredSpan?: boolean;
  stack: string[];
  languages: Array<{ name: string; percent: number }>;
  highlights: string[];
  directoryTree: string[];
  metrics: Array<{ label: string; value: string }>;
}

export interface ArchitectureNode {
  id: string;
  title: string;
  role: string;
  detail: string;
}

export interface ArchitectureBlueprint {
  id: string;
  tabLabel: string;
  projectRef: string;
  headline: string;
  description: string;
  nodes: ArchitectureNode[];
}

export interface StackGroup {
  title: string;
  description: string;
  items: Array<{
    name: string;
    context: string;
  }>;
}

export const PROFILE_DATA = {
  handle: 'gg.haze',
  githubUsername: 'P30RR3',
  role: 'Full Stack & Backend Developer',
  headline: 'Arquitectura backend, tiempo real y productos completos.',
  lead:
    'Diseño y construyo plataformas web transaccionales, motores concurrentes en Go y Node.js, protocolos TCP/RCON e integraciones con IA listas para producción.',
  avatarUrl: 'https://avatars.githubusercontent.com/u/334675579?v=4',
  githubUrl: 'https://github.com/P30RR3',
  discordHandle: 'gg.haze',
  heroImage: '/src/assets/images/hero_obsidian_workstation_1797259783794.jpg',
  heroImageAlt:
    'Estación de trabajo minimalista en aluminio negro anodizado y vidrio ahumado con iluminación arquitectónica cálida',
};

export const HERO_METRICS = [
  { label: 'Repositorios Públicos', value: '4' },
  { label: 'Motores en Producción', value: '3' },
  { label: 'Comandos & Módulos', value: '48+' },
  { label: 'Stack Principal', value: 'Go · TS' },
];

export const PROJECTS: ProjectCaseStudy[] = [
  {
    id: 'mandalia-mc',
    repoName: 'mandalia-mc',
    title: 'Mandalia MC Store',
    subtitle: 'Plataforma E-Commerce con Entrega TCP RCON & Firebase RBAC',
    category: 'fullstack',
    categoryLabel: 'Full Stack · E-Commerce',
    year: '2026',
    featuredSpan: true,
    summary:
      'Tienda oficial multi-plataforma (Java & Bedrock) con catálogo de más de 35 artículos, armador de packs con verificación criptográfica en servidor, consola administrativa RBAC y ejecución automática de comandos vía TCP RCON.',
    challenge:
      'Evitar entregas duplicadas en servidores de juego ante reintentos de red, soportar jugadores de Bedrock con prefijo .Nick y proteger las rutas administrativas sin exponer datos del comprador en Discord.',
    solution:
      'Implementación de un cliente TCP RCON cifrado en Express con idempotencia por orderId, reglas estrictas de Firestore RBAC (Propietario, Staff y Cliente), cálculo seguro de upgrades de rango y webhooks privados sanitizados.',
    image: '/src/assets/images/project_mandalia_citadel_1797259783816.jpg',
    imageAlt:
      'Ciudadela volcánica de basalto oscuro con iluminación ámbar cálida inspirada en Mandalia MC',
    githubUrl: 'https://github.com/P30RR3/mandalia-mc',
    liveUrl: 'https://mandalia-mc.vercel.app',
    stack: ['React 19', 'TypeScript', 'Express 4', 'Firebase RBAC', 'TCP RCON', 'Gemini AI'],
    languages: [
      { name: 'TypeScript', percent: 99.3 },
      { name: 'CSS / HTML', percent: 0.7 },
    ],
    highlights: [
      'Cliente TCP RCON propio con bloqueo anti-duplicados por orderId y consola en vivo.',
      'Armador de packs a medida (-15%) con validación criptográfica del lado del servidor.',
      'Panel administrativo con control de acceso RBAC, códigos promocionales y exportación CSV.',
      'Suite de pruebas unitarias con node:test y auditoría de seguridad en firestore.rules.',
    ],
    directoryTree: [
      'src/createServerApp.ts — API Express, RCON, Discord y Gemini',
      'src/utils/ — Cliente TCP RCON, entrega de órdenes y tests',
      'src/components/ — Catálogo, carrito, calculadora y panel admin',
      'firestore.rules — Reglas estrictas Propietario / Staff / Cliente',
      'server.ts — Servidor unificado de producción',
    ],
    metrics: [
      { label: 'Artículos en Catálogo', value: '35+' },
      { label: 'Protocolo Entrega', value: 'TCP RCON' },
      { label: 'Roles RBAC', value: '3 Niveles' },
    ],
  },
  {
    id: 'lucifer-protocol',
    repoName: 'lucifer.gg-bot-',
    title: 'Lucifer Protocol',
    subtitle: 'Bot Concurrente en Go 1.26 & Portal Web Interactivo',
    category: 'go-bots',
    categoryLabel: 'Go · Sistemas Distribuidos',
    year: '2026',
    summary:
      'Ecosistema híbrido que une un bot de Discord de alto rendimiento en Go (discordgo) con un portal web en React 19 y Express para economía comunitaria, juegos de salón, personalización de perfiles y oráculo con IA.',
    challenge:
      'Mantener consistencia transaccional entre comandos de Discord en tiempo real y el portal web mientras se soportan apuestas, misiones diarias, rankings globales e inferencia de IA sin bloquear el event loop.',
    solution:
      'Backend desacoplado en Go 1.26 apoyado en PostgreSQL (pgx/v5 con migraciones SQL) y caché en Redis (go-redis/v9), desplegable mediante Docker Compose junto con un servidor Express y modelos Gemini / Cerebras.',
    image: '/src/assets/images/project_lucifer_protocol_1797259783233.jpg',
    imageAlt:
      'Emblema oscuro esculpido y dados geométricos en metal anodizado negro sobre pizarra con luz dorada',
    githubUrl: 'https://github.com/P30RR3/lucifer.gg-bot-',
    stack: ['Go 1.26', 'PostgreSQL', 'Redis', 'Docker', 'React 19', 'TypeScript'],
    languages: [
      { name: 'Go', percent: 93.4 },
      { name: 'TypeScript', percent: 6.1 },
      { name: 'Makefile / Web', percent: 0.5 },
    ],
    highlights: [
      '22 comandos de usuario para economía, ruleta (2x/36x), dados, duelos y transferencias.',
      'Persistencia en PostgreSQL con pgx/v5 y caché distribuida en Redis.',
      'Personalización en tiempo real de tarjetas de perfil con 5 temas visuales.',
      'Infraestructura lista para contenedores con Docker Compose y Makefile.',
    ],
    directoryTree: [
      'cmd/bot/ — Punto de entrada del bot en Go',
      'internal/ — Lógica de economía, juegos, PostgreSQL y Redis',
      'deployments/ — Configuración de despliegue y contenedores',
      'server.ts — API Bridge y portal web React 19 + Vite',
      'docker-compose.yml — Orquestación Go + Postgres + Redis',
    ],
    metrics: [
      { label: 'Motor Backend', value: 'Go 1.26' },
      { label: 'Comandos', value: '22 Slash' },
      { label: 'Temas de Perfil', value: '5 Temas' },
    ],
  },
  {
    id: 'latam-rp-bot',
    repoName: 'latam-rp-bot',
    title: 'LATAM RP Core Engine',
    subtitle: 'Verificación Civil OAuth2, Auditoría Staff & Motor Heurístico',
    category: 'automation-ai',
    categoryLabel: 'Automatización & IA',
    year: '2026',
    summary:
      'Motor integral de verificación civil (Discord OAuth2 + Roblox API), escalafón táctico de moderadores, motor heurístico pasivo multibot y redacción ejecutiva con Google Gemini.',
    challenge:
      'Auditar el desempeño real del equipo de moderación cuando las sanciones ocurren a través de múltiples bots externos (Dyno, Carl-bot, DracoGuard) y vincular identidades entre Discord y Roblox de forma segura.',
    solution:
      'Desarrollo de Cypher Heuristic Engine V2 para indexar sanciones pasivas, servidor Express con OAuth2 y filtro anti-DDoS, persistencia transaccional con respaldos automáticos anti-corrupción y evaluación de staff con Gemini.',
    image: '/src/assets/images/project_latam_engine_1797259784230.jpg',
    imageAlt:
      'Módulos de servidores en acero cepillado negro y prismas de vidrio ahumado con refracción de luz ámbar',
    githubUrl: 'https://github.com/P30RR3/latam-rp-bot',
    stack: ['Node.js', 'Express', 'Discord.js v14', 'OAuth2', 'Roblox API', 'Gemini AI'],
    languages: [
      { name: 'JavaScript', percent: 78.0 },
      { name: 'HTML', percent: 22.0 },
    ],
    highlights: [
      'Portal web V-Sync con Discord OAuth2, validación anti-bots y renderizado 3D de avatares Roblox.',
      'Ranking ponderado de Staff con detección automática de promociones y alertas.',
      'Cypher Heuristic Engine V2: rastreo autónomo de sanciones emitidas por otros bots.',
      'Evaluaciones ejecutivas de moderación y comunicados asistidos con Google Gemini.',
    ],
    directoryTree: [
      'src/bot/client.js — Cliente Discord y Cypher Heuristic Engine V2',
      'src/bot/cogs/ — 26 comandos modulares (admin, expediente, identity, moderation)',
      'src/server/app.js — Portal OAuth2 y filtro anti-DDoS',
      'src/database/db.js — Persistencia transaccional con backup automático',
      'src/utils/gemini.js — Integración REST con Google Gemini API',
    ],
    metrics: [
      { label: 'Comandos Slash', value: '26' },
      { label: 'Integración Auth', value: 'OAuth2' },
      { label: 'Motor Pasivo', value: 'Cypher V2' },
    ],
  },
];

export const ARCHITECTURE_BLUEPRINTS: ArchitectureBlueprint[] = [
  {
    id: 'rcon-commerce',
    tabLabel: 'Entrega TCP RCON & RBAC',
    projectRef: 'Mandalia MC Store',
    headline: 'Transacciones idempotentes con entrega directa al servidor de juego',
    description:
      'Flujo diseñado para conectar pagos y packs personalizados en web con comandos ejecutados en vivo sobre TCP RCON sin duplicados ni filtración de datos sensibles.',
    nodes: [
      {
        id: 'client-pack',
        title: 'Cliente React 19',
        role: 'Catálogo & Armador de Packs',
        detail:
          'Selección de artículos Java/Bedrock, detección automática de prefijo .Nick y previsualización exacta del pedido antes del envío.',
      },
      {
        id: 'express-verify',
        title: 'API Express + Cripto',
        role: 'Validación & Idempotencia',
        detail:
          'Verifica precios, descuentos de packs (-15%) y firma un identificador único orderId para impedir ejecuciones repetidas.',
      },
      {
        id: 'tcp-rcon',
        title: 'Cliente TCP RCON',
        role: 'Ejecución Cifrada en Vivo',
        detail:
          'Abre sesión TCP autenticada contra el servidor Minecraft, ejecuta los comandos de entrega y registra confirmación en Firestore.',
      },
      {
        id: 'rbac-audit',
        title: 'Firestore RBAC & Logs',
        role: 'Auditoría & Webhook Privado',
        detail:
          'Reglas por rol (Propietario/Staff/Cliente) y notificación sanitizada a #logshop en Discord sin exponer información personal.',
      },
    ],
  },
  {
    id: 'go-distributed',
    tabLabel: 'Motor Concurrente Go + Redis',
    projectRef: 'Lucifer Protocol',
    headline: 'Concurrencia en Go 1.26 compartiendo estado con portal web React',
    description:
      'Arquitectura híbrida containerizada donde un bot en Go y un servidor Express operan sobre el mismo estado persistente y caché de baja latencia.',
    nodes: [
      {
        id: 'discord-go',
        title: 'Bot Go 1.26 (discordgo)',
        role: 'Comandos & Juegos de Salón',
        detail:
          'Procesa ruleta, dados, misiones, duelos y rotación dinámica de presencia sin bloquear goroutines activas.',
      },
      {
        id: 'redis-cache',
        title: 'Redis (go-redis/v9)',
        role: 'Caché & Control de Sesiones',
        detail:
          'Almacena estados temporales de apuestas, cooldowns de comandos y lecturas rápidas del muro comunitario.',
      },
      {
        id: 'postgres-pgx',
        title: 'PostgreSQL (pgx/v5)',
        role: 'Economía & Migraciones SQL',
        detail:
          'Persistencia relacional para balances, inventario de tienda, transferencias entre miembros y tabla de honor.',
      },
      {
        id: 'ai-oracle',
        title: 'Oráculo Gemini + Cerebras',
        role: 'Inferencia Multi-Modelo',
        detail:
          'Enruta consultas de análisis, traducción y conversación mediante claves separadas en el backend.',
      },
    ],
  },
  {
    id: 'vsync-heuristic',
    tabLabel: 'OAuth2 V-Sync & Heurística',
    projectRef: 'LATAM RP Core Engine',
    headline: 'Verificación cruzada de identidad y auditoría pasiva multibot',
    description:
      'Sistema de seguridad comunitaria que enlaza cuentas de Discord y Roblox mientras evalúa el desempeño real del staff en tiempo real.',
    nodes: [
      {
        id: 'oauth-portal',
        title: 'Portal Express OAuth2',
        role: 'Filtro Anti-DDoS & Discord Auth',
        detail:
          'Valida tokens oficiales de Discord con límite de peticiones para frenar automatización y bots maliciosos.',
      },
      {
        id: 'roblox-sync',
        title: 'Roblox Identity Bridge',
        role: 'Caché de Avatares & Apodos',
        detail:
          'Consulta la API de Roblox, renderiza avatares 3D y sincroniza el apodo estricto [Roblox] | Discord (máx. 32 chars).',
      },
      {
        id: 'cypher-v2',
        title: 'Cypher Heuristic V2',
        role: 'Detección Pasiva Multibot',
        detail:
          'Interpreta embeds de Dyno, Carl-bot y DracoGuard para acreditar sanciones y tickets al moderador humano responsable.',
      },
      {
        id: 'gemini-audit',
        title: 'Evaluación Gemini AI',
        role: 'Reportes Ejecutivos de Staff',
        detail:
          'Sintetiza métricas ponderadas (baneos, tickets, warns) y genera resúmenes de canal y anuncios con vista previa.',
      },
    ],
  },
];

export const STACK_GROUPS: StackGroup[] = [
  {
    title: 'Lenguajes & Backend',
    description: 'Servicios concurrentes, APIs REST y protocolos de red.',
    items: [
      { name: 'TypeScript', context: 'Tipado estricto full-stack en Express y React' },
      { name: 'Go (1.26)', context: 'Bots concurrentes con discordgo, pgx/v5 y Redis' },
      { name: 'Node.js & Express', context: 'Servidores API, OAuth2, anti-DDoS y webhooks' },
      { name: 'JavaScript (ES2022)', context: 'Motores modulares Discord.js v14 y automatización' },
    ],
  },
  {
    title: 'Frontend & Experiencia',
    description: 'Interfaces reactivas, rápidas y cuidadas al detalle.',
    items: [
      { name: 'React 19', context: 'Portales de usuario, tiendas 3D y paneles en vivo' },
      { name: 'Vite', context: 'Empaquetado rápido y flujos integrados con Express' },
      { name: 'Tailwind CSS v4', context: 'Sistemas visuales oscuros, responsivos y modulares' },
      { name: 'Motion & Lucide', context: 'Micro-interacciones de baja latencia e iconografía' },
    ],
  },
  {
    title: 'Datos, Infraestructura & IA',
    description: 'Persistencia confiable, seguridad RBAC e inteligencia artificial.',
    items: [
      { name: 'PostgreSQL & Redis', context: 'Migraciones SQL transaccionales y caché distribuida' },
      { name: 'Firebase Auth & Firestore', context: 'Autenticación y reglas de seguridad RBAC testeadas' },
      { name: 'Docker & Compose', context: 'Contenedores reproducibles para bot, DB y portal web' },
      { name: 'Google Gemini & Cerebras', context: 'Asistentes, auditoría de staff y generación analítica' },
    ],
  },
];
