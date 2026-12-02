// Todo el contenido editable de la página vive aquí: contactos, precios, textos.

const whatsappNumber = '593961663493';
const whatsappText = 'Hola Automatiza, quiero automatizar algo en mi negocio.';

export const contact = {
  whatsappUrl: `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappText)}`,
  calendlyUrl: 'https://calendly.com/fabianmvr/30min',
};

// Redes de la empresa. Todavía no existen: cambia cada '#' por el enlace cuando se creen.
export const social = [
  { name: 'Instagram', url: '#' },
  { name: 'LinkedIn', url: '#' },
  { name: 'Facebook', url: '#' },
];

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
    includes: '1 canal (WhatsApp o tu web) con la información de tu negocio.',
    price: 400,
    note: 'más $50 al mes por soporte',
  },
  {
    title: 'Deja de hacer tareas repetitivas',
    what: 'Automatizaciones',
    text: 'Facturas, reportes, pedidos y datos que hoy copias a mano de un sistema a otro.',
    includes: '1 flujo entre 2 sistemas, por ejemplo tus ventas y tu facturación.',
    price: 300,
  },
  {
    title: 'Un asistente que resuelve procesos',
    what: 'Agentes de IA',
    text: 'Califica clientes, lee documentos y toma decisiones simples por ti.',
    includes: '1 agente con una tarea definida y acompañamiento al arrancar.',
    price: 800,
  },
  {
    title: 'El sistema que tu negocio necesita',
    what: 'Software web y apps móviles a la medida',
    text: 'Inventarios, citas, portales para clientes, en la web o en el celular. Hecho a tu medida, no al revés.',
    includes: '1 sistema web o app (iOS y Android) con panel de administración y usuarios con permisos.',
    price: 2000,
  },
  // Servicios de entrada: van en una fila compacta, sin ilustración, debajo de las cuatro tarjetas.
  {
    title: 'Tu negocio, visible en internet',
    what: 'Páginas web informativas',
    text: 'Una web rápida y profesional que aparece en Google y lleva a tus clientes a WhatsApp.',
    includes: 'hasta 5 secciones, diseño para celular y botón a WhatsApp.',
    price: 400,
  },
  {
    title: 'Vende en línea todos los días',
    what: 'Tiendas en línea',
    text: 'Catálogo, carrito y pagos en línea con tus productos y tu marca.',
    includes: 'catálogo de productos, carrito y pago con tarjeta o transferencia.',
    price: 700,
  },
];

/** Mantenimiento mensual (servidor, copias de seguridad, ajustes y soporte), desde. */
export const maintenanceFrom = 50;
/** Soporte mensual del chatbot. Los mensajes de WhatsApp los cobra Meta aparte. */
export const chatbotMonthlyFrom = 50;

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
    a: 'Solo si tu solución los necesita. El mantenimiento (servidor, copias de seguridad, ajustes y soporte) va desde $50 al mes; un chatbot con IA, $50 al mes por soporte, más los mensajes de WhatsApp que cobra Meta. Te los mostramos desde la propuesta, sin sorpresas.',
  },
  {
    q: '¿Dónde trabajan? ¿Pueden venir a mi negocio?',
    a: 'Estamos en Guaranda y trabajamos de cerca con negocios de Guaranda, Ambato, Riobamba y sus alrededores: coordinamos una visita para entender cómo trabajas. Al resto del país lo atendemos por videollamada y WhatsApp.',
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

// Lo que construimos (franja bajo la escena del hero).
export const capabilities = [
  'Sistemas web a la medida',
  'Apps para iOS y Android',
  'Tiendas en línea',
  'Portales para clientes',
  'Facturación electrónica SRI',
  'Integraciones y APIs',
  'Automatizaciones',
  'Chatbots y agentes de IA',
];

export const experience = ['Kushki', 'Tango Code', 'Slydeck', 'Confiteca', 'Webcreek'];

// Roles del equipo (sin nombres por ahora). `key` resalta la revisión senior.
export const team = [
  { title: 'Líder técnico senior', text: 'Revisa cada línea antes de que llegue a tu negocio y responde por la calidad.', key: true },
  { title: 'Desarrollo full stack', text: 'Construye tus sistemas web, integraciones y paneles.' },
  { title: 'IA y automatización', text: 'Diseña los chatbots, agentes y flujos que trabajan por ti.' },
  { title: 'Acompañamiento', text: 'Te explica cada avance, te capacita y te atiende después de la entrega.' },
];

// Caso de éxito: Yagüi Urco. Cifras de la temporada 2025 (Excel, reservas "REALIZADO" sin duplicados)
// contra la temporada 2026 (reporte del sistema, reservas e ingresos confirmados).
export const yaguiUrco = {
  client: 'Yagüi Urco',
  kind: 'Glamping, suites y camping · Ecuador',
  href: '/casos/yagui-urco',
  teaser: { value: '+60%', label: 'de ingresos frente a la temporada anterior' },
  headline: 'Un sistema de reservas a la medida, no una plataforma genérica',
  results: [
    { value: 60, prefix: '+', suffix: '%', label: 'de ingresos', detail: 'frente a la temporada anterior' },
    { value: 50, prefix: '+', suffix: '%', label: 'de reservas confirmadas', detail: 'frente a la temporada anterior' },
    { value: 34, prefix: '', suffix: '%', label: 'de las reservas llegan de noche', detail: 'entre las 19:00 y las 08:00' },
    { value: 0, prefix: '', suffix: '', label: 'reservas duplicadas', detail: 'el sistema bloquea los cruces de fechas' },
  ],
  resultsNote: 'Temporada 2025 (WhatsApp y Excel) contra temporada 2026 (sistema). Datos del cliente.',
  problems: [
    {
      title: 'Reservas que se perdían fuera de horario',
      before: 'Todo pasaba por un WhatsApp atendido en horario de oficina. En 2025, el 44% de las solicitudes no terminó en reserva: se negaron o expiraron sin pago.',
      after: 'El cliente ve la disponibilidad, reserva y sube su comprobante a cualquier hora. En 2026, 1 de cada 3 reservas se hizo entre las 19:00 y las 08:00.',
      shot: { label: 'Reserva desde el celular', device: 'phone', src: '/casos/yagui-urco/01-reserva-celular-precio.webp' },
    },
    {
      title: 'Overbooking por errores en el Excel',
      before: 'La disponibilidad vivía en un Excel que se actualizaba a mano. Bastaba un descuido para vender la misma carpa dos veces.',
      after: 'Disponibilidad en tiempo real por unidad. Mientras el cliente paga, sus fechas quedan apartadas 30 minutos. Si alguien intenta reservar fechas ya ocupadas, el sistema lo bloquea por su cuenta.',
      shot: { label: 'Disponibilidad en tiempo real', device: 'desktop', src: '/casos/yagui-urco/03-panel-calendario-disponibilidad.webp' },
    },
    {
      title: 'Información confusa para el personal',
      before: 'Recepción y limpieza revisaban el mismo Excel, lleno de datos que no necesitaban para su trabajo.',
      after: 'Cada mañana el personal recibe un correo con quién duerme hoy en cada propiedad: cuántas personas, niños y mascotas. Limpieza sabe para cuántos preparar.',
      shot: { label: 'Correo diario para el personal', device: 'email', src: '/casos/yagui-urco/07-correo-diario-personal.webp', w: 760, h: 780 },
    },
    {
      title: 'Horas copiando datos a mano',
      before: 'Cada reserva se pasaba al Excel: fechas, pago, cuenta bancaria, si ya estaba agendada y si ya estaba facturada.',
      after: 'Todo queda registrado solo: reservas, comprobantes, datos de facturación para el SRI y reportes de ingresos por propiedad.',
      shot: { label: 'Panel de reservas', device: 'desktop', src: '/casos/yagui-urco/04-panel-reservas.webp' },
    },
    {
      title: 'Confirmaciones informales',
      before: 'La confirmación era un mensaje de WhatsApp. A veces el cliente no tenía claro si su reserva estaba lista.',
      after: 'Correos formales de reserva recibida, de confirmación y de recordatorio antes del check-in, con un enlace para cambiar fechas.',
      shot: { label: 'Correo de confirmación', device: 'email', src: '/casos/yagui-urco/06-correo-confirmacion.webp', w: 760, h: 1075 },
    },
  ],
  // Por qué una plataforma genérica no lo resolvía. Sin cifras de comisión: varían por plataforma y país.
  compare: [
    { need: 'Tipos de alojamiento', generic: 'Pensadas para habitaciones o casas', custom: 'Zonas de camping con muchas carpas, suites y glamping, cada uno con sus reglas' },
    { need: 'Precios', generic: 'Reglas estándar de la plataforma', custom: 'Fin de semana, persona extra, bebés, mascotas, temporadas y descuentos propios' },
    { need: 'Pagos', generic: 'Cobro a través de la plataforma', custom: 'Transferencia directa a su cuenta, con comprobante, como prefieren sus clientes' },
    { need: 'Facturación', generic: 'No piden los datos para la factura del SRI', custom: 'Cédula o RUC y razón social dentro de la reserva' },
    { need: 'Personal', generic: 'Avisos para el anfitrión', custom: 'Correo diario a recepción y limpieza con quién llega y para cuántos preparar' },
    { need: 'Comisión', generic: 'Un porcentaje de cada reserva', custom: 'Sin comisión por reserva: el ingreso es todo suyo' },
    { need: 'Clientes y marca', generic: 'El cliente pertenece a la plataforma', custom: 'Su sitio, su marca y su base de clientes' },
  ],
  built: ['Sitio de reservas en español e inglés', 'Panel de administración', 'Disponibilidad en tiempo real', 'Pagos con comprobante', 'Correos automáticos', 'Reportes de ingresos', 'Datos de facturación SRI'],
};

// Caso de éxito anónimo: empresa de cacao que pasó de Microsoft a AWS.
// Costos estimados con precios públicos de lista (diciembre de 2026): Microsoft 365 Business Standard $14 por usuario al mes
// y S3 Standard $0,023 por GB al mes (us-east-1). 1 TB: $23,55 + versiones, solicitudes y descargas (~$6). Identity Center sin costo.
export const cacao = {
  client: 'Empresa exportadora de cacao',
  kind: 'Agroindustria · Ecuador · 25 personas',
  href: '/casos/nube-cacao',
  teaser: { value: '−90%', label: 'en el costo de su nube de archivos' },
  headline: 'Una nube de archivos que cobra por uso, no por persona',
  results: [
    { value: 90, prefix: '−', suffix: '%', label: 'en costo de la nube', detail: 'estimado con 25 personas y 1 TB' },
    { value: 0, prefix: '$', suffix: '', label: 'por cada persona nueva', detail: 'se paga por lo que se guarda' },
    { value: 1, prefix: '', suffix: ' TB', label: 'de archivos por unos $24 al mes', detail: 'y crece sin cambiar de plan' },
    { value: 25, prefix: '', suffix: '', label: 'personas con acceso a su medida', detail: 'cada una ve solo las carpetas de su área' },
  ],
  resultsNote: 'Estimación con precios públicos de diciembre de 2026. El correo sigue en Microsoft solo para quien lo usa y no entra en la comparación.',
  // Costo anual para el gráfico de la tarjeta.
  yearly: [
    { name: 'Microsoft 365 Business Standard', value: 4200, label: '$4.200' },
    { name: 'AWS: S3 + IAM Identity Center', value: 360, label: '≈ $360' },
  ],
  problems: [
    {
      title: 'Pagar por cada usuario, aunque casi no entre',
      before: 'Microsoft cobra una licencia por persona. Para dejar el plan familiar y pasar a uno empresarial, los 25 empleados necesitaban la suya, aunque algunos abrieran un archivo al mes.',
      after: 'En AWS se paga por los GB guardados y lo que realmente se usa. Sumar a una persona nueva no cambia la factura.',
      stat: { value: '$0', label: 'por cada persona nueva' },
    },
    {
      title: 'Espacio limitado y un salto de precio para tener más',
      before: 'El espacio venía fijo con el plan. Para guardar más, había que pasar a un plan con un costo muy distinto.',
      after: 'Amazon S3 crece con los archivos de la empresa. Cada GB extra cuesta centavos y nunca hay que cambiar de plan.',
      stat: { value: '$0,023', label: 'por GB al mes, sin cambiar de plan' },
    },
    {
      title: 'Todos veían todos los archivos',
      before: 'Cualquier persona con acceso a la nube podía abrir cualquier carpeta de la empresa.',
      after: 'Con IAM Identity Center cada persona entra con su propio usuario y ve solo las carpetas de su área.',
      list: {
        title: 'Usuario de Exportaciones',
        rows: [
          { name: 'Exportaciones', tag: 'Puede ver', tone: 'ok' },
          { name: 'Calidad', tag: 'Puede ver', tone: 'ok' },
          { name: 'Contabilidad', tag: 'Sin acceso', tone: 'off' },
          { name: 'Gerencia', tag: 'Sin acceso', tone: 'off' },
        ],
      },
    },
    {
      title: 'Permisos especiales solo en otro plan',
      before: 'Para dar accesos distintos según la persona había que contratar otro plan.',
      after: 'Los permisos por persona y por área vienen incluidos en AWS, sin costo extra y sin cambiar de plan.',
      stat: { value: 'Incluido', label: 'permisos por persona y por área' },
    },
  ],
  // Comparación con 25 personas y 1 TB. Sin el correo, que se quedó en Microsoft solo para quien lo usa.
  compare: [
    { need: 'Cómo se cobra', generic: 'Una licencia por persona, la use o no', custom: 'Por GB guardado y por uso real' },
    { need: 'Al mes, 25 personas', generic: '$350', custom: '≈ $30' },
    { need: 'Al año', generic: '$4.200', custom: '≈ $360' },
    { need: 'Una persona más', generic: '+$14 al mes', custom: '$0' },
    { need: 'Más espacio', generic: 'Espacio fijo por licencia; ampliar tiene costo aparte', custom: '$0,023 por GB al mes, sin topes' },
    { need: 'Permisos', generic: 'Controles avanzados en planes superiores', custom: 'Por persona y por carpeta, incluidos' },
  ],
  costNote: 'Precios de lista de diciembre de 2026. Microsoft 365 Business Standard: $14 por usuario al mes con compromiso anual. AWS: 1 TB en S3 Standard ($23,55) más versiones, solicitudes y descargas (≈ $6); IAM Identity Center no tiene costo.',
  advantages: [
    { title: 'Versiones de cada archivo', text: 'Si alguien borra o daña un Excel, se recupera la versión anterior en segundos.' },
    { title: '99,999999999% de durabilidad', text: 'S3 guarda cada archivo en varias ubicaciones físicas para que no se pierda.' },
    { title: 'Lo viejo cuesta menos', text: 'Una regla pasa sola los archivos que nadie abre a almacenamiento de archivo, por una fracción del precio.' },
    { title: 'Registro de accesos', text: 'Se puede activar un registro de quién abrió, subió o borró cada archivo, y cuándo.' },
    { title: 'Cifrado por defecto', text: 'Los archivos se guardan cifrados y viajan cifrados entre la nube y la computadora.' },
    { title: 'Sin tope de espacio', text: 'No hay un límite que obligue a cambiar de plan cuando la empresa crece.' },
  ],
  built: ['Almacenamiento en Amazon S3', 'Usuarios con IAM Identity Center', 'Permisos por persona y por área', 'Versiones de cada archivo', 'Migración desde Microsoft'],
};

// Caso de éxito anónimo: boletería turística que vende con Loyverse (sin conexión al SRI).
// Webhook de Loyverse → base propia → facturación electrónica del cliente. QR en cada boleto para pedir la factura;
// si nadie la pide en 4 horas, se emite a consumidor final (las de más de $50 quedan para facturación manual).
export const boletos = {
  client: 'Negocio turístico',
  kind: 'Boletería de entradas · Ecuador',
  href: '/casos/boletos-qr',
  teaser: { value: '0', label: 'datos pedidos en caja: la fila no se detiene' },
  headline: 'Facturación electrónica para un POS que no la tenía',
  results: [
    { value: 4, prefix: '', suffix: ' h', label: 'para pedir la factura desde el celular', detail: 'después se emite sola a consumidor final' },
    { value: 0, prefix: '', suffix: '', label: 'datos pedidos en caja', detail: 'el cliente los llena desde su celular' },
    { value: 100, prefix: '', suffix: '%', label: 'de las ventas en su propia base', detail: 'ventas, cambios y reembolsos al instante' },
    { value: 0, prefix: '', suffix: '', label: 'reembolsos facturados por error', detail: 'el reembolso marca la venta original' },
  ],
  resultsNote: 'Cifras del funcionamiento del sistema. El negocio prefiere no publicar su nombre ni su volumen de ventas.',
  problems: [
    {
      title: 'Loyverse no se conecta con el SRI',
      before: 'El POS registra la venta y entrega un recibo, pero no emite facturas electrónicas. Cada factura había que hacerla aparte, en otro sistema.',
      after: 'Una API recibe cada venta de Loyverse al instante, por medio de un webhook, y la pasa al sistema de facturación electrónica del negocio.',
      flow: ['Loyverse', 'Webhook', 'Base de datos', 'Facturación SRI'],
    },
    {
      title: 'Las ventas solo existían dentro del POS',
      before: 'Toda la información de las ventas quedaba dentro de Loyverse, sin forma de cruzarla con las facturas.',
      after: 'Cada venta, cambio, anulación o reembolso se guarda en una base de datos propia del negocio, junto con el estado de su factura.',
      list: {
        title: 'Eventos recibidos hoy',
        rows: [
          { name: 'Venta 2-1042', tag: 'Guardada', tone: 'ok' },
          { name: 'Venta 2-1041', tag: 'Guardada', tone: 'ok' },
          { name: 'Cambio en 2-1039', tag: 'Actualizada', tone: 'wait' },
          { name: 'Reembolso de 2-1038', tag: 'No se factura', tone: 'off' },
        ],
      },
    },
    {
      title: 'Pedir datos en caja frenaba la fila',
      before: 'En una boletería de venta rápida, pedir cédula o RUC, nombre y correo a cada cliente alargaba la fila para todos.',
      after: 'Cada boleto sale con un QR. El cliente lo escanea y llena sus datos desde el celular, cuando quiera. El cajero solo cobra.',
      claim: true,
    },
    {
      title: 'Ventas sin datos que nadie facturaba',
      before: 'Si el cliente no pedía factura, la venta igual tenía que facturarse, y alguien debía hacerlo a mano.',
      after: 'Si en 4 horas nadie la pide, la factura se emite sola a consumidor final. Las ventas de más de $50, que por ley necesitan los datos del comprador, quedan en una lista para facturar a mano.',
      list: {
        title: 'Lo que pasa con cada venta',
        rows: [
          { name: 'Venta y boleto con QR', tag: '0 h', tone: 'wait' },
          { name: 'El cliente pide su factura', tag: 'Hasta 4 h', tone: 'ok' },
          { name: 'Factura a consumidor final', tag: 'A las 4 h', tone: 'ok' },
          { name: 'Ventas de más de $50', tag: 'Facturación manual', tone: 'off' },
        ],
      },
    },
    {
      title: 'Reembolsos que podían terminar facturados',
      before: 'Si se devolvía un boleto, no había cómo saber si ya tenía factura ni cómo evitar que se facturara después.',
      after: 'El reembolso marca la venta original y esa venta ya no se factura. Antes de devolver dinero, el cajero revisa el estado del recibo en una página propia.',
      list: {
        title: 'Verificar recibo · cajeros',
        rows: [
          { name: 'Recibo 2-1041', tag: 'Facturado', tone: 'ok' },
          { name: 'Recibo 2-1040', tag: 'Pendiente', tone: 'wait' },
          { name: 'Recibo 2-1038', tag: 'Reembolsado', tone: 'off' },
        ],
      },
    },
  ],
  compare: [
    { need: 'Tiempo en caja', generic: 'Se dictan cédula, nombre y correo', custom: 'Se cobra y se entrega el boleto' },
    { need: 'Datos del cliente', generic: 'El cajero escribe lo que escucha', custom: 'El cliente escribe sus propios datos' },
    { need: 'Clientes sin datos', generic: 'Hay que preguntar y esperar', custom: 'A las 4 horas, consumidor final automático' },
    { need: 'Reembolsos', generic: 'Revisión manual', custom: 'La venta reembolsada no se factura' },
    { need: 'Registro', generic: 'Repartido entre el POS y la facturación', custom: 'Una base propia con cada venta y su factura' },
  ],
  perks: [
    { title: 'Si el SRI está lento', text: 'La factura queda en proceso y se reintenta sola cada hora. El cliente no vuelve a llenar nada.' },
    { title: 'Límite de consumidor final', text: 'Una venta de más de $50 nunca se emite a consumidor final: espera los datos del comprador.' },
    { title: 'Avisos protegidos', text: 'La API solo acepta avisos que llegan con la clave secreta configurada en Loyverse.' },
    { title: 'Productos y cajas excluidos', text: 'Se puede indicar qué productos o qué cajas no se facturan por esta vía.' },
    { title: 'Cuenta del SRI bloqueada', text: 'Si la cuenta de facturación se bloquea, las facturas esperan y salen cuando se resuelve.' },
    { title: 'Se paga por uso', text: 'Corre en AWS con API Gateway, Lambda y Postgres: crece en temporada alta y cuesta poco en la baja.' },
  ],
  built: ['Webhook para Loyverse', 'Base de datos propia', 'Conexión con su facturación electrónica', 'QR en cada boleto', 'Página para pedir la factura', 'Consumidor final automático', 'Verificación para cajeros'],
};

// Ciudades donde trabajamos de cerca (Sierra Centro). Cada una tiene su página en /<slug> con contenido propio:
// sus tipos de negocio, qué les resolvemos y preguntas locales. Los sectores salen de estudios públicos de cada ciudad.
export type City = {
  slug: string; name: string; province: string; region: string; distance: string;
  title: string; description: string; lead: string;
  needs: { sector: string; problem: string; fix: string; service: string }[];
  faq: { q: string; a: string }[];
};
export const cities: City[] = [
  {
    slug: 'ambato', name: 'Ambato', province: 'Tungurahua', region: 'Ambato y Tungurahua', distance: 'a pocas horas de Guaranda',
    title: 'Software a medida en Ambato: facturación, inventarios y tiendas en línea | Automatiza',
    description: 'Software a medida para comercios, fábricas y emprendimientos de Ambato y Tungurahua: facturación electrónica SRI, inventarios, tiendas en línea y chatbots para WhatsApp.',
    lead: 'Ambato vive del comercio, de sus fábricas de calzado, cuero, textiles y alimentos, y del turismo de Tungurahua. Hacemos el sistema que tu negocio necesita para vender más y dejar el cuaderno y el Excel: facturación electrónica, inventario, pedidos y ventas en línea.',
    needs: [
      { sector: 'Comercio mayorista y minorista', problem: 'Inventario en Excel, varios locales que no cuadran y facturas que se hacen a mano en otro sistema.', fix: 'Un sistema con inventario por local, ventas y facturación electrónica del SRI en un solo lugar.', service: 'Software web y apps móviles a la medida' },
      { sector: 'Calzado, cuero y textiles', problem: 'Pedidos de clientes por WhatsApp, órdenes de producción en papel y nadie sabe en qué va cada pedido.', fix: 'Pedidos que entran solos desde WhatsApp y un tablero con el estado de cada orden, de la compra de material a la entrega.', service: 'Chatbot con IA' },
      { sector: 'Marcas que quieren vender a todo el país', problem: 'Solo venden a quien llega al local o al mercado mayorista.', fix: 'Una tienda en línea con tus productos, pagos y envíos, conectada a tu inventario.', service: 'Tiendas en línea' },
      { sector: 'Turismo en Ambato, Baños y Tungurahua', problem: 'Hoteles, hostales y operadoras que reciben reservas por WhatsApp y pagan comisión a las plataformas por cada huésped.', fix: 'Reservas en línea en tu propio sitio, con disponibilidad real y pago con comprobante, como en el caso de Yagüi Urco.', service: 'Software web y apps móviles a la medida' },
    ],
    faq: [
      { q: '¿Pueden reunirse conmigo en Ambato?', a: 'Sí. Coordinamos una visita a tu negocio para entender cómo trabajas; el resto del proyecto lo seguimos por WhatsApp y videollamada, con avances cada semana.' },
      { q: '¿Se conecta con la facturación electrónica del SRI?', a: 'Sí. Conectamos tu sistema o tu POS con la facturación electrónica, como hicimos en el caso de la boletería.' },
    ],
  },
  {
    slug: 'riobamba', name: 'Riobamba', province: 'Chimborazo', region: 'Riobamba y Chimborazo', distance: 'a pocas horas de Guaranda',
    title: 'Software a medida en Riobamba: sistemas, reservas y facturación SRI | Automatiza',
    description: 'Software a medida para comercios, constructoras, fábricas y negocios turísticos de Riobamba y Chimborazo: sistemas web, reservas en línea, facturación SRI y automatizaciones.',
    lead: 'En Riobamba pesan el comercio, la construcción, la manufactura y los servicios, y el turismo del Chimborazo atrae visitantes todo el año. Hacemos el software que ordena tu negocio y atiende a tus clientes aunque estés ocupado.',
    needs: [
      { sector: 'Comercio', problem: 'Ventas, inventario y facturas en sistemas separados que hay que cuadrar a mano al final del día.', fix: 'Un sistema que registra la venta, descuenta el inventario y emite la factura del SRI en el mismo paso.', service: 'Software web y apps móviles a la medida' },
      { sector: 'Construcción', problem: 'Cotizaciones en Word, materiales en Excel y avances de obra por fotos sueltas en WhatsApp.', fix: 'Cotizaciones, materiales y avances de cada obra en un panel que también puede ver tu cliente.', service: 'Software web y apps móviles a la medida' },
      { sector: 'Turismo y hospedaje', problem: 'Reservas por WhatsApp que se pierden de noche y cruces de fechas.', fix: 'Reservas en línea a cualquier hora, con disponibilidad real y comprobante de pago, como en el caso de Yagüi Urco.', service: 'Software web y apps móviles a la medida' },
    ],
    faq: [
      { q: '¿Pueden reunirse conmigo en Riobamba?', a: 'Sí. Coordinamos una visita a tu negocio para entender cómo trabajas; el resto del proyecto lo seguimos por WhatsApp y videollamada, con avances cada semana.' },
      { q: '¿Pueden automatizar lo que hoy hago en Excel?', a: 'Sí. Empezamos por la tarea que más tiempo te quita, por ejemplo un reporte diario o pasar pedidos de un sistema a otro, y la dejamos funcionando sola.' },
    ],
  },
  {
    slug: 'guaranda', name: 'Guaranda', province: 'Bolívar', region: 'Guaranda y Bolívar', distance: 'aquí mismo',
    title: 'Software y páginas web en Guaranda para negocios de Bolívar | Automatiza',
    description: 'Estamos en Guaranda. Páginas web, tiendas en línea, facturación electrónica SRI y sistemas a la medida para los negocios familiares, productores y emprendimientos de Bolívar.',
    lead: 'Estamos en Guaranda. Aquí la mayoría de negocios son familiares: comercios, productores de lácteos y del campo, y turismo que se mueve con el Carnaval y Salinas. Te ayudamos a dar el paso a lo digital sin complicarte y a un precio que tenga sentido para tu negocio.',
    needs: [
      { sector: 'Comercios familiares', problem: 'Cuentas en cuaderno, fiados que se olvidan y facturas electrónicas que toman tiempo.', fix: 'Un sistema sencillo de ventas, inventario y facturación SRI que se usa desde el celular.', service: 'Software web y apps móviles a la medida' },
      { sector: 'Productores de lácteos y del campo', problem: 'Venden solo en la zona y los pedidos de otras ciudades llegan sueltos por WhatsApp.', fix: 'Una tienda en línea para vender a otras ciudades y recibir los pedidos ordenados.', service: 'Tiendas en línea' },
      { sector: 'Negocios que aún no aparecen en Google', problem: 'Quien busca su servicio en internet no los encuentra.', fix: 'Una página web rápida, que aparece en Google y lleva a los clientes directo a tu WhatsApp.', service: 'Páginas web informativas' },
      { sector: 'Turismo: Carnaval, Salinas y el campo', problem: 'Hospedajes, tours y eventos que en temporada alta se llenan de mensajes y reservas a mano.', fix: 'Reservas y entradas en línea con pago y comprobante, y boletos con QR para no hacer fila, como en nuestros casos de reservas y boletería.', service: 'Software web y apps móviles a la medida' },
    ],
    faq: [
      { q: '¿Puedo ir a conversar con ustedes?', a: 'Sí, estamos en Guaranda. Escríbenos por WhatsApp y coordinamos una reunión en tu negocio o donde te quede mejor.' },
      { q: 'Nunca he tenido una página web, ¿por dónde empiezo?', a: 'Por lo más simple: una página web informativa desde $400 que te ponga en Google y lleve a tus clientes a WhatsApp. Cuando lo necesites, crecemos a una tienda o un sistema.' },
    ],
  },  {
    slug: 'latacunga', name: 'Latacunga', province: 'Cotopaxi', region: 'Latacunga y Cotopaxi', distance: 'cerca de Ambato',
    title: 'Software a medida en Latacunga: florícolas, comercio y turismo | Automatiza',
    description: 'Software a medida para florícolas, agroexportadoras, distribuidoras, comercios y negocios turísticos de Latacunga y Cotopaxi: sistemas, facturación SRI, reservas y automatizaciones.',
    lead: 'Cotopaxi exporta flores y productos del campo, Latacunga mueve el comercio de la provincia y el Quilotoa y el Cotopaxi atraen turistas todo el año. Hacemos el software que ordena tu operación y te ahorra horas de Excel.',
    needs: [
      { sector: 'Florícolas y agroexportadoras', problem: 'Cosecha, pedidos de exportación y despachos en hojas de Excel que alguien cuadra cada noche.', fix: 'Un sistema con cosecha, pedidos y despachos en un solo lugar, y reportes que llegan solos cada mañana.', service: 'Software web y apps móviles a la medida' },
      { sector: 'Comercio y distribuidoras', problem: 'Pedidos por teléfono, rutas de entrega en papel y facturas que se hacen después, a mano.', fix: 'Pedidos, rutas e inventario conectados, con la factura del SRI emitida en el momento de la venta.', service: 'Software web y apps móviles a la medida' },
      { sector: 'Turismo en el Quilotoa y el Cotopaxi', problem: 'Hostales y operadoras de tours que reservan por WhatsApp y pierden clientes que escriben de noche.', fix: 'Reservas en línea a cualquier hora, con cupos reales y pago con comprobante, como en el caso de Yagüi Urco.', service: 'Software web y apps móviles a la medida' },
    ],
    faq: [
      { q: '¿Pueden reunirse conmigo en Latacunga?', a: 'Sí. Coordinamos una visita a tu negocio para entender cómo trabajas; el resto del proyecto lo seguimos por WhatsApp y videollamada, con avances cada semana.' },
      { q: '¿Pueden conectar el sistema con la facturación del SRI?', a: 'Sí. Conectamos tu sistema o tu POS con la facturación electrónica, como hicimos en el caso de la boletería.' },
    ],
  },
  {
    slug: 'banos', name: 'Baños', province: 'Tungurahua', region: 'Baños de Agua Santa', distance: 'cerca de Ambato',
    title: 'Software para turismo en Baños: reservas, tours y chatbots | Automatiza',
    description: 'Software para hoteles, hostales, operadoras de aventura, restaurantes y atracciones de Baños de Agua Santa: reservas en línea, boletos con QR, chatbots en español e inglés y facturación SRI.',
    lead: 'En Baños todo gira alrededor del turista: hoteles, operadoras de aventura, restaurantes y tiendas que en feriado no dan abasto. Hacemos el software que reserva, cobra y responde por ti, también de noche y en inglés.',
    needs: [
      { sector: 'Hoteles y hostales', problem: 'Reservas por WhatsApp y comisiones a las plataformas por cada huésped.', fix: 'Reservas en tu propio sitio con disponibilidad real y pago con comprobante, como en el caso de Yagüi Urco.', service: 'Software web y apps móviles a la medida' },
      { sector: 'Operadoras de aventura y tours', problem: 'Cupos por horario anotados a mano, pagos por confirmar y turistas que llegan sin reserva.', fix: 'Reserva de tours con cupos por horario, pago en línea y confirmación automática por WhatsApp.', service: 'Software web y apps móviles a la medida' },
      { sector: 'Atracciones con entrada', problem: 'Filas en la boletería en feriado y facturas que retrasan cada venta.', fix: 'Boletos con QR y factura que el cliente pide desde su celular, como en el caso de la boletería.', service: 'Software web y apps móviles a la medida' },
      { sector: 'Restaurantes y tiendas', problem: 'Turistas que preguntan horarios, precios y ubicación a toda hora, en español e inglés.', fix: 'Un chatbot que responde en los dos idiomas, toma reservas o pedidos y te pasa solo lo importante.', service: 'Chatbot con IA' },
    ],
    faq: [
      { q: '¿Pueden reunirse conmigo en Baños?', a: 'Sí. Coordinamos una visita a tu negocio para entender cómo trabajas; el resto del proyecto lo seguimos por WhatsApp y videollamada, con avances cada semana.' },
      { q: '¿El chatbot puede atender a turistas en inglés?', a: 'Sí. Responde en español e inglés con la información de tu negocio, y cuando algo necesita a una persona, te avisa por WhatsApp.' },
    ],
  },
];

// WhatsApp con un mensaje distinto según desde dónde escribe la persona: así se sabe qué le interesa
// antes de responder. Las páginas que no están en la lista usan el mensaje general.
export const waLink = (text: string) => `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(text)}`;
const waByPath: Record<string, string> = {
  '/casos': 'Hola Automatiza, vi sus casos de éxito y quiero algo parecido para mi negocio.',
  [yaguiUrco.href]: 'Hola Automatiza, vi el caso del sistema de reservas de Yagüi Urco y quiero algo parecido para mi negocio.',
  [cacao.href]: 'Hola Automatiza, vi el caso de la nube de archivos en AWS y quiero pagar menos por la nube de mi empresa.',
  [boletos.href]: 'Hola Automatiza, vi el caso de facturación con QR y quiero conectar mi POS con el SRI.',
  '/privacidad': 'Hola Automatiza, tengo una consulta sobre mis datos.',
  ...Object.fromEntries(cities.map((c) => [`/${c.slug}`, `Hola Automatiza, tengo un negocio en ${c.name} y quiero automatizar algo.`])),
};
export const whatsappFor = (path: string) => waLink(waByPath[path.replace(/\/+$/, '') || '/'] ?? whatsappText);
/** Mensaje para pedir información de un servicio concreto desde su tarjeta. */
export const whatsappService = (what: string) => waLink(`Hola Automatiza, me interesa: ${what}. ¿Me cuentan más?`);
/** Precio en dólares con punto de miles, como se escribe en Ecuador: $1.000. */
export const money = (n: number) => `$${String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '.')}`;
