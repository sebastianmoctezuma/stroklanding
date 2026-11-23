# Strok — contexto del proyecto

## Qué es
Strok: startup de soluciones tecnológicas premium (software a la medida, automatización, apps internas) con base en Tampico, Tamaulipas, México. Mercado general, no enfocado a un nicho.
- Dominio: pendiente, todavía no se compra (candidato: strok.com.mx). No hardcodear dominio ni correos; usar placeholders/variables de entorno.
- Modelo de negocio: por definir.

## Registro de decisiones
- Todas las decisiones de diseño, copy, conversión y SEO, con su porqué, están en `docs/decisiones.md`. Léelo antes de cambiar una sección: incluye las versiones que el dueño ya rechazó para no repetirlas.
- Cada decisión nueva o cambio de rumbo se agrega ahí en el mismo cambio que la implementa.

## Posicionamiento
- STROK es un **software studio**, no una consultoría ni una agencia. Nunca usar las palabras "consultoría", "agencia" ni "soluciones integrales".
- Descriptor oficial: "Software Studio" (EN) / "Estudio de software" (ES).
- El nombre suena a startup de producto a propósito: hoy hacemos software a la medida para empresas, y a futuro lanzaremos productos propios bajo la marca STROK. El tono debe sentirse como empresa de producto, no como despacho de servicios.
- Mensaje principal: "Construimos software a la medida para empresas y emprendedores listos para escalar." / "We build custom software for companies and founders ready to scale." (Atendemos empresas y emprendedores.)
- Primer paso con el cliente: "sesión de descubrimiento" sin costo (EN: "discovery session"). No usar "diagnóstico gratis".

## Stack
Next.js (App Router), TypeScript, Tailwind, Vercel. Para backend cuando aplique: PostgreSQL, Prisma, Supabase, Stripe.

## Marca
- Nombre: STROK (siempre en mayúsculas en el logotipo).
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
Una sola página, modo oscuro por defecto con toggle a modo claro en el header (se guarda en localStorage).
- Bilingüe: español (default) e inglés, con selector de idioma visible. Todo el copy en archivos de traducción, nada hardcodeado.

Secciones:
1. Hero: propuesta clara + CTA a WhatsApp (no formularios). Fondo con malla de luz lima/verde muy sutil y grano (pedido explícito; mantenerlo discreto).
2. ¿Te suena familiar?: problemas típicos en palabras del cliente.
3. Servicios (3 máximo).
4. Vista ilustrativa de un sistema (marcada "ejemplo ilustrativo · datos de muestra"; sin nombres propios de negocios).
5. Proceso: descubrimiento (sesión sin costo) → diseño y construcción → evolución y soporte.
6. Nosotros (quién está detrás): experiencia del equipo en voz "nosotros". Sin nombres de personas, sin clientes, sin proyectos concretos y sin años de experiencia.
7. CTA final a WhatsApp (+ correo cuando exista el dominio).

- WhatsApp sin página intermedia para cualquier visitante: en celular se deja `wa.me` (abre la app nativo); en computadora se intenta WhatsApp Desktop con `whatsapp://` y, si no está, WhatsApp Web. Detalle en `docs/decisiones.md` 5.3; ver `src/components/whatsapp-direct.tsx`.
- Contacto: asistente de 3 preguntas de toque en un modal liquid glass ("Empezar mi proyecto" y "Cuéntanos qué necesitas") que termina abriendo WhatsApp con el mensaje ya redactado. No pide teléfono ni guarda datos: el número llega cuando el cliente envía el WhatsApp. Siempre hay una salida directa a WhatsApp sin el asistente. Si algún día se captura el número en el sitio, se necesita backend y aviso de privacidad.
- En móvil, botón flotante de WhatsApp (aparece tras el hero, se oculta en Contacto); el CTA del header solo en escritorio.
- Header: barra liquid glass cuadrada, de lado a lado y pegada arriba (no pill flotante).
- Sin anotaciones de geometría (cotas, marcas de registro, láminas "Fig.") ni muestras de la paleta en la página. La animación de ensamblaje del símbolo en el hero sí se queda.

## SEO y redes
- `NEXT_PUBLIC_SITE_URL` alimenta canonical, hreflang, sitemap, robots, Open Graph y JSON-LD. Sin ella se usa la URL de producción de Vercel; en local, localhost. Ponerla en cuanto exista el dominio.
- Redes en `src/lib/contact.ts`: cada red aparece solo si tiene URL. Instagram (`https://www.instagram.com/strokmx/`) está activo; LinkedIn y Facebook se activan con `NEXT_PUBLIC_LINKEDIN_URL` / `NEXT_PUBLIC_FACEBOOK_URL`. No enlazar perfiles que no existen.
- Logos de marcas: los oficiales, en `src/components/brand-icons.tsx`.
- Verificación de Google Search Console: `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION`.

## Restricciones
- NO usar proyectos, nombres de clientes ni capturas de Controlify Solutions. Esos proyectos no son de Strok.
- Sin sección de casos/portafolio hasta tener clientes propios de Strok.
- Sin precios ni planes en la landing hasta definir el modelo de negocio.
- Copy en español de México e inglés neutro; tono directo y profesional, sin relleno.
