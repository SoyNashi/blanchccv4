# Blanch.cc — Dirección creativa

Fases 1 (auditoría), 2 (dirección creativa) y 3 (planificación visual).
Este documento es la referencia de diseño. `BLANCH_ASSET_GENERATION.md` es la lista de producción de imágenes.

---

## 1. Auditoría

**Archivos recibidos:** ninguno. La carpeta del proyecto está vacía: no hay código, imágenes ni textos, y no tengo acceso a la web en vivo. No puedo verificar la estructura actual de Blanch.cc y no voy a suponerla.

**Lo que sí hay como punto de partida**

| Tema | Estado |
|---|---|
| Identidad | Blanch es tu apellido, `.cc` es el dominio. Se escribe siempre "Blanch.cc" o "blanch.cc". |
| Perfil | Desarrollador con foco en seguridad, ciberseguridad y redes. |
| Proyecto confirmado | GhostNet (foro, portada y sistema operativo corporativo-futurista). |
| Contenido previsto | Proyectos, blog e ideología/filosofía. |
| Historia del diseño | Los rediseños anteriores se percibieron genéricos y "hechos por IA". Este brief corrige eso de raíz. |

**Reutilizable:** el posicionamiento (seguridad y redes), GhostNet como proyecto estrella, y la idea de blog/filosofía.

**No disponible (no se inventa):** biografía, fotografía, lista completa de proyectos, enlaces, correo y redes, textos de filosofía, entradas del blog, funcionalidades de la web actual.

**Debe cambiar:** todo lo visual y la arquitectura de la experiencia. Del contenido solo se conserva la intención.

**Entradas que necesito de ti para la Fase 5** (nada bloquea la Fase 4):
1. Lista real de proyectos: nombre, descripción corta, tecnologías, enlace, y capturas si las hay.
2. Medios de contacto que quieres mostrar.
3. Textos de presentación y de filosofía, o permiso para redactar un borrador que tú apruebes.
4. Si quieres foto tuya (se integra como imagen aportada por ti, no generada).
5. Si el blog entra en esta web y cómo se alimenta (ver §6).
6. Idioma del sitio: solo español o español + inglés.

---

## 2. Concepto

### "El mismo lugar, mil años después"

Toda la web ocurre en **un único valle**: un río, una cadena de montañas, un sol rojo y un torii. En la primera pantalla es un amanecer de tinta sobre papel washi. A medida que se baja, el tiempo avanza, el mismo valle se convierte en una ciudad de hormigón, lluvia y señalización. El torii pasa a ser una puerta brutalista, y el sol rojo se convierte en un disco LED.

Esto resuelve el pedido de convivencia "natural" entre ambos Japones: no son dos estilos pegados, es el mismo sitio visto en dos épocas, con la misma cámara, el mismo horizonte y el mismo sol.

### El elemento memorable: el hilo rojo

Una sola línea vermilion recorre toda la página de arriba abajo.

- Nace como **pincelada de tinta** en el hero.
- Se vuelve **hilo del destino** (*akai ito*, el hilo rojo que une a las personas) en la introducción.
- En el torii se convierte en **cable rojo de red**.
- En la ciudad es **línea de luz** que conecta los proyectos.
- Termina **enchufado** en el contacto.

Es una metáfora directa de tu trabajo (redes, conexión) y es el único elemento de movimiento continuo "protagonista". Todo lo demás es contención.

### Motivos recurrentes (con función, no decoración)

- **Torii = umbral / cortafuegos.** Cada cambio de acto se cruza por una puerta.
- **Kitsune (zorro guardián de santuarios Inari) = vigilante.** Aparece de piedra en el bosque y de noche con luz de neón en la ciudad. Es el guardián de la seguridad.
- **Sol rojo = ancla.** Abre en el hero y vuelve a cerrar en el contacto, como disco LED sobre la azotea.
- **Lluvia = frontera.** Aparece solo en el universo futurista; su inicio marca que ya no estamos en el pasado.

---

## 3. Identidad visual

### Paleta

| Nombre | Hex | Rol |
|---|---|---|
| Sumi | `#0E0E10` | Negro de tinta, base de la noche. |
| Ai (índigo) | `#1B2540` | Crepúsculo, sombras de la ciudad. |
| Washi | `#DCD6C6` | Papel, fondo del universo tradicional. Gris-crema, deliberadamente frío para no caer en "crema cálido de plantilla". |
| Shu (bermellón) | `#D0321E` | **Único color de marca**: sol, torii, hilo rojo. |
| Kin (oro mate) | `#B58B3A` | Solo hoja de oro en nubes tipo ukiyo-e. Muy poco. |
| Cian de lluvia | `#45F0E0` | Solo en el acto nocturno, menos del 5 % de la pantalla. |
| Magenta de rótulo | `#FF3D81` | Solo señalética de la ciudad, menos del 5 %. |

Regla: el neón nunca es protagonista. El protagonista es el rojo shu, y el neón es el brillo en el suelo mojado.

### Tipografía (autoalojada, subset woff2, licencias OFL)

- **Shippori Mincho B1**: titulares y wordmark. Mincho japonesa con carácter caligráfico; ya trae latín.
- **Zen Kaku Gothic New**: texto corrido y UI. Sobria, legible, bien equilibrada con la mincho.
- **DotGothic16**: etiquetas del universo futurista. Imita la matriz de puntos de los rótulos LED de Tokyo. Solo para datos cortos.

Todo el texto vive en HTML, nunca dentro de las imágenes. Los kanji decorativos se maquetan como texto y se marcan con `aria-hidden`.

### Logomarca

Un **círculo (sol) con un hilo que cae** (la línea vertical). Se construye en vectorial dentro del código, es un icono de dos formas, y se usa como favicon, sello de footer y "cabeza" del hilo rojo. El sello tipo *hanko* usa la textura TX08 para parecer estampado.

### Dos mundos, un sistema

| | Tradicional (actos I–III) | Futurista (actos V–VI) |
|---|---|---|
| Superficie | Papel washi, grano, tinta | Hormigón, vidrio mojado, grano de película |
| Luz | Plana, matinal, sin sombras duras | Volumétrica, reflejos, halación |
| Tipografía | Mincho grande, interlineado generoso | Mincho + etiquetas DotGothic16 |
| Movimiento | Lento, flotante, neblina | Más seco, lluvia, parpadeos |
| Bordes | Irregulares (rasgado, tinta) | Rectos (rótulos, marcos) |

El acto IV (la transición) interpola entre las dos columnas.

---

## 4. Narrativa y mapa del scroll

**Orden definitivo.** Muevo la "Transición" para que ocurra **antes** de Proyectos. Así los proyectos viven en el universo futurista, que es donde tu perfil técnico tiene sentido, y la transición queda como puente narrativo en lugar de un efecto suelto al final.

Duraciones aproximadas de scroll en escritorio (vh = altura de pantalla):

| # | Sección | Escenario | Scroll |
|---|---|---|---|
| I | Hero | Valle al amanecer (tradicional) | 200 vh, escena fija con capas |
| II | Introducción | Mesa de trabajo en estancia washi | 120 vh |
| III | Filosofía y visión | Bosque de bambú y senda de torii | 250 vh |
| IV | Transición | El valle envejece mil años | 300 vh, escena fija |
| V | Proyectos | El callejón (yokochō) de noche | 150 vh + 100 vh por proyecto |
| VI | Contacto | Azotea bajo la lluvia, el sol regresa | 150 vh |
| – | Footer | Papel oscuro, sello | 40 vh |

### I · Hero — "Amanecer"
- Composición: cielo de papel, tres cordilleras de tinta, sol rojo bajo, pagoda lejana, torii en el tercio izquierdo, rama de cerezo oscura en primer plano.
- **Wordmark "Blanch.cc"** en Shippori Mincho grande, revelado con máscara de tinta (TX03) al cargar. Es el único movimiento de entrada orquestado.
- Frase de presentación breve debajo; indicador de scroll formado por el hilo rojo que baja.
- Scroll: el sol asciende, las cordilleras se separan a velocidades distintas, el primer plano se escala y desaparece, el hilo cae.
- Móvil: la placa es más ancha que la pantalla y se **desplaza horizontalmente** con el scroll (del sol al torii).

### II · Introducción personal
- Maquetación editorial sobre papel washi: columna de texto, una imagen conceptual (I04 mesa + monitor apagado) recortada con borde rasgado, y un kanji vertical grande (縁, "vínculo") como elemento tipográfico.
- El hilo rojo entra en la imagen del cable rojo sobre tatami (I05).
- Solo texto que tú aportes. Hasta entonces, placeholders.

### III · Filosofía y visión
- Bosque de bambú con neblina en cuatro capas. Una **senda de torii** hacia el fondo.
- Los principios se leen al cruzar cada torii: avanzar con el scroll es avanzar por la senda. Cada principio ocupa una puerta.
- Kitsune de piedra vigilando en un lateral.
- Los cuatro principios y su texto son tuyos; la estructura admite de 3 a 6.

### IV · Transición — "Mil años después"
Es el momento más ambicioso y se construye con **dos placas gemelas** (misma cámara):
1. El valle del hero se oscurece a crepúsculo con gradación CSS sobre las mismas capas (no necesita imágenes nuevas).
2. Una máscara de tinta (TX03) avanza de abajo hacia arriba. Donde pasa, aparece la placa de la ciudad (T01–T07).
3. Las capas se transforman a la vez: montañas → siluetas de megaestructuras con el mismo contorno, torii → puerta de hormigón, sol → disco LED.
4. Fragmentos de tinta (T08) se descomponen en píxeles cuadrados que flotan y se reorganizan en la luz de los rótulos.
5. La lluvia (TX06) empieza justo al cruzar el umbral; es la señal de que el tiempo cambió.
6. El hilo rojo, que venía como fibra de papel, se enciende y pasa a ser línea de luz.

### V · Proyectos — "El callejón"
- Callejón nocturno en perspectiva con linternas, vapor y suelo mojado. Los proyectos **aparecen como rótulos iluminados** a distintas profundidades, no como tarjetas en cuadrícula.
- El hilo rojo conecta los rótulos en el recorrido.
- Cada proyecto: nombre, descripción, imagen, tecnologías y enlace (solo los reales).
- GhostNet es el primero y el de mayor presencia.
- Las ilustraciones J04–J09 son fondos temáticos para los rótulos; las capturas reales de tus proyectos se superponen cuando las tengas.

### VI · Contacto — "La azotea"
- Azotea, lluvia que amaina, el sol rojo regresa como disco bajo sobre la ciudad.
- El hilo rojo termina enchufado en un panel (C03). Los medios de contacto se presentan como una terminal sencilla en HTML.
- Kitsune de neón en la esquina.

### Footer
Papel oscuro, sello (logomarca con textura hanko), enlaces mínimos, año. Sin decoración extra.

---

## 5. Sistema de movimiento

Principios:
1. **Un solo motor de scroll.** Un único `requestAnimationFrame`, un único listener pasivo, cada escena recibe un progreso 0–1 (`--p`).
2. **Escenas fijas con `position: sticky`** dentro de contenedores altos. Sin fijar con JavaScript, así que sin saltos de scroll.
3. **Solo `transform` y `opacity`** en las capas. Máscaras sobre capas grandes solo en la transición.
4. **Scroll-driven animations de CSS** (`animation-timeline: view()/scroll()`) cuando el navegador las soporta; respaldo con `--p` por JS.
5. **Un canvas de partículas** para toda la página (pétalos, polvo, lluvia, píxeles), con tope de partículas según dispositivo y pausa cuando está fuera de pantalla.
6. **Máximo 8 capas animadas por escena.**
7. **No se anima nada por animar.** Las entradas se limitan al hero, la transición y las revelaciones de proyectos.

`prefers-reduced-motion`: se desactivan parallax, fijados largos y partículas. Cada escena se muestra como composición estática, con fundidos cortos entre actos. El hilo rojo permanece, sin animación.

Móvil: placas con desplazamiento horizontal, menos capas y menos partículas, sin lluvia densa en dispositivos limitados (según memoria y conexión), todo con las mismas narrativas.

### Presupuesto de rendimiento
- Carga inicial (HTML + CSS + JS + hero visible): **menos de 600 KB**.
- Hero: cielo + sol + cordillera 1 en primera carga (**menos de 300 KB**), resto con carga diferida.
- JS propio: **menos de 25 KB** comprimido, sin librerías de animación.
- Cada capa AVIF: 80–250 KB. Respaldo WebP.
- Objetivo: LCP < 2,5 s en 4G, CLS ≈ 0, INP < 200 ms.

---

## 6. Arquitectura técnica

**Decisión: sitio estático con HTML, CSS y JavaScript nativos (módulos ES), servido como Static Assets de Cloudflare Workers.**

Justificación:
- La web es contenido y experiencia, no una aplicación: no necesita framework ni hidratación.
- Un framework añadiría peso y una capa entre el scroll y las capas de imagen, justo lo que hay que controlar al detalle.
- Cloudflare Workers sirve los activos estáticos desde el borde sin necesidad de código de Worker.
- Sin dependencias pesadas, mantenible por una sola persona.

Estructura prevista:
```
blanch-cc/
├─ wrangler.jsonc          # assets.directory = ./dist
├─ package.json            # scripts: dev, build, deploy
├─ scripts/build-images.mjs # sharp: PNG → AVIF/WebP + tamaños responsive
├─ src/
│  ├─ index.html
│  ├─ css/ (tokens, base, scenes, sections)
│  ├─ js/ (scroll-engine, particles, ink-reveal, nav)
│  ├─ fonts/
│  └─ assets/ (generados por ti, según el inventario)
└─ dist/                   # salida desplegable
```
- `_headers`: caché inmutable para archivos con hash.
- Se añade un Worker con código solo si hace falta (por ejemplo, formulario de contacto con Turnstile). Por defecto, contacto mediante enlaces directos.
- **Blog:** si debe mostrar entradas automáticamente, la opción más simple es una carpeta `posts/` con Markdown que el script de build convierte a HTML. Es una decisión abierta (ver §1, punto 5).

SEO y accesibilidad:
- HTML semántico (`header`, `main`, `section`, `footer`), jerarquía de encabezados limpia, enlace "saltar al contenido".
- Texto siempre real, nunca dentro de imágenes. Imágenes decorativas con `aria-hidden`, imágenes con significado con `alt`.
- Contraste AA con velos (*scrims*) controlados detrás del texto.
- Foco visible, navegación completa por teclado, la experiencia no depende del ratón.
- Metadatos, Open Graph (S01), `sitemap.xml`, `robots.txt` y JSON-LD `Person`, este último solo con datos que tú confirmes.

---

## 7. Resumen del inventario de recursos

Detalle completo, con prompts, en `BLANCH_ASSET_GENERATION.md`.

| Grupo | Recursos | Escena |
|---|---|---|
| TX | 8 texturas y máscaras globales | Toda la web |
| H | 10 | Hero |
| I | 5 | Introducción |
| P | 7 | Filosofía |
| K | 2 | Guardianes (filosofía y proyectos) |
| T | 9 | Transición |
| J | 11 | Proyectos |
| C | 4 | Contacto |
| S | 1 | Redes sociales |

---

## 8. Autocrítica del plan

Comprobado contra los tics típicos de plantillas generadas:
- **Sin tarjetas repetidas:** los proyectos son rótulos a distintas profundidades.
- **Sin etiquetas en mayúsculas tipo "eyebrow"** ni numeración `01 / 02` decorativa: nada de eso codifica información aquí.
- **Sin degradados decorativos:** los cambios de color son parte de la narrativa del día a la noche.
- **Sin "crema cálido + terracota":** el washi es gris-frío y el acento es bermellón japonés, con función narrativa (sol, torii, hilo).
- **Sin neón generalizado:** menos del 5 % del encuadre en el acto nocturno.
- **Una sola apuesta fuerte:** el hilo rojo y la transición del acto IV. El resto es sobrio.

Riesgos y cómo se tratan:
- *Coherencia entre imágenes generadas por IA:* bloques de estilo idénticos y una cámara común en cada prompt, además de generar las placas gemelas con la placa tradicional como referencia de imagen.
- *Peso:* AVIF, derivados responsive y carga por actos.
- *Móvil:* paneo horizontal en lugar de recortes que rompan la composición.
