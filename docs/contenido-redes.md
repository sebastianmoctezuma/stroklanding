# Contenido para redes: decisiones (Instagram y TikTok)

Registro de lo decidido para los videos de Strok, con el porqué y lo que el dueño ya rechazó, para no repetirlo. Mismo formato que `docs/decisiones.md`: **qué**, **por qué**, **dónde**. Cada decisión nueva se agrega aquí en el mismo cambio que la aplica.

Cuentas: Instagram **@strokhq** y TikTok **@strokhq** (https://www.tiktok.com/@strokhq). Instagram correcto: **@strokhq** (el código tenía `strokmx` por error; corregido el 2026-11-27).

Estado al 2026-11-26: **la cuenta no tiene ninguna publicación todavía**; ya hay 1 video listo para Instagram y 2 para TikTok (Instagram `@strokhq`; TikTok por crear). El objetivo inmediato es la primera publicación en Instagram y una en TikTok, que puede ser diferente.

---

## 1. Dónde viven y con qué se hacen

### 1.1 Proyectos de video
- **Qué:** cada video es un proyecto HyperFrames (HTML → MP4) en `~/dev/strok-videos/<reel>/`, fuera de este repo. Los MP4 finales se copian a `~/Downloads/`.
- **Herramientas:** HyperFrames (animación y render), ElevenLabs (voz y efectos), `ffmpeg-skill` (volumen a −14 LUFS, exportación y revisión para Reels), skill `algorithmic-art` (la ciudad isométrica generativa).
- **Por qué:** el video se arma con el mismo código y la misma marca que la landing (fondo, tipografía, logo), así que se ve igual que el sitio.

### 1.2 ElevenLabs
- **Qué:** la clave vive en `.env` de este repo (ignorado por git). El 2026-11-27 el dueño subió a **Starter** (incluye licencia comercial y clonación de voz instantánea). Los videos hechos antes con el plan Free se pueden volver a generar si hace falta.
- **Voces del dueño (clonadas):** español = **"SebastianV2"** (`LxAZKI4MGiOpRd27X0Uj`); inglés = **"Zebastian"** (`qYH4YSlGR65czGa57FFk`). La primera versión, "Sebastian" (`SwglHd2tAqicZo2Xwb1L`), quedó reemplazada por V2. También están Brian y "Diego".
- **Pronunciación:** en el texto de la voz, "Strok" se escribe "Estrók" para que no suene a "Straw".

---

## 2. Identidad visual de los videos

### 2.1 Look
- **Qué:** fondo = el hero oscuro de la landing (mesh gris, luz de estudio, viñeta, grano); tipografía Archivo; lima `#B6F23A` solo en una palabra por toma o en bloques con texto negro; formato 1080×1920 a 30 fps.
- **Dónde:** `compositions/net.html` en cada proyecto de `strok-videos`.

### 2.2 Ciudad isométrica (formato de la serie)
- **Qué:** una ciudad de bloques isométricos generada por código (el lenguaje de la S del logo). Algo recorre estaciones y cada estación muestra una tarjeta con un paso. Los bloques reaccionan en lima al paso.
- **Por qué:** un formato reconocible que se repite es lo que las guías recomiendan para que la audiencia sepa qué esperar.

---

## 3. A quién le hablamos

### 3.1 Instagram: al dueño de negocio. TikTok: al público general
- **Instagram:** temas que le duelan o le sirvan al dueño (horas perdidas, dinero, procesos manuales). El dueño aclaró que las curiosidades generales no le importan a quien puede contratarnos.
- **TikTok:** público general, con curiosidades de tecnología que generen interés real ("¿por qué la IA se equivoca tan segura?", "pagas con tarjeta y el dinero no se mueve").
- **En ambas:** el gancho es una afirmación que genera intriga y que el video resuelve; no una pregunta genérica tipo "¿qué pasa cuando…?".

### 3.2 Nada inventado
- **Qué:** sin clientes, testimonios ni métricas propias de Strok. Toda cifra va marcada como ejemplo ("Ejemplo ilustrativo", "cambia los números por los tuyos"), y la aritmética se verifica.
- **Sigue vigente:** nada de Controlify.

---

## 4. Cómo cierran los videos

### 4.1 Sin venta al final (actualizado 2026-11-27)
- **Cambio:** para la primera publicación de Instagram el dueño pidió cerrar ofreciendo los servicios ("una forma de ofrecer servicios y modernizar"). Ahora se permite una oferta **siempre que salga de la historia** (en el reel 12, los cubos del negocio se vuelven un sistema en una laptop) y use la oferta real de la landing: "Escríbenos por WhatsApp" + "sesión de descubrimiento sin costo". Lo que sigue rechazado es el salto brusco de lo informativo a la promoción y el logo suelto sin relación.
- **Qué:** no saltar de lo informativo a "Strok lo construye para tu negocio" ni a "sesión de descubrimiento sin costo" dentro del video. La venta, si va, va en el texto de la publicación.
- **Por qué:** el dueño lo rechazó dos veces: la transición informativo → promoción se siente forzada.

### 4.2 Sin "remate de logo" que no se conecta con el tema
- **Qué:** el cierre donde la cámara se aleja, el camino forma la S de Strok y aparece el logo con un eslogan quedó **rechazado** ("no tiene sentido") en el reel 05.
- **Por qué:** es un truco de marca que no sale de la historia. Las guías de formato corto dicen que el final debe ser la acción (comentar, guardar, seguir) y cortar ahí; un logo al final baja la retención y rompe el loop.
- **Regla nueva:** el video termina en la acción que sale del contenido y corta: Instagram, **guardar y compartir** ("guárdalo para tu próxima suscripción y mándaselo a tu socio", "guárdalo y haz la cuenta con tus números"); el dueño pidió **no usar "cuéntanos en comentarios" en Instagram**; TikTok, el consejo o el dato final + "¿Te ha pasado? / ¿Lo sabías? Cuéntanos en comentarios". La marca va en el estilo visual, en un "@strokhq" discreto y en el perfil, no en un cierre aparte.

---

## 4.4 Objetos reales
- **Qué:** cada escena lleva al menos un objeto reconocible animado (edificio, billetes, teclas, cursor, medidor, tubos, calendario, persona), no solo bloques abstractos.
- **Por qué:** el dueño pidió "más animaciones de objetos reales para que se vea más vivo" (2026-11-27).

## 4.3 Inbound marketing
- **Qué:** el contenido atrae por sí solo (historias reales, datos útiles) y deja la idea de que el software a la medida resuelve problemas reales, sin vender dentro del video. El cierre invita a una acción que genera prospectos (que nombren negocios o problemas en comentarios). La venta directa va en el perfil y en las respuestas a comentarios.
- **Por qué:** pedido del dueño (2026-11-27): "en pocas palabras hay que hacer inbound marketing".

## 4.5 Nombre en pantalla
- **Qué:** en textos de videos nuevos y descripciones se escribe **Strok** (no "STROK"); en el guion de voz se sigue escribiendo "Estrók" solo para la pronunciación. Los videos ya publicados o terminados se quedan como están.

## 5. Voz

### 5.1 Brian
- **Qué:** voz "Brian" de ElevenLabs con el modelo `eleven_v4`, elegida por el dueño entre 7 muestras (`~/dev/strok-videos/muestras-voz/`).
- **Rechazada:** "Eric" (`eleven_multilingual_v2`), usada en los reels 01 y 02.
- **Desde el 2026-11-27:** los videos van con **la voz clonada del dueño**: "SebastianV2" en español y "Zebastian" en inglés (`eleven_v4`). El reel 06 (ES y EN) se rehízo con esas voces; las versiones con Brian quedaron en `otros/`.

---
- **Acento (2026-11-27):** se probó acento fresa de Tampico (`eleven_v3` + etiqueta) y el dueño lo **rechazó**: cambia mucho el tono de la voz. Se queda **SebastianV2 con `eleven_v4`, sin etiquetas**. Nunca usar "neta".

## 6. Plataformas

### 6.0 El dueño no aparece ni produce
- **Qué:** el dueño no quiere grabar ni hacer nada: todos los videos los produce Claude, faceless (animación + voz de ElevenLabs).
- **Por qué:** decisión del dueño (2026-11-26). Se descartó la opción de alguien a cámara en TikTok.

### 6.1 Instagram vs. TikTok
- **Qué:** Instagram Reels premia lo pulido con buena edición: ahí van los videos animados de la serie. En TikTok funciona mejor lo crudo y auténtico (alguien hablando a cámara, explicando o construyendo algo real), así que puede llevar otro formato.
- **Por qué:** coinciden varias guías: en TikTok la persona a cámara es el formato más fuerte; en Reels rinde más lo editado. Lo faceless (pantalla + voz) es una alternativa válida en ambas.

### 6.2 Arranque de cuenta nueva
- **Qué:** antes de la primera publicación en TikTok, calentar la cuenta de 3 a 7 días: ver, dar like y comentar en contenido del nicho (negocios, pymes, automatización) para que la plataforma entienda a quién mostrarla.
- **Cadencia:** 3 a 5 publicaciones por semana mientras se encuentra el formato que funciona; mantener los mismos 3 o 4 temas al menos 30 días.
- **Qué medir:** vistas a las 48 h, retención, guardados, compartidos, comentarios y mensajes que llegan. Un formato gana cuando trae conversaciones, no solo vistas.

---

## 7. Historial de videos

| # | Nombre | Estado | Por qué |
|---|---|---|---|
| 01 | "Tu negocio crece, pero…" (anuncio de problemas, Excel/WhatsApp) | Rechazado | El dueño quería algo informativo, no un anuncio. |
| 02 | "Un pedido por WhatsApp, por dentro" | Rechazado | Voz (Eric) mala; demasiado promocional. |
| 03 | "Pagas con tarjeta… y el dinero no se mueve" | **TikTok #2** (41.3 s, voz SebastianV2) | Curiosidad general. Se quitó el final con S/logo y la venta; gancho nuevo; cierra en "¿Lo sabías? Cuéntanos". |
| 04 | "¿Por qué la IA se equivoca tan segura?" | **TikTok #1** (52 s) | Curiosidad general. Primer final de venta rechazado; luego se quitó el remate de logo. Cierra en "Si la respuesta importa, verifícala" + "¿Te ha pasado? Cuéntanos". |
| 05 | "La cuenta de 2 minutos" (2 min × 40 × 26 × 12 = 416 h/año) | **Instagram #1** (44 s) | Para el dueño. El cierre con la S y el logo se rechazó; termina en "Guárdalo y hazla con tus números" (sin pedir comentarios). |
| 06 | "3 preguntas antes de pagar otro software" | **Instagram #2** (43.6 s, voz SebastianV2) | Para el dueño: marco de decisión honesto (0–1 sí → genérico; 2–3 → hacer números). Cierra en "Guárdalo para tu próxima suscripción" + "Mándaselo a tu socio" (sin "cuéntanos en comentarios", a pedido del dueño). |
| 07 | "¿Cuánto tarda una computadora en adivinar tu contraseña?" | **TikTok #3** (47 s) | Público general. Cálculo con 1,000 millones de intentos por segundo (verificado: 0.1 s, 3.5 min, ~70 días, +1.38 M años). Giro: larga > rara; aviso de frases famosas. |
| 06-EN | "3 questions before paying for software" | **Instagram #2, versión en inglés** (44.4 s, voz Zebastian) | Traducción del 06. Primero se hizo con Brian; se rehízo con la voz clonada en inglés del dueño, con los mismos tiempos de escena (las líneas 1 y 2 van 4 % más rápidas para caber). |
| 08 | "Este QR está roto… y funciona" | **TikTok #4** (45.5 s) | Primera versión plana rechazada ("algo más dinámico, visualmente mejor"). Versión final en **3D (Three.js)**: cada módulo es un bloque, cámara que orbita, bloques que caen y regresan, torres lima, ola verde, S extruida, engrane y celular. Fondo claro. El QR es real (nivel H) y lleva a **instagram.com/strokhq**; el fotograma final se verificó con un decodificador a resolución completa, media y un tercio. |
| 09 | "¿Cuánto tardas en contestar?" | **Instagram #3** (49.5 s) | Para el dueño. **Primera vez con la voz clonada** (versión 1, "Sebastian"; pendiente pasarla a V2 si el dueño lo pide). Datos reales: HBR 2011 ("The Short Life of Online Sales Leads", 2,241 empresas de EE. UU.): 37 % contestó en menos de 1 h, 23 % nunca y el promedio fue de 42 h; contestar en la primera hora da ≈7× más probabilidad de una conversación real. 3D oscuro: burbuja de mensaje con un anillo de 60 minutos, 2,241 cubos que se acomodan en barras, un reloj de 42 h, torres de 1× contra 7×. Cierra en "Guárdalo" y "Mándaselo a quien atiende tus mensajes". |
| 10 | "La pizzería que le ganó a Google" | **TikTok #5** (50.5 s, voz SebastianV2) | **Inbound marketing** (pedido del dueño: "hay que hacer inbound marketing"): una historia real que atrae y deja la idea de que un negocio normal ganó con su propio software. Domino's 2010–2017 (Quartz: le ganó en la bolsa a Google, Amazon y Apple, ~+2,000 %), "sabe a cartón" (2009), pedidos desde la web, el celular, un reloj o un emoji, el tracker, más de la mitad de las ventas digitales (2018). 3D: barras de la bolsa (ilustrativas), pizza de bloques (cartón → receta → onda de software), dispositivos, tracker de 5 estaciones con horno, gráfica de pastel, botón "Pedir". Cierra en "¿Qué negocio de tu ciudad necesita su propio tracker? Escríbelo en comentarios": los comentarios funcionan como prospectos. |
| 11 | "El botón que patentó Amazon" | **Instagram #4** (49.5 s, voz SebastianV2) | Inbound para el dueño. Patente 1-Click (1999, licenciada por Apple en 2000) y Baymard (≈70 % de carritos abandonados; 17 % abandonó por un pago largo o complicado). 3D con **fondo claro**: botón "Comprar", escalera de pasos que se destruye, 100 clientes que suben y se caen en cada escalón, cuadrícula 70/30 y 17/100, y "en tu negocio" (Mensaje → Esperar → Comprobante → Confirmar) que se reduce a 1 paso. Cierra en "¿Cuántos pasos le pides a tu cliente?" + "Guárdalo" + "Mándaselo a quien maneja tus ventas". **v2 (2026-11-27), mismo guion y con objetos reales:** computadora beige de 1999 con una página web de la época, documento de patente (US 5,960,411) con sello de goma "PATENTADO", carrito, pin, tarjeta, ventanas de "¿Confirmar?" y moneda que salen volando, manzana que paga con monedas, personitas en vez de bolitas, 100 carritos (70 se voltean), celular con chat, reloj de arena, comprobante y palomita, bolsa de compra y confeti. La v1 quedó en `otros/`. |
| 12 | "El Excel de 6,200 millones" | **Instagram: PRIMERA PUBLICACIÓN** (62 s, voz SebastianV2) | **v3 con oferta:** "En Estrók convertimos esos archivos en un sistema hecho para tu negocio…" + "Escríbenos por WhatsApp y agenda tu sesión de descubrimiento sin costo". Visual: los cubos se separan en Inventario/Ventas/Nómina y vuelan a una laptop con tablero, aparecen un candado ("seguro") y un equipo de 3 personas, y al final el logo Strok con la oferta. |
| 12 (v2) | | | El dueño lo pidió como "uno definitivo para la primera publicación". Inbound para el dueño: JPMorgan 2012 (modelo de riesgo en Excel, pegado a mano, SUMA en vez de PROMEDIO; 6,200 millones de dólares) e Inglaterra 2020 (15,841 casos fuera del conteo; según los reportes, el .xls se quedó sin filas; nadie lo notó en una semana). Remate: "Excel es buenísimo para empezar; el problema es cuando tu negocio entero vive ahí… y solo una persona sabe cómo funciona". 3D oscuro: hoja de cálculo real (textura), pila de dinero que se derrumba, error rojo que se propaga, copiar y pegar a mano, barra de riesgo real contra la que se mostraba, filas que caen por el borde de la hoja, torre Inventario/Ventas/Nómina sobre 1 persona que se derrumba al "borrar" y se reacomoda en un bloque ordenado. **v2 (más viva, a pedido del dueño: "más animaciones de objetos reales")**: banco de columnas, fajos de billetes, teclas Ctrl+C/Ctrl+V y cursor, medidor de riesgo con aguja, tubos de ensayo que caen por el borde, calendario que pasa los días, una persona cargando la torre y la tecla "Supr" que la borra. La v1 quedó en `otros/`. Cierre: "Guárdalo" + "Mándaselo a quien lleva tus números". El dato del 88 % de hojas con errores (Panko) se quitó porque no se pudo verificar. |

**Entrega:** los finales están en `~/Downloads/Strok-videos/`, numerados en orden de publicación, con `LEEME-textos-para-publicar.md` (textos, hashtags y notas). Los descartados van en `otros/`.
| 13 | "El mensaje del sábado" | **TikTok #6** (45 s, voz SebastianV2) | Pedido del dueño: informativo con intención de conseguir un cliente (problema → por qué pasa → cómo se resuelve → Strok lo construye). Sábado 9 p. m., un cliente escribe "¿Tienen disponible?", el negocio ya cerró y el lunes ya le compró a otro. Dato: HBR 2011 (2,241 empresas; promedio 42 h; 23 % nunca contestó), el mismo del reel 09. Solución: un sistema que contesta al momento con catálogo y precios, registra el pedido y avisa. Cierre: "Si tu negocio vive de mensajes, escríbenos" + "La primera sesión no cuesta" + strok.com.mx + @strokhq (sin WhatsApp: todavía no hay número). Objetos reales: celular con chat, reloj de poste, local con cortina y candado, calendario, otra tienda con la personita y su bolsa, 2,241 casitas, reloj de 42 h, tarjeta de catálogo ("$350", marcado ejemplo), laptop con tablero de pedidos y campanita. El generador quedó en `reel-13-mensaje/gen13.py`. |
