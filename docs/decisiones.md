# Registro de decisiones: landing STROK

Decisiones tomadas al construir la landing, en orden, con el porqué. Cuando una decisión reemplaza a otra, la anterior queda marcada como **reemplazada** para que no se repita el camino.

Formato de cada entrada: **qué se decidió**, **por qué**, **dónde vive en el código**.

---

## 1. Base técnica

### 1.1 Stack
- **Qué:** Next.js 16 (App Router), TypeScript, Tailwind CSS 4, `next-intl` para idiomas, `motion` para animaciones. Deploy en Vercel.
- **Por qué:** es el stack definido para STROK; Next 16 genera la página estática (rápida y buena para SEO).
- **Ojo:** en Next 16 el middleware se llama `proxy` (`src/proxy.ts`).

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
- **Qué:** STROK es un **estudio de software** ("Software Studio"), no consultoría ni agencia. Prohibido: "consultoría", "agencia", "soluciones integrales".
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
- **Qué:** sin retícula de líneas. En el hero, una malla de luz muy sutil con grano. Modo claro: brillo lima. Modo oscuro: luz neutra con apenas un rastro de lima.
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

Orden: Hero → ¿Te suena familiar? → Servicios → Así se ve lo que construimos → Proceso → Nosotros → Contacto → Pie.

### 4.1 "¿Te suena familiar?"
- **Qué:** "Tu negocio crece, pero…" y los **seis problemas visibles a la vez**, sin clics ni scroll. Al entrar en pantalla corre sola una secuencia: los problemas aparecen uno por uno, luego la frase de costo palabra por palabra y al final el botón.
- **Frase de cierre:** "Cada uno te cuesta horas, ventas y clientes, todos los días. Lo caro no es arreglarlo: es seguir así."
- **Por qué:** debe leerse sin esfuerzo y generar necesidad. La frase usa aversión a la pérdida (convierte el problema en dinero que se escapa) y responde de antemano la objeción de precio.
- **Reemplazadas (no repetir):** tarjetas en cuadrícula, demo con soluciones animadas, historia fija al scroll con tachado, frases que se encienden con el scroll, frase rotativa con rayitas, frase rotativa con botones, resaltado con "escalera de síes". Motivos: tarjetas poco profesionales, no mostrar soluciones, nada que requiera clic o scroll para leerse.
- **Dónde:** `src/components/problem-explorer.tsx`.

### 4.2 Vista ilustrativa del sistema
- **Qué:** panel de operación hecho en HTML, marcado "Ejemplo ilustrativo · datos de muestra". Los clientes del ejemplo son giros genéricos ("Ferretería · Mostrador"), no nombres.
- **Por qué:** el cliente compra lo que puede imaginar. Se evitan nombres para no coincidir con negocios reales de Tampico.

### 4.3 Nosotros
- **Qué:** experiencia del equipo en voz "nosotros": sistemas en producción, apps y plataformas web, distintas industrias. Sin nombres de personas, clientes, proyectos ni años.

---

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

### 5.3 WhatsApp directo, sin página intermedia (para cualquier visitante)
- **Qué:** cada visitante llega al chat con STROK con el mensaje ya escrito, según su dispositivo:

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

### 5.4 Botón flotante en móvil
- **Qué:** aparece después del hero y se esconde en Contacto. En móvil el CTA del header se oculta para no duplicar.

---

## 6. SEO y redes

### 6.1 SEO técnico
- **Qué:** título y descripción con palabras de búsqueda ("estudio de software a la medida en Tampico"), canonical y hreflang (es-MX, en, x-default), `sitemap.xml`, `robots.txt`, manifest, ícono de iPhone, imagen para compartir 1200×630 por idioma y datos estructurados (ProfessionalService con ubicación, teléfono, Instagram y servicios).
- **Dónde:** `generateMetadata` en `src/app/[locale]/layout.tsx`, `src/app/sitemap.ts`, `robots.ts`, `manifest.ts`, `apple-icon.tsx`, `[locale]/opengraph-image.tsx`, `src/components/structured-data.tsx`.
- **Pendiente de tu lado:** poner `NEXT_PUBLIC_SITE_URL` con el dominio, dar de alta Google Search Console (`NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION`) y crear el Perfil de Negocio de Google en Tampico.

### 6.2 Redes
- **Qué:** logos oficiales (Simple Icons). Activas: Instagram (`instagram.com/strokmx`) y WhatsApp. LinkedIn y Facebook preparadas pero ocultas hasta tener URL.
- **Por qué:** enlazar perfiles que no existen se ve mal y resta en SEO.
- **Dónde:** `socials` en `src/lib/contact.ts`, íconos en `src/components/brand-icons.tsx`.

---

## 7. Restricciones que siguen vigentes
- Nada de proyectos, clientes ni capturas de Controlify Solutions.
- Sin portafolio hasta tener clientes propios de STROK.
- Sin precios ni planes hasta definir el modelo de negocio.
- Copy en español de México e inglés neutro; tono directo, sin relleno.
