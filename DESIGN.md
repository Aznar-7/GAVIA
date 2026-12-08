---
name: Gavia
description: Estudio de software de Córdoba. El sitio es el de una empresa tranquila y seria, con la cercanía de un equipo chico.
colors:
  ink: "#12243a"
  ink-soft: "#2b3d54"
  muted: "#536579"
  paper: "#f1f4f7"
  white: "#ffffff"
  line: "#dce3ea"
  line-strong: "#b9c5d1"
  signal: "#f06a2a"
  signal-hover: "#f4824c"
  signal-text: "#b4461a"
  success: "#1e7a4f"
  danger: "#b3261e"
typography:
  hero:
    fontFamily: "Schibsted Grotesk Variable, system-ui, sans-serif"
    fontSize: "clamp(2.5rem, 4.4vw, 4.1rem)"
    fontWeight: 800
    lineHeight: 1.02
    letterSpacing: "-0.03em"
  headline:
    fontFamily: "Schibsted Grotesk Variable, system-ui, sans-serif"
    fontSize: "clamp(2rem, 3.6vw, 3rem)"
    fontWeight: 700
    lineHeight: 1.1
    letterSpacing: "-0.02em"
  title:
    fontFamily: "Schibsted Grotesk Variable, system-ui, sans-serif"
    fontSize: "1.1875rem"
    fontWeight: 700
    lineHeight: 1.15
  body:
    fontFamily: "Schibsted Grotesk Variable, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "Schibsted Grotesk Variable, system-ui, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 600
    lineHeight: 1.4
rounded:
  sm: "8px"
  md: "12px"
  pill: "999px"
spacing:
  gutter: "clamp(20px, 4vw, 48px)"
  section: "clamp(64px, 9vw, 120px)"
  max: "1600px"
components:
  button-primary:
    backgroundColor: "{colors.signal}"
    textColor: "{colors.ink}"
    rounded: "{rounded.sm}"
    padding: "0.8em 1.4em"
  button-primary-hover:
    backgroundColor: "{colors.signal-hover}"
  button-secondary:
    textColor: "{colors.ink}"
    rounded: "{rounded.sm}"
    padding: "0.8em 1.4em"
  input:
    backgroundColor: "{colors.white}"
    textColor: "{colors.ink}"
    rounded: "{rounded.sm}"
    padding: "0.75em 1em"
  card:
    backgroundColor: "{colors.white}"
    rounded: "{rounded.md}"
    padding: "28px"
---

# Design System: Gavia

## Overview

**Creative North Star: "Empresa tranquila"**

Gavia le vende software a dueños de pymes que hoy trabajan con Excel y WhatsApp. El sitio tiene que leerse como el de una empresa seria (Globant, Mercado Libre) y sentirse cercano: qué hacemos, cómo trabajamos, qué firmamos, qué construimos y quiénes somos, sin adornos que compitan con eso.

La seriedad sale de la calma: blanco y gris azulado alternados por sección, una sola familia tipográfica, bordes suaves, una sombra discreta y software real en las imágenes. La cercanía sale del texto (voseo, nombres propios, "te responde Vicente, Agustín o Benjamín") y no de la decoración.

**Dos gestos propios y un pico:**
- **"Elegí tu problema"** (sección ¿Te suena alguna?): el visitante toca lo que le pasa hoy, el problema se tacha en naranja y al lado aparece el sistema que lo resuelve con una pantalla de ejemplo. "Lo mío es así" precarga el contacto.
- **Cómo trabajamos, el pico**, en azul marino de borde a borde: en pantallas grandes queda fijo mientras bajás, la línea de rumbo naranja avanza paso por paso y a la derecha los documentos se van apilando: el actual adelante y los de pasos hechos corridos atrás.
- **Portada, la carta de rumbo:** toda la entrada es una carta náutica en el azul de marca (cuadrícula, marco graduado, curvas de nivel y sondas tenues). A la izquierda, "Le damos rumbo a tu empresa con software a medida.", la bajada, las acciones y tres compromisos con el cuadradito naranja de viñeta. A la derecha, al cargar, una línea de rumbo naranja con su proa navega en zigzag por cuatro problemas de pyme (pedidos por WhatsApp, stock en un Excel, cobros sin conciliar, máquinas sin datos): al llegar a cada punto el problema se tacha y aparece lo que hacemos. Al final la línea traza la G del logo, que engorda hasta ser la marca gigante con el punto naranja latiendo como un faro. Es el logo contado como historia: una G dibujada como un recorrido que termina en un punto de paso. Solo CSS más un animateMotion; sin animación se ve el estado final.
- **Casos:** dos casos lado a lado con una captura cada uno y el mismo orden: qué le pasaba, qué hicimos, cómo y qué tiene hoy. Son prueba de la oferta, sin tarjetas.
- **Lo que firmamos:** se lee como un contrato, con cláusulas numeradas y líneas de firma que incluyen la del cliente.
- **¿Te conviene hacerlo a medida?** (diagnóstico): cuatro preguntas con opciones tocables (el radio es el cuadradito de la marca) y al lado un dictamen en papel que se escribe con cada respuesta y se firma al final. Puede decir "te alcanza con un programa que ya existe": es la prueba de honestidad del sitio. El botón precarga el contacto.
- **Reloj de respuesta** (Contacto): la hora de Córdoba y el plazo concreto ("te respondemos mañana antes de las 10:11"), con un punto verde que late. La regla vive en `src/respuesta.ts`.

La metáfora náutica vive en el nombre, el logo, la frase "Software con rumbo" y la línea de rumbo; no en la decoración.

**Movimiento:** sin pantalla de carga y sin apariciones genéricas: todo está visible desde el primer momento. Solo se mueve lo que significa algo: la firma de la propuesta, el filete de cada servicio y la línea de rumbo que se trazan, el dictamen que se escribe y la pantalla que cambia en vivo. Todo lo tocable se hunde apenas al tocarlo. En el celular, la línea de rumbo también avanza con el scroll. Todo visible sin JS y quieto con "reducir movimiento".

**Key Characteristics:**
- Secciones blancas y gris azulado (#f1f4f7) alternadas: el ritmo lo dan los fondos, no los filetes.
- Naranja solo para la acción principal y la línea de rumbo.
- Schibsted Grotesk para todo, en minúscula normal: sin mayúsculas espaciadas, sin monoespaciado, sin textos unidos con " · ".
- Esquinas suaves (8px en controles, 12px en tarjetas e imágenes) y una sola sombra.
- Imágenes: capturas reales de software nuestro, en un marco simple. Nada de ilustraciones de producto inventadas.

## Colors

### Primary
- **Naranja señal** (signal): botón principal ("Contanos tu proyecto", "Enviar mensaje") y la línea de rumbo del proceso. Texto azul marino encima (5.4:1).
- **Naranja claro** (signal-hover): solo el hover del botón principal.
- **Naranja legible** (signal-text): cuando el naranja tiene que ser texto sobre blanco.

### Temas
- Claro u oscuro: arranca con el del sistema y el botón de la barra lo cambia y lo recuerda. La barra, la portada, el proceso y el pie son azul de marca en los dos temas; la hoja de la portada es papel en los dos.

### Neutral
- **Azul marino** (ink): títulos y texto. Fondo de Cómo trabajamos y del pie.
- **Azul suave** (ink-soft): bajadas y párrafos secundarios.
- **Gris** (muted): rótulos, notas, datos secundarios.
- **Gris azulado** (paper): fondo de las secciones alternas y del hero.
- **Blanco** (white): fondo por defecto, tarjetas, campos.
- **Línea** (line) y **línea fuerte** (line-strong): divisores y bordes de tarjeta; bordes de campos y del botón secundario.
- **Éxito** (success): tildes de condiciones y el punto de "En uso".
- **Peligro** (danger): campo inválido.

### Named Rules
**The One Orange Rule.** En cada pantalla hay una sola acción naranja. El naranja nunca es fondo de sección, color de títulos ni viñeta o numeral: esos van en tinta o gris. Fuera de la acción, solo lo llevan la línea de rumbo, la firma y la línea "Vos" del acta.

## Typography

**Familia:** Schibsted Grotesk Variable para títulos y texto. Seria y clara, de lectura corporativa.

- **Hero** (800, clamp(2.5rem, 4.4vw, 4.1rem), 1.02): solo el H1.
- **Headline** (700, clamp(2rem, 3.6vw, 3rem), 1.1): títulos de sección, siempre con punto final y alineados a la izquierda.
- **Title** (700, 1.1875rem): títulos de ítem (servicios, etapas, compromisos, integrantes).
- **Body** (400, 1.0625rem, 1.6): texto corrido; bajadas a 1.1875rem en azul suave, con medida de hasta 60ch.
- **Label** (600, 0.9375rem, gris): rótulos cortos ("Te llevás", "Tu parte", "Mail").

### Escala (tokens en `global.css`)
`--fs-xs` 0.8125 · `--fs-sm` 0.9375 · `--fs-md` 1.0625 · `--fs-lg` 1.1875 · `--fs-lead` · `--fs-xl` · `--fs-2xl` · `--fs-3xl` · `--fs-hero`. Ningún tamaño de texto se escribe a mano.

### Named Rules
**The Sentence Case Rule.** Nada en mayúsculas espaciadas. Los rótulos van en minúscula normal, en gris y 600.

## Layout

Contenedor de hasta 1600px con margen lateral fluido. Cada sección abre con título y bajada a la izquierda (máximo 760px de ancho) y después el contenido. Las secciones alternan fondo blanco y gris azulado:

Hero (azul) → ¿Te suena alguna? (blanco) → Lo que construimos (gris) → Qué hacemos (blanco) → Cómo trabajamos (azul marino, fijo) → Lo que firmamos (gris) → Diagnóstico (blanco) → Equipo (gris) → Preguntas (blanco) → Contacto (gris) → pie azul marino. La prueba real va en el segundo scroll.

El texto vive en el contenedor (hasta 1600px); las imágenes del hero y las secciones azul marino van de borde a borde.

- **Portada:** texto a la izquierda (7 columnas) y la pantalla a la derecha (5). Bajo 1000px se apila con la pantalla debajo.
- **Idiomas:** español en la raíz y la portada en inglés en /en/ (hreflang entre las dos). Cada componente elige su texto con Astro.currentLocale; servicios, rubros, guías y modelos son solo en español porque le hablan al mercado argentino.
- **Qué hacemos:** cinco servicios en fila con un filete de 2px arriba de cada uno que se dibuja al aparecer; 3 y 2 columnas en pantallas menores, 1 en celular. No son tarjetas.
- **Cómo trabajamos:** en pantallas grandes queda fija, con las etapas a la izquierda y los documentos apilados a la derecha. En el celular es una lista con la línea de rumbo y cada documento plegado.
- **Páginas internas**: servicios (`/servicios/[slug]`) y rubros (`/software-para-...`) comparten `Landing.astro`; las guías usan el layout `Guia.astro` (columna de lectura de 68ch, cada dato con su fuente en chico); `/modelos` muestra requerimientos, propuesta y contrato como hojas de papel que se guardan en PDF con la impresión del navegador. Todas: cabecera azul corta (`Cabecera.astro`) con miga, título en dos tonos y acciones; después secciones alternas y el mismo Contacto. En servicios, los cinco pasos van sobre una línea de rumbo chica que se traza al aparecer. Entre páginas, transición nativa del navegador (`@view-transition`). La cabecera lleva a la derecha una pantalla de ejemplo (`Pantalla.astro`, papel en los dos temas): las filas entran una por una y a los 2,6 s una fila cambia de estado sola (el turno se confirma, el cobro se concilia). La prueba de servicios y rubros muestra la captura real solo cuando la prueba es ese proyecto. Las guías tienen a la derecha un índice fijo con la línea de rumbo que avanza con la lectura.
- **Equipo:** tres tarjetas con iniciales (después, fotos), formación, una línea y links.

## Elevation & Depth

Una sola sombra (`--shadow`): suave y con desplazamiento. Se usa en las capturas, la tarjeta de condiciones, el caso UTN Hub y la tarjeta de contacto. Todo lo demás es plano, con borde de 1px en `line`.

## Shapes

- **Radio:** 8px en botones, campos y capturas dentro de tarjetas; 12px en tarjetas y en el marco del hero; 999px solo en pastillas de estado.
- **Línea de rumbo:** 3px naranja, continua, con números en círculos de borde naranja.

## Components

### Buttons
- **Primary:** fondo naranja, texto azul marino 700, radio 8px, alto mínimo 48px. Hover: naranja más claro. Sin flechas.
- **Secondary:** fondo transparente, borde de 1px `line-strong`, texto azul marino. Hover: fondo blanco y borde azul marino.
- **Focus:** anillo naranja de 2px separado 3px.

### Pills
Estado corto ("En uso", "En desarrollo", "Ejemplo"): fondo gris azulado, 600 a 0.8125rem, radio 999px. "En uso" lleva un punto verde.

### Cards
Fondo blanco, borde de 1px `line`, radio 12px, padding 28px. Sombra solo en las tarjetas que tienen que destacar (condiciones, caso, contacto).

### Inputs
Borde de 1px `line-strong`, radio 8px, alto mínimo 48px. Foco: borde azul marino y anillo naranja suave. Error: borde y mensaje en rojo.

### Navigation
Barra fija azul de marca con filete inferior al bajar. Logo a la izquierda; Casos, Qué hacemos, Cómo trabajamos, Condiciones y Equipo, en el orden de la página; botón "Contanos tu proyecto", que pasa a secundario si hay otra acción naranja a la vista. En el celular: logo y menú; la acción va en la barra fija de abajo, que se esconde en las mismas condiciones.

### Marca
"G de recorrido" con el punto de paso cuadrado naranja y la palabra "gavia" en minúscula.

## Do's and Don'ts

### Do:
- **Do** mostrar software real (capturas) y personas reales (nombres; fotos cuando estén).
- **Do** alternar fondos blanco y gris azulado para separar secciones.
- **Do** usar una sola acción naranja por pantalla.
- **Do** escribir rótulos en minúscula normal.
- **Do** dejar la línea de rumbo como el único gesto de marca.

### Don't:
- **Don't** volver a la carta náutica como decoración: marcos dobles, escalas de grados, cuadrículas, brújulas, sellos, coordenadas.
- **Don't** usar mayúsculas espaciadas, monoespaciado, textos unidos con " · ", rótulos sobre los títulos ni numerar lo que no es una secuencia.
- **Don't** poner flechas en los botones, efectos que sigan al cursor, vidrio esmerilado, halos ni barras falsas de navegador.
- **Don't** sumar animaciones que no respondan a algo: cada movimiento acompaña el scroll, el cursor o un toque.
- **Don't** inventar clientes, testimonios, logos ni números.
