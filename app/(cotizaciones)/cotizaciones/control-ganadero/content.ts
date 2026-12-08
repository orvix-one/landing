import type { IconName } from './illustrations/Icons';

export const WHATSAPP_URL = `https://wa.me/59170975059?text=${encodeURIComponent(
  'Hola Anahí, acepto la propuesta de relevamiento técnico y de procesos para la Estancia La Muñeca III.'
)}`;

export const hero = {
  title: 'Relevamiento técnico y de *procesos*',
  subtitle: 'Control operativo: diésel, maquinaria, personal, accesos y ganado',
  facts: [
    { label: 'Cliente', value: 'David Marcelo Guzmán Domínguez' },
    { label: 'Establecimiento', value: 'Estancia La Muñeca III, Pailón (918 ha aprox.)' },
    { label: 'Fecha', value: '7 de diciembre de 2026 · Santa Cruz, Bolivia' },
    { label: 'Vigencia', value: '15 días calendario' },
  ],
  stats: [
    { value: '918', unit: 'ha', label: 'superficie aproximada' },
    { value: '9', unit: '', label: 'puntos de control' },
    { value: '1', unit: 'día', label: 'hábil en campo' },
    { value: '7–10', unit: 'días', label: 'hábiles para el informe' },
  ],
};

export const presentation = {
  paragraphs: [
    'Orvix by Nexora presenta esta propuesta para realizar un relevamiento técnico y de procesos de la Estancia La Muñeca III. El objetivo es conocer cómo opera hoy la estancia y definir, con datos verificados en campo, la solución más adecuada para controlar el consumo de diésel, el uso de la maquinaria, los horarios y el ingreso del personal, los accesos y el inventario de ganado.',
    'Esta propuesta parte de la información que el propietario entregó en el cuestionario inicial del 18 de noviembre de 2026.',
  ],
  team: [
    {
      brand: 'nexora' as const,
      role: 'Infraestructura',
      items: ['Cámaras', 'Conectividad', 'Energía', 'Instalación'],
    },
    {
      brand: 'orvix' as const,
      role: 'Procesos, software y plataforma',
      items: ['Procesos', 'Software', 'Plataforma'],
    },
  ],
  unity: 'El cliente recibe una sola propuesta, un solo contrato y una sola factura.',
};

export const whySurvey = {
  paragraphs: [
    'Se propone contratar primero el servicio de relevamiento. Es una etapa independiente y con costo profesional, porque requiere trabajo en campo, análisis y elaboración de entregables.',
    'Con 918 hectáreas, varios puntos de control alejados entre sí y energía solar que no llega a todos los sectores, una cotización sin visita se basaría en supuestos.',
  ],
  highlight:
    'El relevamiento convierte la necesidad general en un alcance concreto y evita comprar equipos que no sirvan, que no alcancen o que sobren.',
};

export const problems: { icon: IconName; label: string }[] = [
  { icon: 'diesel', label: 'Consumo de diésel' },
  { icon: 'tractor', label: 'Movimiento y uso de la maquinaria' },
  { icon: 'clock', label: 'Horarios del personal' },
  { icon: 'person', label: 'Control de ingreso y aptitud del personal (consumo de alcohol)' },
  { icon: 'moon', label: 'Actividad nocturna' },
  { icon: 'gate', label: 'Control de accesos: entrada y salida de vehículos y personas' },
  { icon: 'cattle', label: 'Inventario de ganado' },
];

export const surveyAreas: { icon: IconName; title: string; body: string }[] = [
  {
    icon: 'flow',
    title: 'Análisis de procesos y flujos de datos',
    body: 'Cómo se registran hoy el despacho de diésel, el uso de la maquinaria, la asistencia del personal y el inventario de ganado, y qué información necesita el propietario para tomar decisiones.',
  },
  {
    icon: 'pin',
    title: 'Propiedad y puntos de control',
    body: 'Hasta 9 puntos, con ubicación GPS, distancias, lugares de montaje y fotografías.',
  },
  {
    icon: 'diesel',
    title: 'Diésel y maquinaria',
    body: 'Tanque, forma de despacho, tractores y demás vehículos, y estado de los horómetros.',
  },
  {
    icon: 'camera',
    title: 'Cámaras y vigilancia nocturna',
    body: 'Zonas críticas, iluminación de noche, puntos de montaje y necesidades de grabación.',
  },
  {
    icon: 'signal',
    title: 'Conectividad y energía',
    body: 'Señal celular de Entel y Tigo, alternativa satelital, capacidad del sistema solar existente, respaldo y protección contra descargas eléctricas.',
  },
  {
    icon: 'person',
    title: 'Personal',
    body: 'Horarios, forma de ingreso y opciones para registrar la asistencia y la aptitud del personal.',
  },
  {
    icon: 'cattle',
    title: 'Ganado',
    body: 'Método actual de identificación, inventario en Excel, mangas y corrales.',
  },
  {
    icon: 'dashboard',
    title: 'Requerimientos de la plataforma',
    body: 'Reportes, alertas, usuarios y dispositivos desde los que se consultará el sistema.',
  },
];

export const controlPoints = [
  'Acceso 1',
  'Acceso 2',
  'Acceso 3',
  'Tanque de diésel',
  'Galpón de maquinaria',
  'Corrales y manga',
  'Ingreso del personal',
  'Cuarto técnico',
  'Punto adicional',
];

export const deliverables = [
  'Informe de diagnóstico de la situación actual: procesos, infraestructura, conectividad y energía.',
  'Mapa de los procesos actuales y requerimientos de la plataforma (reportes, alertas y usuarios).',
  'Croquis de la propiedad con los puntos de control relevados y sus distancias.',
  'Registro fotográfico y ficha técnica de cada punto de control.',
  'Necesidades, restricciones técnicas, riesgos y oportunidades de mejora.',
  'Arquitectura recomendada de la solución: cámaras, sensores, conectividad, energía y plataforma.',
  'Alternativas de solución por nivel de inversión, cada una con su alcance y costo estimado.',
  'Plan de implementación por etapas, comenzando por un piloto.',
];

export const portalDeliverable = {
  title: 'Maqueta visual navegable del portal',
  body: 'Un prototipo con ejemplos de los reportes y alertas que recibiría el propietario, presentado en la reunión de resultados.',
};

export const methodology = [
  {
    title: 'Coordinación previa',
    body: 'Reunión breve con el propietario para confirmar la fecha de visita, designar un contacto en la estancia y reunir la información existente (inventario en Excel, facturas de diésel, lista de vehículos).',
  },
  {
    title: 'Levantamiento de procesos',
    body: 'Entrevistas con el propietario y el personal clave (tractorista y vaqueros), mapeo de cómo se registran hoy el diésel, la maquinaria, la asistencia y el inventario, y definición de los requerimientos de la plataforma: reportes, alertas y usuarios.',
  },
  {
    title: 'Visita técnica en campo',
    tag: '1 día hábil',
    body: 'Recorrido de los puntos de control: ubicación, distancias, fotografías, señal celular y energía.',
  },
  {
    title: 'Análisis y diseño',
    body: 'Procesamiento de la información, evaluación de alternativas, definición de la arquitectura y elaboración de la maqueta del portal.',
  },
  {
    title: 'Presentación de resultados',
    body: 'Reunión de entrega del informe, las alternativas por nivel de inversión y la maqueta navegable.',
  },
];

export const methodologyNote =
  'El informe se entrega y presenta entre 7 y 10 días hábiles después de la visita. La visita se programa con el propietario una vez recibido el anticipo.';

export const investment = {
  team: '1 técnico de Nexora y 1 analista de procesos de Orvix, con 1 día hábil en campo.',
  concept: 'Servicio de relevamiento técnico y de procesos',
  amount: '10.000',
  includes:
    'Traslado del equipo y 1 día en campo, análisis, informe, alternativas por nivel de inversión y prototipo navegable del portal.',
  extraDay: { label: 'Día adicional en campo', amount: 'Bs 3.500' },
  payments: [
    { share: '50 %', amount: 'Bs 5.000', label: 'Anticipo a la aceptación' },
    { share: '50 %', amount: 'Bs 5.000', label: 'Contra entrega del informe' },
  ],
  terms: [
    {
      label: 'Acreditación',
      value:
        'El 100 % del monto se acredita a la implementación si esta se contrata dentro de los 30 días posteriores a la entrega del informe.',
    },
    { label: 'Plazo de entrega', value: '7 a 10 días hábiles después de la visita.' },
    { label: 'Vigencia de la propuesta', value: '15 días calendario.' },
  ],
  disclaimer:
    'El monto corresponde al servicio profesional de relevamiento y a los entregables descritos. No incluye compra de equipos, licencias, obras civiles, instalación ni implementación del sistema, salvo acuerdo expreso por escrito.',
};

export const nextStage =
  'Concluido el relevamiento, se presentará una propuesta técnico-económica de implementación por etapas, a la cual se acreditará el monto de este servicio.';

export const benefits = [
  'Contar con un diagnóstico antes de comprometer una inversión mayor.',
  'Definir qué se necesita y dónde se instala, con datos verificados en campo.',
  'Ver cómo se verían los reportes y alertas antes de invertir, gracias a la maqueta del portal.',
  'Elegir entre alternativas según el nivel de inversión que se prefiera.',
  'Priorizar los problemas que generan más pérdidas y organizar la inversión por etapas.',
  'Reducir el riesgo de falta de señal, energía insuficiente o equipos inadecuados.',
];

export const considerations =
  'Este servicio es de diagnóstico y planificación. No constituye un proyecto ejecutivo, provisión de equipos ni compromiso de implementación. Las cantidades, ubicaciones, modelos, cobertura, almacenamiento, obras y presupuesto definitivo dependerán de las verificaciones realizadas en campo.';

export const nextStep =
  'Con la aceptación firmada de esta propuesta y el pago del anticipo, Orvix by Nexora coordinará con el propietario la fecha de visita y el contacto operativo en la estancia.';

export const signatories = [
  { party: 'Por Orvix by Nexora', name: '' },
  { party: 'Por el cliente', name: 'David Marcelo Guzmán Domínguez' },
];

export const confidentiality =
  'Documento confidencial elaborado por Orvix by Nexora para la Estancia La Muñeca III. Prohibida su reproducción o distribución sin autorización.';
