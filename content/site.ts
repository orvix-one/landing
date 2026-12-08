/**
 * All page copy and contact data live here. Edit this file only; components
 * never hardcode text. Values marked PLACEHOLDER need real data before launch.
 */

export const SITE = {
  name: 'Orvix',
  url: 'https://orvix.one',
  title: 'Orvix · Aceleramos la transformación digital de tu negocio',
  description:
    'Digitalizamos tu operación, te ayudamos a adoptar IA y automatizamos procesos. Plataformas web, MVPs, dashboards e integraciones hechos por ingenieros senior.',
  tagline: 'Aceleramos la transformación digital de tu negocio',
  locale: 'es_BO',
  ogImage: '/og-image.png', // PLACEHOLDER: 1200x630 image, not yet in /public
} as const;

export const CONTACT = {
  whatsapp: '+59165510510', // PLACEHOLDER: confirm number
  email: 'hola@orvix.one', // PLACEHOLDER: confirm mailbox
  location: 'Santa Cruz de la Sierra, Bolivia',
  whatsappMessage: 'Hola Orvix, quiero cotizar un software',
  address: {
    // PLACEHOLDER: JSON-LD address details
    streetAddress: '',
    locality: 'Santa Cruz de la Sierra',
    region: 'Santa Cruz',
    country: 'BO',
  },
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
    { label: 'Equipo', href: '#equipo' },
  ],
  cta: { label: 'Hablemos', href: '#contacto' },
  skipLink: 'Saltar al contenido',
  openMenu: 'Abrir menú',
  closeMenu: 'Cerrar menú',
  toLightTheme: 'Cambiar a tema claro',
  toDarkTheme: 'Cambiar a tema oscuro',
} as const;

export const HERO = {
  brand: 'Orvix',
  sticker: 'Hecho por humanos',
  statement: 'Aceleramos la transformación digital de tu *negocio*',
  lead: 'Digitalizamos tu operación, te ayudamos a adoptar IA y automatizamos lo repetitivo',
  primaryCta: { label: 'Empieza tu proyecto', href: '#contacto' },
  secondaryCta: { label: 'Escríbenos por WhatsApp' }, // href: whatsappUrl()
  // PLACEHOLDER: confirm figure before launch.
  facts: [
    { strong: '8+', text: 'años entregando software' },
    { strong: 'Senior', text: 'ingenieros formados antes de la IA' },
  ],
} as const;

export const CLIENTS = {
  label: 'Empresas y tecnologías con las que trabajamos',
  // PLACEHOLDER: add logo paths under /public/clients/ once received.
  items: [{ name: 'Ci Control' }, { name: 'Nfoke' }, { name: 'Social Haus' }] as {
    name: string;
    logo?: string;
  }[],
} as const;

export const SERVICES = {
  title: '¿Qué *servicios* necesitas?',
  subtitle:
    'Software que *mueve* a tu negocio. Tú pones el objetivo; nosotros elegimos la tecnología.',
  cta: 'Cotizar',
  // Order matters: tiles marked `wide` form the bento layout (rows of 2 + 1 columns).
  items: [
    {
      goal: 'Operar',
      tone: 'lila',
      icon: 'layout',
      title: 'Plataformas web a medida',
      text: 'Tu operación en un sistema hecho para ella: pedidos, inventario, facturación y reportes',
      wide: true,
    },
    {
      goal: 'Lanzar',
      tone: 'plain',
      icon: 'rocket',
      title: 'MVPs y productos digitales',
      text: 'De la idea a usuarios reales. Validamos rápido y crecemos con datos.',
      wide: false,
    },
    {
      goal: 'Vender',
      tone: 'plain',
      icon: 'globe',
      title: 'Landing pages y sitios corporativos',
      text: 'Sitios rápidos, bilingües y medibles que convierten visitas en clientes',
      wide: false,
    },
    {
      goal: 'Automatizar',
      tone: 'menta',
      icon: 'spark',
      title: 'Automatización con IA y agentes',
      text: 'Emails, reportes, carga de datos y atención, en piloto automático',
      wide: true,
    },
    {
      goal: 'Decidir',
      tone: 'plain',
      icon: 'chart',
      title: 'Dashboards y analítica de datos',
      text: 'Tus datos y tu ERP en una sola vista, en vivo',
      wide: true,
    },
    {
      goal: 'Conectar',
      tone: 'plain',
      icon: 'plug',
      title: 'Integraciones y APIs',
      text: 'Pagos, ERPs y servicios externos hablando entre sí',
      wide: false,
    },
  ],
} as const;

export type ModalityId = 'cerrado' | 'continuo' | 'fde';

export const MODALITIES = {
  title: '¿Cómo quieres *trabajar* con nosotros?',
  subtitle:
    'Elige la que encaja con tu momento. Si no sabes cuál, lo vemos en la *primera llamada*.',
  bestFor: 'Ideal para',
  items: [
    {
      id: 'cerrado',
      kicker: 'Alcance definido',
      title: 'Proyecto cerrado',
      text: 'Precio fijo y fecha de entrega. Sabes qué recibes y cuándo.',
      bestFor: ['Un sitio web', 'Un MVP', 'Un dashboard', 'Un sistema específico'],
      cta: 'Cotizar proyecto',
    },
    {
      id: 'continuo',
      kicker: 'Horas mensuales',
      title: 'Desarrollo continuo',
      text: 'Ingenieros senior que se suman a tu equipo, con horas mensuales flexibles',
      bestFor: ['Un producto en marcha', 'Un backlog', 'Escalar tu equipo'],
      cta: 'Sumar ingenieros',
    },
    {
      id: 'fde',
      kicker: 'Forward Deployed Engineer',
      badge: 'Nuevo',
      title: 'Ingeniero en tu empresa',
      text: 'Un ingeniero de Orvix trabaja dentro de tu empresa, al lado de tu equipo. Entiende cómo operan, encuentra qué digitalizar o automatizar y lo construye ahí mismo.',
      bestFor: [
        'Digitalizar procesos en papel o Excel',
        'Adoptar IA en tu operación',
        'Proyectos sin alcance claro todavía',
      ],
      cta: 'Sumar un FDE',
    },
  ],
} as const;

export const PROCESS = {
  title: 'Así llevamos tu idea a *producción*',
  subtitle: 'Cuatro pasos, *sin cajas negras*',
  steps: [
    {
      icon: 'search',
      title: 'Descubrimiento',
      text: 'Entendemos tu problema y tu meta',
      output: 'Alcance y cotización',
    },
    {
      icon: 'layers',
      title: 'Prototipo',
      text: 'Lo ves y lo validas antes del código',
      output: 'Diseño clickeable',
    },
    {
      icon: 'code',
      title: 'Desarrollo iterativo',
      text: 'Entregas cada semana, desde el día uno',
      output: 'Demo cada viernes',
    },
    {
      icon: 'rocket',
      title: 'Lanzamiento y soporte',
      text: 'Salimos a producción y seguimos mejorando',
      output: 'En vivo y con soporte',
    },
  ],
} as const;

export const AI = {
  title: '¿Cómo usamos la *IA*?',
  subtitle: 'Agentes que escriben. *Personas que deciden.*',
  points: [
    'Automatizamos procesos con agentes de IA',
    'Integramos IA en los sistemas que ya usas',
    'Todo pasa por revisión de un ingeniero',
  ],
  chat: {
    label: 'Ejemplo: pedidos por WhatsApp',
    messages: [
      {
        role: 'agent',
        author: 'Agente IA',
        text: 'Conecté WhatsApp con el sistema: el agente lee el mensaje, arma el pedido y lo carga solo.',
      },
      {
        role: 'human',
        author: 'Ingeniero senior',
        text: 'Antes de confirmar, que revise el stock. Si falta algo, que avise a ventas.',
      },
    ],
    result: 'Validación de stock agregada · revisado y aprobado',
  },
} as const;

export const TEAM = {
  title: '¿Quién construye tu *software*?',
  subtitle: '*Personas reales.* Hablas directo con quien construye tu producto.',
  // PLACEHOLDER: replace with a 21:9 team photo.
  photo: {
    src: undefined as string | undefined,
    alt: 'Equipo de Orvix',
    placeholder: 'Foto del equipo',
  },
} as const;

export const FAQ = {
  title: 'Preguntas *frecuentes*',
  items: [
    {
      q: '¿Cuánto cuesta un proyecto?',
      a: 'Depende del alcance. Lo definimos contigo en la primera llamada, sin compromiso.',
    },
    {
      q: '¿Cuánto tarda?',
      a: 'Una landing, semanas. Un MVP o sistema, pocos meses. Lo definimos en el descubrimiento.',
    },
    {
      q: '¿Trabajan con empresas de otros países?',
      a: 'Sí. Trabajamos remoto, en español e inglés, con empresas de cualquier país.',
    },
    {
      q: '¿Qué es un FDE?',
      a: 'Forward Deployed Engineer: un ingeniero de Orvix que trabaja dentro de tu empresa para entender tu operación y digitalizarla desde adentro.',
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

export const MODALITY_OPTIONS = [
  { value: 'cerrado', label: 'Proyecto cerrado' },
  { value: 'continuo', label: 'Desarrollo continuo' },
  { value: 'fde', label: 'Ingeniero en tu empresa (FDE)' },
  { value: 'no-se', label: 'No sé aún' },
] as const;

export const OTHER_PROJECT_TYPE = 'Otro';

export const CONTACT_SECTION = {
  title: '¿Tienes una *idea*? Hablemos',
  subtitle: 'Cuéntanos qué necesitas y te respondemos con una propuesta',
  fields: {
    name: 'Nombre',
    company: 'Empresa',
    email: 'Email',
    whatsapp: 'WhatsApp',
    projectType: 'Tipo de proyecto',
    modality: 'Modalidad',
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
    title: 'Mensaje enviado',
    text: 'Te contactaremos pronto. Si es urgente, escríbenos por WhatsApp.',
  },
  error: {
    title: 'No pudimos enviar tu mensaje',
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
  text: 'Esta página no existe',
  back: 'Volver al inicio',
} as const;
