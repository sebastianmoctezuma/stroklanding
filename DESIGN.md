---
name: STROK
description: Build. Scale. Innovate. Landing de una hoja de especificación técnica sobre negro.
colors:
  ink: "#0b0b0b"
  ink-raised: "#131313"
  paper: "#f5f5f7"
  muted: "#a1a1a6"
  faint: "#86868b"
  line: "rgb(245 245 247 / 0.075)"
  line-strong: "rgb(245 245 247 / 0.16)"
  lime: "#b6f23a"
  lime-press: "#a2dc2a"
  green-dark: "#4a7a00"
typography:
  display:
    fontFamily: "Archivo, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(2.5rem, 5.4vw, 5rem)"
    fontWeight: 600
    lineHeight: 0.98
    letterSpacing: "-0.035em"
    fontVariation: "'wdth' 118"
  headline:
    fontFamily: "Archivo, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(2.1rem, 4.2vw, 3.4rem)"
    fontWeight: 600
    lineHeight: 1.02
    letterSpacing: "-0.035em"
    fontVariation: "'wdth' 118"
  title:
    fontFamily: "Archivo, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(1.5rem, 2.4vw, 2.1rem)"
    fontWeight: 600
    lineHeight: 1.08
    letterSpacing: "-0.035em"
    fontVariation: "'wdth' 118"
  body:
    fontFamily: "Archivo, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.625
    fontVariation: "'wdth' 100"
  body-sm:
    fontFamily: "Archivo, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 400
    lineHeight: 1.375
    fontVariation: "'wdth' 100"
  label:
    fontFamily: "Archivo, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.8125rem"
    fontWeight: 400
    lineHeight: 1.5
    fontVariation: "'wdth' 100"
  caption-mono:
    fontFamily: "Geist Mono, ui-monospace, monospace"
    fontSize: "0.6875rem"
    fontWeight: 400
    letterSpacing: "0.08em"
    fontFeature: "'tnum'"
rounded:
  focus: "4px"
  row: "0.75rem"
  glass: "1.375rem"
  pill: "9999px"
spacing:
  gutter: "clamp(1rem, 4vw, 3rem)"
  max: "82rem"
  row: "2.5rem"
  head-gap: "4rem"
  section-top: "6rem"
  section-top-wide: "8rem"
components:
  button-primary-lg:
    backgroundColor: "{colors.lime}"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    padding: "0 1.5rem 0 2rem"
    height: "4rem"
  button-primary-sm:
    backgroundColor: "{colors.lime}"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    padding: "0 0.875rem 0 1rem"
    height: "2.5rem"
  button-primary-hover:
    backgroundColor: "{colors.lime-press}"
    textColor: "{colors.ink}"
  link-underline:
    textColor: "{colors.paper}"
    typography: "{typography.body-sm}"
  nav-link:
    textColor: "{colors.muted}"
    typography: "{typography.body-sm}"
    rounded: "{rounded.pill}"
    padding: "0.5rem 1rem"
  nav-link-active:
    textColor: "{colors.paper}"
  header-glass:
    rounded: "{rounded.glass}"
    height: "3.5rem"
    width: "68rem"
  language-switch:
    textColor: "{colors.faint}"
    rounded: "{rounded.pill}"
    height: "2rem"
---

# Design System: STROK

## Overview

**Creative North Star: "La Hoja de Especificación"**

La página es una lámina técnica de un manual de identidad: fondo negro, retícula de 12 columnas trazada con hairlines, secciones numeradas sobre una regla con marcas de registro, figuras con cotas y pies en monoespaciada. STROK demuestra precisión con la página misma; nada es adorno si no es también medida. La densidad es baja y la asimetría es deliberada: el texto ocupa ~7–8 columnas a la izquierda y el vacío a la derecha carga una figura o queda en silencio.

El lenguaje formal sale del símbolo: bloques isométricos en proyección 2:1. Los glifos de servicios, la pila del proceso y las figuras usan esa misma geometría, siempre en `paper` sobre `ink`, sólido para lo nuevo o activo y contorno para el resto. El único color fuera de la escala de grises es el lima, y solo vive en botones de acción, foco y selección.

El movimiento avanza por pasos de una unidad, rebasa apenas y se asienta; las reglas se trazan primero y el contenido entra después. Nada flota en loop. Visualmente se rechazan los degradados llamativos y las ilustraciones genéricas (compromiso de marca en PRODUCT.md).

**Key Characteristics:**
- Negro único (#0b0b0b) con retícula de hairlines al 7.5% visible bajo toda la página.
- Display de Archivo extendido (wdth 118) alineado a la izquierda a escala arquitectónica.
- Lima sólido con texto negro, solo en acciones.
- Geometría isométrica 2:1 como único sistema de iconografía.
- Cotas, marcas de registro y pies "Fig. 0n" como sistema, no decoración.
- Header flotante de vidrio esmerilado como única superficie elevada.

## Colors

Escala de grises neutros sobre negro casi puro, con un único acento lima reservado para la acción.

### Primary
- **Lima Eléctrico** (`lime`): relleno de todo botón de acción (CTA de WhatsApp), anillo de foco (2px, offset 3px), fondo de `::selection` y `caret-color`. Siempre con texto `ink` encima.
- **Lima Presionado** (`lime-press`): estado hover del botón lima. No se usa en reposo.

### Neutral
- **Tinta** (`ink`): fondo de la página, `theme-color` y relleno interior de los bloques isométricos de contorno.
- **Tinta Elevada** (`ink-raised`): banda de sección alterna (Proceso), aplicada al 60% de opacidad para diferenciar una franja sin borde.
- **Papel** (`paper`): titulares, texto de alto énfasis, bloques sólidos del símbolo y glifos.
- **Gris Medio** (`muted`): párrafos de apoyo (lead, descripciones), links de navegación en reposo.
- **Gris Tenue** (`faint`): rótulos, pies de figura, folios, cotas, metadatos del footer.
- **Hairline** (`line`): retícula de columnas, divisores de filas, bordes de pie de figura.
- **Hairline Fuerte** (`line-strong`): reglas de sección, regla escalonada del proceso, contornos fantasma de las figuras, subrayado de links en reposo.

### Secondary
- **Verde Oscuro** (`green-dark`): definido en `:root` como compromiso de marca, solo para texto o links verdes sobre fondo claro. La landing es oscura y hoy no lo usa.

### Named Rules
**The Lime Is Action Rule.** El lima solo aparece como relleno de botón con texto negro, como foco o como selección. Nunca como color de texto, borde decorativo ni fondo de sección. Nunca texto lima sobre fondo claro.

**The One Black Rule.** No hay temas claros ni grises de fondo intermedios: la profundidad tonal se limita a `ink` y `ink-raised`.

## Typography

**Display Font:** Archivo (eje `wdth`, vía next/font), con ui-sans-serif y system-ui de respaldo
**Body Font:** Archivo a `wdth` 100
**Label/Mono Font:** Geist Mono, con ui-monospace de respaldo

**Character:** Una sola familia variable en dos anchos: extendida y apretada (wdth 118, tracking -0.035em) para la voz de display, eco del wordmark; ancho normal para lectura. La monoespaciada solo rotula medidas, números de folio y pies de figura.

### Hierarchy
- **Display** (600, clamp 2.5–5rem, 0.98): titular del hero y del cierre de contacto (este último a clamp 2.4–4.75rem). `text-balance`.
- **Headline** (600, clamp 2.1–3.4rem, 1.02): títulos de sección, entran con barrido horizontal.
- **Title** (600, clamp 1.5–2.1rem, 1.08): nombre de cada servicio; los pasos del proceso usan 1.6rem con interlineado ajustado.
- **Body** (400, 1.0625rem, 1.625): leads y descripciones en `muted`; sube a 1.125rem en hero y contacto desde `sm`. Medida máxima 26–36rem según bloque.
- **Body-sm** (400, 0.9375rem): link secundario, valores de tabla de especificación, navegación (0.875rem).
- **Label** (400, 0.8125rem): rótulos de tabla, franja de pie del hero, footer; folio de sección a 0.75rem.
- **Caption mono** (400, 0.6875rem, 0.08em, mayúsculas, cifras tabulares): pies "Fig. 01", "Fig. 02", hex del footer y cotas dentro de las figuras.

### Named Rules
**The Two Widths Rule.** El display siempre va extendido (wdth 118, -0.035em) y semibold; el cuerpo nunca. No mezclar pesos de display ni usar un tercer ancho.

**The Mono Measures Rule.** Geist Mono es para medidas, números y pies de figura. No se usa para titulares ni para párrafos.

## Layout

Contenedor `shell`: ancho máximo de 82rem con gutter fluido (clamp 1rem–3rem). Debajo de toda la página corre la retícula de columnas como hairlines: 4 columnas en móvil, 12 desde `lg`. El contenido se coloca sobre esas columnas: titulares en 7 (hero en 8), leads empujados a las columnas 9–12, tablas de especificación en 3. La asimetría es la norma; no hay contenido centrado.

Ritmo vertical: secciones con 6rem arriba (8rem desde `sm`) y 7rem abajo (9–10rem desde `sm`). Entre la cabecera de sección y su contenido, 4rem (6rem desde `sm`). Filas de servicio con 2.5rem de padding vertical (3rem desde `sm`), separadas por hairlines. El hero ocupa `100svh` y cierra con una franja de especificación (tagline a la izquierda, ubicación a la derecha) sobre un borde hairline. El proceso se escalona: cada paso baja 5rem respecto al anterior en `lg`, unido por un riser vertical.

### Named Rules
**The Sheet Grid Rule.** Todo bloque se alinea a una columna de la retícula visible; si algo no cae en una línea de la retícula, está mal colocado.

## Elevation & Depth

Sistema plano. La página no usa sombras en superficies de contenido; la jerarquía viene de hairlines, de la banda `ink-raised` y del contraste tipográfico. La única superficie elevada es el header de vidrio flotante, más una sombra corta bajo el botón lima.

### Shadow Vocabulary
- **Glass stack** (`inset 0 1px 0 0 rgb(255 255 255 / 0.1), inset 0 -1px 0 0 rgb(255 255 255 / 0.03), 0 10px 30px -12px rgb(0 0 0 / 0.7), 0 2px 6px -2px rgb(0 0 0 / 0.5)`): solo el header de vidrio.
- **Lime lift** (`0 6px 16px -8px rgb(0 0 0 / 0.8)`; hover `0 10px 22px -10px rgb(0 0 0 / 0.9)`): botón de acción grande.
- **Inset thumb** (`inset 0 1px 0 rgb(255 255 255 / 0.12), 0 1px 3px rgb(0 0 0 / 0.4)`): indicador deslizante del selector de idioma; el canal usa `inset 0 1px 2px rgb(0 0 0 / 0.4)`.

### Named Rules
**The One Glass Rule.** El vidrio esmerilado (blur 22px, saturate 170%) es exclusivo del header flotante. Las secciones y tarjetas no llevan vidrio ni sombra.

## Shapes

Dos lenguajes conviven. El de la lámina es rectilíneo y sin radio: reglas de 1px, marcas de registro en cruz de 13px, campos punteados (`4 5`) para el espacio libre, bloques isométricos de esquina viva. El de la interfaz es de cápsula: botones, links de navegación, selector de idioma y su indicador son `pill`; el header de vidrio usa 1.375rem; las filas del menú móvil 0.75rem. El único círculo de contenido es el nodo de 8px sobre la regla del proceso.

### Named Rules
**The Sharp Sheet, Soft Controls Rule.** El contenido y las figuras no se redondean; solo los controles interactivos son cápsulas.

## Components

### Buttons
Lima sólido, compacto y decidido.
- **Shape:** cápsula completa.
- **Primary:** relleno `lime`, texto `ink` semibold, flecha diagonal (SVG de trazo 1.75) al final. Tamaños: grande 4rem de alto (hero y contacto), header 2.5rem.
- **Hover / Focus:** pasa a `lime-press`, la flecha se desplaza medio paso hacia arriba-derecha con `ease-step`; `active` escala a 0.97. Foco: anillo lima 2px offset 3px.
- **Secondary:** link de texto en `paper` con subrayado `line-strong` a 6px de offset que pasa a `paper` en hover, con flecha que baja medio paso.

### Navigation
Header flotante de vidrio, 3.5rem de alto, máximo 68rem, separado 0.75–1rem del borde superior. Logo a la izquierda, anclas, selector ES/EN y CTA lima chico a la derecha. Los links están en `muted`; el activo (por scroll) o el hovereado pasa a `paper` con una píldora `white/7%` que se desliza entre links con resorte (stiffness 520, damping 40). Al hacer scroll el vidrio se oscurece (`rgb(18 18 19 / 0.66)`); abierto en móvil, a `0.88`. En móvil las anclas colapsan en un menú que se despliega en altura dentro del mismo vidrio, con filas numeradas 01–03 en tabular y el selector de idioma al pie. Sin `backdrop-filter`, cae a un fondo casi opaco.

### Language Switch
Canal cápsula hundido (`white/5%` con sombra interna) con dos botones de 2rem en mayúsculas 0.75rem y tracking 0.06em; un indicador elevado se desliza al idioma activo.

### Section Rule
Hairline `line-strong` de ancho completo con cruces de registro en ambos extremos y el folio (número en mono `paper` + nombre en `faint`) asentado sobre la regla, a la derecha. Es la cabecera de toda sección numerada; la regla se traza primero.

### Spec Table
Rótulo en `label`/`faint`, seguido de filas de valor separadas por hairlines `line`. Se usa para lo que incluye cada servicio.

### Figure Plate
Figura técnica en SVG: símbolo en `paper`, contornos fantasma en `line-strong`, cotas y relaciones (3u, 2:1, x = 1u) en mono `faint`, marcas de registro en las esquinas, y pie mono en mayúsculas sobre un borde hairline con "Fig. 0n". En el hero, los contornos se trazan, los bloques bajan una unidad uno por uno con rebase (`block-in`, 720ms, escalonado 110ms) y las notas aparecen al final.

### Isometric Glyphs
Glifos de 40×40 (servicios) y pila de bloques (proceso) dibujados con trazo 1.25 en proyección 2:1. Cara sólida = lo nuevo o lo esencial; el resto en contorno sobre `ink`.

## Do's and Don'ts

### Do:
- **Do** dibujar toda iconografía nueva como bloques isométricos 2:1 con trazo 1.25 en `paper`, sólido solo en la cara que importa.
- **Do** abrir cada sección numerada con la regla de registro y su folio; trazar la regla antes de mostrar el contenido.
- **Do** usar `ease-out` (cubic-bezier(0.16, 1, 0.3, 1)) para opacidad, trazos y recortes, y `ease-step` (cubic-bezier(0.34, 1.32, 0.64, 1)) para desplazamientos de una unidad con rebase.
- **Do** dejar el contenido visible sin JS y anular toda animación con `prefers-reduced-motion`.
- **Do** alinear cada bloque a la retícula de 12 columnas y mantener la asimetría izquierda.

### Don't:
- **Don't** usar lima como texto, borde, fondo de sección o adorno; nunca texto lima sobre fondo claro.
- **Don't** introducir degradados llamativos ni ilustraciones genéricas.
- **Don't** aplicar vidrio, sombras o radio a tarjetas o secciones de contenido; el vidrio es solo del header.
- **Don't** animar en loop ni hacer flotar elementos; todo movimiento termina asentado.
- **Don't** centrar el hero ni volver a la fila de tres tarjetas; los servicios son filas de especificación separadas por hairlines.

## Pendientes

- El header de vidrio aún no tiene refracción en los bordes: hoy es blur esmerilado + borde especular (`::before`) + brillo interior superior (`::after`). Está prevista una pasada de motion y pulido con emil-design-eng.
