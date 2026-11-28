# Strok — contexto del proyecto

## Qué es
Strok: startup de soluciones tecnológicas premium (software a la medida, automatización, apps internas) con base en Tampico, Tamaulipas, México. Mercado general, no enfocado a un nicho.
- **Nombre de la marca:** en texto se escribe **Strok** (solo la S mayúscula), nunca "STROK". Solo el logo (símbolo + wordmark dibujado) va en mayúsculas. Aplica a títulos de pestaña, metadatos, copy en es/en, datos estructurados y textos para redes.
- Dominio: **strok.com.mx**, comprado el 2026-11-27 por 1 año (renovar antes del 2027-11-27). El apex redirige a **https://www.strok.com.mx** (canónico). `src/lib/contact.ts` lo usa como respaldo en producción; `NEXT_PUBLIC_SITE_URL` lo puede sobrescribir. El correo sigue pendiente hasta crear el buzón: no hardcodear correos.
- Modelo de negocio: por definir.

## Registro de decisiones
- Todas las decisiones de diseño, copy, conversión y SEO, con su porqué, están en `docs/decisiones.md`. Léelo antes de cambiar una sección: incluye las versiones que el dueño ya rechazó para no repetirlas.
- Cada decisión nueva o cambio de rumbo se agrega ahí en el mismo cambio que la implementa.

## Posicionamiento
- Strok es un **software studio**, no una consultoría ni una agencia. Nunca usar las palabras "consultoría", "agencia" ni "soluciones integrales".
- Descriptor oficial: "Software Studio" (EN) / "Estudio de software" (ES).
- El nombre suena a startup de producto a propósito: hoy hacemos software a la medida para empresas, y a futuro lanzaremos productos propios bajo la marca Strok. El tono debe sentirse como empresa de producto, no como despacho de servicios.
- Mensaje principal: "Construimos software a la medida para empresas y emprendedores listos para escalar." / "We build custom software for companies and founders ready to scale." (Atendemos empresas y emprendedores.)
- Primer paso con el cliente: "sesión de descubrimiento" sin costo (EN: "discovery session"). No usar "diagnóstico gratis".

## Stack
Next.js (App Router), TypeScript, Tailwind, Vercel. Para backend cuando aplique: PostgreSQL, Prisma, Supabase, Stripe.

### Librería de componentes (regla para todos los proyectos de Strok)
- Siempre se construye sobre una librería moderna de componentes: HeroUI, Material UI o shadcn/ui, la que mejor encaje con el stack.
- En este proyecto (Next.js + Tailwind 4 + TypeScript) es **shadcn/ui** (estilo `base-nova`, primitivas Base UI, íconos lucide). Componentes en `src/components/ui/`, config en `components.json`.
- Antes de hacer UI a mano, buscar el componente: `npx shadcn@latest search` / `npx shadcn@latest docs <componente>`. Agregar con `npx shadcn@latest add <componente>`.
- Los tokens de shadcn (`--background`, `--primary`, `--muted-foreground`, etc.) están mapeados a la paleta de Strok en `globals.css` para ambos temas; no sobreescribir colores por componente. El tema oscuro se controla con `data-theme` (variante `dark:` incluida), no con la clase `.dark`.
- Texto gris secundario: `text-muted-foreground` (ya no existe `text-muted`).

## Marca
- Nombre: Strok. En texto siempre "Strok"; solo el logotipo va en mayúsculas.
- Símbolo: S formada por bloques isométricos (construir sistemas, módulos). Wordmark geométrico extendido, peso bold.
- Tagline: "Build. Scale. Innovate."
- Paleta:
  - Primario `#0B0B0B` (negro)
  - Acento `#B6F23A` (verde lima eléctrico)
  - Fondo claro `#F5F5F7`
  - Verde oscuro `#4A7A00` solo para texto/links verdes sobre fondo claro
- Reglas del acento lima:
  - Úsalo sobre negro, casi nunca sobre blanco.
  - NUNCA texto lima sobre fondo claro (no tiene contraste). En fondo claro: bloques lima con texto negro encima (botones, badges).
  - Ícono de app: fondo lima, bloques en negro.
- Estilo: premium, limpio, profesional, sin exagerar. Nada de degradados llamativos ni ilustraciones genéricas.

## Landing (prioridad actual)
Una sola página, **solo modo oscuro** (el modo claro y su toggle se quitaron el 2026-11-27; no volver a agregarlos sin que el dueño lo pida).
- Bilingüe: español (default) e inglés, con selector de idioma visible. Todo el copy en archivos de traducción, nada hardcodeado.

Secciones:
1. Hero: propuesta clara + CTA a WhatsApp (no formularios). Fondo: en oscuro, luz gris de estudio con viñeta; en claro, malla gris carbón muy tenue. Sin verde en el fondo.
2. ¿Te suena familiar?: problemas típicos en palabras del cliente.
3. Servicios (3 máximo): Software a la medida · Sitios web y tiendas en línea (landing pages, e-commerce, catálogos, invitaciones digitales) · Automatización e IA.
4. Vista ilustrativa de un sistema (marcada "ejemplo ilustrativo · datos de muestra"; sin nombres propios de negocios).
5. Proceso: descubrimiento (sesión sin costo) → diseño y construcción → evolución y soporte.
6. Lo que nos hace distintos: compromisos confirmados (precio cerrado, avances semanales, primera versión en semanas, trato directo con ingenieros, respuesta <24 h hábiles, garantía sin costo). No inventar compromisos ni plazos nuevos.
7. Nosotros (quién está detrás): experiencia del equipo en voz "nosotros". Sin nombres de personas, sin clientes, sin proyectos concretos y sin años de experiencia.
8. Preguntas frecuentes (shadcn Accordion + datos estructurados FAQPage). Solo respuestas confirmadas por el dueño.
9. CTA final (+ correo cuando exista el dominio).

- WhatsApp sin página intermedia para cualquier visitante: en celular se deja `wa.me` (abre la app nativo); en computadora se intenta WhatsApp Desktop con `whatsapp://` y, si no está, WhatsApp Web. Detalle en `docs/decisiones.md` 5.3; ver `src/components/whatsapp-direct.tsx`.
- Contacto: asistente de 3 preguntas de toque en un modal liquid glass ("Empezar mi proyecto" y "Cuéntanos qué necesitas") que termina abriendo WhatsApp con el mensaje ya redactado. No pide teléfono ni guarda datos: el número llega cuando el cliente envía el WhatsApp. Siempre hay una salida directa a WhatsApp sin el asistente. Si algún día se captura el número en el sitio, se necesita backend y aviso de privacidad.
- **WhatsApp pendiente (2026-11-27):** no hay número de Strok todavía; el número personal del dueño se quitó. Con `NEXT_PUBLIC_WHATSAPP_NUMBER` vacío, `whatsappUrl()` devuelve `#whatsapp-pendiente` y `src/components/whatsapp-pending.tsx` intercepta el clic y muestra "WhatsApp está en camino" + enlace a Instagram; los datos estructurados omiten el teléfono. Al tener número, basta con poner la variable y todo vuelve a `wa.me`. Nunca volver a poner el número personal.
- En móvil, botón flotante de WhatsApp (aparece tras el hero, se oculta en Contacto); el CTA del header solo en escritorio.
- Header: sobre el hero va abierto, sin vidrio (estilo Roam: navegación a la izquierda, logo al centro, idioma y CTA a la derecha). Al salir del hero se vuelve un panel flotante de vidrio, redondeado completo y con filo fino parejo.
- Sin anotaciones de geometría (cotas, marcas de registro, láminas "Fig.") ni muestras de la paleta en la página. La animación de ensamblaje del símbolo en el hero sí se queda.

## SEO y redes
- `NEXT_PUBLIC_SITE_URL` alimenta canonical, hreflang, sitemap, robots, Open Graph y JSON-LD. Sin ella se usa la URL de producción de Vercel; en local, localhost. Ponerla en cuanto exista el dominio.
- Redes en `src/lib/contact.ts`: cada red aparece solo si tiene URL. Instagram (`https://www.instagram.com/strokhq/`) está activo; LinkedIn y Facebook se activan con `NEXT_PUBLIC_LINKEDIN_URL` / `NEXT_PUBLIC_FACEBOOK_URL`. No enlazar perfiles que no existen.
- Logos de marcas: los oficiales, en `src/components/brand-icons.tsx`.
- Verificación de Google Search Console: `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION`.
- Contenido para Instagram y TikTok (videos): decisiones, versiones rechazadas y reglas en `docs/contenido-redes.md`. Léelo antes de hacer un video nuevo. Los proyectos de video viven en `~/dev/strok-videos/`.

## Restricciones
- NO usar proyectos, nombres de clientes ni capturas de Controlify Solutions. Esos proyectos no son de Strok.
- Sin sección de casos/portafolio hasta tener clientes propios de Strok.
- Sin precios ni planes en la landing hasta definir el modelo de negocio.
- Copy en español de México e inglés neutro; tono directo y profesional, sin relleno.
