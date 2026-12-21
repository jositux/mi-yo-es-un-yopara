# Rediseño v2 de miyoesunyopara.com

Fecha: 2026-12-21 · Rama: `dev` · Estado: borrador para aprobación


> **Maquetas para revisión**: copia de `maqueta-v2/` en `public/maqueta-v2/` (rama `dev`), para verla en la vista previa de Vercel en `/maqueta-v2/portada.html`. Llevan `noindex`. Se borran antes de fusionar `dev` con `main`.

## 1. Intención

Hacer una versión 2 del sitio del cortometraje *Mi yo es un yopará* cambiando solo el diseño. El lenguaje visual se toma de https://www.smalltownwitches.com/ (referencia) y la paleta se adapta a los colores de la propia película. El contenido publicado en https://www.miyoesunyopara.com/ no cambia en nada. El sitio debe ser responsivo.

Postura de diseño: editorial de festival de cine. Papel cálido, tipografía de cartel, la imagen de la película como protagonista y una sola idea por pantalla.

## 2. Objetivos, no objetivos y antiobjetivos

**Objetivos**
- Rediseñar las 9 vistas: `/`, `/en`, `/prensa`, `/en/press`, `/sponsors`, `/en/sponsors`, `/preguntas`, `/en/faq` y la página 404.
- Adoptar de la referencia la estructura visual: fondo de papel con grano, menú flotante de píldoras centrado, titulares serif condensados de gran tamaño, texto chico en palo seco condensada en mayúsculas, imágenes miniatura dentro de una frase grande, carrusel centrado, listas separadas por líneas finas y un cierre sobre fondo oscuro con el logo.
- Responsivo de 320 px a 1920 px.

**No objetivos**
- Cambiar textos, traducciones, imágenes, alt, enlaces, descargas, metadatos SEO, JSON-LD, analítica o el banner de cookies.
- Agregar secciones que tiene la referencia y este sitio no: premios, cobertura de prensa, newsletter, formulario de contacto.
- Publicar en producción. Unir `dev` con `main` lo decide la persona dueña del sitio.

**Antiobjetivos (fracaso aunque “funcione”)**
- Que aparezca en pantalla cualquier texto que hoy no se ve, o desaparezca uno que hoy se ve. Esto incluye títulos de sección que hoy solo existen como `aria-label` (por ejemplo “Fotogramas” o “Créditos”): siguen sin mostrarse.
- Que el sitio parezca de la familia de *Small Town Witches*: no se copian su bordó, su mostaza ni su logotipo.
- Que el texto largo (preguntas frecuentes, sinopsis, prensa) quede en mayúsculas condensadas y cueste leerlo.

## 3. Restricciones

- Fuente única de contenido: los textos ya viven en el código (`lib/data.ts`, `lib/faq.ts`, `lib/credits-en.ts` y los objetos `T` dentro de `components/*Page.tsx`). El rediseño reutiliza esos datos tal cual; no se copian ni se reescriben cadenas.
- `main` (commit `43e3eb6`) es la versión publicada y la referencia para comparar contenido.
- Stack actual: Next.js 15, React 19, CSS plano (`app/globals.css`, `app/home.css`). Sin librerías nuevas de UI ni de animación.
- Se conservan los componentes con comportamiento: `Lightbox`, `Slider`, `TeaserButton`, `InlineTeaser`, `ScrollFx` (`RevealOnScroll`, `ScrubText`), `PageTransition`, `GoogleAnalytics` y `JsonLd`. Pueden cambiar su marcado o su CSS, no su función.
- Accesibilidad: contraste WCAG 2.1 AA, foco visible, `prefers-reduced-motion` respetado (como hoy), `lang` por página como hoy.

## 4. Enfoques considerados

| Enfoque | Qué implica | Decisión |
|---|---|---|
| **A. Rediseño sobre `dev`** | Se reescribe la capa visual en las mismas rutas; el contenido sale de los mismos archivos. Vista previa de `dev` para comparar con producción. | **Elegido.** Sin duplicar páginas ni contenido; al aprobar, se une a `main`. |
| B. Rutas paralelas `/v2/...` | Las dos versiones conviven en el mismo despliegue. | Descartado: duplica 8 páginas, obliga a ocultar `/v2` a buscadores y a una limpieza final. |
| C. Proyecto nuevo aparte | Otro proyecto Next con el diseño nuevo. | Descartado: obliga a copiar textos y abre la puerta a diferencias de contenido. |

## 5. Sistema visual

### 5.1 Paleta (extraída de los fotogramas y el afiche)

Muestreo con `PIL` sobre `public/img/stills/*`, `public/img/mi-yo-es-un-yopara-prensa-*` y el afiche. Cada color cumple el papel que en la referencia cumple el suyo.

| Token | Valor | Origen en la película | Rol (equivalente en la referencia) |
|---|---|---|---|
| `--papel` | `#EFE6D8` | almidón de mandioca, piel clara | fondo general (crema) |
| `--papel-2` | `#E6D8C4` | piel | paneles, píldoras inactivas en hover |
| `--tinta` | `#3A2618` | madera de los apyká | texto principal |
| `--tinta-2` | `#6B5243` | madera clara | texto secundario (equivale a `#564444`) |
| `--tierra` | `#9A2E1F` | tierra colorada, bolsos del mercado | acento principal (equivale al bordó) |
| `--chipa` | `#D9A04A` | chipa, maíz | acento secundario (equivale a la mostaza) |
| `--madera` | `#2E1D14` | interior del altar, afiche | fondo de cierre (equivale al vino del pie) |
| `--monte` | `#6E6A45` | yuyos, yerba | terciario, uso mínimo (líneas o detalles) |
| `--linea` | `rgba(58, 38, 24, .18)` | — | filetes separadores |

Contrastes a verificar con herramienta en la implementación (estimados): `--tierra` sobre `--papel` ≈ 6:1, `--papel` sobre `--tierra` ≈ 6:1, `--tinta-2` sobre `--papel` ≈ 5,8:1, `--chipa` sobre `--madera` ≈ 6,8:1. `--chipa` sobre `--tierra` (≈ 3,3:1) no cumple AA para texto chico y no se usa.

Grano (ruido): solo sobre los fondos, nunca encima de fotos ni videos (pedido al revisar la maqueta). Va como imagen de fondo en mosaico (ruido SVG `feTurbulence` de 200 px, en grises con alfa .08, que aclara y oscurece a la vez para verse igual sobre papel y sobre madera) en `body` y en las secciones que pintan su propio fondo oscuro (`.tz`, créditos). No es una capa superpuesta: así las fotos, los videos y las miniaturas quedan limpios. El degradé del divisor usa el mismo ruido con una máscara de transparencia, alineado con el de la página para que no se vea costura. Reemplaza al polvo animado global de `Particles`, que se retira del layout porque sobre papel claro no funciona. Las partículas y la luz propias del hero de la home (`dust-hero`, `.hero-glow`, agregadas en el commit 2ed0ed0) se conservan, porque viven sobre el video oscuro.

### 5.2 Tipografía (la de la referencia)

Vía `next/font/google` (verificar en la implementación que los nombres de exportación existen en la versión instalada):
- **Instrument Serif** 400, normal e itálica: titulares, frases grandes, el poema, el texto de lectura largo.
- **Pragati Narrow** 400 y 700, en mayúsculas con tracking leve: menú, botones, etiquetas, roles de créditos, metadatos, párrafos cortos de tono editorial (como el segundo párrafo del storyline).
- Sin letra caligráfica de acento: se probó una letra en Island Moments dentro de algunos titulares (“Te*a*ser”, “Agr*a*decimientos”) y se quitó de todo el sitio al revisar la maqueta. No se carga esa fuente.

Texto largo: Instrument Serif en tipo de oración, 20 a 22 px en escritorio, interlineado ~1,45. Las mayúsculas condensadas quedan para piezas cortas.

Escala de display fluida con `clamp()`: titular de sección ~ `clamp(40px, 6vw, 96px)`; frase grande del storyline ~ `clamp(32px, 4.6vw, 72px)`.

### 5.3 Componentes de interfaz

- **Contenedor**: amplio, casi a ancho completo. Ancho máximo del contenido 1760 px y margen lateral `clamp(20px, 4vw, 64px)` (pedido de la persona dueña al revisar la maqueta).
- **Ritmo vertical**: generoso, también pedido al revisar la maqueta. Entre secciones `--sec: clamp(120px, 15vw, 260px)`; entre bloques dentro de una sección (por ejemplo, en los créditos) `--sec-in: clamp(80px, 10vw, 160px)`.

- **Menú**: barra flotante arriba en tres zonas independientes, alineadas con los márgenes del contenedor: el logo solo en el extremo izquierdo, sin fondo ni píldora (blanco sobre el video y los fondos oscuros; teñido a `--tinta` por CSS cuando pasa sobre el papel, con un pequeño script que detecta la sección que queda debajo), las píldoras Prensa y Sponsors centradas, y el selector EN | ES solo en el extremo derecho (pedido de la persona dueña al revisar la maqueta). Píldoras blancas con texto Pragati en mayúsculas. Píldora activa en `--tierra` con texto `--papel` (el texto `--chipa` de la referencia no llega al contraste AA). Contenido igual al actual: logo (enlace a inicio), Prensa / Press, Sponsors y el selector EN | ES como par de píldoras. Sin menú hamburguesa: con 4 elementos entra en 320 px reduciendo tamaño y espaciado.
- **Botones**: píldoras. Primario `--tierra` con texto `--papel`; secundario contorno `--tinta`. Sobre video o fondo oscuro: primario `--chipa` con texto `--madera`.
- **Imágenes**: esquinas redondeadas (~16 px en grandes, ~10 px en miniaturas).
- **Listas**: filas separadas por filete `--linea`, etiqueta a la izquierda en Pragati mayúscula `--tierra`, valor a la derecha. Patrón de la lista de premios de la referencia.
- **Cierre oscuro**: bloque `--madera` con el logo blanco chico y centrado (ver sección 7 de la home), texto en `--papel` y acentos `--chipa`.

## 6. Página por página

Regla común: mismos elementos, mismo orden de lectura salvo donde se indica, mismos textos y enlaces.

### Inicio (`/` y `/en`, `components/HomePage.tsx`, `app/home.css`)
1. **Apertura**: video a pantalla completa (mismas fuentes y póster), velo oscuro inferior para legibilidad. Logo grande centrado como titular (ancho `min(476px, 68vw, calc(40.8svh * 1400 / 1049))`, 15% menos que el primer boceto, pedido al revisar la maqueta). “Un ensayo audiovisual de Josi Guaimas” en Instrument Serif itálica `--chipa` (como “It takes a coven”); “Basado en…” debajo en Pragati `--papel`. Debajo, la miniatura del teaser con la leyenda “Ver teaser” (ver punto 2). El enlace “Press kit” de la apertura sube al menú (pedido de la persona dueña al revisar la maqueta): en la home (ES y EN) el grupo central del menú queda Prensa · Sponsors · Press kit, y Press kit es una píldora `--chipa` con texto `--madera` en negrita para marcarla como llamada a la acción. Mismo texto y mismo destino que hoy (`/prensa`, `/en/press`). En las páginas internas el menú no cambia. En 375 px el menú entra justo; por debajo de ~360 px hay que achicar logo y píldoras para que no desborde. Se mantienen las variantes escritorio y móvil del crédito y el indicador de scroll.
2. **Teaser que nace en la apertura y se expande** (pedido de la persona dueña al revisar la maqueta): en la apertura, donde estaba el botón “Ver teaser”, hay una miniatura redondeada del teaser (`clamp(150px, 13.6vw, 204px)` de ancho) con la leyenda “▶ Ver teaser” encima. Arriba de todo muestra una imagen fija (el póster, `TEASER_POSTER`); el video empieza a reproducirse recién cuando la persona empieza a bajar, y se vuelve a pausar si sube hasta arriba. Al arrancar intenta reproducir con sonido: los navegadores solo lo permiten si la persona ya hizo clic, tocó o tecleó en la página (el scroll no cuenta), así que si no hubo interacción arranca en silencio y el sonido se activa solo con la primera interacción, salvo que la persona lo haya silenciado con el botón. El audio nunca entra ni sale de golpe: sube con un fundido de ~1,2 s (al arrancar, al activarse con la primera interacción y al prenderlo con el botón) y baja con un fundido de ~0,7 s (al silenciarlo y al salir de la vista; el video se pausa recién cuando termina de bajar). El fundido corre con temporizador, no con `requestAnimationFrame`, para que termine aunque la pestaña pase a segundo plano. En iOS `HTMLMediaElement.volume` es de solo lectura: ahí el fundido se hace con Web Audio (`createMediaElementSource` + `GainNode`), lo que exige que el video se sirva desde el mismo origen (ya es así en el sitio). El video se carga con `preload="metadata"`, así que no se descarga completo hasta que empieza a reproducirse. Al hacer scroll, la miniatura crece y se desplaza hasta convertirse en la sección siguiente, a todo el ancho de la pantalla. En pantallas horizontales llena también todo el alto (el video se recorta con `object-fit: cover`), para que no queden franjas del fondo arriba y abajo; en verticales conserva el 16:9 completo, centrado (pedido al revisar la maqueta). El rótulo “30 s” junto a “Teaser” hace una cuenta regresiva mientras el video avanza (segundos que faltan, cifras tabulares, vuelve a 30 en cada vuelta del bucle); antes de que arranque muestra el texto publicado tal cual (pedido al revisar la maqueta). Implementación: un marco `position: fixed` cuyo rectángulo se interpola (con suavizado) entre el hueco de la apertura y el destino a pantalla completa, centrado en un contenedor `sticky` de una sección de ~190 svh con fondo `--madera` (en móvil vertical, el 16:9 queda centrado sobre ese fondo, como en una sala). Un solo `<video>` durante todo el recorrido, sin saltos. Al expandirse aparecen sobre el video “Teaser” y “30 s” abajo a la izquierda, alineados con el borde izquierdo del logo del menú (`var(--pad)`), y un botón redondo de sonido abajo a la derecha, alineado con el borde derecho del selector de idioma (los navegadores no permiten reproducir con sonido sin un gesto). Se pausa cuando sale de la vista. Clic en “Ver teaser” lleva con scroll suave al estado expandido. Ya expandido, la leyenda de la miniatura deja de recibir clics (si no, tapa el botón de sonido); mientras es miniatura, el botón de sonido no se muestra. Mismo archivo (`TEASER_MP4`), póster (`TEASER_POSTER`) y título del video que hoy. Con `prefers-reduced-motion`: sin miniatura que vuela ni reproducción automática; el teaser aparece a todo el ancho en su sección, con controles. El logo del menú pasa a blanco sobre esta sección.
   - Consecuencias: la sección “Teaser” que hoy está más abajo se elimina (sería un duplicado). La imagen de la niña sale de la posición del poema, pero sigue en la home dentro de los fotogramas (“La niña en el Kurusú Jegua”). El texto “Ver teaser” se conserva como leyenda de la miniatura. El teaser pesa 14,5 MB; como solo se descarga al empezar a bajar, no afecta la primera carga de la home.
   - Texto nuevo inevitable: el nombre accesible del botón de sonido (`aria-label`, solo para lectores de pantalla). Es la única cadena nueva aceptada; va en los objetos `T` de español e inglés.
3. **Poema**: sobre `--papel`. Las dos líneas en Instrument Serif de gran tamaño, centradas; `ScrubText` ilumina palabra por palabra de `--tinta-2` claro a `--tinta`, y la segunda línea a `--tierra`, en itálica y más chica que la primera (~60%, `clamp(26px, 3.2vw, 50px)`). Cita “Cristino Bogado” en Pragati mayúscula.
4. **Storyline**: patrón “About” de la referencia. La frase “Donde las palabras se mezclan…” como titular grande con 4 miniaturas redondeadas intercaladas entre palabras (después de “palabras”, “se mezclan,”, “los apyká,” y “el lenguaje”; las dos nuevas, pedidas al revisar la maqueta, son fotogramas de prensa que ya están en el sitio: `ordem-e-progresso` y `tatu-de-madera`), del alto de las mayúsculas (`1.6em × .8em`, apoyadas apenas debajo de la línea base) e interlineado 1,12, para que ninguna toque los descendentes de la línea de arriba. Las miniaturas son fotogramas que ya usa el sitio, decorativas (`alt=""`, `aria-hidden`). El aparte (14:44 min, Oberá, Misiones, AR, Triple Frontera) en Pragati mayúscula. El segundo párrafo en Pragati mayúscula en la columna izquierda, alineado al borde izquierdo del titular (pedido al revisar la maqueta), a `clamp(14px, 1.15vw, 17px)` con ancho máximo de 600 px (dos líneas en escritorio).
5. **Fotogramas**: mismo componente `Slider` y mismos 28 fotogramas en el mismo orden, reestilizado (ver “Fotogramas en todo el sitio” más abajo). Sin título visible (antiobjetivo). En la home, pedido al revisar la maqueta, la sección se ancla al llegar: el scroll vertical desplaza la tira hacia la izquierda y la página sigue bajando solo cuando se vio el último fotograma. La tira avanza al doble del scroll (1 px de scroll vertical la mueve 2 px, pedido al revisar la maqueta para acortar el recorrido): la sección mide una pantalla más la mitad del recorrido horizontal de la tira, unos 9.000 px de scroll en 1623 px de ancho y unos 4.350 en 375 px. Cada imagen es un 40 % más ancha que en la vista de 3 por fila (679 px en lugar de 485 a 1623 px de ancho), con un tope de alto (`(100svh - 330px) * 4/3` de ancho) para que imagen, leyenda, controles y flecha entren enteros. En escritorio y tablet el bloque anclado va apoyado abajo, con 96 a 130 px de aire arriba para despegarlo del menú y poco aire abajo (a 887 px de alto las fotos empiezan unos 107 px debajo de las píldoras y la barra del contador termina a unos 73 px del borde inferior; pedido al revisar la maqueta, en varios ajustes); en móvil va centrado, porque apoyado abajo dejaría media pantalla vacía arriba; en móvil el ancho de pantalla limita el aumento (311 px en 375, con la vecina asomando). El contador sigue y refleja las imágenes visibles al menos en un 60 % (en escritorio pasa a mostrar de a 2, por ejemplo “1–2 de 28 fotogramas”). En la home se quitan los botones Anterior/Siguiente (pedido al revisar la maqueta): la tira se recorre con el scroll; en Prensa y Sponsors se mantienen. Los 28 fotogramas se cargan cuando la sección está a una pantalla y media, para que la tira no muestre huecos. Con movimiento reducido no hay anclaje: la tira se recorre con scroll horizontal propio y ajuste por imagen. Al entrar en la sección el fondo de la página pasa de `--papel` a `--madera`, ligado al scroll (no a un tiempo), con curva suave: empieza cuando el borde superior de la sección asoma al 90 % de la pantalla y termina cuando llega al 20 %; al volver hacia arriba se aclara igual. Cambia el fondo de toda la página (no solo el de la sección), así no aparece un corte entre el storyline y los fotogramas. Junto con el fondo se invierten los textos del storyline y de los fotogramas (tinta → papel, `--tierra` → `--chipa`, filetes y bordes de botones), para que sigan legibles durante el paso. Desde ahí la página queda oscura hasta el final: el aire entre la tira y el divisor también es `--madera`, y el logo del menú pasa a blanco cuando el oscurecimiento supera la mitad. Pedido al revisar la maqueta. En la barra del contador, a la derecha (en el lugar de los botones que se quitaron), una flecha hacia abajo en círculo relleno `--chipa` con la flecha en `--madera` (al pasar el mouse, relleno `--papel`; amarillo pedido al revisar la maqueta) (56 px, con un vaivén suave que se apaga con movimiento reducido) lleva con desplazamiento suave a la sección siguiente (el divisor; se probó un salto instantáneo y se volvió al desplazamiento suave al revisar la maqueta), para quien no quiera recorrer toda la tira; pedida al revisar la maqueta. Usa como `aria-label` el mismo “Bajar” / “Scroll down” que ya tiene la flecha de la apertura, así que no agrega texto nuevo.
6. **Divisor**: imagen a sangre, a todo el ancho del navegador, sin esquinas redondeadas ni aire abajo: queda pegada a los créditos, que pierden sus esquinas superiores redondeadas para que el corte sea limpio (pedido al revisar la maqueta). Proporción 16:9 con alto máximo de una pantalla (`max-height: 100svh`, `object-fit: cover`). Encima de la foto, en su 45 % superior, un degradé que arranca en el color del fondo (`--madera`, el mismo que deja la transición de los fotogramas) y se disuelve hacia abajo con curva suave, para que la foto no corte en línea recta contra el oscuro (pedido al revisar la maqueta). Parallax con los créditos (pedido al revisar la maqueta): cuando la foto empieza a salir por arriba, baja a 0,55 de la velocidad del scroll y los créditos, apilados por encima, suben tapándola. Sin sombra ni velo oscuro sobre la parte de abajo de la foto (se probaron y se quitaron al revisar la maqueta). Se calcula con posiciones de maquetación (sin forzar reflujo) dentro del mismo cuadro de animación del scroll; con movimiento reducido no hay parallax. Sin animación de aparición, para que el empalme con los créditos no se abra. El logo del menú va en blanco sobre ella.
7. **Créditos finales y cierre oscuro**: toda la sección de créditos pasa a fondo `--madera`, como los créditos finales de una película, y hace de cierre (patrón del pie gigante de la referencia). Orden igual al actual: el logo existente (blanco, sin teñir) abre la sección, centrado y chico: 21 % del tamaño del primer boceto (`min(21%, 160px, calc(14.7svh * 1400 / 1049))`), reducido un 70 % y luego otro 30 % al revisar la maqueta, con poco aire arriba (`clamp(40px, 4.5vw, 72px)` entre la foto del divisor y el logo, en lugar del espacio de sección, también pedido al revisar la maqueta) y poco aire abajo (`clamp(36px, 4vw, 64px)` hasta los créditos principales, en lugar de `--sec-in`); luego créditos principales grandes en Instrument Serif `--papel`; equipo, música y ficha como listas con filetes claros y roles en Pragati `--chipa`; agradecimientos en columnas; dedicatoria en itálica; las preguntas frecuentes completas (ver abajo, “Preguntas frecuentes”); apoyo IAAviM; sin enlace a Preguntas frecuentes (se quitó al revisar la maqueta, porque la sección está justo arriba); sin botones Press kit completo / Ser sponsor (se quitaron al revisar la maqueta: Prensa y Sponsors están en el menú). No se agrega ni se duplica ningún logo. El cierre queda solo con el apoyo IAAviM, centrado, en todos los tamaños.

### Fotogramas en todo el sitio (`components/Slider.tsx`)
`Slider` se usa en la home, en Prensa y en Sponsors (`inset`). Se reestiliza una sola vez para los tres: imágenes redondeadas, controles Anterior/Siguiente como píldoras, contador en Pragati mayúscula. En Prensa y Sponsors se mantiene la cantidad de imágenes visibles por vista que tiene hoy en cada ancho, para que el contador (“1–3 de 28 fotogramas”), los botones y los íconos de descarga por fotograma salgan idénticos. En la home el carrusel pasa a la tira anclada descrita en la sección 5, con imágenes más grandes, así que allí el contador muestra menos imágenes por vista. El efecto de la referencia se logra con estilo (la vista desborda hacia los lados y las imágenes fuera de la vista se atenúan), no cambiando la lógica.

### Prensa (`/prensa`, `/en/press`, `components/PressPage.tsx`)
Probado en la maqueta `maqueta-v2/prensa.html` (pedido de la persona dueña: Prensa y Sponsors con el estilo de la portada y el contenido publicado). Las dos páginas internas comparten `maqueta-v2/interior.css` e `interior.js`, que en el sitio real van a `globals.css` y a los componentes de `ui.tsx`.

- **Portada interna**: grilla de 12 columnas a todo el ancho del contenedor. A la izquierda (7 columnas), “Mi yo es un yopará” como titular de display (`clamp(64px, 9.4vw, 176px)`, “yopará” en cursiva), la entrada, los cuatro datos como lista con filetes que se dibujan y el apoyo del IAAviM (el logo blanco se tiñe a tinta sobre el papel). A la derecha (4 columnas), el afiche vertical redondeado, que se descubre de abajo hacia arriba al cargar y baja un poco más lento que la página; debajo, “Afiche oficial” y la píldora “Descargar”. En móvil, una columna con el afiche debajo del texto. El afiche baja más lento que el scroll (parallax 0,12) solo con dos columnas, y nunca pasa el borde inferior de la portada (queda a 24 px como mínimo); en una columna (≤ 900 px) va fijo, porque el parallax lo montaba sobre el primer bloque (corregido al revisar la maqueta).
- **Bloques (`Section`)**: la etiqueta (punto y texto Pragati mayúscula `--tierra`) queda fija arriba a la izquierda mientras se lee el bloque (3 columnas); el contenido ocupa las 9 restantes. Un filete recorre todo el ancho sobre cada bloque y se dibuja de izquierda a derecha al llegar. Los titulares de bloque asoman palabra por palabra; las entradas largas (sinopsis, cita) se encienden con el scroll como en la portada. En móvil, etiqueta arriba y sin posición fija.
- **Teaser**: imagen de portada redondeada con botón circular `--chipa`; al tocarlo se reproduce en el mismo lugar, con controles, y se pausa si sale de pantalla (igual que `InlineTeaser`).
- **Ficha y créditos**: listas de dos columnas con filetes que se dibujan escalonados; una columna en móvil. La dedicatoria va en cursiva grande `--tierra`.
- **Cita del poema**: cursiva de display `--tierra` con la firma en Pragati.
- **Afiches e imágenes**: afiche horizontal a todo el ancho del bloque con lightbox y píldora “Descargar JPG”; el ZIP como botón primario `--tierra`; los fotogramas con el `Slider` común.
- **Música**: tarjeta oscura `--madera` con ruido, título en display, duración y créditos en `--chipa` y el reproductor nativo en modo oscuro.
- **Director**: la biografía en dos columnas en escritorio.
- **Contacto**: nombre y correo en serif grande (`clamp(24px, 3.36vw, 62px)`, 40% menos que el primer boceto, pedido al revisar la maqueta), el correo en `--tierra`.
- **Fotogramas (`Slider` en columna)**: mismas vistas que hoy (3 en escritorio, 1 en móvil) para que contador, botones y descargas salgan idénticos. Las imágenes fuera de la vista se atenúan; flechas como píldoras de contorno; ícono de descarga redondo por fotograma.
- **Lightbox**: fondo `--madera` casi opaco, imagen redondeada que entra con un leve zoom, pie de foto en Pragati, botones redondos Cerrar / Anterior / Siguiente, teclado (Esc y flechas) y el foco vuelve al enlace al cerrar. Lenis se detiene mientras está abierto.
- **Pie (`Footer`)**: oscuro y fijo debajo de la página; el papel termina con esquinas redondeadas y sombra y se desliza hacia arriba descubriéndolo (efecto telón). Logo, apoyo y la línea con Preguntas frecuentes, “Hecho en Oberá…” y el correo.

### Sponsors (`/sponsors`, `/en/sponsors`, `components/SponsorsPage.tsx`)
Probado en `maqueta-v2/sponsors.html`. Mismo sistema que Prensa (portada interna, bloques, pie, fotogramas, teaser). El prop `n` (“01”…“06”) hoy no se muestra y sigue sin mostrarse. Propio de esta página:
- **Portada**: “Sé parte de” como antetítulo en cursiva `--tierra` y “Mi yo es un yopará” en display. El afiche no lleva descarga, como hoy.
- **Propuesta**: “USD 2.000” en cifra de display `--tierra` (`clamp(44px, 6.5vw, 120px)`, la mitad del primer boceto, pedido al revisar la maqueta), fija, sin conteo ni fundido de entrada (se probaron y se quitaron al revisar la maqueta); al lado, la nota del aporte. Lo que incluye, en tarjetas translúcidas sobre el papel (3 por fila en escritorio, 2 en tableta, 1 en móvil), con la categoría arriba en Pragati y el título y el texto abajo; se elevan al pasar el mouse.
- **Recorrido**: línea de tiempo vertical; la línea se rellena en `--tierra` a medida que se hace scroll y cada punto se enciende al llegar a su altura.
- **Contacto**: botón primario grande “Quiero ser sponsor” con flecha (mismo `mailto` con asunto) y la línea de contacto en Pragati.

Contenido verificado contra el sitio publicado (miyoesunyopara.com/prensa y /sponsors): mismas palabras, mismos textos alternativos y etiquetas, y los mismos enlaces salvo EN y Preguntas frecuentes, que en la maqueta apuntan a `#` porque esas páginas no están maquetadas.

### Preguntas frecuentes: dentro de la home (`#preguntas`; hoy `/preguntas`, `/en/faq`, `components/FaqPage.tsx`)
Pedido de la persona dueña al revisar la maqueta: las preguntas frecuentes van dentro de la landing de la home, no como página independiente. Probado en `maqueta-v2/portada.html`.

- **Ubicación**: dentro del cierre oscuro de créditos, después de la ficha y antes de la fila de apoyo y botones, con `id="preguntas"`. El enlace “Preguntas frecuentes” del pie de Prensa y Sponsors lleva a `/#preguntas` (`/en#preguntas` en inglés). Al llegar desde otra página con ese ancla, la home salta a la sección una vez que la tira de fotogramas tiene su alto.
- **Contenido**: el mismo de `/preguntas` sin cambios: título (pasa de `h1` a `h2`), entrada, las 13 preguntas de `lib/faq.ts` en el mismo orden y la línea “Para más información… visitá el press kit.”, con su enlace a Prensa; esa línea pasa a “Para más información, imágenes y créditos completos, visitá Prensa.” (enlace en “Prensa”; pedido al revisar la maqueta; en inglés queda pendiente de decidir).
- **Diseño**: grilla de 12 columnas; a la izquierda (4) el título en display, la entrada y la línea del press kit, fijos mientras se recorre la lista; a la derecha (7) la lista. Cada pregunta es una fila con filete claro, en Instrument Serif grande, con un indicador redondo +/– que al abrir se rellena de `--chipa` y gira. La primera viene abierta, como hoy. Respuestas en serif de lectura `--papel` al 80 %. En móvil, una columna.
- **Movimiento**: la respuesta se abre y cierra con su altura animada (650 ms, la curva común); con movimiento reducido, apertura nativa sin animación. Lenis recalcula el alto de la página al terminar.
- **Qué pasa con `/preguntas` y `/en/faq`** (decidido por la persona dueña): redirección permanente a `/#preguntas` y `/en#preguntas`, para no perder enlaces ni posicionamiento. Se hace junto con la sección nueva de la home, nunca antes (si no, el ancla no existiría). Cambios en el repo:
  - `next.config.mjs`: dos entradas más en `redirects()`, junto a las que ya existen: `{ source: '/preguntas', destination: '/#preguntas', permanent: true }` y `{ source: '/en/faq', destination: '/en#preguntas', permanent: true }` (308). Next 15.5.29 conserva el `#` del destino (verificado en `next/dist/shared/lib/router/utils/prepare-destination.js`); al implementar, comprobar con `curl -I` que la respuesta trae `Location: /#preguntas`.
  - Se borran `app/preguntas/page.tsx` y `app/en/faq/page.tsx` (una redirección de `next.config` se aplica antes que la página, así que quedarían inalcanzables). `FaqPage.tsx` se reemplaza por el componente de la sección, que usa la home.
  - El JSON-LD `FAQPage` (hoy en `FaqPage.tsx`) pasa a la home de cada idioma, con `url` `${SITE_URL}/#preguntas` y `${SITE_URL}/en#preguntas`.
  - `app/sitemap.ts`: se quita la entrada `{ es: '/preguntas', en: '/en/faq' }`.
  - Enlaces: el del pie común (`Footer` en `components/ui.tsx`) pasa a `/#preguntas` y `/en#preguntas`; el del cierre de `HomePage.tsx` se quita.
  - `public/llms.txt` y `public/llms-full.txt`: las URL `/preguntas` y `/en/faq` pasan a `/#preguntas` y `/en#preguntas`; el texto de esos archivos no cambia.
  - En la maqueta, `maqueta-v2/preguntas.html` simula la redirección hacia `portada.html#preguntas` (probado: llega con la sección arriba).

### 404 (`app/not-found.tsx`, `app/not-found.css`)
Mismo texto, con el sistema nuevo.

### Componentes comunes (`components/ui.tsx`, `app/globals.css`, `app/layout.tsx`)
`Nav`, `Section`, `Support`, `Poster`, `Teaser` y `Footer` adoptan el sistema. En `layout.tsx` cambian las fuentes, se retira `<Particles />` y `themeColor` pasa a `--papel`. El resto de `layout.tsx` (metadatos, analítica, script FX) queda igual.

## 7. Movimiento

Pedido al revisar la maqueta: animaciones ligadas al scroll con el acabado de un sitio hecho en Framer, y scroll suave con Lenis. Probado en la maqueta de la portada (`maqueta-v2/portada.html`).

**Scroll suave.** Lenis 1.3.32 (dependencia npm `lenis`, licencia MIT), con `autoRaf: true` y las reglas de `lenis.css`. Se quita `scroll-behavior: smooth` del `html`, que choca con Lenis. Los saltos programados (flecha del hero, “Ver teaser”, flecha de los fotogramas) pasan por `lenis.scrollTo` con duraciones de 1,4 a 2,2 s. Cuando la sección fijada de los fotogramas cambia de alto, se llama a `lenis.resize()`: si no, Lenis se queda con el alto viejo y el scroll se corta a mitad de página. Los efectos que ya leían el scroll de la ventana siguen igual, porque Lenis mueve el scroll nativo.

**Curva y ritmo.** Una sola curva para todo, `cubic-bezier(.16, 1, .3, 1)` (sale rápido y frena con suavidad, como los resortes de Framer). Duraciones de 0,9 a 1,4 s. Los grupos entran escalonados con una variable `--i` (de 45 a 110 ms entre elementos, con tope para que las listas largas no tarden).

**Por sección.**
- Apertura, al cargar: el logo entra desenfocado y algo ampliado y se asienta (2 s); luego el crédito, el subtítulo y la miniatura del teaser suben en cascada; el nav entra último desde arriba. Al bajar, logo y crédito suben más lento que la página y se desvanecen.
- Poema y frase del storyline: el texto se enciende palabra por palabra a medida que se hace scroll (de opacidad .14 a 1, con borde suave), ligado a la posición y no al tiempo. Las miniaturas dentro de la frase crecen desde cero cuando les llega el turno.
- Meta y párrafo del storyline, logo y nombres principales de los créditos: suben, se aclaran y se enfocan (desenfoque de 10 px a 0) al entrar en pantalla.
- Fotogramas: las tarjetas entran escalonadas desde abajo al llegar a la sección. Mientras la tira avanza, cada imagen se desplaza dentro de su marco según su posición en pantalla (parallax interno, con la imagen al 116 % y un tope de 7 % del ancho para que nunca asome el borde).
- Divisor: la foto llega ampliada al 114 % y se asienta al 100 % mientras entra.
- Créditos: los filetes de las filas se dibujan de izquierda a derecha y cada fila entra detrás de su filete; “Agradecimientos especiales” y la dedicatoria asoman palabra por palabra desde una máscara; la lista de agradecimientos, la ficha y los botones del cierre entran escalonados.

**Contenido intacto.** Partir el texto en palabras solo envuelve cada palabra en un `span`; espacios, cursivas y miniaturas se conservan y el texto visible es idéntico (verificado comparando el texto de la página antes y después).

**Red de seguridad.** Un salto largo de scroll (por ejemplo, la flecha) puede pasar por encima de elementos sin que el observador los vea. En cada cuadro se muestra todo lo que ya quedó por encima del 85 % de la pantalla, y al llegar al final de la página, lo que quede visible.

**Movimiento reducido.** Con `prefers-reduced-motion`: Lenis desactiva el suavizado por su cuenta; no se ejecuta ningún efecto ligado al scroll; todo el texto, las tarjetas y los filetes aparecen ya en su lugar, sin desenfoque ni zoom.

**En el sitio real.** Sustituye a `RevealOnScroll` y `ScrubText` de `ScrollFx` con el mismo comportamiento, dentro de un componente cliente que crea una sola instancia de Lenis en el layout. El fundido entre páginas se conserva.

## 8. Responsivo

Puntos de quiebre de referencia: 1200, 900, 600 y 380 px. Verificación en 375, 768, 1024 y 1440 px. En menos de 600 px: columnas a una sola, etiquetas de `Section` arriba, miniaturas del storyline más chicas (siguen visibles), carrusel con una imagen y vecinas asomando.

## 9. Verificación de contenido idéntico

Antes de dar por terminado:
1. Levantar `main` (worktree aparte) y `dev` en local, en puertos distintos.
2. Para las 9 vistas, extraer del HTML renderizado: textos visibles, `href`, `src` + `alt` de imágenes, `<title>`, metadatos y JSON-LD.
3. Comparar como conjuntos (el orden puede variar donde el diseño lo cambia). Diferencias permitidas, y solo estas: las miniaturas decorativas del storyline (`alt=""`), las clases CSS, en la home la imagen de la niña que deja la posición del poema (sigue en los fotogramas), la sección Teaser fusionada con el teaser que se expande, el `aria-label` del botón de sonido, y en la home los botones Anterior/Siguiente de los fotogramas que se quitan y la segunda flecha “Bajar” que se agrega (mismo texto que la de la apertura); el número del rótulo “30 s” mientras corre la cuenta regresiva del teaser; en la home, el texto de `/preguntas` que se agrega completo (título como `h2`, y su última línea, que pasa de “visitá el press kit.” a “visitá Prensa.”) y el enlace “Preguntas frecuentes” y los botones Press kit completo / Ser sponsor del cierre, que se quitan. Cualquier otra diferencia es un error.
4. Capturas en los cuatro anchos de la sección 8, en las 9 vistas.

## 10. Decisiones tomadas por el diseño (corregibles)

- Paleta adaptada a la película (decidido por la persona dueña del sitio).
- Enfoque A, rediseño sobre `dev` (la persona dueña pidió “lo más profesional”).
- Mismas tipografías que la referencia.
- Retirar el polvo animado global (`Particles` en el layout) en favor del grano de papel; conservar las partículas y la luz del hero sobre el video.
- Logo teñido por CSS en fondos claros (menú y páginas internas), sin crear archivos nuevos.
- Miniaturas decorativas en el storyline con imágenes ya publicadas.
- Créditos de la home sobre fondo oscuro como cierre, en lugar de agregar un segundo logo.
- `Slider` reestilizado igual en Prensa y Sponsors, sin cambiar cuántas imágenes muestra; en la home, tira anclada al scroll con imágenes un 40 % más grandes.
- Texto `--papel` en la píldora activa, por contraste.
- El trabajo termina con verificación local. Subir `dev` a GitHub para tener vista previa en Vercel se pregunta aparte.

## 11. Queda a criterio de quien construye

Valores exactos de espaciado, tamaños intermedios de la escala, curvas de animación, implementación del grano y del carrusel, y nombres de clases CSS.
