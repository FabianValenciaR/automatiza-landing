// Todo el contenido editable de la página vive aquí: contactos, precios, textos.

const whatsappNumber = '593961663493';
const whatsappText = 'Hola Automatiza, quiero automatizar algo en mi negocio.';

export const contact = {
  whatsappDisplay: '096 166 3493',
  whatsappUrl: `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappText)}`,
  calendlyUrl: 'https://calendly.com/fabianmvr/30min',
  email: 'hola@automatiza.ec',
};

export const brand = {
  name: 'Automatiza',
  slogan: 'Tecnología a la medida, al alcance de tu negocio.',
};

// Precios de referencia en USD. Cambia los números aquí.
export const services = [
  {
    title: 'Atiende a tus clientes a toda hora',
    what: 'Chatbot con IA',
    text: 'Para WhatsApp o tu web. Responde, agenda citas y toma pedidos mientras duermes.',
    price: 300,
    note: 'más mantenimiento mensual',
  },
  {
    title: 'Deja de hacer tareas repetitivas',
    what: 'Automatizaciones',
    text: 'Facturas, reportes, pedidos y datos que hoy copias a mano de un sistema a otro.',
    price: 200,
  },
  {
    title: 'Un asistente que resuelve procesos',
    what: 'Agentes de IA',
    text: 'Califica clientes, lee documentos y toma decisiones simples por ti.',
    price: 500,
  },
  {
    title: 'El sistema que tu negocio necesita',
    what: 'Software web a la medida',
    text: 'Inventarios, citas, portales para clientes. Hecho a tu medida, no al revés.',
    price: 1000,
  },
];

export const steps = [
  { title: 'Conversamos', text: '30 minutos gratis para entender qué te quita tiempo.' },
  { title: 'Propuesta clara', text: 'En 48 horas recibes alcance, precio y tiempos.' },
  { title: 'Construcción', text: 'Avances cada semana que puedes ver y probar.' },
  { title: 'Entrega y soporte', text: 'Te enseñamos a usarlo y te acompañamos después del lanzamiento.' },
];

export const faq = [
  {
    q: '¿El código lo escribe una IA? ¿Es confiable?',
    a: 'La IA nos ayuda a escribir más rápido, pero no decide nada sola. Un desarrollador senior revisa cada línea, la probamos con tus casos reales y respondemos por ella como si la hubiéramos escrito a mano.',
  },
  {
    q: 'No sé nada de tecnología, ¿puedo trabajar con ustedes?',
    a: 'Sí, de eso se trata. Tú nos cuentas cómo funciona tu negocio; nosotros nos encargamos de la parte técnica y te la explicamos sin palabras raras.',
  },
  {
    q: '¿Cuánto tiempo toma un proyecto?',
    a: 'Depende del alcance. Una automatización sencilla puede estar lista en pocos días; un sistema completo toma algunas semanas. En la propuesta recibes las fechas concretas.',
  },
  {
    q: '¿Qué pasa si algo falla después de la entrega?',
    a: 'No desaparecemos. Te acompañamos después del lanzamiento y, si lo necesitas, puedes contratar mantenimiento mensual para que todo siga funcionando.',
  },
  {
    q: '¿Hay costos mensuales?',
    a: 'Solo si tu solución los necesita: el servidor, el uso de la IA de un chatbot o el mantenimiento. Te los mostramos desde la propuesta, sin sorpresas.',
  },
  {
    q: '¿Trabajan solo en Ecuador?',
    a: 'Estamos en Ecuador y atendemos negocios de todo el país. Como trabajamos por videollamada y WhatsApp, también podemos ayudarte si estás en otro lugar.',
  },
];

// Conversaciones de ejemplo para la demo del chat (simulada).
// Cuando exista el bot real, se reemplaza el componente ChatDemo.
export type ChatMessage = { from: 'cliente' | 'bot'; text: string; time: string };
export type ChatScenario = { id: string; tab: string; business: string; messages: ChatMessage[]; done: { label: string; value: string }[] };

export const chatScenarios: ChatScenario[] = [
  {
    id: 'clinica',
    tab: 'Clínica',
    business: 'Clínica dental de ejemplo',
    messages: [
      { from: 'cliente', text: 'Hola, ¿tienen turno para una limpieza esta semana?', time: '23:04' },
      { from: 'bot', text: 'Hola. Sí, tengo el jueves a las 10:00 o el viernes a las 16:30. ¿Cuál te queda mejor?', time: '23:04' },
      { from: 'cliente', text: 'El viernes, porfa.', time: '23:05' },
      { from: 'bot', text: 'Listo, quedaste agendado el viernes a las 16:30. Te escribo un día antes para recordártelo.', time: '23:05' },
    ],
    done: [
      { label: 'Cita', value: 'Viernes, 16:30' },
      { label: 'Calendario', value: 'Actualizado' },
      { label: 'Recordatorio', value: 'Jueves, 16:30' },
      { label: 'Recepción', value: 'Sin intervenir' },
    ],
  },
  {
    id: 'inmobiliaria',
    tab: 'Inmobiliaria',
    business: 'Inmobiliaria de ejemplo',
    messages: [
      { from: 'cliente', text: 'Busco departamento de dos habitaciones en el norte de Quito.', time: '21:40' },
      { from: 'bot', text: 'Tengo tres opciones disponibles. ¿Hasta cuánto quieres pagar al mes?', time: '21:40' },
      { from: 'cliente', text: 'Máximo 500.', time: '21:41' },
      { from: 'bot', text: 'Dos entran en tu presupuesto. Te envío las fotos. ¿Quieres visitarlos el sábado en la mañana?', time: '21:41' },
    ],
    done: [
      { label: 'Interesado', value: 'Calificado' },
      { label: 'Presupuesto', value: 'Hasta $500' },
      { label: 'Fotos', value: '2 enviadas' },
      { label: 'Agente', value: 'Notificado' },
    ],
  },
  {
    id: 'tienda',
    tab: 'Tienda',
    business: 'Tienda de ejemplo',
    messages: [
      { from: 'cliente', text: '¿Tienen la chompa azul en talla M?', time: '22:15' },
      { from: 'bot', text: 'Sí, nos quedan pocas en talla M. ¿Te la envío a domicilio o la retiras en el local?', time: '22:15' },
      { from: 'cliente', text: 'A domicilio, a Guayaquil.', time: '22:16' },
      { from: 'bot', text: 'Perfecto. Te dejo el enlace de pago; apenas se confirme, preparo tu pedido.', time: '22:16' },
    ],
    done: [
      { label: 'Stock', value: 'Reservado' },
      { label: 'Pago', value: 'Enlace enviado' },
      { label: 'Envío', value: 'Guayaquil' },
      { label: 'Pedido', value: 'En espera de pago' },
    ],
  },
];

// Línea de tiempo bajo la demo: cómo llega una solución a tu negocio.
export const timeline = [
  { label: 'Nos cuentas tu proceso', state: 'done' },
  { label: 'La IA propone', state: 'done' },
  { label: 'Un senior revisa', state: 'current' },
  { label: 'Probamos con tus casos', state: 'next' },
  { label: 'En vivo', state: 'next' },
] as const;

export const experience = ['Kushki', 'Tango Code', 'Slydeck', 'Confiteca', 'Webcreek'];

// Roles del equipo (sin nombres por ahora). `key` resalta la revisión senior.
export const team = [
  { title: 'Líder técnico senior', text: 'Revisa cada línea antes de que llegue a tu negocio y responde por la calidad.', key: true },
  { title: 'Desarrollo full stack', text: 'Construye tus sistemas web, integraciones y paneles.' },
  { title: 'IA y automatización', text: 'Diseña los chatbots, agentes y flujos que trabajan por ti.' },
  { title: 'Acompañamiento', text: 'Te explica cada avance, te capacita y te atiende después de la entrega.' },
];
