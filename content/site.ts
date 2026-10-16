/**
 * All page copy and contact data live here. Edit this file only; components
 * never hardcode text. Values marked PLACEHOLDER need real data before launch.
 */

export const SITE = {
  name: 'Orvix',
  url: 'https://orvix.one',
  title: 'Orvix — Desarrollo de software a medida',
  description:
    'Ingeniería senior con velocidad de IA. Desarrollamos plataformas web, MVPs, dashboards e integraciones para empresas en Bolivia y Latam. 8+ años de experiencia.',
  tagline: 'Software a medida. Calidad senior y velocidad de IA.',
  locale: 'es_BO',
  ogImage: '/og-image.png', // PLACEHOLDER: 1200x630 image, not yet in /public
} as const;

export const CONTACT = {
  whatsapp: '+59165510510', // PLACEHOLDER: confirm number
  email: 'hola@orvix.one', // PLACEHOLDER: confirm mailbox
  location: 'Santa Cruz de la Sierra, Bolivia',
  whatsappMessage: 'Hola Orvix, quiero hablar sobre un proyecto.',
  address: {
    // PLACEHOLDER: JSON-LD address details
    streetAddress: '',
    locality: 'Santa Cruz de la Sierra',
    region: 'Santa Cruz',
    country: 'BO',
  },
  socials: [
    // PLACEHOLDER: replace with real profile URLs
    { label: 'LinkedIn', href: 'https://www.linkedin.com/company/orvix', icon: 'linkedin' },
    { label: 'Instagram', href: 'https://www.instagram.com/orvix', icon: 'instagram' },
    { label: 'Facebook', href: 'https://www.facebook.com/orvix', icon: 'facebook' },
  ],
} as const;

export function whatsappUrl(message: string = CONTACT.whatsappMessage): string {
  const number = CONTACT.whatsapp.replace(/\D/g, '');
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}

export const NAV = {
  links: [
    { label: 'Servicios', href: '#servicios' },
    { label: 'Cómo trabajamos', href: '#modalidades' },
    { label: 'Proceso', href: '#proceso' },
    { label: 'Contacto', href: '#contacto' },
  ],
  cta: { label: 'Hablemos', href: '#contacto' },
  skipLink: 'Saltar al contenido',
  openMenu: 'Abrir menú',
  closeMenu: 'Cerrar menú',
} as const;

export const HERO = {
  brand: 'ORVIX',
  title: 'Creamos el software que necesitas, calidad senior y velocidad de IA.',
  subtitle: 'Software a medida, más rápido y sin sacrificar calidad.',
  primaryCta: { label: 'Agenda una llamada', href: '#contacto' },
  secondaryCta: { label: 'Escríbenos por WhatsApp' }, // href: whatsappUrl()
  trust: ['8+ años entregando software', 'Estándares internacionales', 'AI-native development'],
} as const;

export const WHY = {
  eyebrow: 'Por qué Orvix',
  title: 'Lo senior no se negocia. La velocidad tampoco.',
  items: [
    {
      mark: '8+',
      title: 'Años en producción, no en prácticas.',
      text: 'Ingenieros senior que ya entregaron para clientes en EE. UU. y plataformas globales.',
    },
    {
      mark: 'IA',
      title: 'Agentes que escriben. Personas que deciden.',
      text: 'Desarrollo AI-native: entregamos antes, con arquitectura y revisión humanas.',
    },
    {
      mark: '2',
      title: 'Formas de trabajar. Cero fricción.',
      text: 'Un proyecto cerrado a precio fijo, o un equipo que se suma al tuyo.',
    },
  ],
} as const;

export const SERVICES = {
  eyebrow: 'Servicios',
  title: '¿Qué necesitas lograr?',
  cta: 'Cotizar',
  // Order matters: tiles marked `wide` form the bento layout (rows of 2 + 1 columns).
  items: [
    {
      goal: 'Operar',
      icon: 'layout',
      title: 'Plataformas web a medida',
      text: 'Tu operación en un sistema hecho para ella.',
      wide: true,
    },
    {
      goal: 'Lanzar',
      icon: 'rocket',
      title: 'MVPs y productos digitales',
      text: 'De la idea a usuarios reales, sin rodeos.',
      wide: false,
    },
    {
      goal: 'Vender',
      icon: 'globe',
      title: 'Landing pages y sitios corporativos',
      text: 'Sitios rápidos que convierten visitas en clientes.',
      wide: false,
    },
    {
      goal: 'Automatizar',
      icon: 'spark',
      title: 'Automatización con IA y agentes',
      text: 'El trabajo repetitivo, en piloto automático.',
      wide: true,
    },
    {
      goal: 'Decidir',
      icon: 'chart',
      title: 'Dashboards y analítica de datos',
      text: 'Tus datos y tu ERP en una sola vista.',
      wide: true,
    },
    {
      goal: 'Conectar',
      icon: 'plug',
      title: 'Integraciones y APIs',
      text: 'Pagos, fintech y servicios externos, hablando entre sí.',
      wide: false,
    },
  ],
} as const;

export type ModalityId = 'cerrado' | 'continuo';

export const MODALITIES = {
  eyebrow: 'Cómo trabajamos',
  title: 'Dos modalidades, cero fricción',
  bestFor: 'Ideal para',
  note: 'Cotización clara en 48 horas.',
  items: [
    {
      id: 'cerrado',
      title: 'Proyecto Cerrado',
      text: 'Alcance definido, precio fijo y fecha de entrega.',
      bestFor: ['Un sitio web', 'Un MVP', 'Un dashboard', 'Un sistema específico'],
      cta: 'Cotizar proyecto',
    },
    {
      id: 'continuo',
      title: 'Desarrollo Continuo',
      text: 'Ingenieros senior que se suman a tu equipo. Horas mensuales, flexibles.',
      bestFor: ['Un producto en marcha', 'Un backlog', 'Escalar tu equipo'],
      cta: 'Sumar ingenieros',
    },
  ],
} as const;

export const PROCESS = {
  eyebrow: 'Proceso',
  title: 'De la idea a producción, en cuatro pasos.',
  steps: [
    { icon: 'search', title: 'Descubrimiento', text: 'Entendemos tu problema y tu meta.' },
    { icon: 'layers', title: 'Prototipo', text: 'Lo ves y lo validas antes del código.' },
    {
      icon: 'code',
      title: 'Desarrollo iterativo',
      text: 'Entregas cada semana, desde el día uno.',
    },
    {
      icon: 'rocket',
      title: 'Lanzamiento y soporte',
      text: 'Salimos a producción y seguimos mejorando.',
    },
  ],
} as const;

export const AI = {
  eyebrow: 'IA en nuestro flujo',
  title: 'La IA acelera. La experiencia decide.',
  points: [
    'Agentes de código para entregar más rápido.',
    'Testing automatizado en cada cambio.',
    'Más tiempo para arquitectura y producto.',
  ],
  closing: 'Todo el código pasa por revisión humana.',
  techTitle: 'Nuestro stack',
} as const;

export const PROJECTS = {
  eyebrow: 'Tipos de proyectos',
  title: 'Lo que podemos construir para ti',
  cta: 'Hablemos de esto',
  // projectType must match a SERVICES title so the form gets preselected.
  items: [
    {
      type: 'Landing',
      headline: 'Tu mejor vendedor, abierto 24/7.',
      projectType: 'Landing pages y sitios corporativos',
    },
    {
      type: 'Sistemas de información',
      headline: 'Toda tu operación, en un solo lugar.',
      projectType: 'Plataformas web a medida',
    },
    {
      type: 'Dashboards de Business Intelligence',
      headline: 'Decide con datos, no con intuición.',
      projectType: 'Dashboards y analítica de datos',
    },
    {
      type: 'Flujos de trabajo con IA',
      headline: 'Horas de tareas repetitivas, automatizadas.',
      projectType: 'Automatización con IA y agentes',
    },
  ],
} as const;

export const FAQ = {
  eyebrow: 'FAQ',
  title: 'Preguntas frecuentes',
  items: [
    {
      q: '¿Cuánto cuesta un proyecto?',
      a: 'Depende del alcance. Te damos una cotización clara en 48 horas, sin compromiso.',
    },
    {
      q: '¿Cuánto tarda?',
      a: 'Una landing, semanas. Un MVP o sistema, pocos meses. Lo definimos en el descubrimiento.',
    },
    {
      q: '¿Trabajan con empresas fuera de Bolivia?',
      a: 'Sí. Trabajamos remoto y ya entregamos para clientes en EE. UU. y plataformas globales.',
    },
    {
      q: '¿Quién es dueño del código?',
      // PLACEHOLDER: confirm legal wording
      a: 'Tú. El código y todo lo que construimos es de tu empresa.',
    },
    {
      q: '¿Ofrecen soporte después del lanzamiento?',
      a: 'Sí. Seguimos contigo: soporte, mejoras y nuevas funciones.',
    },
    {
      q: '¿Cómo usan la IA? ¿Es seguro?',
      // PLACEHOLDER: confirm data-handling policy
      a: 'La IA acelera; las personas deciden. Todo el código pasa por revisión humana y tu información es confidencial.',
    },
  ],
} as const;

export const BUDGETS = [
  // PLACEHOLDER: adjust ranges
  'Menos de $1.000',
  '$1.000 – $5.000',
  '$5.000 – $15.000',
  'Más de $15.000',
  'Prefiero hablarlo',
] as const;

export const MODALITY_OPTIONS = [
  { value: 'cerrado', label: 'Proyecto Cerrado' },
  { value: 'continuo', label: 'Desarrollo Continuo' },
  { value: 'no-se', label: 'No sé aún' },
] as const;

export const OTHER_PROJECT_TYPE = 'Otro';

export const CONTACT_SECTION = {
  eyebrow: 'Contacto',
  title: '¿Tienes un proyecto en mente? Hablemos.',
  subtitle: 'Cuéntanos tu idea. Te respondemos con una cotización clara en 48 horas.',
  fields: {
    name: 'Nombre',
    company: 'Empresa',
    email: 'Email',
    whatsapp: 'WhatsApp',
    projectType: 'Tipo de proyecto',
    modality: 'Modalidad',
    budget: 'Presupuesto estimado',
    message: 'Mensaje',
  },
  select: 'Selecciona una opción',
  optional: '(opcional)',
  submit: 'Enviar mensaje',
  sending: 'Enviando…',
  errors: {
    required: 'Este campo es obligatorio.',
    email: 'Ingresa un email válido.',
    whatsapp: 'Ingresa un número válido.',
    summary: 'Revisa los campos marcados.',
  },
  success: {
    title: '¡Mensaje enviado!',
    text: 'Te contactaremos pronto. Si es urgente, escríbenos por WhatsApp.',
  },
  error: {
    title: 'No pudimos enviar tu mensaje.',
    text: 'Inténtalo de nuevo o escríbenos directamente.',
  },
  channels: {
    whatsapp: 'WhatsApp',
    email: 'Email',
    location: 'Ubicación',
  },
} as const;

export const FOOTER = {
  navTitle: 'Navegación',
  contactTitle: 'Contacto',
  rights: 'Todos los derechos reservados.',
} as const;

export const NOT_FOUND = {
  title: '404',
  text: '¡Uy! Esta ruta no existe',
  back: 'Volver al inicio',
} as const;
