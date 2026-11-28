# Registro de decisiones: landing Strok

Decisiones tomadas al construir la landing, en orden, con el porqué. Cuando una decisión reemplaza a otra, la anterior queda marcada como **reemplazada** para que no se repita el camino.

Formato de cada entrada: **qué se decidió**, **por qué**, **dónde vive en el código**.

---

## 1. Base técnica

### 1.1 Stack
- **Qué:** Next.js 16 (App Router), TypeScript, Tailwind CSS 4, `next-intl` para idiomas, `motion` para animaciones. Deploy en Vercel.
- **Por qué:** es el stack definido para Strok; Next 16 genera la página estática (rápida y buena para SEO).
- **Ojo:** en Next 16 el middleware se llama `proxy` (`src/proxy.ts`).

### 1.1b Librería de componentes: shadcn/ui
- **Qué:** regla de Strok: todo proyecto usa HeroUI, Material UI o shadcn/ui, la que mejor encaje con el stack. Aquí es **shadcn/ui** (base-nova, Base UI, lucide).
- **Por qué shadcn:** encaja con Next.js + Tailwind 4; los componentes se copian como código y toman los tokens de la marca. HeroUI y Material UI traen su propio sistema visual que chocaría con Strok.
- **Integración:** los tokens semánticos de shadcn se mapearon a la paleta de Strok (fondo, texto, lima como `primary`, verde oscuro como `ring` en claro). El nombre `--muted` ahora es el de shadcn (fondo tenue); el texto gris es `text-muted-foreground`.
- **En uso:** `Accordion` (Preguntas frecuentes), `Tooltip` (botón de tema), `Button` disponible.
- **Siguientes candidatos:** `Sheet` para el menú móvil, `Dialog` para el asistente, `Badge` y `Separator` en lugar de marcado propio. Migrarlos uno por uno, verificando que no cambie el diseño aprobado.

### 1.2 Bilingüe
- **Qué:** español en `/` (default) e inglés en `/en`. Todo el texto vive en `messages/es.json` y `messages/en.json`; nada de copy en los componentes.
- **Por qué:** requisito de marca; el español sin prefijo es la URL principal para el mercado mexicano.
- **Dónde:** `src/i18n/`, `src/proxy.ts`, `messages/`.

### 1.3 Contacto configurable
- **Qué:** número de WhatsApp, correo, URL del sitio y redes salen de variables de entorno (`.env.example`).
- **Por qué:** el dominio y el correo aún no existen; no se hardcodean.
- **Dónde:** `src/lib/contact.ts`.

---

## 2. Marca y posicionamiento

### 2.1 Logo
- **Qué:** símbolo S isométrico y wordmark vectorizados a partir de la lámina de marca (`strok-branding-verde.png`).
- **Por qué:** solo existía el PNG; el sitio necesita vectores nítidos y que cambien de color con el tema.
- **Pendiente:** si existen los SVG oficiales, reemplazar en `src/components/logo.tsx`.

### 2.2 Posicionamiento
- **Qué:** Strok es un **estudio de software** ("Software Studio"), no consultoría ni agencia. Prohibido: "consultoría", "agencia", "soluciones integrales".
- **Mensaje principal:** "Construimos software a la medida para empresas y emprendedores listos para escalar."
- **Por qué:** el nombre suena a empresa de producto a propósito; a futuro habrá productos propios bajo la marca. "Escalar" amarra con el tagline *Build. Scale. Innovate.* Se atiende a empresas **y** emprendedores.
- **Reemplazadas:** "Construimos el sistema que tu negocio necesita" y "…para empresas que quieren operar mejor" (dejaba fuera a emprendedores y era vago).

### 2.3 Primer paso con el cliente
- **Qué:** "sesión de descubrimiento sin costo" (EN: "complimentary discovery session").
- **Por qué:** suena a estudio de producto; "diagnóstico gratis" sonaba a consultoría.
- **Proceso:** Descubrimiento → Diseño y construcción → Evolución y soporte.

### 2.4 Uso del lima
- **Qué:** el lima `#B6F23A` es para botones y acciones. En modo claro, los acentos que no son botón (puntos, foco) usan el verde oscuro `#4A7A00`.
- **Por qué:** el lima no tiene contraste sobre fondo claro.

---

## 3. Diseño visual

### 3.1 Dirección
- **Qué:** se partió de la dirección "manual de identidad" (impeccable). Después, a pedido, se quitaron las anotaciones técnicas: cotas, marcas de registro, láminas "Fig." y la fila de colores de la paleta.
- **Por qué:** se veían como adorno; la página debe sentirse limpia y profesional.
- **Se conservó:** la animación del símbolo armándose en el hero.

### 3.2 Fondo
- **Qué:** sin retícula de líneas. En el hero, una malla de luz muy sutil con grano. Modo claro: malla gris carbón muy tenue (el brillo lima detrás del logo no se veía bien). Modo oscuro: luz gris de estudio que cae desde arriba a la izquierda, con viñeta.
- **Por qué:** el hero necesitaba profundidad. El verde oscuro sobre negro se veía oliva, por eso el oscuro va neutro.
- **Dónde:** `src/components/hero-backdrop.tsx`, variables `--mesh-*` en `globals.css`.

### 3.3 Modo claro / oscuro
- **Qué:** oscuro por defecto, botón para cambiar a claro; la elección se guarda en el navegador y se respeta al cambiar de idioma.
- **Dónde:** `ThemeToggle` y `useThemePersistence` en `site-header.tsx`; tokens en `globals.css`.

### 3.4 Header
- **Qué:** barra **liquid glass cuadrada, de lado a lado y pegada arriba** (no píldora flotante). Vidrio casi transparente, efecto lente en el borde inferior (Chromium), filo de luz al hacer scroll. Navegación sin recuadro al pasar el mouse: solo cambia el color.
- **Por qué:** pedido explícito; el recuadro que seguía al mouse no gustó.
- **Límite:** la refracción solo existe en Chrome/Edge; Safari y Firefox muestran el vidrio sin lente.
- **Dónde:** `.glass` en `globals.css`, `LiquidFilter` en `site-header.tsx`.

### 3.5 Botones
- **Qué:** píldora lima sólida, texto negro, flecha que se mueve al pasar el mouse.
- **Reemplazada:** versión con círculo negro y logo de WhatsApp dentro (se veía rara).
- **Dónde:** `whatsapp-button.tsx`, `ProjectButton` en `project-wizard.tsx`.

---

## 4. Secciones

Orden: Hero → ¿Te suena familiar? → Servicios → Así se ve lo que construimos → Proceso → Lo que nos hace distintos → Nosotros → Contacto → Pie.

### 4.1 "¿Te suena familiar?"
- **Qué:** "Tu negocio crece, pero…" y los **seis problemas visibles a la vez**, sin clics ni scroll. Al entrar en pantalla corre sola una secuencia: los problemas aparecen uno por uno, luego la frase de costo palabra por palabra y al final el botón.
- **Frase de cierre:** "Cada uno te cuesta horas, ventas y clientes, todos los días. Lo caro no es arreglarlo: es seguir así."
- **Por qué:** debe leerse sin esfuerzo y generar necesidad. La frase usa aversión a la pérdida (convierte el problema en dinero que se escapa) y responde de antemano la objeción de precio.
- **Reemplazadas (no repetir):** tarjetas en cuadrícula, demo con soluciones animadas, historia fija al scroll con tachado, frases que se encienden con el scroll, frase rotativa con rayitas, frase rotativa con botones, resaltado con "escalera de síes". Motivos: tarjetas poco profesionales, no mostrar soluciones, nada que requiera clic o scroll para leerse.
- **Dónde:** `src/components/problem-explorer.tsx`.

### 4.1b Servicios
- **Qué:** tres frentes (respeta el máximo de 3): **Software a la medida** · **Sitios web y tiendas en línea** (landing pages, e-commerce, catálogos digitales, invitaciones digitales) · **Automatización e inteligencia artificial**.
- **Por qué:** los clientes también piden landing pages, tiendas, catálogos e invitaciones; deben encontrarlo en la página, en el asistente ("Una página web, landing o tienda en línea", "Un catálogo o invitación digital") y en Google (meta descripción y datos estructurados).
- **Reemplazada:** Software a la medida · Automatización e integraciones · IA aplicada (no mencionaba nada de web).
- **Diseño de cada fila (2026-11-27):** dos columnas. Izquierda: ícono de metal + nombre + una frase de **para qué te sirve** (resultado, no lista). Derecha: placa con los puntos en rejilla de 2, cada uno con bloque lima y palomita negra. Sin etiqueta "Incluye" visible (solo en el nombre accesible de la lista).
- **Por qué:** antes había tres columnas y la descripción repetía la lista ("Sistemas internos, plataformas y apps…" junto a "Sistemas internos / Plataformas y apps web"). Ahora la descripción dice el beneficio y la lista dice qué se entrega; nada se dice dos veces.
- **Reemplazada (no repetir):** descripción que enumeraba lo mismo que "Incluye"; lista "Incluye" como renglones sueltos con hairline (sin diseño); etiqueta "INCLUYE" + contador repetida en cada fila; etiqueta "INCLUYE" única flotando arriba de la columna.
- **Íconos de metal:** plata satinada cepillada en tiempo real (WebGL, un solo motor compartido en `src/components/metal/`), sin reflejo de color: plata neutra. **Rechazado tres veces:** reflejo lima en el metal (filo neón, luz suave lavada, tinte amplio); el lima se queda en la interfaz (palomitas, botones). Chat y moneda de Contacto: metal líquido con película tornasol que fluye (como el escudo de Plata). En claro, estudio de clave alta como Plata; en oscuro, grafito para que no deslumbre. Movimiento mínimo (flotan apenas) y una tira de luz que barre la superficie; no siguen el mouse ni se abren en piezas. **Rechazado:** cromo espejo (se veía plástico), reflejos negros, piezas que se separan, seguir el cursor.

### 4.1c Revisión del inglés
- **Qué:** el inglés se escribe como inglés nativo, no como traducción: contracciones ("doesn't", "I'm"), términos usuales ("Out for delivery", "Walk-in", "Ongoing support") y etiquetas que se lean bien dentro del mensaje de WhatsApp ("Project:" en lugar de "I want:").

### 4.2 Vista ilustrativa del sistema
- **Qué:** panel de operación hecho en HTML, marcado "Ejemplo ilustrativo · datos de muestra". Los clientes del ejemplo son giros genéricos ("Ferretería · Mostrador"), no nombres.
- **Por qué:** el cliente compra lo que puede imaginar. Se evitan nombres para no coincidir con negocios reales de Tampico.

### 4.2a Proceso: "Cómo trabajamos · Tres pasos, sin rodeos"
- **Qué (2026-11-27):** tres columnas estáticas en clave de inbound: etiqueta chica (`01 · PLATICAMOS`), un titular que responde la duda del cliente y una frase. **Sabes el precio antes de empezar** · **Lo construimos con tu opinión** (cada semana prueba el avance y da su retroalimentación; se ajusta sobre la marcha) · **No te quedas solo al lanzar**. Cierra con "El primer paso no cuesta nada." + botón "Agendar mi sesión sin costo" (abre el asistente de proyecto). Solo compromisos ya confirmados. Versión anterior del mismo día (nombre + una frase, sin cierre) reemplazada: informaba pero no atraía ni pedía nada.
- **Por qué:** el cliente debe entenderlo de un vistazo, sin rodeos; corto y concreto.
- **Reemplazadas (no repetir):** tres paneles tipo acordeón que se abren con el scroll, con número gigante al fondo (rechazado: recargado); tres columnas unidas por una vía con chispa lima y círculos que cambian a palomita (primero automática, luego ligada al scroll; el dueño la vio común, "a lo wey"); líneas sueltas por paso con numeritos arriba del título (correcto pero sin personalidad); escalera de tres columnas con pilas de cubos y texto genérico; la S de Strok armándose con frases tipo "Primero escuchamos / Construimos a la vista / Y nos quedamos" (forzado, largo, con acomodo de plantilla).
- **Dónde:** `src/components/process-builder.tsx`, textos en `process`.

### 4.2b Diferenciador: "Lo que nos hace distintos"
- **Contexto:** la competencia en Tampico son agencias de diseño/marketing y empresas de "sistemas a la medida" que no comunican nada concreto sobre precio, tiempos ni trato.
- **Qué:** seis compromisos confirmados por el dueño: precio cerrado tras la sesión de descubrimiento, avances cada semana, primera versión en semanas (no meses), trato directo con los ingenieros, respuesta en menos de 24 horas hábiles y garantía en lo entregado (se corrige sin costo; sin plazo, a pedido del dueño).
- **Dónde se ve:** una línea bajo el botón del hero ("Precio cerrado · Avances cada semana · Respuesta en menos de 24 h") y la sección completa antes de Nosotros.
- **Regla:** solo se publican compromisos que Strok cumple con todos los clientes. No se agregan números (semanas, días) que no estén confirmados.
- **Dónde:** `Why` en `src/components/sections.tsx`, textos en `why` y `hero.trust`.

### 4.2c Preguntas frecuentes
- **Qué:** siete preguntas con respuestas que solo usan hechos confirmados: precio cerrado, primera versión en semanas, tipos de proyecto, trabajo en línea fuera de Tampico, avances semanales con trato directo, corrección sin costo, cómo empezar (respuesta en <24 h hábiles).
- **Por qué:** resuelve objeciones antes del contacto y suma SEO (datos estructurados FAQPage).
- **Dónde:** `src/components/faq.tsx`, textos en `faq`.

### 4.3 Nosotros
- **Qué:** experiencia del equipo en voz "nosotros": sistemas en producción, apps y plataformas web, distintas industrias. Sin nombres de personas, clientes, proyectos ni años.

---

### Hero: la S "piensa" (2026-11-27)
- **Qué:** después de armarse, sobre el símbolo aparece una red neuronal: cables tenues entre las caras y hacia 6 nodos externos, señales lima que viajan por ellos y caras que se "activan" por turnos. Con reduced motion solo aparece la red, sin movimiento.
- **Por qué:** pedido del dueño: una animación en la S del hero que haga referencia a la IA.
- **Dónde:** `src/components/assembly-figure.tsx` y las clases `.ai-*` en `globals.css`.

### Sin numeración en las secciones (2026-11-27)
- **Qué:** las reglas de sección y el menú móvil ya no muestran "01, 02…", solo el nombre.
- **Por qué:** pedido del dueño.

## 5. Contacto y conversión

### 5.1 Estrategia
- **Qué:** "Empezar mi proyecto" abre un **asistente de 3 preguntas de toque** en un modal liquid glass (qué quiere construir, etapa, para cuándo), con nombre opcional. Al final abre WhatsApp con el mensaje ya redactado.
- **Por qué:**
  - el número del cliente llega solo al mandar el WhatsApp; pedir el teléfono en un formulario es donde más gente abandona;
  - los prospectos llegan calificados (qué quieren, etapa, urgencia);
  - no hay backend, base de datos ni aviso de privacidad que mantener;
  - tres toques fáciles generan compromiso antes de enviar.
- **Siempre hay salida directa:** "o escríbenos directo por WhatsApp", el botón del header, el del hero y el flotante en móvil.
- **Fase 2 (sin decidir):** "déjanos tu número y te llamamos". Requiere guardar leads (Supabase), aviso de privacidad y notificación. Recomendación: medir primero cuántos abren el asistente y no envían.
- **Dónde:** `src/components/project-wizard.tsx`, textos en `wizard` de `messages/*.json`.

### 5.2 Animación del asistente
- **Qué:** las preguntas se cruzan como carrusel; un solo resorte mueve el deslizamiento, el fundido y el alto del modal para que todo llegue junto. La opción elegida confirma con palomita antes de avanzar.

### 5.2b WhatsApp pendiente (2026-11-27)
- **Qué:** se quitó el número personal del dueño. Mientras Strok no tenga su propio número, todos los botones de WhatsApp (hero, header en móvil, flotante, contacto, pie y el final del asistente) muestran un aviso: "WhatsApp está en camino. Estamos terminando de configurarlo. Mientras, escríbenos por Instagram y te respondemos" con un enlace a @strokhq. Los datos estructurados ya no publican teléfono.
- **Por qué:** pedido del dueño: no exponer su número personal y dejar WhatsApp como pendiente.
- **Dónde:** `whatsappUrl()` y `whatsappReady` en `src/lib/contact.ts`, `src/components/whatsapp-pending.tsx`, `structured-data.tsx`. Para activarlo: poner `NEXT_PUBLIC_WHATSAPP_NUMBER` en Vercel (solo dígitos, 52 + 10).
- **Ojo:** el número viejo sigue en el historial de git (commits anteriores al 2026-11-27).

### 5.3 WhatsApp directo, sin página intermedia (para cualquier visitante)
- **Qué:** cada visitante llega al chat con Strok con el mensaje ya escrito, según su dispositivo:

  | Dispositivo | Qué pasa al tocar un botón de WhatsApp |
  | --- | --- |
  | Celular o tablet con WhatsApp | El enlace `wa.me` abre la app directo en el chat (el sistema lo resuelve sin página intermedia). |
  | Celular o tablet sin WhatsApp | WhatsApp muestra su página para instalar la app. |
  | Computadora con WhatsApp Desktop | Se abre la app de escritorio (`whatsapp://send`). La primera vez el navegador pregunta "¿Abrir WhatsApp?". |
  | Computadora sin la app | A los 4 s se abre el chat en WhatsApp Web. |

- **Por qué:** en computadora, `wa.me` muestra una pantalla de "Continuar al chat" que estorba y hace perder clientes. En celular no se intercepta porque `wa.me` ya abre la app, y un `whatsapp://` crudo hace que el iPhone muestre "dirección no válida" si no está instalada.
- **Detalle:** cuando la app de escritorio abre una vez en una computadora, se recuerda y ya no se arma el respaldo a WhatsApp Web.
- **Reemplazadas:**
  1. Mandar la computadora directo a WhatsApp Web: pedía escanear el QR aunque la app estuviera instalada.
  2. Forzar `whatsapp://` también en celular: en iPhone sin la app mostraba un error antes del respaldo.
- **Cómo:** todos los enlaces conservan `https://wa.me/…` en el HTML (funciona sin JavaScript y para buscadores). En computadora, un listener global intercepta el clic.
- **Dónde:** `src/components/whatsapp-direct.tsx`.
- **Pendiente:** probar en un iPhone y un Android reales.

### 5.4 Botón del navbar
- **Qué:** el botón del navbar dice "Empezar proyecto" y abre el asistente. El del hero es WhatsApp directo (con el logo).
- **Por qué:** antes ambos eran WhatsApp y al entrar se veían dos botones iguales. Así hay dos caminos distintos desde el inicio: escribir ya, o calificarse en tres toques. El botón que acompaña todo el scroll lleva al camino que trae mejores prospectos.
- **Reemplazada:** botón de WhatsApp en el navbar.

### 5.5 Alcance geográfico
- **Qué:** se aclara que Strok tiene base en Tampico pero trabaja **en línea con clientes en todo México y el extranjero**. Aparece en el hero (franja inferior), Nosotros, Contacto, pie, meta descripción y datos estructurados (`areaServed`: Tampico, México y Worldwide).
- **Por qué:** decir solo "Tampico" hace pensar que solo se atiende localmente y pierde clientes de otras ciudades; para SEO conviene conservar Tampico (búsqueda local) y sumar el alcance nacional e internacional.

### 5.6 Botón flotante en móvil
- **Qué:** aparece después del hero y se esconde en Contacto. En móvil el CTA del header se oculta para no duplicar.

---

## 6. SEO y redes

### 6.1 SEO técnico
- **Qué:** título y descripción con palabras de búsqueda ("estudio de software a la medida en Tampico"), canonical y hreflang (es-MX, en, x-default), `sitemap.xml`, `robots.txt`, manifest, ícono de iPhone, imagen para compartir 1200×630 por idioma y datos estructurados (ProfessionalService con ubicación, teléfono, Instagram y servicios).
- **Dónde:** `generateMetadata` en `src/app/[locale]/layout.tsx`, `src/app/sitemap.ts`, `robots.ts`, `manifest.ts`, `apple-icon.tsx`, `[locale]/opengraph-image.tsx`, `src/components/structured-data.tsx`.
- **Dominio (2026-11-27):** se compró **strok.com.mx** por 1 año (renovar antes del 2027-11-27). El apex redirige a **https://www.strok.com.mx**, que es el canónico. Producción usa ese dominio como respaldo en `siteUrl` (`src/lib/contact.ts`), así que canonical, `og:url`, sitemap, robots y datos estructurados ya no apuntan a `stroklanding.vercel.app`. `NEXT_PUBLIC_SITE_URL` en Vercel lo puede sobrescribir.
- **Pendiente de tu lado:** dar de alta Google Search Console con el dominio nuevo (`NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION`), crear el buzón de correo en strok.com.mx y ponerlo en `NEXT_PUBLIC_CONTACT_EMAIL`, y crear el Perfil de Negocio de Google en Tampico.

### 6.2 Redes
- **Qué:** logos oficiales (Simple Icons). Activas: Instagram (`instagram.com/strokhq`), TikTok (`tiktok.com/@strokhq`, agregado el 2026-11-27) y WhatsApp. LinkedIn y Facebook preparadas pero ocultas hasta tener URL.
- **Por qué:** enlazar perfiles que no existen se ve mal y resta en SEO.
- **Dónde:** `socials` en `src/lib/contact.ts`, íconos en `src/components/brand-icons.tsx`.

---

## 7. Restricciones que siguen vigentes
- El nombre se escribe **Strok** en todo texto (pestaña, metadatos, copy, redes); solo el logo va en mayúsculas. Pedido del dueño el 2026-11-27.
- Nada de proyectos, clientes ni capturas de Controlify Solutions.
- Sin portafolio hasta tener clientes propios de Strok.
- Sin precios ni planes hasta definir el modelo de negocio.
- Copy en español de México e inglés neutro; tono directo, sin relleno.

---

## 8. Contenido para redes (videos de Instagram y TikTok)
- **Qué:** las decisiones de los videos (herramientas, look, voz, a quién le hablamos, cómo cierran, Instagram vs. TikTok e historial de versiones rechazadas) viven en `docs/contenido-redes.md`.
- **Resumen de lo vigente:** Instagram le habla al dueño de negocio; TikTok, al público general con curiosidades de tecnología; todo faceless, producido por Claude; nada inventado y cifras marcadas como ejemplo; sin venta ni remate de logo al final: el video termina en la acción (comentar) y corta; voz "Brian" (ElevenLabs v4).


### Modo claro retirado (2026-11-27)
- **Qué:** el sitio es solo oscuro. Se quitó el toggle del header y la preferencia guardada (`strok-theme`) se limpia al cargar. Los tokens claros siguen en `globals.css` pero nada los activa.
- **Por qué:** decisión del dueño; el look de la marca (plata sobre negro, lima) vive en oscuro.

### Navbar flotante y placas de vidrio (2026-11-27)
- **Navbar:** al salir del hero es un panel flotante redondeado completo (radio 1.5rem) con filo fino parejo en todo el contorno y desenfoque normal. **Rechazado:** filo solo abajo ("se ve raro"); panel sin filo (no se leía la forma); filtro líquido SVG en el header (se desfasaba y dejaba el vidrio a medias).
- **Placas "incluye" de Servicios:** liquid glass (translúcidas, brillo arriba, filo fino, divisores de 1px).
- **Nosotros:** cada punto lleva un ícono alusivo en una ficha (sistemas en producción, apps y plataformas, industrias).

### "Así se ve lo que construimos": bento de liquid glass (2026-11-27)
- **Qué:** cuatro tarjetas de vidrio sobre dos luces tenues: el asistente con IA (grande) y tres cosas que el sistema hace solo: **Te avisa antes de que falte** (stock bajo → orden de compra lista), **Le responde a tu cliente** (WhatsApp automático), **Te manda el reporte solo** (cada lunes). Datos de muestra, con la etiqueta de ejemplo ilustrativo.
- **Por qué:** el dueño vio el asistente solo, en un marco de ventana, como algo que no daba valor. Ahora cada tarjeta nombra un beneficio concreto.
- **Reemplazada:** asistente solo dentro de un marco tipo ventana de app.

### "Con un sistema a tu medida…" reemplaza a "Así se ve lo que construimos" (2026-11-27)
- **Qué:** sección espejo de "Tu negocio crece, pero…": las mismas seis situaciones ya resueltas (el inventario se actualiza solo, capturas una sola vez, etc.), misma tipografía, palomita lima, cierre con botón. Estática, sin demos ni datos de muestra.
- **Por qué:** al dueño le gusta "Tu negocio crece, pero…" por simple y porque el cliente se identifica; el demo (chat de IA y tarjetas de vidrio con datos inventados) "no tenía sentido".
- **Rechazadas (no repetir):** asistente de IA en marco de ventana; bento de liquid glass con asistente + tres tarjetas automáticas. Propuesta no construida: calculadora de horas.

### Sección espejo retirada y cierre nuevo (2026-11-27)
- **Qué:** se quitó "Con un sistema a tu medida…" (el dueño la pidió fuera). La página pasa de Servicios a Cómo trabajamos. El titular de Contacto es ahora **"Tú lo describes. Nosotros lo construimos."** y su bajada abre con "Nos enfocamos en quien lo va a usar: que sea simple, rápido y se sienta premium." (general a propósito: Strok no solo hace software a la medida; principio tipo Google de poner primero al usuario).
- **Orden actual:** Hero → Tu negocio crece, pero… → Servicios → Cómo trabajamos → Lo que nos hace distintos → Nosotros → Preguntas → Contacto.

### SEO y rendimiento (2026-11-27)
- **Título:** "Strok | Desarrollo de software a la medida en Tampico, México" (antes "Estudio de software…"): "desarrollo de software" es como se busca. El descriptor oficial "estudio de software" sigue en la descripción y en la página.
- **Descripción:** recortada a ~150 caracteres (antes 224, Google la cortaba) e incluye "páginas web" y "tiendas en línea".
- **Datos estructurados:** cada servicio suma lo que incluye a su descripción (la frase visible es de beneficio y no trae palabras clave); se agregó Tamaulipas a la zona de servicio.
- **Rendimiento en teléfonos:** los íconos de metal son imagen fija (sin WebGL ni three.js: tres canvas pintando durante el scroll le quitaban fluidez); se apagan los orbes animados y el grano del hero; los vidrios desenfocan menos; las dunas usan `svh` para no cambiar de tamaño cuando se esconde la barra del navegador. Se probó y se quitó `content-visibility: auto` (riesgo de saltos de scroll). Las placas "incluye" ya no usan `backdrop-filter` (no había nada que desenfocar).
- **Mensajes:** se quitaron textos que ya no se muestran (asistente, tarjetas de proceso, demo) para no mandarlos al navegador.
