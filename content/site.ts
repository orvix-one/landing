/**
 * All page copy and contact data live here. Edit this file only; components
 * never hardcode text. Values marked PLACEHOLDER need real data before launch.
 */

export const SITE = {
  name: 'Orvix',
  url: 'https://orvix.one',
  title: 'Orvix · Aceleramos la digitalización de tu negocio',
  description:
    'Digitalizamos tu operación, te ayudamos a adoptar IA y automatizamos procesos. Plataformas web, MVPs, dashboards e integraciones hechos por ingenieros senior.',
  tagline: 'Aceleramos la digitalización de tu negocio',
  locale: 'es_BO',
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
    { label: 'Servicios', href: '/#servicios' },
    { label: 'Cómo trabajamos', href: '/#modalidades' },
    { label: 'Planes', href: '/planes' },
    { label: 'Proceso', href: '/#proceso' },
    { label: 'Equipo', href: '/#equipo' },
    { label: 'Preguntas', href: '/#faq' },
  ],
  cta: { label: 'Hablemos', href: '/#contacto' },
  skipLink: 'Saltar al contenido',
  openMenu: 'Abrir menú',
  closeMenu: 'Cerrar menú',
  toLightTheme: 'Cambiar a tema claro',
  toDarkTheme: 'Cambiar a tema oscuro',
  lightTheme: 'Tema claro',
  darkTheme: 'Tema oscuro',
} as const;

export const HERO = {
  brand: 'Orvix',
  sticker: 'Hecho por humanos',
  statement: 'Aceleramos la digitalización de tu *negocio*',
  lead: 'Digitalizamos tu operación, te ayudamos a adoptar IA y automatizamos lo repetitivo',
  primaryCta: { label: 'Empieza tu proyecto', href: '/#contacto' },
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
      href: '/#contacto',
    },
    {
      id: 'continuo',
      kicker: 'Horas semanales',
      title: 'Desarrollo continuo',
      text: 'Reservas horas de ingenieros senior cada semana, sin permanencia.',
      bestFor: ['Un producto en marcha', 'Un backlog', 'Escalar tu equipo'],
      popularLabel: 'Planes más populares',
      popularPlans: ['kilo', 'mega', 'giga'],
      cta: 'Ver todos los planes',
      href: '/planes',
    },
    {
      id: 'fde',
      kicker: 'Forward Deployed Engineer',
      badge: 'Nuevo',
      featured: true,
      title: 'Ingeniero en tu empresa',
      text: 'Un ingeniero de Orvix trabaja dentro de tu empresa, al lado de tu equipo. Entiende cómo operan, encuentra qué digitalizar o automatizar y lo construye ahí mismo.',
      bestFor: [
        'Digitalizar procesos en papel o Excel',
        'Adoptar IA en tu operación',
        'Proyectos sin alcance claro todavía',
      ],
      cta: 'Sumar un FDE',
      href: '/#contacto',
    },
  ],
} as const;

/** Meeting blocks drawn on the week grid: an hour, 30 minutes, or either of them every two weeks. */
export type MeetingKind = 'hour' | 'half' | 'biweekly' | 'biweekly-half';

export type Plan = {
  id: string;
  name: string;
  hours: number;
  meetings: { kind: MeetingKind; days: readonly number[]; label: string };
  tagline: string;
  idealFor: readonly string[];
  /** Relative button size within its row, so each row reads as a growing scale. */
  scale: number;
  tag?: string;
  /** Small plans sit apart from the main row of the picker. */
  small?: boolean;
};

/** Billing assumes 4 weeks per month, as in the pricing script. */
export const monthlyHours = (plan: Pick<Plan, 'hours'>) => plan.hours * 4;

export const PLANS = {
  title: 'Planes de *desarrollo activo*',
  subtitle: 'Reservas horas de un equipo senior cada semana. *Sin permanencia.*',
  selectorLabel: 'Elige tu plan',
  perWeek: 'h/sem',
  perWeekLong: 'h por semana',
  perMonthLong: 'h al mes',
  weekLabel: 'Una semana del plan',
  days: ['Lun', 'Mar', 'Mié', 'Jue', 'Vie'],
  legend: { focus: 'Enfoque de desarrollador', meetings: 'Reuniones' },
  biweekly: 'cada 2 semanas',
  recommend: 'Recomendamos',
  groups: { main: 'Desarrollo', small: 'Mantenimiento' },
  idealFor: 'Ideal para',
  cta: 'Quiero este plan',
  whatsappMessage: (plan: Pick<Plan, 'name' | 'hours'>) =>
    `Hola Orvix, me interesa el plan ${plan.name} (${plan.hours} h por semana)`,
  defaultId: 'mega',
  items: [
    {
      id: 'kilo',
      name: 'Kilo',
      hours: 15,
      tagline: 'Sin prisa',
      scale: 0.9,
      meetings: { kind: 'hour', days: [0], label: '1 reunión por semana' },
      idealFor: ['Un proyecto acotado', 'Un MVP sin apuro'],
    },
    {
      id: 'mega',
      name: 'Mega',
      hours: 20,
      tagline: 'El favorito',
      scale: 1,
      tag: 'Estándar',
      meetings: { kind: 'hour', days: [0, 3], label: '2 reuniones por semana' },
      idealFor: ['Un MVP o producto nuevo', 'Un backlog activo'],
    },
    {
      id: 'giga',
      name: 'Giga',
      hours: 30,
      tagline: 'Mucho que hacer',
      scale: 1.1,
      meetings: { kind: 'hour', days: [0, 2, 4], label: '3 reuniones por semana' },
      idealFor: ['Un producto que crece', 'Varios frentes a la vez'],
    },
    {
      id: 'tera',
      name: 'Tera',
      hours: 40,
      tagline: 'Velocidad de startup',
      scale: 1.2,
      meetings: { kind: 'half', days: [0, 1, 2, 3, 4], label: 'una reunión diaria de 30 min' },
      idealFor: ['Un desarrollador dedicado', 'Fechas exigentes'],
    },
    {
      id: 'bit',
      name: 'Bit',
      hours: 5,
      tagline: 'Lo esencial',
      scale: 1,
      meetings: { kind: 'biweekly-half', days: [0], label: '1 revisión de 30 min cada 2 semanas' },
      idealFor: ['Mantenimiento y soporte', 'Correcciones puntuales'],
      small: true,
    },
    {
      id: 'byte',
      name: 'Byte',
      hours: 10,
      tagline: 'Siempre al día',
      scale: 1.1,
      meetings: { kind: 'biweekly', days: [0], label: '1 revisión cada 2 semanas' },
      idealFor: ['Mantenimiento con mejoras', 'Validar una idea'],
      small: true,
    },
  ] satisfies Plan[],
  included: {
    title: 'Incluido en *todos* los planes',
    items: [
      { icon: 'chart', title: 'Reporte quincenal', text: 'Avance y horas usadas' },
      { icon: 'whatsapp', title: 'Canal directo', text: 'WhatsApp, Telegram o Google Chat' },
      { icon: 'layout', title: 'Tablero del proyecto', text: 'Ves tareas y prioridades' },
      {
        icon: 'layers',
        title: 'Sin permanencia',
        text: 'Pago mensual. Cambias de plan cuando quieras',
      },
    ],
  },
  fde: {
    kicker: 'Forward Deployed Engineer',
    title: 'Ingeniero en tu *empresa*',
    text: 'Un ingeniero de Orvix trabaja dentro de tu empresa, al lado de tu equipo. Entiende cómo operan, encuentra qué digitalizar y lo construye ahí mismo.',
    points: [
      'Presencial, remoto o mixto',
      'Empieza con un diagnóstico de tu operación',
      'Ideal si el alcance todavía no está claro',
    ],
    cta: 'Sumar un FDE',
    whatsappMessage: 'Hola Orvix, me interesa sumar un ingeniero en mi empresa (FDE)',
  },
  fixed: {
    question: '¿Sabes *exactamente* lo que quieres?',
    text: 'Si tu alcance está definido, te cotizamos un proyecto cerrado: precio fijo y fecha de entrega.',
    cta: 'Cotizar proyecto cerrado',
    whatsappMessage: 'Hola Orvix, quiero cotizar un proyecto cerrado',
  },
  closing: {
    title: '¿No sabes cuál *elegir*?',
    text: 'Lo vemos juntos en la primera llamada, sin compromiso.',
    cta: { label: 'Hablemos', href: '/#contacto' },
  },
  metadata: {
    title: 'Planes · Orvix',
    description:
      'Planes de desarrollo continuo de Orvix: horas semanales de ingenieros senior, reuniones incluidas y sin permanencia. También ingeniero en tu empresa y proyectos cerrados.',
  },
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
      q: '¿Las reuniones consumen horas del plan?',
      a: 'Sí. Las reuniones son parte del trabajo y ya están contadas dentro de las horas de cada plan.',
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

export const CONTACT_SECTION = {
  title: '¿Tienes una *idea*? Hablemos',
  subtitle: 'Cuéntanos qué necesitas y te respondemos con una propuesta',
  fields: {
    name: 'Nombre',
    company: 'Empresa',
    email: 'Email',
    whatsapp: 'WhatsApp',
    message: '¿Qué necesitas?',
  },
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
