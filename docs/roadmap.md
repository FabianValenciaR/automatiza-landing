# Roadmap: de landing a máquina de ventas

El orden importa: primero **medir**, luego **arreglar lo que frena**, luego **atraer tráfico** y al final **optimizar con datos**. Cada etapa deja algo funcionando.

## Resumen

| Etapa | Tiempo | Resultado | Depende de Fabián |
|---|---|---|---|
| 0 · Medición | Semana 1 | Sabemos qué funciona | IDs de GA4 y Clarity |
| 1 · SEO técnico | Semanas 1-2 | Google entiende la página y carga rápido | Nada |
| 2 · Conversión | Semanas 2-3 | Más visitas escriben | Confirmar el tiempo de respuesta |
| 3 · Confianza | Mes 1-2 | Prueba real en vez de ejemplos | Fotos, video, testimonios, caso del facturador |
| 4 · Contenido | Mes 2-4+ | Tráfico gratis de Google | Revisar textos, pedir reseñas |
| 5 · Producto | Mes 3+ | Demo real y mejora continua | Decidir el alcance del bot |

**Las 3 métricas que importan:**

1. Visitas por semana.
2. Porcentaje de visitas que hacen clic en WhatsApp o Calendly.
3. Conversaciones que se convierten en propuesta.

Todo lo demás es secundario.

---

## Etapa 0 · Medición (semana 1)

**Objetivo:** saber cuánta gente llega, de dónde viene y quién escribe.

### Herramientas (todas gratis)

- **Google Analytics 4:** tráfico, fuentes y conversiones.
- **Microsoft Clarity:** grabaciones de sesiones anónimas, mapas de calor y de scroll. Muestra *por qué* la gente no hace clic: dónde se atasca y hasta dónde baja. Sin límite de tráfico.
- **Google Search Console:** qué búsquedas muestran la página en Google y en qué posición.
- **Bing Webmaster Tools:** lo mismo para Bing, que además alimenta a ChatGPT y Copilot.

### Eventos de conversión

| Evento | Qué significa |
|---|---|
| `click_whatsapp` (con la sección de origen) | Conversión principal |
| `click_calendly` | Conversión secundaria |
| `demo_tab` | Interés en la demo |
| `faq_open` | Dudas que frenan la venta |
| Scroll al 50% y al 90% | Hasta dónde se lee la página |

### Legal

Ecuador tiene la Ley Orgánica de Protección de Datos Personales. Se agrega un aviso de cookies sencillo con *Consent Mode v2* de Google y una página `/privacidad`.

### Pendiente de Fabián

Crear la propiedad de GA4 y el proyecto de Clarity, y compartir los dos IDs.

**Listo cuando:** GA4 muestra los clics a WhatsApp separados por sección.

---

## Etapa 1 · SEO técnico (semanas 1-2)

**Objetivo:** que Google entienda y muestre bien la página. Se hace una sola vez y no depende de contenido.

### Rastreo

- `sitemap.xml` y `robots.txt`.
- `lang="es-EC"`.

### Datos estructurados (JSON-LD)

- `ProfessionalService`: zona de servicio Ecuador, precios, WhatsApp y horario.
- `Person`: Fabián como fundador, enlazado a LinkedIn.
- `FAQPage`.

### Vista previa al compartir

- Imagen de vista previa de 1200×630 para WhatsApp, LinkedIn y Facebook (hoy sale vacía).
- Etiquetas Open Graph y Twitter.

### Velocidad

- Servir las fotos desde el propio dominio en AVIF/WebP (hoy vienen de Wikimedia).
- Alojar la fuente Archivo en el propio dominio.
- Medir con PageSpeed hasta tener 95+ en móvil.

**Listo cuando:** la página pasa la Prueba de resultados enriquecidos de Google sin errores, tiene Core Web Vitals en verde y el sitemap está enviado a Search Console.

---

## Etapa 2 · Conversión rápida (semanas 2-3)

**Objetivo:** que más visitas terminen escribiendo. Cambios baratos con impacto directo.

- **Botón flotante de WhatsApp en móvil:** siempre visible; ahí estará la mayoría de las visitas.
- **Mensaje prellenado según el servicio:** "Hola Fabián, me interesa un chatbot para mi negocio". Así se sabe desde qué sección escribió y la conversación empieza con contexto.
- **Calculadora de ahorro:** "¿Cuántas horas a la semana pierdes en tareas manuales?". La persona ingresa horas y costo por hora, y ve cuánto pierde al mes y en cuánto tiempo se paga una automatización. Genera conversaciones calificadas.
- **CTA intermedio** después de los servicios. Hoy solo hay CTA arriba y al final.
- **Tiempo de respuesta visible** ("Te respondo el mismo día"), solo si se puede cumplir.

**Listo cuando:** Clarity muestra clics en el botón flotante y existe una tasa de clic a WhatsApp medida, como línea base.

---

## Etapa 3 · Confianza y prueba real (mes 1-2)

**Objetivo:** reemplazar todo lo de ejemplo por cosas reales. Es lo que más mueve la decisión de una pyme.

1. **La cara de Fabián.** Sesión de fotos real trabajando y, si es posible, un video de 60 segundos: "Hola, soy Fabián, así trabajo". En servicios hechos a mano, la persona vende más que el diseño.
2. **Casos reales.** El facturador (`facturador.automatiza.ec`) ya está en producción:
   - caso de estudio con capturas reales;
   - la facturación electrónica del SRI es un dolor común de las pymes en Ecuador y un tema ideal para atraerlas.
3. **Testimonios** de los primeros clientes: nombre, negocio, foto y una frase con un resultado. Se piden al momento de la entrega.
4. **Fotos de pymes ecuatorianas reales** para el hero, en lugar de la foto de stock: un local, una recepción, una bodega.
5. **Garantía clara**, por ejemplo "Si en la primera semana no funciona como acordamos, lo corrijo sin costo". Solo si se puede sostener.

**Listo cuando:** no queda ningún elemento "de ejemplo" en la página, salvo la demo.

---

## Etapa 4 · Contenido que atrae clientes por Google (mes 2-4, continuo)

**Objetivo:** tráfico gratuito de gente que ya busca estos servicios. Una sola página no posiciona para todo; se necesitan páginas por tema.

### Páginas de servicio (una por intención de búsqueda)

| Página | Búsquedas objetivo |
|---|---|
| `/chatbot-whatsapp` | "chatbot para WhatsApp Ecuador", "bot de WhatsApp para negocios" |
| `/automatizacion` | "automatizar facturas", "automatizar Excel" |
| `/agentes-ia` | "agentes de inteligencia artificial para empresas" |
| `/software-a-medida` | "desarrollo de software a la medida Quito/Guayaquil" |
| `/facturacion-electronica` | "facturación electrónica SRI" |

Cada página incluye el problema, un ejemplo, el precio "desde", preguntas frecuentes y CTA.

### Guías (1-2 al mes)

- "Cómo responder WhatsApp automáticamente en tu negocio"
- "Cuánto cuesta un chatbot en Ecuador"
- "5 tareas que toda pyme puede automatizar este mes"

### SEO local

- **Google Business Profile** (gratis): aparece en Maps y en búsquedas "cerca de mí". Pedir reseñas a cada cliente.
- Perfiles en directorios (Clutch, GoodFirms) y en LinkedIn, con enlace al sitio.

**Listo cuando:** Search Console muestra impresiones en búsquedas de servicio, no solo en "automatiza".

---

## Etapa 5 · Producto real y optimización con datos (mes 3+)

**Objetivo:** que la página demuestre lo que se vende y mejore con datos.

- **Chatbot real en la página:** responde dudas, cotiza y agenda. Reemplaza el componente simulado (`src/components/ChatDemo.astro`), que ya está aislado para eso.
- **Pruebas A/B** sobre titular, CTA y calculadora, con GrowthBook (gratis) o rotaciones simples medidas en GA4.
- **Revisión mensual** de grabaciones en Clarity: dónde dudan, dónde abandonan.
- **Versión en inglés**, si se buscan clientes fuera de Ecuador.
