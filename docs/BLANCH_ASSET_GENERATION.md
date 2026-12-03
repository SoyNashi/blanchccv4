# BLANCH_ASSET_GENERATION.md

Lista de producción de todos los recursos gráficos de **Blanch.cc**. Corresponde a la Fase 4.
Complementa a `BLANCH_CREATIVE_DIRECTION.md`, que es la referencia de diseño. Aquí solo está lo que hay que generar.

**Total: 57 recursos para la web y 2 fotogramas de referencia de producción (59 imágenes).**

---

## 0. Cómo usar este documento

1. **Los prompts están en inglés** a propósito, porque los generadores de imagen responden mejor así. El resto del documento está en español.
2. **Cada prompt es completo y autosuficiente.** Ya incluye el bloque de estilo, la cámara (si la necesita), el fondo y las exclusiones. Copia el bloque de código entero.
3. **Respeta el orden de generación** (§2). Las capas se generan usando como referencia de imagen un fotograma maestro aprobado. Así se consigue que veinte imágenes parezcan de la misma web.
4. **Nombres de archivo exactos.** Entrega cada archivo con el nombre y la carpeta indicados. Con eso puedo identificarlos automáticamente en la Fase 5.
5. **Formato de entrega: PNG en sRGB.** Yo convierto a AVIF y WebP y genero los tamaños responsive. Para imágenes opacas también vale un JPG de máxima calidad.
6. **Si un resultado no te convence, no lo arregles a mano.** Regenera. Prefiero una imagen correcta que una retocada.

### Transparencias: tres casos

| Caso | Cómo se genera | Cómo lo integro |
|---|---|---|
| **Objeto aislado / capa con alfa** | Con alfa nativa si tu herramienta lo permite (p. ej. opción *transparent background*). Si no, sobre blanco puro `#FFFFFF`, como indica el prompt. | PNG con alfa. Sin alfa nativa, intento el recorte en la Fase 5; en siluetas complejas (bambú, ramas, cables) el resultado nativo es claramente mejor. |
| **Elemento luminoso o claro** (niebla, lluvia, neón, LED, vapor) | Sobre negro puro `#000000`. **No necesita alfa.** | `mix-blend-mode: screen`: el negro desaparece y solo queda la luz. |
| **Máscara** (TX03, TX04, TX08) | Blanco y negro, alto contraste. | Se usa como `mask-image`; no se ve directamente. |

### Prioridades

- **P0**: imprescindible. Sin estos recursos la experiencia no funciona.
- **P1**: importante. Si falta, uso un placeholder sin romper la narrativa.
- **P2**: refinamiento. Aporta riqueza y es lo primero que se puede recortar.

---

## 1. Sistema de estilo (se aplica a todos los prompts)

Hay cuatro bloques de estilo. Todos los recursos usan exactamente uno, copiado literalmente en su prompt. **No los edites entre imágenes**: cambiar una palabra cambia el resultado.

**Bloque A · Tradicional — sumi-e + ukiyo-e sobre washi (actos I–III, transición tinta, OG)**
```
Style: contemporary sumi-e ink-wash painting fused with Edo-period ukiyo-e woodblock composition (Hiroshige landscape framing). Sumi black ink in four to five diluted tones on cool grey-cream washi paper (#DCD6C6) with visible fibres; flat, even early-morning light, no cast shadows, no airbrushed gradients, only ink washes; vermilion (#D0321E) appears only where specified; matte gold leaf (#B58B3A) only where specified. Restrained, generous negative space, museum-quality hand-made imperfections: crisp dry-brush edges, soft wet blooms.
```

**Bloque B · Futuro — matte painting nocturno brutalista (actos IV–VI)**
```
Style: cinematic matte painting of Tokyo at night, near-photographic but built from flat, layered planes like an ukiyo-e print. Raw brutalist concrete, wet asphalt, glass. Palette dominated by sumi black (#0E0E10) and deep indigo (#1B2540); vermilion (#D0321E) is the main light colour; cyan (#45F0E0) and magenta (#FF3D81) only as small reflected glints, under 5% of the frame. Volumetric haze, gentle light halation, fine 35 mm film grain. Quiet and empty: no people, no vehicles. Restrained, never neon-saturated.
```

**Bloque C · Editorial — fotografía de bodegón (acto II)**
```
Style: editorial still-life photography, medium-format film look (Kodak Portra 160 pulled toward cool grey), soft north-window morning light, muted palette of washi grey-cream, sumi black and pale natural wood; the only saturated colour is vermilion (#D0321E) where specified; moderate depth of field; quiet, minimal, Japanese interior-magazine aesthetic.
```

**Bloque D · Material — escaneos planos (texturas y máscaras)**
```
Style: high-resolution flat scan of a physical material, orthographic, perfectly even lighting, no vignette, no perspective, no objects.
```

**Cámara del valle** (compartida por REF01, REF02, H y T, y clave para que las placas gemelas coincidan)
```
Fixed camera shared by every valley layer: panoramic 21:9 view across a river valley from a low hill about 15 m above the water, 35 mm equivalent, perfectly level horizon at 60% of image height from the top, no tilt, no fisheye. Fixed landmarks: river vanishing point at x 55%; sun centre at x 64% / y 46%; pagoda on the middle ridge at x 70%; torii centred at x 27% with its feet at 78% height; foreground branch entering from the top-right corner.
```

**Exclusiones** (al final de todos los prompts; si tu herramienta tiene campo *negative prompt*, puedes moverlas ahí)
```
Avoid: any text, letters, kanji, numbers, signatures, seals, watermarks, logos, frames or borders, people, anime characters, lens flares, oversaturated neon, generic sci-fi HUD graphics, plastic 3D-render look, vignette.
```

### Por qué no hay texto en ninguna imagen
El wordmark, los kanji (縁 y los de cada principio), los nombres de proyecto y los rótulos del callejón se maquetan en HTML. Los generadores fallan con el japonés, el texto en HTML es accesible e indexable, y además lo puedo animar. Por eso los rótulos se piden **en blanco** y las placas, **sin caracteres**.

---

## 2. Orden de generación

| Paso | Qué | Referencia de imagen que usar |
|---|---|---|
| 1 | **REF01** (valle al amanecer). Itera hasta que la composición sea la buena. | — |
| 2 | **TX01–TX08** (independientes, se pueden hacer en paralelo). | — |
| 3 | **H01–H10**. | REF01 como referencia de estilo y composición |
| 4 | **REF02** (la ciudad). | REF01 como imagen de **estructura** (img2img, ControlNet depth/canny o edición guiada), fuerza media-alta |
| 5 | **T01–T09**, cada una con su gemela H. | REF02 + la capa H gemela como estructura |
| 6 | **P01–P07**, luego **K01** y después **K02**. | P01 para el resto de P; K01 para K02 |
| 7 | **I01–I05**. | I01 como referencia de luz para I03–I05 |
| 8 | **J01–J11**, **C01–C04**. | REF02 como referencia de estilo |
| 9 | **S01**. | REF01 y REF02 |

Consejos según herramienta, sin depender de ninguna en concreto:
- **Midjourney**: usa REF01 o REF02 como `--sref` en todo su universo, fija `--ar` según la ficha y mantén la misma `--seed` dentro de cada escena.
- **Flux / SDXL**: usa ControlNet (depth o canny) con la capa H para generar su gemela T. Es la forma más fiable de mantener el perfil de las cordilleras.
- **Herramientas de edición** (p. ej. GPT Image, Firefly): usa REF01 como imagen de entrada y pide la transformación. Úsalas también para las capas que necesitan alfa nativa.

### Control de calidad rápido antes de entregarme
- [ ] Ninguna imagen contiene texto, letras, firmas ni marcas de agua.
- [ ] El bermellón es el mismo en todas las imágenes (compáralas lado a lado).
- [ ] Las cordilleras H04/H05/H06 apiladas reproducen REF01.
- [ ] Superpuestas al 50 % de opacidad, cada pareja H/T coincide en horizonte y perfil.
- [ ] Los elementos sobre negro tienen el fondo realmente negro (`#000000`, no gris oscuro).
- [ ] Los sprites tienen cada pieza separada, sin que se toquen.

---

## 3. Inventario resumido

| ID | Archivo | Sección | Prio | Alfa | Parallax |
|---|---|---|---|---|---|
| REF01 | `_ref/ref01-valle-amanecer.png` | Producción (no se publica) | P0 | No | No (referencia) |
| REF02 | `_ref/ref02-valle-ciudad.png` | Producción (no se publica) | P0 | No | No (referencia) |
| TX01 | `global/tx01-washi.png` | Global · actos I–III | P0 | No | No |
| TX02 | `global/tx02-grano.png` | Global · toda la web | P1 | No | No |
| TX03 | `global/tx03-mascara-tinta-vertical.png` | Transición (acto IV) y revelados de sección | P0 | No | Sí: anima la capa a la que enmascara |
| TX04 | `global/tx04-pincelada.png` | Hero | P0 | No | No |
| TX05 | `global/tx05-borde-rasgado.png` | Introducción y cambios de sección | P0 | Sí | No |
| TX06 | `global/tx06-lluvia.png` | Transición, proyectos, contacto | P0 | No | Sí: dos capas, lejana y cercana |
| TX07 | `global/tx07-washi-oscuro.png` | Footer y paneles oscuros | P1 | No | No |
| TX08 | `global/tx08-hanko.png` | Footer y logomarca | P1 | No | No |
| H01 | `hero/h01-cielo.png` | I · Hero | P0 | No | Sí |
| H02 | `hero/h02-sol.png` | I · Hero (vuelve en VI · Contacto) | P0 | Sí | Sí |
| H03 | `hero/h03-nubes-oro.png` | I · Hero | P2 | Sí | Sí |
| H04 | `hero/h04-cordillera-lejana.png` | I · Hero | P0 | Sí | Sí |
| H05 | `hero/h05-cordillera-media.png` | I · Hero | P0 | Sí | Sí |
| H06 | `hero/h06-valle-cercano.png` | I · Hero | P0 | Sí | Sí |
| H07 | `hero/h07-niebla.png` | I · Hero | P0 | No | Sí |
| H08 | `hero/h08-torii.png` | I · Hero | P0 | Sí | Sí |
| H09 | `hero/h09-rama-cerezo.png` | I · Hero | P0 | Sí | Sí |
| H10 | `hero/h10-petalos-sprites.png` | I · Hero y III · Filosofía | P1 | Sí | Partículas (canvas) |
| I01 | `intro/i01-estancia-shoji.png` | II · Introducción | P1 | No | Sí |
| I02 | `intro/i02-sombras-shoji.png` | II · Introducción | P2 | No | Sí |
| I03 | `intro/i03-suzuri-pincel.png` | II · Introducción | P2 | Sí | Sí |
| I04 | `intro/i04-mesa-monitor.png` | II · Introducción | P0 | No | Sí |
| I05 | `intro/i05-cable-tatami.png` | II · Introducción | P0 | No | Sí |
| P01 | `filosofia/p01-senda-torii.png` | III · Filosofía | P0 | No | Sí |
| P02 | `filosofia/p02-bambu-medio.png` | III · Filosofía | P0 | Sí | Sí |
| P03 | `filosofia/p03-bambu-cercano.png` | III · Filosofía | P0 | Sí | Sí |
| P04 | `filosofia/p04-niebla-bosque.png` | III · Filosofía | P0 | No | Sí |
| P05 | `filosofia/p05-torii-frontal.png` | III · Filosofía | P0 | Sí | Sí |
| P06 | `filosofia/p06-hojas-bambu-sprites.png` | III · Filosofía | P2 | Sí | Partículas (canvas) |
| P07 | `filosofia/p07-rayos-luz.png` | III · Filosofía | P2 | No | Sí |
| K01 | `guardianes/k01-kitsune-piedra.png` | III · Filosofía | P1 | Sí | Sí |
| K02 | `guardianes/k02-kitsune-neon.png` | V · Proyectos y VI · Contacto | P1 | No | Sí |
| T01 | `transicion/t01-cielo-noche.png` | IV · Transición (continúa en V) | P0 | No | Sí |
| T02 | `transicion/t02-disco-led.png` | IV · Transición | P0 | No | Sí |
| T03 | `transicion/t03-megaestructuras-lejanas.png` | IV · Transición | P0 | Sí | Sí |
| T04 | `transicion/t04-ciudad-media.png` | IV · Transición | P0 | Sí | Sí |
| T05 | `transicion/t05-ciudad-cercana.png` | IV · Transición | P0 | Sí | Sí |
| T06 | `transicion/t06-puerta-hormigon.png` | IV · Transición | P0 | Sí | Sí |
| T07 | `transicion/t07-cables-primer-plano.png` | IV · Transición (y V) | P0 | Sí | Sí |
| T08 | `transicion/t08-tinta-pixeles-sprites.png` | IV · Transición | P0 | Sí | Partículas (canvas) |
| T09 | `transicion/t09-smog-neon.png` | IV · Transición (y V) | P1 | No | Sí |
| J01 | `proyectos/j01-callejon.png` | V · Proyectos | P0 | No | Sí |
| J02 | `proyectos/j02-callejon-marco.png` | V · Proyectos | P0 | Sí | Sí |
| J03 | `proyectos/j03-vapor.png` | V · Proyectos | P1 | No | Sí |
| J04 | `proyectos/j04-ghostnet.png` | V · Proyectos · GhostNet | P0 | No | Sí |
| J05 | `proyectos/j05-tema-redes.png` | V · Proyectos · tema «Redes y protocolos» | P1 | No | Sí |
| J06 | `proyectos/j06-tema-seguridad.png` | V · Proyectos · tema «Seguridad» | P1 | No | Sí |
| J07 | `proyectos/j07-tema-sistemas.png` | V · Proyectos · tema «Sistemas y terminal» | P1 | No | Sí |
| J08 | `proyectos/j08-tema-senal.png` | V · Proyectos · tema «Señal y comunicaciones» | P1 | No | Sí |
| J09 | `proyectos/j09-tema-escritura.png` | V · Proyectos · tema «Escritura, blog e ideas» | P1 | No | Sí |
| J10 | `proyectos/j10-marco-rotulo.png` | V · Proyectos | P0 | Sí | Sí |
| J11 | `proyectos/j11-linternas-sprites.png` | V · Proyectos | P1 | No | Sí |
| C01 | `contacto/c01-azotea.png` | VI · Contacto | P0 | No | Sí |
| C02 | `contacto/c02-parapeto.png` | VI · Contacto | P1 | Sí | Sí |
| C03 | `contacto/c03-puerto-red.png` | VI · Contacto | P0 | Sí | No |
| C04 | `contacto/c04-gotas-cristal.png` | VI · Contacto | P2 | No | No |
| S01 | `social/s01-og.png` | Metadatos · Open Graph | P1 | No | No |

Recursos para la web por prioridad: **P0 34 · P1 17 · P2 6**.

### Composición de capas por escena (de atrás hacia delante)

| Escena | Capas |
|---|---|
| I · Hero | H01 → H02 → H03 → H04 → H07a → H05 → H07b → H06 → H08 → H09 → partículas H10 |
| IV · Transición | Cada capa H se funde con su gemela bajo la máscara TX03: H01↔T01, H02↔T02, H04↔T03, H05↔T04, H06↔T05, H07↔T09, H08↔T06, H09↔T07. H03 desaparece. Partículas T08 y lluvia TX06. |
| III · Filosofía | P01 → P04a → P02 → P07 → P04b → K01 → P05 (×n) → P03 → partículas H10/P06 |
| V · Proyectos | T01 → J01 → J03a → J11 → J10+J04…J09 (×n) → J03b → J11 → J02 → K02 → TX06 |
| VI · Contacto | T01 → H02 (sol que vuelve) → C01 → K02 → C02 → C03 + terminal HTML con C04 → TX06 |

---

## 4. Fichas de producción

### Fotogramas de referencia (producción, no se publican)

#### REF01 · `ref01-valle-amanecer.png`

| Campo | Valor |
|---|---|
| ID | REF01 |
| Archivo | `assets/_ref/ref01-valle-amanecer.png` |
| Sección | Producción (no se publica) |
| Prioridad | P0 |
| Función visual | Fotograma maestro del valle tradicional. Fija composición, luz y paleta. Sirve como referencia de imagen para H01–H10 y como base de REF02. |
| Estilo | Bloque A · Tradicional + cámara del valle |
| Relación de aspecto | 21:9 |
| Resolución | Generar: máxima nativa en 21:9 · Entregar: ≥ 2520×1080 |
| Formato | PNG |
| Transparencia | No |
| Parallax | No (referencia) |
| Se combina con | Todas las H; base de REF02. |

**Descripción.** El valle completo en una sola imagen: cielo washi, sol bajo, tres cordilleras, pagoda, río, torii en la orilla y rama de cerezo. Es la imagen que hay que aprobar antes de generar cualquier capa.

**Prompt**
```
Master keyframe of a Japanese river valley at dawn. Cool washi sky with faint horizontal mist bands; a low vermilion sun disc whose lower edge touches the farthest ridge; three receding mountain ranges in diminishing ink tones; a slender five-storey pagoda silhouette on the middle ridge; a wide, calm river winding from the bottom centre to the horizon, carrying a broken vermilion reflection of the sun; a vermilion myojin torii standing in the shallows of the near bank; a dark sumi cherry branch with sparse pale blossoms entering from the top-right corner; three sparse ukiyo-e gold-leaf cloud bands in the upper left. Large calm negative space in the upper-left sky.

Style: contemporary sumi-e ink-wash painting fused with Edo-period ukiyo-e woodblock composition (Hiroshige landscape framing). Sumi black ink in four to five diluted tones on cool grey-cream washi paper (#DCD6C6) with visible fibres; flat, even early-morning light, no cast shadows, no airbrushed gradients, only ink washes; vermilion (#D0321E) appears only where specified; matte gold leaf (#B58B3A) only where specified. Restrained, generous negative space, museum-quality hand-made imperfections: crisp dry-brush edges, soft wet blooms.

Fixed camera shared by every valley layer: panoramic 21:9 view across a river valley from a low hill about 15 m above the water, 35 mm equivalent, perfectly level horizon at 60% of image height from the top, no tilt, no fisheye. Fixed landmarks: river vanishing point at x 55%; sun centre at x 64% / y 46%; pagoda on the middle ridge at x 70%; torii centred at x 27% with its feet at 78% height; foreground branch entering from the top-right corner.

Avoid: any text, letters, kanji, numbers, signatures, seals, watermarks, logos, frames or borders, people, anime characters, lens flares, oversaturated neon, generic sci-fi HUD graphics, plastic 3D-render look, vignette.
```

#### REF02 · `ref02-valle-ciudad.png`

| Campo | Valor |
|---|---|
| ID | REF02 |
| Archivo | `assets/_ref/ref02-valle-ciudad.png` |
| Sección | Producción (no se publica) |
| Prioridad | P0 |
| Función visual | Fotograma maestro de la ciudad, gemelo exacto de REF01. Fija la transformación del acto IV y sirve de referencia para T01–T09. |
| Estilo | Bloque B · Futuro + cámara del valle |
| Relación de aspecto | 21:9 |
| Resolución | Generar: máxima nativa en 21:9 · Entregar: ≥ 2520×1080 |
| Formato | PNG |
| Transparencia | No |
| Parallax | No (referencia) |
| Se combina con | Todas las T; usar REF01 como imagen de estructura. |

**Descripción.** El mismo valle mil años después y de noche: las cordilleras son megaestructuras con el mismo perfil, la pagoda es una torre de telecomunicaciones, el río es un canal con una autopista elevada, el torii es una puerta de hormigón y el sol es un disco LED. Debe generarse con REF01 como imagen de estructura (img2img, ControlNet de profundidad o contornos, o edición guiada).

**Prompt**
```
The exact same valley and camera as the reference image, one thousand years later, at night in light rain. The three mountain ranges are replaced by city megastructures whose skylines follow the very same ridge contours; the pagoda is replaced by a slender tiered telecommunications tower in the same spot; the river is now a dark canal following the same curve, flanked by concrete embankments and an elevated expressway; the torii is replaced by a monumental raw-concrete gate with the same torii silhouette and a thin vermilion LED strip under its top slab; the sun is replaced by a circular vermilion LED disc of the same size and position; the cherry branch is replaced by tangled overhead power and data cables entering from the top-right corner. Deep indigo sky with low clouds lit from below.

Style: cinematic matte painting of Tokyo at night, near-photographic but built from flat, layered planes like an ukiyo-e print. Raw brutalist concrete, wet asphalt, glass. Palette dominated by sumi black (#0E0E10) and deep indigo (#1B2540); vermilion (#D0321E) is the main light colour; cyan (#45F0E0) and magenta (#FF3D81) only as small reflected glints, under 5% of the frame. Volumetric haze, gentle light halation, fine 35 mm film grain. Quiet and empty: no people, no vehicles. Restrained, never neon-saturated.

Fixed camera shared by every valley layer: panoramic 21:9 view across a river valley from a low hill about 15 m above the water, 35 mm equivalent, perfectly level horizon at 60% of image height from the top, no tilt, no fisheye. Fixed landmarks: river vanishing point at x 55%; sun centre at x 64% / y 46%; pagoda on the middle ridge at x 70%; torii centred at x 27% with its feet at 78% height; foreground branch entering from the top-right corner.

Avoid: any text, letters, kanji, numbers, signatures, seals, watermarks, logos, frames or borders, people, anime characters, lens flares, oversaturated neon, generic sci-fi HUD graphics, plastic 3D-render look, vignette.
```

---

### TX · Texturas y máscaras globales

#### TX01 · `tx01-washi.png`

| Campo | Valor |
|---|---|
| ID | TX01 |
| Archivo | `assets/global/tx01-washi.png` |
| Sección | Global · actos I–III |
| Prioridad | P0 |
| Función visual | Fondo de papel del universo tradicional. Se repite en mosaico. |
| Estilo | Bloque D · Material |
| Relación de aspecto | 1:1 |
| Resolución | Generar: 2048×2048 · Entregar: 2048×2048 |
| Formato | PNG o JPG máxima calidad |
| Transparencia | No |
| Parallax | No |
| Se combina con | Base de I01, TX05, TX07; fondo detrás de H01. |

**Descripción.** Papel washi gris-crema frío, con fibras largas de kozo visibles y alguna inclusión vegetal. Debe ser repetible sin costuras.

**Prompt**
```
Seamless tileable texture of handmade Japanese washi (kozo) paper, cool grey-cream #DCD6C6, long visible translucent fibres, occasional tiny plant inclusions, very subtle tonal variation, no folds, no stains, no edges. Must tile seamlessly on all four sides.

Style: high-resolution flat scan of a physical material, orthographic, perfectly even lighting, no vignette, no perspective, no objects.

Avoid: any text, letters, kanji, numbers, signatures, seals, watermarks, logos, frames or borders, people, anime characters, lens flares, oversaturated neon, generic sci-fi HUD graphics, plastic 3D-render look, vignette.
```

#### TX02 · `tx02-grano.png`

| Campo | Valor |
|---|---|
| ID | TX02 |
| Archivo | `assets/global/tx02-grano.png` |
| Sección | Global · toda la web |
| Prioridad | P1 |
| Función visual | Grano unificador. Una capa fija sobre toda la página con `mix-blend-mode: overlay` y opacidad baja, para que imágenes y HTML parezcan del mismo material. |
| Estilo | Bloque D · Material |
| Relación de aspecto | 1:1 |
| Resolución | Generar: 1024×1024 · Entregar: 1024×1024 |
| Formato | PNG escala de grises |
| Transparencia | No (se usa con blend overlay) |
| Parallax | No |
| Se combina con | Toda la página. |

**Descripción.** Ruido de grano fino, mezcla de grano de película y fibra de papel, centrado en el gris medio.

**Prompt**
```
Seamless tileable grayscale grain texture centred on neutral 50% grey: a fine mix of 35 mm film grain and faint paper fibre, evenly distributed, no patterns, no blotches, no vignette. Must tile seamlessly.

Style: high-resolution flat scan of a physical material, orthographic, perfectly even lighting, no vignette, no perspective, no objects.

Avoid: any text, letters, kanji, numbers, signatures, seals, watermarks, logos, frames or borders, people, anime characters, lens flares, oversaturated neon, generic sci-fi HUD graphics, plastic 3D-render look, vignette.
```

#### TX03 · `tx03-mascara-tinta-vertical.png`

| Campo | Valor |
|---|---|
| ID | TX03 |
| Archivo | `assets/global/tx03-mascara-tinta-vertical.png` |
| Sección | Transición (acto IV) y revelados de sección |
| Prioridad | P0 |
| Función visual | Máscara de revelado. Se desplaza con `mask-position` para que una imagen aparezca como tinta que sube de abajo arriba. |
| Estilo | Bloque D · Material |
| Relación de aspecto | 1:2 |
| Resolución | Generar: máxima nativa vertical · Entregar: 2048×4096 |
| Formato | PNG escala de grises |
| Transparencia | No (es la máscara) |
| Parallax | Sí: anima la capa a la que enmascara |
| Se combina con | Placa T sobre placa H; revelado de I04. |

**Descripción.** Imagen alta en escala de grises: el tercio inferior es negro puro, el tercio superior es blanco puro y en el centro hay un frente de tinta orgánico, con capilaridad del papel, salpicaduras y pequeñas islas. Negro = visible, blanco = oculto.

**Prompt**
```
Tall grayscale mask image of sumi ink soaking upward through washi paper: the bottom third is solid pure black, the top third is pure white, and the middle third is a ragged, organic ink front with capillary feathering, wet blooms, small detached islands and droplets ahead of the front. High contrast, crisp detail at the edge, no mid-grey wash in the solid areas.

Style: high-resolution flat scan of a physical material, orthographic, perfectly even lighting, no vignette, no perspective, no objects.

Avoid: any text, letters, kanji, numbers, signatures, seals, watermarks, logos, frames or borders, people, anime characters, lens flares, oversaturated neon, generic sci-fi HUD graphics, plastic 3D-render look, vignette.
```

#### TX04 · `tx04-pincelada.png`

| Campo | Valor |
|---|---|
| ID | TX04 |
| Archivo | `assets/global/tx04-pincelada.png` |
| Sección | Hero |
| Prioridad | P0 |
| Función visual | Máscara de la entrada del wordmark «Blanch.cc» (de izquierda a derecha) y forma de la pincelada donde nace el hilo rojo. |
| Estilo | Bloque D · Material |
| Relación de aspecto | 4:1 |
| Resolución | Generar: máxima nativa · Entregar: 4096×1024 |
| Formato | PNG escala de grises |
| Transparencia | No (es la máscara) |
| Parallax | No |
| Se combina con | Wordmark HTML del hero; hilo rojo (SVG). |

**Descripción.** Un único trazo horizontal de pincel seco, cargado al inicio y abierto en cerdas al final.

**Prompt**
```
A single horizontal dry-brush calligraphy stroke in solid black sumi ink on pure white, painted left to right in one confident gesture: heavy and wet at the left start, splitting into visible bristle streaks and dry gaps toward the right end. The stroke fills about 90% of the width and 40% of the height, centred.

Style: high-resolution flat scan of a physical material, orthographic, perfectly even lighting, no vignette, no perspective, no objects.

Avoid: any text, letters, kanji, numbers, signatures, seals, watermarks, logos, frames or borders, people, anime characters, lens flares, oversaturated neon, generic sci-fi HUD graphics, plastic 3D-render look, vignette.
```

#### TX05 · `tx05-borde-rasgado.png`

| Campo | Valor |
|---|---|
| ID | TX05 |
| Archivo | `assets/global/tx05-borde-rasgado.png` |
| Sección | Introducción y cambios de sección |
| Prioridad | P0 |
| Función visual | Borde de papel rasgado para cortar imágenes y cerrar secciones sin líneas rectas. |
| Estilo | Bloque D · Material |
| Relación de aspecto | 8:1 |
| Resolución | Generar: máxima nativa · Entregar: 4096×512 |
| Formato | PNG |
| Transparencia | Sí |
| Parallax | No |
| Se combina con | I04, I05, cierre de actos II y III. |

**Descripción.** Tira horizontal de washi rasgada a mano por el borde superior, con fibras sueltas que sobresalen.

**Prompt**
```
A horizontal strip of cool grey-cream washi paper torn by hand along its top edge: irregular tear line with long loose kozo fibres sticking out and slight translucency at the torn edge; the bottom edge is cut straight. The strip fills the full width and about 35% of the height, placed at the bottom.

Style: high-resolution flat scan of a physical material, orthographic, perfectly even lighting, no vignette, no perspective, no objects.

Isolated on a perfectly flat pure white #FFFFFF background, no ground shadow, no paper texture outside the subject (background will be removed).

Avoid: any text, letters, kanji, numbers, signatures, seals, watermarks, logos, frames or borders, people, anime characters, lens flares, oversaturated neon, generic sci-fi HUD graphics, plastic 3D-render look, vignette.
```

#### TX06 · `tx06-lluvia.png`

| Campo | Valor |
|---|---|
| ID | TX06 |
| Archivo | `assets/global/tx06-lluvia.png` |
| Sección | Transición, proyectos, contacto |
| Prioridad | P0 |
| Función visual | Lluvia. Dos instancias a distinta velocidad y escala crean profundidad; su aparición marca el paso al futuro. |
| Estilo | Bloque D · Material |
| Relación de aspecto | 1:2 |
| Resolución | Generar: máxima nativa · Entregar: 1024×2048 |
| Formato | PNG |
| Transparencia | No (blend screen) |
| Parallax | Sí: dos capas, lejana y cercana |
| Se combina con | T01–T09, J01–J03, C01–C02. |

**Descripción.** Trazos de lluvia diagonales leves sobre negro, de longitud y brillo variados, repetibles en vertical.

**Prompt**
```
Seamless vertically tileable texture of falling rain streaks, slightly diagonal (about 8 degrees), thin pale blue-grey motion streaks of varied length and brightness, sparse enough to read as light drizzle, a few brighter near drops. Tiles seamlessly top to bottom.

Style: high-resolution flat scan of a physical material, orthographic, perfectly even lighting, no vignette, no perspective, no objects.

On a perfectly flat pure black #000000 background; the element is light or luminous only (it will be composited with screen blending).

Avoid: any text, letters, kanji, numbers, signatures, seals, watermarks, logos, frames or borders, people, anime characters, lens flares, oversaturated neon, generic sci-fi HUD graphics, plastic 3D-render look, vignette.
```

#### TX07 · `tx07-washi-oscuro.png`

| Campo | Valor |
|---|---|
| ID | TX07 |
| Archivo | `assets/global/tx07-washi-oscuro.png` |
| Sección | Footer y paneles oscuros |
| Prioridad | P1 |
| Función visual | Superficie del footer y del panel de contacto: papel teñido de tinta. |
| Estilo | Bloque D · Material |
| Relación de aspecto | 1:1 |
| Resolución | Generar: 2048×2048 · Entregar: 2048×2048 |
| Formato | PNG o JPG máxima calidad |
| Transparencia | No |
| Parallax | No |
| Se combina con | Footer, terminal de contacto. |

**Descripción.** Washi impregnado de sumi casi negro, en el que todavía se intuyen las fibras.

**Prompt**
```
Seamless tileable texture of washi paper fully soaked in sumi ink, near-black #141416 with faint visible lighter fibres and subtle uneven ink absorption, matte, no shine. Tiles seamlessly on all sides.

Style: high-resolution flat scan of a physical material, orthographic, perfectly even lighting, no vignette, no perspective, no objects.

Avoid: any text, letters, kanji, numbers, signatures, seals, watermarks, logos, frames or borders, people, anime characters, lens flares, oversaturated neon, generic sci-fi HUD graphics, plastic 3D-render look, vignette.
```

#### TX08 · `tx08-hanko.png`

| Campo | Valor |
|---|---|
| ID | TX08 |
| Archivo | `assets/global/tx08-hanko.png` |
| Sección | Footer y logomarca |
| Prioridad | P1 |
| Función visual | Textura de sello (hanko) que se aplica como máscara a la logomarca vectorial, para que parezca estampada. |
| Estilo | Bloque D · Material |
| Relación de aspecto | 1:1 |
| Resolución | Generar: 1024×1024 · Entregar: 1024×1024 |
| Formato | PNG escala de grises |
| Transparencia | No (es la máscara) |
| Parallax | No |
| Se combina con | Logomarca SVG (sol + hilo). |

**Descripción.** Impresión de sello con tinta irregular: zonas saturadas, huecos donde no llegó la tinta y grano del papel.

**Prompt**
```
Grayscale texture of a solid square seal stamp pressed onto washi paper: mostly black ink coverage with irregular pale voids where ink missed, paper grain showing through, slightly heavier ink pooling at the edges. Fills the whole frame, no border shape, no characters.

Style: high-resolution flat scan of a physical material, orthographic, perfectly even lighting, no vignette, no perspective, no objects.

Avoid: any text, letters, kanji, numbers, signatures, seals, watermarks, logos, frames or borders, people, anime characters, lens flares, oversaturated neon, generic sci-fi HUD graphics, plastic 3D-render look, vignette.
```

---

### H · Acto I — Hero «Amanecer»

#### H01 · `h01-cielo.png`

| Campo | Valor |
|---|---|
| ID | H01 |
| Archivo | `assets/hero/h01-cielo.png` |
| Sección | I · Hero |
| Prioridad | P0 |
| Función visual | Capa 1 (más lejana): cielo del amanecer. Es la que menos se mueve. En la transición se oscurece con gradación CSS. |
| Estilo | Bloque A · Tradicional + cámara del valle |
| Relación de aspecto | 16:9 |
| Resolución | Generar: máxima nativa 16:9 · Entregar: 5040×2835 |
| Formato | PNG |
| Transparencia | No |
| Parallax | Sí · capa 1, velocidad 0,05 |
| Se combina con | Resto de capas H; gemela T correspondiente. Referencia: REF01. Gemela: T01. |

**Descripción.** Cielo de papel con transición muy suave y un resplandor tenue a la derecha, donde irá el sol. Sin sol ni montañas. Tiene margen de altura extra para el parallax vertical.

**Prompt**
```
Sky-only background layer for a layered parallax landscape, matching the reference keyframe. Cool washi sky very subtly lighter toward the horizon, with a faint warm-white glow on the right where the sun will be placed (do NOT paint the sun). Two or three very faint horizontal sumi mist streaks. The lower 40% is plain paper with the faintest horizon haze (it will be covered by mountains). No mountains, no sun, no objects. Extra headroom at the top.

Style: contemporary sumi-e ink-wash painting fused with Edo-period ukiyo-e woodblock composition (Hiroshige landscape framing). Sumi black ink in four to five diluted tones on cool grey-cream washi paper (#DCD6C6) with visible fibres; flat, even early-morning light, no cast shadows, no airbrushed gradients, only ink washes; vermilion (#D0321E) appears only where specified; matte gold leaf (#B58B3A) only where specified. Restrained, generous negative space, museum-quality hand-made imperfections: crisp dry-brush edges, soft wet blooms.

Fixed camera shared by every valley layer: panoramic 21:9 view across a river valley from a low hill about 15 m above the water, 35 mm equivalent, perfectly level horizon at 60% of image height from the top, no tilt, no fisheye. Fixed landmarks: river vanishing point at x 55%; sun centre at x 64% / y 46%; pagoda on the middle ridge at x 70%; torii centred at x 27% with its feet at 78% height; foreground branch entering from the top-right corner.

Avoid: any text, letters, kanji, numbers, signatures, seals, watermarks, logos, frames or borders, people, anime characters, lens flares, oversaturated neon, generic sci-fi HUD graphics, plastic 3D-render look, vignette.
```

#### H02 · `h02-sol.png`

| Campo | Valor |
|---|---|
| ID | H02 |
| Archivo | `assets/hero/h02-sol.png` |
| Sección | I · Hero (vuelve en VI · Contacto) |
| Prioridad | P0 |
| Función visual | Sol rojo. Sube con el scroll del hero y regresa al final como sol bajo sobre la ciudad. Es el ancla de la web. |
| Estilo | Bloque A · Tradicional |
| Relación de aspecto | 1:1 |
| Resolución | Generar: 2048×2048 · Entregar: 2048×2048 |
| Formato | PNG |
| Transparencia | Sí |
| Parallax | Sí · capa 2, asciende |
| Se combina con | Resto de capas H; gemela T correspondiente. Referencia: REF01. Gemela: T02. Reutilizado en contacto. |

**Descripción.** Disco bermellón pintado de una sola vuelta de pincel, con borde ligeramente imperfecto y acumulación de pigmento.

**Prompt**
```
A single vermilion (#D0321E) sun disc painted with one confident circular brush movement in sumi-e manner: slightly imperfect circular edge, subtle dry-brush texture, faint pigment pooling at the rim, otherwise flat colour. Centred, filling 80% of the frame.

Style: contemporary sumi-e ink-wash painting fused with Edo-period ukiyo-e woodblock composition (Hiroshige landscape framing). Sumi black ink in four to five diluted tones on cool grey-cream washi paper (#DCD6C6) with visible fibres; flat, even early-morning light, no cast shadows, no airbrushed gradients, only ink washes; vermilion (#D0321E) appears only where specified; matte gold leaf (#B58B3A) only where specified. Restrained, generous negative space, museum-quality hand-made imperfections: crisp dry-brush edges, soft wet blooms.

Isolated on a perfectly flat pure white #FFFFFF background, no ground shadow, no paper texture outside the subject (background will be removed).

Avoid: any text, letters, kanji, numbers, signatures, seals, watermarks, logos, frames or borders, people, anime characters, lens flares, oversaturated neon, generic sci-fi HUD graphics, plastic 3D-render look, vignette.
```

#### H03 · `h03-nubes-oro.png`

| Campo | Valor |
|---|---|
| ID | H03 |
| Archivo | `assets/hero/h03-nubes-oro.png` |
| Sección | I · Hero |
| Prioridad | P2 |
| Función visual | Nubes doradas tipo ukiyo-e (suyari-gasumi). Es el único uso de oro de la web y se desvanece en la transición. |
| Estilo | Bloque A · Tradicional + cámara del valle |
| Relación de aspecto | 21:9 |
| Resolución | Generar: máxima nativa 21:9 · Entregar: 5040×2160 |
| Formato | PNG |
| Transparencia | Sí |
| Parallax | Sí · capa 3, deriva horizontal lenta |
| Se combina con | Resto de capas H; gemela T correspondiente. Referencia: REF01. |

**Descripción.** Tres bandas horizontales de extremos redondeados, en pan de oro mate, escalonadas en la parte superior izquierda.

**Prompt**
```
Three stylised Edo ukiyo-e suyari-gasumi cloud bands only: long horizontal bands with rounded ends, matte gold leaf (#B58B3A) with faintly visible leaf squares and tiny cracks, of different lengths, staggered across the upper-left quarter of the canvas. Nothing else in the image.

Style: contemporary sumi-e ink-wash painting fused with Edo-period ukiyo-e woodblock composition (Hiroshige landscape framing). Sumi black ink in four to five diluted tones on cool grey-cream washi paper (#DCD6C6) with visible fibres; flat, even early-morning light, no cast shadows, no airbrushed gradients, only ink washes; vermilion (#D0321E) appears only where specified; matte gold leaf (#B58B3A) only where specified. Restrained, generous negative space, museum-quality hand-made imperfections: crisp dry-brush edges, soft wet blooms.

Fixed camera shared by every valley layer: panoramic 21:9 view across a river valley from a low hill about 15 m above the water, 35 mm equivalent, perfectly level horizon at 60% of image height from the top, no tilt, no fisheye. Fixed landmarks: river vanishing point at x 55%; sun centre at x 64% / y 46%; pagoda on the middle ridge at x 70%; torii centred at x 27% with its feet at 78% height; foreground branch entering from the top-right corner.

Full-width layer: the described element is painted on washi tone; every empty area around it (above the ridge or outside the element) is perfectly flat pure white #FFFFFF so it can be cut out.

Avoid: any text, letters, kanji, numbers, signatures, seals, watermarks, logos, frames or borders, people, anime characters, lens flares, oversaturated neon, generic sci-fi HUD graphics, plastic 3D-render look, vignette.
```

#### H04 · `h04-cordillera-lejana.png`

| Campo | Valor |
|---|---|
| ID | H04 |
| Archivo | `assets/hero/h04-cordillera-lejana.png` |
| Sección | I · Hero |
| Prioridad | P0 |
| Función visual | Cordillera lejana. Su perfil se reutiliza exactamente en T03. |
| Estilo | Bloque A · Tradicional + cámara del valle |
| Relación de aspecto | 21:9 |
| Resolución | Generar: máxima nativa 21:9 · Entregar: 5040×2160 |
| Formato | PNG |
| Transparencia | Sí |
| Parallax | Sí · capa 4, velocidad 0,15 |
| Se combina con | Resto de capas H; gemela T correspondiente. Referencia: REF01. Gemela: T03. |

**Descripción.** La cordillera más pálida, de tinta muy diluida, con cumbres entre el 44 % y el 50 % de altura y la base disuelta en niebla.

**Prompt**
```
Only the farthest mountain range, painted in the palest ink wash (10–15% grey), soft atmospheric edges, a long gently rhythmic ridge line running the full width with peaks between 44% and 50% of image height; its lower edge dissolves into mist at the horizon line (60%). Everything above the ridge is empty.

Style: contemporary sumi-e ink-wash painting fused with Edo-period ukiyo-e woodblock composition (Hiroshige landscape framing). Sumi black ink in four to five diluted tones on cool grey-cream washi paper (#DCD6C6) with visible fibres; flat, even early-morning light, no cast shadows, no airbrushed gradients, only ink washes; vermilion (#D0321E) appears only where specified; matte gold leaf (#B58B3A) only where specified. Restrained, generous negative space, museum-quality hand-made imperfections: crisp dry-brush edges, soft wet blooms.

Fixed camera shared by every valley layer: panoramic 21:9 view across a river valley from a low hill about 15 m above the water, 35 mm equivalent, perfectly level horizon at 60% of image height from the top, no tilt, no fisheye. Fixed landmarks: river vanishing point at x 55%; sun centre at x 64% / y 46%; pagoda on the middle ridge at x 70%; torii centred at x 27% with its feet at 78% height; foreground branch entering from the top-right corner.

Full-width layer: the described element is painted on washi tone; every empty area around it (above the ridge or outside the element) is perfectly flat pure white #FFFFFF so it can be cut out.

Avoid: any text, letters, kanji, numbers, signatures, seals, watermarks, logos, frames or borders, people, anime characters, lens flares, oversaturated neon, generic sci-fi HUD graphics, plastic 3D-render look, vignette.
```

#### H05 · `h05-cordillera-media.png`

| Campo | Valor |
|---|---|
| ID | H05 |
| Archivo | `assets/hero/h05-cordillera-media.png` |
| Sección | I · Hero |
| Prioridad | P0 |
| Función visual | Cordillera media con la pagoda. En la transición, la pagoda se convierte en la torre de T04. |
| Estilo | Bloque A · Tradicional + cámara del valle |
| Relación de aspecto | 21:9 |
| Resolución | Generar: máxima nativa 21:9 · Entregar: 5040×2160 |
| Formato | PNG |
| Transparencia | Sí |
| Parallax | Sí · capa 5, velocidad 0,3 |
| Se combina con | Resto de capas H; gemela T correspondiente. Referencia: REF01. Gemela: T04. |

**Descripción.** Tinta media (35–45 %), pinos diminutos en pincel seco en la cresta y la silueta fina de una pagoda de cinco pisos en x 70 %.

**Prompt**
```
Only the middle mountain range, mid ink tone (35–45% grey), ridge line between 50% and 58% of image height, tiny pines along the crest in dry brush, and a slender five-storey pagoda silhouette standing on the ridge at x 70%. Lower edge fades into mist at about 70% height. Everything above the ridge is empty.

Style: contemporary sumi-e ink-wash painting fused with Edo-period ukiyo-e woodblock composition (Hiroshige landscape framing). Sumi black ink in four to five diluted tones on cool grey-cream washi paper (#DCD6C6) with visible fibres; flat, even early-morning light, no cast shadows, no airbrushed gradients, only ink washes; vermilion (#D0321E) appears only where specified; matte gold leaf (#B58B3A) only where specified. Restrained, generous negative space, museum-quality hand-made imperfections: crisp dry-brush edges, soft wet blooms.

Fixed camera shared by every valley layer: panoramic 21:9 view across a river valley from a low hill about 15 m above the water, 35 mm equivalent, perfectly level horizon at 60% of image height from the top, no tilt, no fisheye. Fixed landmarks: river vanishing point at x 55%; sun centre at x 64% / y 46%; pagoda on the middle ridge at x 70%; torii centred at x 27% with its feet at 78% height; foreground branch entering from the top-right corner.

Full-width layer: the described element is painted on washi tone; every empty area around it (above the ridge or outside the element) is perfectly flat pure white #FFFFFF so it can be cut out.

Avoid: any text, letters, kanji, numbers, signatures, seals, watermarks, logos, frames or borders, people, anime characters, lens flares, oversaturated neon, generic sci-fi HUD graphics, plastic 3D-render look, vignette.
```

#### H06 · `h06-valle-cercano.png`

| Campo | Valor |
|---|---|
| ID | H06 |
| Archivo | `assets/hero/h06-valle-cercano.png` |
| Sección | I · Hero |
| Prioridad | P0 |
| Función visual | Primer término del valle: orillas, río y pinos. Es la base sobre la que se apoya el torii. |
| Estilo | Bloque A · Tradicional + cámara del valle |
| Relación de aspecto | 21:9 |
| Resolución | Generar: máxima nativa 21:9 · Entregar: 5040×2160 |
| Formato | PNG |
| Transparencia | Sí |
| Parallax | Sí · capa 6, velocidad 0,55 |
| Se combina con | Resto de capas H; gemela T correspondiente. Referencia: REF01. Gemela: T05. |

**Descripción.** Los tonos más oscuros del paisaje. El río entra por el centro inferior y serpentea hasta x 55 %; ondas de tinta horizontales y un reflejo bermellón roto, muy discreto.

**Prompt**
```
Only the near valley: dark ink river banks, rocks and clusters of pines in the lower part of the canvas; a wide calm river enters at the bottom centre and winds to a vanishing point at x 55% on the horizon, its surface left as pale paper with fine horizontal ink ripples and a subtle broken vermilion reflection streak at x 64%. A flat shallow area on the near-left bank around x 27% (a torii will be placed there later, do NOT paint it). The top of this layer ends with low hills around 62% height; everything above is empty.

Style: contemporary sumi-e ink-wash painting fused with Edo-period ukiyo-e woodblock composition (Hiroshige landscape framing). Sumi black ink in four to five diluted tones on cool grey-cream washi paper (#DCD6C6) with visible fibres; flat, even early-morning light, no cast shadows, no airbrushed gradients, only ink washes; vermilion (#D0321E) appears only where specified; matte gold leaf (#B58B3A) only where specified. Restrained, generous negative space, museum-quality hand-made imperfections: crisp dry-brush edges, soft wet blooms.

Fixed camera shared by every valley layer: panoramic 21:9 view across a river valley from a low hill about 15 m above the water, 35 mm equivalent, perfectly level horizon at 60% of image height from the top, no tilt, no fisheye. Fixed landmarks: river vanishing point at x 55%; sun centre at x 64% / y 46%; pagoda on the middle ridge at x 70%; torii centred at x 27% with its feet at 78% height; foreground branch entering from the top-right corner.

Full-width layer: the described element is painted on washi tone; every empty area around it (above the ridge or outside the element) is perfectly flat pure white #FFFFFF so it can be cut out.

Avoid: any text, letters, kanji, numbers, signatures, seals, watermarks, logos, frames or borders, people, anime characters, lens flares, oversaturated neon, generic sci-fi HUD graphics, plastic 3D-render look, vignette.
```

#### H07 · `h07-niebla.png`

| Campo | Valor |
|---|---|
| ID | H07 |
| Archivo | `assets/hero/h07-niebla.png` |
| Sección | I · Hero |
| Prioridad | P0 |
| Función visual | Niebla independiente. Se coloca entre cordilleras para separar planos y respira con un movimiento ambiental lento. |
| Estilo | Bloque A · Tradicional + cámara del valle |
| Relación de aspecto | 21:9 |
| Resolución | Generar: máxima nativa 21:9 · Entregar: 5040×2160 |
| Formato | PNG |
| Transparencia | No (blend screen) |
| Parallax | Sí · dos instancias, velocidades 0,2 y 0,45 |
| Se combina con | Resto de capas H; gemela T correspondiente. Referencia: REF01. Gemela: T09. |

**Descripción.** Bandas horizontales de niebla blanca a tres alturas, de bordes muy suaves, sobre negro.

**Prompt**
```
Only soft horizontal bands of white morning mist at three heights (around 50%, 60% and 72% of image height), feathered edges, varying density, painted like diluted white gouache wash; nothing else.

Style: contemporary sumi-e ink-wash painting fused with Edo-period ukiyo-e woodblock composition (Hiroshige landscape framing). Sumi black ink in four to five diluted tones on cool grey-cream washi paper (#DCD6C6) with visible fibres; flat, even early-morning light, no cast shadows, no airbrushed gradients, only ink washes; vermilion (#D0321E) appears only where specified; matte gold leaf (#B58B3A) only where specified. Restrained, generous negative space, museum-quality hand-made imperfections: crisp dry-brush edges, soft wet blooms.

Fixed camera shared by every valley layer: panoramic 21:9 view across a river valley from a low hill about 15 m above the water, 35 mm equivalent, perfectly level horizon at 60% of image height from the top, no tilt, no fisheye. Fixed landmarks: river vanishing point at x 55%; sun centre at x 64% / y 46%; pagoda on the middle ridge at x 70%; torii centred at x 27% with its feet at 78% height; foreground branch entering from the top-right corner.

On a perfectly flat pure black #000000 background; the element is light or luminous only (it will be composited with screen blending).

Avoid: any text, letters, kanji, numbers, signatures, seals, watermarks, logos, frames or borders, people, anime characters, lens flares, oversaturated neon, generic sci-fi HUD graphics, plastic 3D-render look, vignette.
```

#### H08 · `h08-torii.png`

| Campo | Valor |
|---|---|
| ID | H08 |
| Archivo | `assets/hero/h08-torii.png` |
| Sección | I · Hero |
| Prioridad | P0 |
| Función visual | Torii del valle: el umbral. En la transición se funde con la puerta de hormigón T06 y el hilo rojo pasa por él. |
| Estilo | Bloque A · Tradicional |
| Relación de aspecto | 3:4 |
| Resolución | Generar: máxima nativa 3:4 · Entregar: 1800×2400 |
| Formato | PNG |
| Transparencia | Sí |
| Parallax | Sí · capa 7, velocidad 0,6 |
| Se combina con | Resto de capas H; gemela T correspondiente. Referencia: REF01. Gemela: T06. |

**Descripción.** Torii myōjin bermellón visto casi de frente, en tinta y bermellón, con las bases dentro del agua y el reflejo roto por las ondas.

**Prompt**
```
A single traditional vermilion myojin torii seen almost frontally from slightly above, matching the reference keyframe: black kasagi top beam with upturned ends, vermilion pillars and nuki tie beam, blank wooden plaque with no characters, dry-brush texture on the pillars; its feet stand in shallow water with a short reflection broken by ink ripples. Proportions: width to height about 1 : 1.1. Centred.

Style: contemporary sumi-e ink-wash painting fused with Edo-period ukiyo-e woodblock composition (Hiroshige landscape framing). Sumi black ink in four to five diluted tones on cool grey-cream washi paper (#DCD6C6) with visible fibres; flat, even early-morning light, no cast shadows, no airbrushed gradients, only ink washes; vermilion (#D0321E) appears only where specified; matte gold leaf (#B58B3A) only where specified. Restrained, generous negative space, museum-quality hand-made imperfections: crisp dry-brush edges, soft wet blooms.

Isolated on a perfectly flat pure white #FFFFFF background, no ground shadow, no paper texture outside the subject (background will be removed).

Avoid: any text, letters, kanji, numbers, signatures, seals, watermarks, logos, frames or borders, people, anime characters, lens flares, oversaturated neon, generic sci-fi HUD graphics, plastic 3D-render look, vignette.
```

#### H09 · `h09-rama-cerezo.png`

| Campo | Valor |
|---|---|
| ID | H09 |
| Archivo | `assets/hero/h09-rama-cerezo.png` |
| Sección | I · Hero |
| Prioridad | P0 |
| Función visual | Primer plano: rama de cerezo. Se escala y sale de cuadro con el scroll para crear sensación de cámara que avanza. |
| Estilo | Bloque A · Tradicional |
| Relación de aspecto | 3:2 |
| Resolución | Generar: máxima nativa 3:2 · Entregar: 3000×2000 |
| Formato | PNG |
| Transparencia | Sí |
| Parallax | Sí · capa 8, velocidad 1,2 + escala |
| Se combina con | Resto de capas H; gemela T correspondiente. Referencia: REF01. Gemela: T07. |

**Descripción.** Rama de sumi oscura y nudosa que entra desde la esquina superior derecha, con flores de cinco pétalos dispersas y algunos capullos.

**Prompt**
```
A dark gnarled sumi-ink cherry branch entering from the top-right corner of the frame and reaching diagonally toward the centre: bold dry-brush bark, sparse five-petal blossoms in pale pink-white with tiny vermilion centres, a few closed buds. Bolder, larger-scale ink than a background so it reads as foreground. The branch occupies the top-right two-thirds; the rest is empty.

Style: contemporary sumi-e ink-wash painting fused with Edo-period ukiyo-e woodblock composition (Hiroshige landscape framing). Sumi black ink in four to five diluted tones on cool grey-cream washi paper (#DCD6C6) with visible fibres; flat, even early-morning light, no cast shadows, no airbrushed gradients, only ink washes; vermilion (#D0321E) appears only where specified; matte gold leaf (#B58B3A) only where specified. Restrained, generous negative space, museum-quality hand-made imperfections: crisp dry-brush edges, soft wet blooms.

Isolated on a perfectly flat pure white #FFFFFF background, no ground shadow, no paper texture outside the subject (background will be removed).

Avoid: any text, letters, kanji, numbers, signatures, seals, watermarks, logos, frames or borders, people, anime characters, lens flares, oversaturated neon, generic sci-fi HUD graphics, plastic 3D-render look, vignette.
```

#### H10 · `h10-petalos-sprites.png`

| Campo | Valor |
|---|---|
| ID | H10 |
| Archivo | `assets/hero/h10-petalos-sprites.png` |
| Sección | I · Hero y III · Filosofía |
| Prioridad | P1 |
| Función visual | Hoja de sprites para el canvas de partículas: pétalos que caen. |
| Estilo | Bloque A · Tradicional |
| Relación de aspecto | 4:3 |
| Resolución | Generar: máxima nativa 4:3 · Entregar: 2048×1536 |
| Formato | PNG |
| Transparencia | Sí |
| Parallax | Partículas (canvas) |
| Se combina con | H09, canvas global. |

**Descripción.** Doce pétalos sueltos en una cuadrícula de 4×3, cada uno con rotación y curvatura distintas y sin tocarse.

**Prompt**
```
Sprite sheet of 12 individual cherry petals arranged in an even 4 x 3 grid, each petal separate with generous spacing, each in a different rotation and curl, light ink-and-wash painting in pale pink-white with a faint vermilion base, matching the blossoms of the cherry branch layer.

Style: contemporary sumi-e ink-wash painting fused with Edo-period ukiyo-e woodblock composition (Hiroshige landscape framing). Sumi black ink in four to five diluted tones on cool grey-cream washi paper (#DCD6C6) with visible fibres; flat, even early-morning light, no cast shadows, no airbrushed gradients, only ink washes; vermilion (#D0321E) appears only where specified; matte gold leaf (#B58B3A) only where specified. Restrained, generous negative space, museum-quality hand-made imperfections: crisp dry-brush edges, soft wet blooms.

Isolated on a perfectly flat pure white #FFFFFF background, no ground shadow, no paper texture outside the subject (background will be removed).

Avoid: any text, letters, kanji, numbers, signatures, seals, watermarks, logos, frames or borders, people, anime characters, lens flares, oversaturated neon, generic sci-fi HUD graphics, plastic 3D-render look, vignette.
```

---

### I · Acto II — Introducción personal

#### I01 · `i01-estancia-shoji.png`

| Campo | Valor |
|---|---|
| ID | I01 |
| Archivo | `assets/intro/i01-estancia-shoji.png` |
| Sección | II · Introducción |
| Prioridad | P1 |
| Función visual | Fondo editorial de la sección: estancia de papel con mucho espacio negativo para el texto. |
| Estilo | Bloque C · Editorial |
| Relación de aspecto | 16:9 |
| Resolución | Generar: máxima nativa 16:9 · Entregar: 3840×2160 |
| Formato | PNG o JPG máxima calidad |
| Transparencia | No |
| Parallax | Sí · fondo, velocidad 0,1 |
| Se combina con | I02, I03, I04, TX01. |

**Descripción.** Pared de shoji vista de frente, retroiluminada por la mañana, con tatami en el 20 % inferior. Contraste muy bajo.

**Prompt**
```
Frontal view of a quiet Japanese room: a wall of shoji screens fills the frame, softly backlit by morning sun so the paper glows evenly, slender wooden lattice, tatami floor in the lower 20%. Nothing else in the room. Extremely low contrast, mostly paper grey, huge calm negative space.

Style: editorial still-life photography, medium-format film look (Kodak Portra 160 pulled toward cool grey), soft north-window morning light, muted palette of washi grey-cream, sumi black and pale natural wood; the only saturated colour is vermilion (#D0321E) where specified; moderate depth of field; quiet, minimal, Japanese interior-magazine aesthetic.

Avoid: any text, letters, kanji, numbers, signatures, seals, watermarks, logos, frames or borders, people, anime characters, lens flares, oversaturated neon, generic sci-fi HUD graphics, plastic 3D-render look, vignette.
```

#### I02 · `i02-sombras-shoji.png`

| Campo | Valor |
|---|---|
| ID | I02 |
| Archivo | `assets/intro/i02-sombras-shoji.png` |
| Sección | II · Introducción |
| Prioridad | P2 |
| Función visual | Sombras ambientales proyectadas sobre el texto: hojas de bambú y celosía que se mecen lentamente (multiply). |
| Estilo | Bloque D · Material |
| Relación de aspecto | 16:9 |
| Resolución | Generar: máxima nativa 16:9 · Entregar: 3840×2160 |
| Formato | PNG escala de grises |
| Transparencia | No (blend multiply) |
| Parallax | Sí · movimiento ambiental (balanceo) |
| Se combina con | I01. |

**Descripción.** Sombras grises suaves sobre blanco, concentradas en la parte superior derecha. El resto, vacío.

**Prompt**
```
Soft grey cast shadows of bamboo leaves and a shoji lattice projected onto a flat pure white surface, concentrated in the top-right third and fading out toward the centre; diffuse penumbra, gentle, no objects visible, only the shadows. The rest of the image is pure white.

Style: high-resolution flat scan of a physical material, orthographic, perfectly even lighting, no vignette, no perspective, no objects.

Avoid: any text, letters, kanji, numbers, signatures, seals, watermarks, logos, frames or borders, people, anime characters, lens flares, oversaturated neon, generic sci-fi HUD graphics, plastic 3D-render look, vignette.
```

#### I03 · `i03-suzuri-pincel.png`

| Campo | Valor |
|---|---|
| ID | I03 |
| Archivo | `assets/intro/i03-suzuri-pincel.png` |
| Sección | II · Introducción |
| Prioridad | P2 |
| Función visual | Objeto en primer plano que acompaña la columna de texto y se desplaza más rápido que ella. |
| Estilo | Bloque C · Editorial |
| Relación de aspecto | 1:1 |
| Resolución | Generar: máxima nativa 1:1 · Entregar: 2000×2000 |
| Formato | PNG |
| Transparencia | Sí |
| Parallax | Sí · primer plano, velocidad 1,15 |
| Se combina con | I01, I04. |

**Descripción.** Vista cenital de un suzuri (piedra de tinta) con tinta fresca, una barra de sumi y un pincel.

**Prompt**
```
Top-down still life: a black slate suzuri inkstone with a small pool of fresh glossy sumi ink, an ink stick resting on its edge, and a calligraphy brush lying diagonally beside it. Soft window light from the top-left with a very short soft shadow.

Style: editorial still-life photography, medium-format film look (Kodak Portra 160 pulled toward cool grey), soft north-window morning light, muted palette of washi grey-cream, sumi black and pale natural wood; the only saturated colour is vermilion (#D0321E) where specified; moderate depth of field; quiet, minimal, Japanese interior-magazine aesthetic.

Isolated on a perfectly flat pure white #FFFFFF background, no ground shadow, no paper texture outside the subject (background will be removed).

Avoid: any text, letters, kanji, numbers, signatures, seals, watermarks, logos, frames or borders, people, anime characters, lens flares, oversaturated neon, generic sci-fi HUD graphics, plastic 3D-render look, vignette.
```

#### I04 · `i04-mesa-monitor.png`

| Campo | Valor |
|---|---|
| ID | I04 |
| Archivo | `assets/intro/i04-mesa-monitor.png` |
| Sección | II · Introducción |
| Prioridad | P0 |
| Función visual | Imagen conceptual principal de la presentación: oficio tradicional y técnico en la misma mesa. Se recorta con borde rasgado (TX05) y se revela con tinta (TX03). |
| Estilo | Bloque C · Editorial |
| Relación de aspecto | 4:5 |
| Resolución | Generar: máxima nativa 4:5 · Entregar: 2400×3000 |
| Formato | PNG o JPG máxima calidad |
| Transparencia | No |
| Parallax | Sí · velocidad 0,85, escala 1,08→1 |
| Se combina con | TX03, TX05, I05. |

**Descripción.** Mesa baja de madera sobre tatami en ángulo de 30°: teclado mecánico gris, monitor pequeño apagado que refleja el shoji, cuaderno cerrado y suzuri. El sujeto ocupa los dos tercios derechos.

**Prompt**
```
A low pale-wood desk on tatami seen from a 30-degree high angle: a compact mechanical keyboard in muted grey, a small dark monitor switched off whose black screen faintly reflects a shoji window, a closed notebook with a plain cover, an inkstone with a brush. The arrangement sits in the right two-thirds of the frame; the left third is empty tatami. Calm, orderly, lived-in.

Style: editorial still-life photography, medium-format film look (Kodak Portra 160 pulled toward cool grey), soft north-window morning light, muted palette of washi grey-cream, sumi black and pale natural wood; the only saturated colour is vermilion (#D0321E) where specified; moderate depth of field; quiet, minimal, Japanese interior-magazine aesthetic.

Avoid: any text, letters, kanji, numbers, signatures, seals, watermarks, logos, frames or borders, people, anime characters, lens flares, oversaturated neon, generic sci-fi HUD graphics, plastic 3D-render look, vignette.
```

#### I05 · `i05-cable-tatami.png`

| Campo | Valor |
|---|---|
| ID | I05 |
| Archivo | `assets/intro/i05-cable-tatami.png` |
| Sección | II · Introducción |
| Prioridad | P0 |
| Función visual | Punto donde el hilo rojo (SVG) se convierte en algo físico: un cable de red sobre tatami. |
| Estilo | Bloque C · Editorial |
| Relación de aspecto | 9:16 |
| Resolución | Generar: máxima nativa 9:16 · Entregar: 1440×2560 |
| Formato | PNG o JPG máxima calidad |
| Transparencia | No |
| Parallax | Sí · velocidad 0,9 |
| Se combina con | Hilo rojo SVG, TX05. |

**Descripción.** Macro cenital del tejido del tatami. Un cable ethernet bermellón entra exactamente por el centro superior y sale por el centro inferior en una S suave, como un hilo.

**Prompt**
```
Top-down macro of tatami weave filling the entire frame. A single vermilion ethernet cable lies across it, entering exactly at the top centre and leaving exactly at the bottom centre in a gentle S-curve, like a thread; the cable is slightly glossy, no connectors visible. Everything except the cable is muted and desaturated.

Style: editorial still-life photography, medium-format film look (Kodak Portra 160 pulled toward cool grey), soft north-window morning light, muted palette of washi grey-cream, sumi black and pale natural wood; the only saturated colour is vermilion (#D0321E) where specified; moderate depth of field; quiet, minimal, Japanese interior-magazine aesthetic.

Avoid: any text, letters, kanji, numbers, signatures, seals, watermarks, logos, frames or borders, people, anime characters, lens flares, oversaturated neon, generic sci-fi HUD graphics, plastic 3D-render look, vignette.
```

---

### P · Acto III — Filosofía y visión

#### P01 · `p01-senda-torii.png`

| Campo | Valor |
|---|---|
| ID | P01 |
| Archivo | `assets/filosofia/p01-senda-torii.png` |
| Sección | III · Filosofía |
| Prioridad | P0 |
| Función visual | Fondo de la senda. Se escala lentamente con el scroll para que el visitante «avance» por el camino. |
| Estilo | Bloque A · Tradicional |
| Relación de aspecto | 16:9 |
| Resolución | Generar: máxima nativa 16:9 · Entregar: 3840×2160 |
| Formato | PNG |
| Transparencia | No |
| Parallax | Sí · capa 1, escala 1→1,35 |
| Se combina con | Resto de capas P y K01. Misma luz y punto de fuga. |

**Descripción.** Perspectiva central: camino de piedra recto hasta un punto de fuga en el centro, túnel de torii bermellones (senbon torii) que se pierde en la niebla y bambú a ambos lados.

**Prompt**
```
Symmetrical one-point perspective: a straight stone-paved path recedes to a vanishing point at x 50% / y 52%, lined by a tunnel of densely repeated vermilion torii that grow smaller and paler until they dissolve into thick mist; tall bamboo groves on both sides fading into mist; the far end melts into pale paper. Meditative, quiet, generous mist.

Style: contemporary sumi-e ink-wash painting fused with Edo-period ukiyo-e woodblock composition (Hiroshige landscape framing). Sumi black ink in four to five diluted tones on cool grey-cream washi paper (#DCD6C6) with visible fibres; flat, even early-morning light, no cast shadows, no airbrushed gradients, only ink washes; vermilion (#D0321E) appears only where specified; matte gold leaf (#B58B3A) only where specified. Restrained, generous negative space, museum-quality hand-made imperfections: crisp dry-brush edges, soft wet blooms.

Avoid: any text, letters, kanji, numbers, signatures, seals, watermarks, logos, frames or borders, people, anime characters, lens flares, oversaturated neon, generic sci-fi HUD graphics, plastic 3D-render look, vignette.
```

#### P02 · `p02-bambu-medio.png`

| Campo | Valor |
|---|---|
| ID | P02 |
| Archivo | `assets/filosofia/p02-bambu-medio.png` |
| Sección | III · Filosofía |
| Prioridad | P0 |
| Función visual | Bambú a media distancia, a izquierda y derecha. Deja libre el centro. |
| Estilo | Bloque A · Tradicional |
| Relación de aspecto | 16:9 |
| Resolución | Generar: máxima nativa 16:9 · Entregar: 3840×2160 |
| Formato | PNG |
| Transparencia | Sí |
| Parallax | Sí · capa 3, separación lateral |
| Se combina con | Resto de capas P y K01. Misma luz y punto de fuga. |

**Descripción.** Dos arboledas de tallos de bambú en tinta media en los tercios laterales. El 40 % central queda vacío.

**Prompt**
```
Two groves of mid-distance bamboo culms, mid ink tone (40–50% grey), leaves in dry-brush, placed in the left and right thirds of the canvas and cropped by the top edge; the central 40% of the width is completely empty. Same light and vanishing point as the stone path scene.

Style: contemporary sumi-e ink-wash painting fused with Edo-period ukiyo-e woodblock composition (Hiroshige landscape framing). Sumi black ink in four to five diluted tones on cool grey-cream washi paper (#DCD6C6) with visible fibres; flat, even early-morning light, no cast shadows, no airbrushed gradients, only ink washes; vermilion (#D0321E) appears only where specified; matte gold leaf (#B58B3A) only where specified. Restrained, generous negative space, museum-quality hand-made imperfections: crisp dry-brush edges, soft wet blooms.

Full-width layer: the described element is painted on washi tone; every empty area around it (above the ridge or outside the element) is perfectly flat pure white #FFFFFF so it can be cut out.

Avoid: any text, letters, kanji, numbers, signatures, seals, watermarks, logos, frames or borders, people, anime characters, lens flares, oversaturated neon, generic sci-fi HUD graphics, plastic 3D-render look, vignette.
```

#### P03 · `p03-bambu-cercano.png`

| Campo | Valor |
|---|---|
| ID | P03 |
| Archivo | `assets/filosofia/p03-bambu-cercano.png` |
| Sección | III · Filosofía |
| Prioridad | P0 |
| Función visual | Bambú en primer plano que enmarca la escena y se abre con el scroll como un telón. |
| Estilo | Bloque A · Tradicional |
| Relación de aspecto | 16:9 |
| Resolución | Generar: máxima nativa 16:9 · Entregar: 3840×2160 |
| Formato | PNG |
| Transparencia | Sí |
| Parallax | Sí · capa 6, velocidad 1,3, se abre lateralmente |
| Se combina con | Resto de capas P y K01. Misma luz y punto de fuga. |

**Descripción.** Tres o cuatro cañas gruesas en sumi muy oscuro, cortadas por los bordes, solo en el 18 % exterior de cada lado.

**Prompt**
```
Three to four thick bamboo culms very close to the camera in the darkest sumi ink, cropped by the top and bottom edges, standing only within the outer 18% on the far left and far right; a few leaf sprays reach inward. The centre is completely empty.

Style: contemporary sumi-e ink-wash painting fused with Edo-period ukiyo-e woodblock composition (Hiroshige landscape framing). Sumi black ink in four to five diluted tones on cool grey-cream washi paper (#DCD6C6) with visible fibres; flat, even early-morning light, no cast shadows, no airbrushed gradients, only ink washes; vermilion (#D0321E) appears only where specified; matte gold leaf (#B58B3A) only where specified. Restrained, generous negative space, museum-quality hand-made imperfections: crisp dry-brush edges, soft wet blooms.

Full-width layer: the described element is painted on washi tone; every empty area around it (above the ridge or outside the element) is perfectly flat pure white #FFFFFF so it can be cut out.

Avoid: any text, letters, kanji, numbers, signatures, seals, watermarks, logos, frames or borders, people, anime characters, lens flares, oversaturated neon, generic sci-fi HUD graphics, plastic 3D-render look, vignette.
```

#### P04 · `p04-niebla-bosque.png`

| Campo | Valor |
|---|---|
| ID | P04 |
| Archivo | `assets/filosofia/p04-niebla-bosque.png` |
| Sección | III · Filosofía |
| Prioridad | P0 |
| Función visual | Niebla entre capas del bosque. |
| Estilo | Bloque A · Tradicional |
| Relación de aspecto | 16:9 |
| Resolución | Generar: máxima nativa 16:9 · Entregar: 3840×2160 |
| Formato | PNG |
| Transparencia | No (blend screen) |
| Parallax | Sí · capas 2 y 4 |
| Se combina con | Resto de capas P y K01. Misma luz y punto de fuga. |

**Descripción.** Niebla baja y densa, más espesa hacia el centro y el suelo, sobre negro.

**Prompt**
```
Only low dense white forest mist, thickest around the centre and near the ground, thinning upward and toward the sides, soft feathered wash; nothing else.

Style: contemporary sumi-e ink-wash painting fused with Edo-period ukiyo-e woodblock composition (Hiroshige landscape framing). Sumi black ink in four to five diluted tones on cool grey-cream washi paper (#DCD6C6) with visible fibres; flat, even early-morning light, no cast shadows, no airbrushed gradients, only ink washes; vermilion (#D0321E) appears only where specified; matte gold leaf (#B58B3A) only where specified. Restrained, generous negative space, museum-quality hand-made imperfections: crisp dry-brush edges, soft wet blooms.

On a perfectly flat pure black #000000 background; the element is light or luminous only (it will be composited with screen blending).

Avoid: any text, letters, kanji, numbers, signatures, seals, watermarks, logos, frames or borders, people, anime characters, lens flares, oversaturated neon, generic sci-fi HUD graphics, plastic 3D-render look, vignette.
```

#### P05 · `p05-torii-frontal.png`

| Campo | Valor |
|---|---|
| ID | P05 |
| Archivo | `assets/filosofia/p05-torii-frontal.png` |
| Sección | III · Filosofía |
| Prioridad | P0 |
| Función visual | Torii de cada principio. Se reutiliza entre 3 y 6 veces: nace pequeño en el fondo, crece y pasa por encima de la cámara. El texto del principio aparece al cruzarlo. |
| Estilo | Bloque A · Tradicional |
| Relación de aspecto | 4:3 |
| Resolución | Generar: máxima nativa 4:3 · Entregar: 4000×3000 |
| Formato | PNG |
| Transparencia | Sí |
| Parallax | Sí · escala 0,2→4 por principio |
| Se combina con | Resto de capas P y K01. Misma luz y punto de fuga. |

**Descripción.** Torii perfectamente frontal y simétrico, visto a la altura de los ojos y desde su eje, con placa sin texto. Necesita mucha resolución porque llega a ocupar varias pantallas.

**Prompt**
```
A single vermilion torii seen perfectly frontally and symmetrically from eye level on its central axis: black kasagi top beam with upturned ends, vermilion pillars and nuki tie beam, a small blank wooden plaque with no characters, dry-brush texture on the pillars, feet on stone. Centred, filling 90% of the frame.

Style: contemporary sumi-e ink-wash painting fused with Edo-period ukiyo-e woodblock composition (Hiroshige landscape framing). Sumi black ink in four to five diluted tones on cool grey-cream washi paper (#DCD6C6) with visible fibres; flat, even early-morning light, no cast shadows, no airbrushed gradients, only ink washes; vermilion (#D0321E) appears only where specified; matte gold leaf (#B58B3A) only where specified. Restrained, generous negative space, museum-quality hand-made imperfections: crisp dry-brush edges, soft wet blooms.

Isolated on a perfectly flat pure white #FFFFFF background, no ground shadow, no paper texture outside the subject (background will be removed).

Avoid: any text, letters, kanji, numbers, signatures, seals, watermarks, logos, frames or borders, people, anime characters, lens flares, oversaturated neon, generic sci-fi HUD graphics, plastic 3D-render look, vignette.
```

#### P06 · `p06-hojas-bambu-sprites.png`

| Campo | Valor |
|---|---|
| ID | P06 |
| Archivo | `assets/filosofia/p06-hojas-bambu-sprites.png` |
| Sección | III · Filosofía |
| Prioridad | P2 |
| Función visual | Sprites de hojas de bambú para el canvas de partículas. |
| Estilo | Bloque A · Tradicional |
| Relación de aspecto | 4:3 |
| Resolución | Generar: máxima nativa 4:3 · Entregar: 2048×1536 |
| Formato | PNG |
| Transparencia | Sí |
| Parallax | Partículas (canvas) |
| Se combina con | Canvas global. |

**Descripción.** Doce hojas de bambú sueltas en cuadrícula de 4×3, en tinta, con rotaciones distintas.

**Prompt**
```
Sprite sheet of 12 individual bamboo leaves arranged in an even 4 x 3 grid, each leaf separate with generous spacing, in different rotations and slight curls, painted with one or two sumi brush strokes in varied ink tones.

Style: contemporary sumi-e ink-wash painting fused with Edo-period ukiyo-e woodblock composition (Hiroshige landscape framing). Sumi black ink in four to five diluted tones on cool grey-cream washi paper (#DCD6C6) with visible fibres; flat, even early-morning light, no cast shadows, no airbrushed gradients, only ink washes; vermilion (#D0321E) appears only where specified; matte gold leaf (#B58B3A) only where specified. Restrained, generous negative space, museum-quality hand-made imperfections: crisp dry-brush edges, soft wet blooms.

Isolated on a perfectly flat pure white #FFFFFF background, no ground shadow, no paper texture outside the subject (background will be removed).

Avoid: any text, letters, kanji, numbers, signatures, seals, watermarks, logos, frames or borders, people, anime characters, lens flares, oversaturated neon, generic sci-fi HUD graphics, plastic 3D-render look, vignette.
```

#### P07 · `p07-rayos-luz.png`

| Campo | Valor |
|---|---|
| ID | P07 |
| Archivo | `assets/filosofia/p07-rayos-luz.png` |
| Sección | III · Filosofía |
| Prioridad | P2 |
| Función visual | Rayos de luz entre el bambú (komorebi). Movimiento ambiental muy sutil. |
| Estilo | Bloque A · Tradicional |
| Relación de aspecto | 16:9 |
| Resolución | Generar: máxima nativa 16:9 · Entregar: 3840×2160 |
| Formato | PNG |
| Transparencia | No (blend screen) |
| Parallax | Sí · capa 5, opacidad animada |
| Se combina con | Resto de capas P y K01. Misma luz y punto de fuga. |

**Descripción.** Haces de luz diagonales desde arriba a la izquierda, con motas de polvo, sobre negro.

**Prompt**
```
Only soft diagonal shafts of light (komorebi) falling from the top-left through an unseen canopy, pale and subtle, with a few floating dust specks; nothing else.

Style: contemporary sumi-e ink-wash painting fused with Edo-period ukiyo-e woodblock composition (Hiroshige landscape framing). Sumi black ink in four to five diluted tones on cool grey-cream washi paper (#DCD6C6) with visible fibres; flat, even early-morning light, no cast shadows, no airbrushed gradients, only ink washes; vermilion (#D0321E) appears only where specified; matte gold leaf (#B58B3A) only where specified. Restrained, generous negative space, museum-quality hand-made imperfections: crisp dry-brush edges, soft wet blooms.

On a perfectly flat pure black #000000 background; the element is light or luminous only (it will be composited with screen blending).

Avoid: any text, letters, kanji, numbers, signatures, seals, watermarks, logos, frames or borders, people, anime characters, lens flares, oversaturated neon, generic sci-fi HUD graphics, plastic 3D-render look, vignette.
```

---

### K · Guardianes

#### K01 · `k01-kitsune-piedra.png`

| Campo | Valor |
|---|---|
| ID | K01 |
| Archivo | `assets/guardianes/k01-kitsune-piedra.png` |
| Sección | III · Filosofía |
| Prioridad | P1 |
| Función visual | Guardián del bosque. Lleva una llave en la boca (iconografía Inari real) y simboliza la seguridad. |
| Estilo | Bloque A · Tradicional |
| Relación de aspecto | 3:4 |
| Resolución | Generar: máxima nativa 3:4 · Entregar: 2400×3200 |
| Formato | PNG |
| Transparencia | Sí |
| Parallax | Sí · capa lateral, velocidad 0,9 |
| Se combina con | P01–P04; gemela: K02. |

**Descripción.** Estatua de zorro kitsune de un santuario Inari, sentada sobre un plinto bajo, en vista de tres cuartos hacia la izquierda, con babero rojo, musgo y una llave en la boca.

**Prompt**
```
A stone kitsune guardian statue from an Inari shrine, seated upright on a low plinth, three-quarter view facing left, holding a key in its mouth, a vermilion cloth bib tied around its neck; weathered granite rendered with dry-brush ink texture, small patches of moss. Calm, watchful posture.

Style: contemporary sumi-e ink-wash painting fused with Edo-period ukiyo-e woodblock composition (Hiroshige landscape framing). Sumi black ink in four to five diluted tones on cool grey-cream washi paper (#DCD6C6) with visible fibres; flat, even early-morning light, no cast shadows, no airbrushed gradients, only ink washes; vermilion (#D0321E) appears only where specified; matte gold leaf (#B58B3A) only where specified. Restrained, generous negative space, museum-quality hand-made imperfections: crisp dry-brush edges, soft wet blooms.

Isolated on a perfectly flat pure white #FFFFFF background, no ground shadow, no paper texture outside the subject (background will be removed).

Avoid: any text, letters, kanji, numbers, signatures, seals, watermarks, logos, frames or borders, people, anime characters, lens flares, oversaturated neon, generic sci-fi HUD graphics, plastic 3D-render look, vignette.
```

#### K02 · `k02-kitsune-neon.png`

| Campo | Valor |
|---|---|
| ID | K02 |
| Archivo | `assets/guardianes/k02-kitsune-neon.png` |
| Sección | V · Proyectos y VI · Contacto |
| Prioridad | P1 |
| Función visual | El mismo guardián mil años después, como rótulo de neón. Rima visual con K01. |
| Estilo | Bloque B · Futuro |
| Relación de aspecto | 3:4 |
| Resolución | Generar: máxima nativa 3:4 · Entregar: 2400×3200 |
| Formato | PNG |
| Transparencia | No (blend screen) |
| Parallax | Sí · parpadeo ambiental |
| Se combina con | J01, C01; referencia: K01. |

**Descripción.** Misma silueta y misma pose que K01, dibujadas como tubo de neón bermellón de una sola línea. La llave, en cian. Generar con K01 como referencia de imagen.

**Prompt**
```
The same seated fox guardian silhouette and pose as the reference stone statue (three-quarter view facing left, key in its mouth), now drawn as a single continuous vermilion neon tube outline; only the key is outlined in a small cyan (#45F0E0) tube. Realistic glass tubes with mounting clips, soft halation, faint flicker variation along the tube.

Style: cinematic matte painting of Tokyo at night, near-photographic but built from flat, layered planes like an ukiyo-e print. Raw brutalist concrete, wet asphalt, glass. Palette dominated by sumi black (#0E0E10) and deep indigo (#1B2540); vermilion (#D0321E) is the main light colour; cyan (#45F0E0) and magenta (#FF3D81) only as small reflected glints, under 5% of the frame. Volumetric haze, gentle light halation, fine 35 mm film grain. Quiet and empty: no people, no vehicles. Restrained, never neon-saturated.

On a perfectly flat pure black #000000 background; the element is light or luminous only (it will be composited with screen blending).

Avoid: any text, letters, kanji, numbers, signatures, seals, watermarks, logos, frames or borders, people, anime characters, lens flares, oversaturated neon, generic sci-fi HUD graphics, plastic 3D-render look, vignette.
```

---

### T · Acto IV — Transición «Mil años después»

#### T01 · `t01-cielo-noche.png`

| Campo | Valor |
|---|---|
| ID | T01 |
| Archivo | `assets/transicion/t01-cielo-noche.png` |
| Sección | IV · Transición (continúa en V) |
| Prioridad | P0 |
| Función visual | Cielo nocturno, gemelo de H01. |
| Estilo | Bloque B · Futuro + cámara del valle |
| Relación de aspecto | 16:9 |
| Resolución | Generar: máxima nativa 16:9 · Entregar: 5040×2835 |
| Formato | PNG |
| Transparencia | No |
| Parallax | Sí · capa 1 |
| Se combina con | Resto de capas T. Referencia: REF02 y la capa H gemela. Gemela: H01. |

**Descripción.** Índigo profundo que pasa a sumi arriba, nubes bajas iluminadas desde abajo por la ciudad, con el resplandor concentrado a la derecha, donde irá el disco LED.

**Prompt**
```
Night sky only, same canvas and horizon as the dawn sky layer: deep indigo (#1B2540) shading to sumi black at the top, a low cloud ceiling lit from below by a vermilion city glow with faint cyan patches, concentrated near the horizon on the right where the LED disc will be (do NOT paint it); fine drizzle haze. No buildings, no moon, no stars. Extra headroom at the top.

Style: cinematic matte painting of Tokyo at night, near-photographic but built from flat, layered planes like an ukiyo-e print. Raw brutalist concrete, wet asphalt, glass. Palette dominated by sumi black (#0E0E10) and deep indigo (#1B2540); vermilion (#D0321E) is the main light colour; cyan (#45F0E0) and magenta (#FF3D81) only as small reflected glints, under 5% of the frame. Volumetric haze, gentle light halation, fine 35 mm film grain. Quiet and empty: no people, no vehicles. Restrained, never neon-saturated.

Fixed camera shared by every valley layer: panoramic 21:9 view across a river valley from a low hill about 15 m above the water, 35 mm equivalent, perfectly level horizon at 60% of image height from the top, no tilt, no fisheye. Fixed landmarks: river vanishing point at x 55%; sun centre at x 64% / y 46%; pagoda on the middle ridge at x 70%; torii centred at x 27% with its feet at 78% height; foreground branch entering from the top-right corner.

Avoid: any text, letters, kanji, numbers, signatures, seals, watermarks, logos, frames or borders, people, anime characters, lens flares, oversaturated neon, generic sci-fi HUD graphics, plastic 3D-render look, vignette.
```

#### T02 · `t02-disco-led.png`

| Campo | Valor |
|---|---|
| ID | T02 |
| Archivo | `assets/transicion/t02-disco-led.png` |
| Sección | IV · Transición |
| Prioridad | P0 |
| Función visual | El sol convertido en pantalla. Mismo tamaño y posición que H02. |
| Estilo | Bloque B · Futuro |
| Relación de aspecto | 1:1 |
| Resolución | Generar: 2048×2048 · Entregar: 2048×2048 |
| Formato | PNG |
| Transparencia | No (blend screen) |
| Parallax | Sí · capa 2 |
| Se combina con | Resto de capas T. Referencia: REF02 y la capa H gemela. Gemela: H02. |

**Descripción.** Panel LED circular visto de frente, con retícula fina de diodos bermellón, módulos con juntas oscuras y algunos píxeles más apagados.

**Prompt**
```
A large circular LED display panel seen perfectly frontally: a fine grid of glowing vermilion (#D0321E) LEDs, thin dark seams between square modules, a few pixels slightly dimmer for imperfection, soft halation around the rim. Perfect circle, centred, filling 80% of the frame.

Style: cinematic matte painting of Tokyo at night, near-photographic but built from flat, layered planes like an ukiyo-e print. Raw brutalist concrete, wet asphalt, glass. Palette dominated by sumi black (#0E0E10) and deep indigo (#1B2540); vermilion (#D0321E) is the main light colour; cyan (#45F0E0) and magenta (#FF3D81) only as small reflected glints, under 5% of the frame. Volumetric haze, gentle light halation, fine 35 mm film grain. Quiet and empty: no people, no vehicles. Restrained, never neon-saturated.

On a perfectly flat pure black #000000 background; the element is light or luminous only (it will be composited with screen blending).

Avoid: any text, letters, kanji, numbers, signatures, seals, watermarks, logos, frames or borders, people, anime characters, lens flares, oversaturated neon, generic sci-fi HUD graphics, plastic 3D-render look, vignette.
```

#### T03 · `t03-megaestructuras-lejanas.png`

| Campo | Valor |
|---|---|
| ID | T03 |
| Archivo | `assets/transicion/t03-megaestructuras-lejanas.png` |
| Sección | IV · Transición |
| Prioridad | P0 |
| Función visual | Megaestructuras lejanas, con el perfil exacto de H04. |
| Estilo | Bloque B · Futuro + cámara del valle |
| Relación de aspecto | 21:9 |
| Resolución | Generar: máxima nativa 21:9 · Entregar: 5040×2160 |
| Formato | PNG |
| Transparencia | Sí |
| Parallax | Sí · capa 4 |
| Se combina con | Resto de capas T. Referencia: REF02 y la capa H gemela. Gemela: H04. |

**Descripción.** Siluetas de torres y arcologías cuyo horizonte sigue la cresta de H04 (usar H04 como referencia de estructura), con miles de ventanas diminutas y balizas rojas.

**Prompt**
```
Only distant megastructure towers and arcologies whose combined skyline follows exactly the ridge line of the reference far mountain layer (peaks between 44% and 50% of image height): dark indigo masses with thousands of tiny window lights, small red aviation beacons, heavy atmospheric haze; the lower edge dissolves into haze at the horizon (60%).

Style: cinematic matte painting of Tokyo at night, near-photographic but built from flat, layered planes like an ukiyo-e print. Raw brutalist concrete, wet asphalt, glass. Palette dominated by sumi black (#0E0E10) and deep indigo (#1B2540); vermilion (#D0321E) is the main light colour; cyan (#45F0E0) and magenta (#FF3D81) only as small reflected glints, under 5% of the frame. Volumetric haze, gentle light halation, fine 35 mm film grain. Quiet and empty: no people, no vehicles. Restrained, never neon-saturated.

Fixed camera shared by every valley layer: panoramic 21:9 view across a river valley from a low hill about 15 m above the water, 35 mm equivalent, perfectly level horizon at 60% of image height from the top, no tilt, no fisheye. Fixed landmarks: river vanishing point at x 55%; sun centre at x 64% / y 46%; pagoda on the middle ridge at x 70%; torii centred at x 27% with its feet at 78% height; foreground branch entering from the top-right corner.

Full-width layer: every empty area around the described element is perfectly flat pure white #FFFFFF so it can be cut out; no glow spilling beyond the silhouette.

Avoid: any text, letters, kanji, numbers, signatures, seals, watermarks, logos, frames or borders, people, anime characters, lens flares, oversaturated neon, generic sci-fi HUD graphics, plastic 3D-render look, vignette.
```

#### T04 · `t04-ciudad-media.png`

| Campo | Valor |
|---|---|
| ID | T04 |
| Archivo | `assets/transicion/t04-ciudad-media.png` |
| Sección | IV · Transición |
| Prioridad | P0 |
| Función visual | Ciudad media, con el perfil de H05. La pagoda se convierte en una torre de telecomunicaciones. |
| Estilo | Bloque B · Futuro + cámara del valle |
| Relación de aspecto | 21:9 |
| Resolución | Generar: máxima nativa 21:9 · Entregar: 5040×2160 |
| Formato | PNG |
| Transparencia | Sí |
| Parallax | Sí · capa 5 |
| Se combina con | Resto de capas T. Referencia: REF02 y la capa H gemela. Gemela: H05. |

**Descripción.** Bloques brutalistas que siguen la cresta de H05. En x 70 % hay una torre esbelta con plataformas escalonadas que recuerdan a la pagoda; depósitos, antenas y algún rótulo en blanco iluminado.

**Prompt**
```
Only mid-distance brutalist city blocks whose skyline follows exactly the ridge contour of the reference middle mountain layer (between 50% and 58% of image height); at x 70% a slender telecommunications tower with five tiered platforms echoing a pagoda; rooftop water tanks, antennas, a few softly glowing blank signboards; lower edge fades into haze at about 70% height.

Style: cinematic matte painting of Tokyo at night, near-photographic but built from flat, layered planes like an ukiyo-e print. Raw brutalist concrete, wet asphalt, glass. Palette dominated by sumi black (#0E0E10) and deep indigo (#1B2540); vermilion (#D0321E) is the main light colour; cyan (#45F0E0) and magenta (#FF3D81) only as small reflected glints, under 5% of the frame. Volumetric haze, gentle light halation, fine 35 mm film grain. Quiet and empty: no people, no vehicles. Restrained, never neon-saturated.

Fixed camera shared by every valley layer: panoramic 21:9 view across a river valley from a low hill about 15 m above the water, 35 mm equivalent, perfectly level horizon at 60% of image height from the top, no tilt, no fisheye. Fixed landmarks: river vanishing point at x 55%; sun centre at x 64% / y 46%; pagoda on the middle ridge at x 70%; torii centred at x 27% with its feet at 78% height; foreground branch entering from the top-right corner.

Full-width layer: every empty area around the described element is perfectly flat pure white #FFFFFF so it can be cut out; no glow spilling beyond the silhouette.

Avoid: any text, letters, kanji, numbers, signatures, seals, watermarks, logos, frames or borders, people, anime characters, lens flares, oversaturated neon, generic sci-fi HUD graphics, plastic 3D-render look, vignette.
```

#### T05 · `t05-ciudad-cercana.png`

| Campo | Valor |
|---|---|
| ID | T05 |
| Archivo | `assets/transicion/t05-ciudad-cercana.png` |
| Sección | IV · Transición |
| Prioridad | P0 |
| Función visual | Primer término urbano, sobre el terreno de H06. El río se convierte en canal y autopista elevada. |
| Estilo | Bloque B · Futuro + cámara del valle |
| Relación de aspecto | 21:9 |
| Resolución | Generar: máxima nativa 21:9 · Entregar: 5040×2160 |
| Formato | PNG |
| Transparencia | Sí |
| Parallax | Sí · capa 6 |
| Se combina con | Resto de capas T. Referencia: REF02 y la capa H gemela. Gemela: H06. |

**Descripción.** Canal oscuro con reflejos que sigue la curva del río, muros de contención, autopista elevada, edificios bajos con azoteas mojadas y tendido eléctrico.

**Prompt**
```
Only the near city basin following the terrain of the reference near-valley layer: the river is now a dark canal along the same curve to a vanishing point at x 55%, reflecting vermilion light; concrete embankments; an elevated expressway tracing the old river bend; low buildings with wet rooftops; power lines. A flat concrete apron on the near-left around x 27% (a gate will be placed there later, do NOT paint it). Top of the layer ends around 62% height.

Style: cinematic matte painting of Tokyo at night, near-photographic but built from flat, layered planes like an ukiyo-e print. Raw brutalist concrete, wet asphalt, glass. Palette dominated by sumi black (#0E0E10) and deep indigo (#1B2540); vermilion (#D0321E) is the main light colour; cyan (#45F0E0) and magenta (#FF3D81) only as small reflected glints, under 5% of the frame. Volumetric haze, gentle light halation, fine 35 mm film grain. Quiet and empty: no people, no vehicles. Restrained, never neon-saturated.

Fixed camera shared by every valley layer: panoramic 21:9 view across a river valley from a low hill about 15 m above the water, 35 mm equivalent, perfectly level horizon at 60% of image height from the top, no tilt, no fisheye. Fixed landmarks: river vanishing point at x 55%; sun centre at x 64% / y 46%; pagoda on the middle ridge at x 70%; torii centred at x 27% with its feet at 78% height; foreground branch entering from the top-right corner.

Full-width layer: every empty area around the described element is perfectly flat pure white #FFFFFF so it can be cut out; no glow spilling beyond the silhouette.

Avoid: any text, letters, kanji, numbers, signatures, seals, watermarks, logos, frames or borders, people, anime characters, lens flares, oversaturated neon, generic sci-fi HUD graphics, plastic 3D-render look, vignette.
```

#### T06 · `t06-puerta-hormigon.png`

| Campo | Valor |
|---|---|
| ID | T06 |
| Archivo | `assets/transicion/t06-puerta-hormigon.png` |
| Sección | IV · Transición |
| Prioridad | P0 |
| Función visual | El torii convertido en arquitectura brutalista: el cortafuegos. Proporciones idénticas a H08. |
| Estilo | Bloque B · Futuro |
| Relación de aspecto | 3:4 |
| Resolución | Generar: máxima nativa 3:4 · Entregar: 1800×2400 |
| Formato | PNG |
| Transparencia | Sí |
| Parallax | Sí · capa 7 |
| Se combina con | Resto de capas T. Referencia: REF02 y la capa H gemela. Gemela: H08 (usar como referencia). |

**Descripción.** Puerta monumental de hormigón encofrado con tablas y la silueta exacta de un torii myōjin. Lleva una tira LED bermellón bajo la losa superior. El halo se añade por CSS, no en la imagen.

**Prompt**
```
A monumental gate in raw board-formed concrete with exactly the silhouette and proportions of the reference torii (width to height about 1 : 1.1): two cylindrical columns, a cantilevered top slab with upturned ends, a tie beam; a thin vermilion LED strip embedded along the underside of the top slab; rain-streaked concrete; feet standing in shallow water with a short reflection. No glow spilling outside the silhouette. Centred.

Style: cinematic matte painting of Tokyo at night, near-photographic but built from flat, layered planes like an ukiyo-e print. Raw brutalist concrete, wet asphalt, glass. Palette dominated by sumi black (#0E0E10) and deep indigo (#1B2540); vermilion (#D0321E) is the main light colour; cyan (#45F0E0) and magenta (#FF3D81) only as small reflected glints, under 5% of the frame. Volumetric haze, gentle light halation, fine 35 mm film grain. Quiet and empty: no people, no vehicles. Restrained, never neon-saturated.

Isolated on a perfectly flat pure white #FFFFFF background, no ground shadow, no paper texture outside the subject (background will be removed).

Avoid: any text, letters, kanji, numbers, signatures, seals, watermarks, logos, frames or borders, people, anime characters, lens flares, oversaturated neon, generic sci-fi HUD graphics, plastic 3D-render look, vignette.
```

#### T07 · `t07-cables-primer-plano.png`

| Campo | Valor |
|---|---|
| ID | T07 |
| Archivo | `assets/transicion/t07-cables-primer-plano.png` |
| Sección | IV · Transición (y V) |
| Prioridad | P0 |
| Función visual | Primer plano urbano que sustituye a la rama de cerezo con el mismo gesto diagonal. |
| Estilo | Bloque B · Futuro |
| Relación de aspecto | 3:2 |
| Resolución | Generar: máxima nativa 3:2 · Entregar: 3000×2000 |
| Formato | PNG |
| Transparencia | Sí |
| Parallax | Sí · capa 8 |
| Se combina con | Resto de capas T. Referencia: REF02 y la capa H gemela. Gemela: H09. |

**Descripción.** Maraña de cables eléctricos y de datos con un aislador y un pequeño rótulo vertical en blanco, entrando desde la esquina superior derecha.

**Prompt**
```
Tangled overhead power and data cables with a ceramic insulator and a small hanging blank vertical signboard, entering from the top-right corner and reaching diagonally toward the centre with the same gesture as a cherry branch; near-black silhouettes with thin vermilion and cyan rim highlights and hanging rain drops. Occupies the top-right two-thirds; the rest is empty.

Style: cinematic matte painting of Tokyo at night, near-photographic but built from flat, layered planes like an ukiyo-e print. Raw brutalist concrete, wet asphalt, glass. Palette dominated by sumi black (#0E0E10) and deep indigo (#1B2540); vermilion (#D0321E) is the main light colour; cyan (#45F0E0) and magenta (#FF3D81) only as small reflected glints, under 5% of the frame. Volumetric haze, gentle light halation, fine 35 mm film grain. Quiet and empty: no people, no vehicles. Restrained, never neon-saturated.

Isolated on a perfectly flat pure white #FFFFFF background, no ground shadow, no paper texture outside the subject (background will be removed).

Avoid: any text, letters, kanji, numbers, signatures, seals, watermarks, logos, frames or borders, people, anime characters, lens flares, oversaturated neon, generic sci-fi HUD graphics, plastic 3D-render look, vignette.
```

#### T08 · `t08-tinta-pixeles-sprites.png`

| Campo | Valor |
|---|---|
| ID | T08 |
| Archivo | `assets/transicion/t08-tinta-pixeles-sprites.png` |
| Sección | IV · Transición |
| Prioridad | P0 |
| Función visual | Sprites para el canvas: fragmentos de tinta que se descomponen en píxeles cuadrados. |
| Estilo | Bloque A · Tradicional |
| Relación de aspecto | 1:1 |
| Resolución | Generar: 2048×2048 · Entregar: 2048×2048 |
| Formato | PNG |
| Transparencia | Sí |
| Parallax | Partículas (canvas) |
| Se combina con | TX03, canvas global. |

**Descripción.** Cuadrícula de 4×4 con 16 fragmentos. Van de salpicaduras orgánicas (arriba a la izquierda) a fragmentos rotos en píxeles nítidos (abajo a la derecha).

**Prompt**
```
Sprite sheet of 16 separate black sumi ink fragments in an even 4 x 4 grid with generous spacing. Read left-to-right, top-to-bottom, they progress from organic ink splatters and drops (first row) to fragments whose edges break apart into crisp square pixels (last row, almost fully pixelated). Each fragment isolated and not touching any other.

Style: contemporary sumi-e ink-wash painting fused with Edo-period ukiyo-e woodblock composition (Hiroshige landscape framing). Sumi black ink in four to five diluted tones on cool grey-cream washi paper (#DCD6C6) with visible fibres; flat, even early-morning light, no cast shadows, no airbrushed gradients, only ink washes; vermilion (#D0321E) appears only where specified; matte gold leaf (#B58B3A) only where specified. Restrained, generous negative space, museum-quality hand-made imperfections: crisp dry-brush edges, soft wet blooms.

Isolated on a perfectly flat pure white #FFFFFF background, no ground shadow, no paper texture outside the subject (background will be removed).

Avoid: any text, letters, kanji, numbers, signatures, seals, watermarks, logos, frames or borders, people, anime characters, lens flares, oversaturated neon, generic sci-fi HUD graphics, plastic 3D-render look, vignette.
```

#### T09 · `t09-smog-neon.png`

| Campo | Valor |
|---|---|
| ID | T09 |
| Archivo | `assets/transicion/t09-smog-neon.png` |
| Sección | IV · Transición (y V) |
| Prioridad | P1 |
| Función visual | Niebla urbana, gemela de H07, iluminada desde abajo. |
| Estilo | Bloque B · Futuro + cámara del valle |
| Relación de aspecto | 21:9 |
| Resolución | Generar: máxima nativa 21:9 · Entregar: 5040×2160 |
| Formato | PNG |
| Transparencia | No (blend screen) |
| Parallax | Sí · dos instancias |
| Se combina con | Resto de capas T. Referencia: REF02 y la capa H gemela. Gemela: H07. |

**Descripción.** Bandas horizontales de smog y bruma de lluvia teñidas de bermellón tenue con manchas cian, sobre negro.

**Prompt**
```
Only horizontal bands of urban smog and rain haze at three heights (around 50%, 60% and 72% of image height), lit softly from below in vermilion with faint cyan patches, feathered edges; nothing else.

Style: cinematic matte painting of Tokyo at night, near-photographic but built from flat, layered planes like an ukiyo-e print. Raw brutalist concrete, wet asphalt, glass. Palette dominated by sumi black (#0E0E10) and deep indigo (#1B2540); vermilion (#D0321E) is the main light colour; cyan (#45F0E0) and magenta (#FF3D81) only as small reflected glints, under 5% of the frame. Volumetric haze, gentle light halation, fine 35 mm film grain. Quiet and empty: no people, no vehicles. Restrained, never neon-saturated.

Fixed camera shared by every valley layer: panoramic 21:9 view across a river valley from a low hill about 15 m above the water, 35 mm equivalent, perfectly level horizon at 60% of image height from the top, no tilt, no fisheye. Fixed landmarks: river vanishing point at x 55%; sun centre at x 64% / y 46%; pagoda on the middle ridge at x 70%; torii centred at x 27% with its feet at 78% height; foreground branch entering from the top-right corner.

On a perfectly flat pure black #000000 background; the element is light or luminous only (it will be composited with screen blending).

Avoid: any text, letters, kanji, numbers, signatures, seals, watermarks, logos, frames or borders, people, anime characters, lens flares, oversaturated neon, generic sci-fi HUD graphics, plastic 3D-render look, vignette.
```

---

### J · Acto V — Proyectos «El callejón»

#### J01 · `j01-callejon.png`

| Campo | Valor |
|---|---|
| ID | J01 |
| Archivo | `assets/proyectos/j01-callejon.png` |
| Sección | V · Proyectos |
| Prioridad | P0 |
| Función visual | Escenario del acto V. La cámara avanza por el callejón y los rótulos de proyecto aparecen a distintas profundidades. |
| Estilo | Bloque B · Futuro |
| Relación de aspecto | 16:9 |
| Resolución | Generar: máxima nativa 16:9 · Entregar: 3840×2160 |
| Formato | PNG |
| Transparencia | No |
| Parallax | Sí · capa 1, escala 1→1,5 |
| Se combina con | J01–J03, J10, J11, TX06, K02. |

**Descripción.** Yokochō nocturno en perspectiva central: fachadas de izakaya, linternas rojas, noren, rótulos verticales en blanco, suelo de piedra mojado, vapor y cables. El fondo brilla en bermellón.

**Prompt**
```
A narrow night yokocho alley in one-point perspective, camera at eye level in the middle of the alley, vanishing point at image centre: two-storey wooden-and-concrete izakaya fronts, red paper lanterns, noren curtains, blank vertical signboards glowing softly with no characters, wet stone paving mirroring the lights, wisps of steam, tangled overhead cables, light rain; the far end of the alley glows vermilion. Dark, quiet, empty.

Style: cinematic matte painting of Tokyo at night, near-photographic but built from flat, layered planes like an ukiyo-e print. Raw brutalist concrete, wet asphalt, glass. Palette dominated by sumi black (#0E0E10) and deep indigo (#1B2540); vermilion (#D0321E) is the main light colour; cyan (#45F0E0) and magenta (#FF3D81) only as small reflected glints, under 5% of the frame. Volumetric haze, gentle light halation, fine 35 mm film grain. Quiet and empty: no people, no vehicles. Restrained, never neon-saturated.

Avoid: any text, letters, kanji, numbers, signatures, seals, watermarks, logos, frames or borders, people, anime characters, lens flares, oversaturated neon, generic sci-fi HUD graphics, plastic 3D-render look, vignette.
```

#### J02 · `j02-callejon-marco.png`

| Campo | Valor |
|---|---|
| ID | J02 |
| Archivo | `assets/proyectos/j02-callejon-marco.png` |
| Sección | V · Proyectos |
| Prioridad | P0 |
| Función visual | Marco cercano del callejón. Crea profundidad y se abre al avanzar. |
| Estilo | Bloque B · Futuro |
| Relación de aspecto | 16:9 |
| Resolución | Generar: máxima nativa 16:9 · Entregar: 3840×2160 |
| Formato | PNG |
| Transparencia | Sí |
| Parallax | Sí · capa 6, velocidad 1,4 |
| Se combina con | J01–J03, J10, J11, TX06, K02. |

**Descripción.** Solo las fachadas más cercanas en el 20 % exterior de cada lado (aires acondicionados oxidados, bajantes, noren, voladizo de un balcón) y una franja de cables en el 12 % superior.

**Prompt**
```
Only the closest foreground framing of the same night alley: building fronts within the outer 20% on the far left and far right edges (rusted air-conditioning units, drainpipes, a hanging noren, the underside of a balcony) and a band of overhead cables across the top 12%. Dark with vermilion rim light. The centre is completely empty.

Style: cinematic matte painting of Tokyo at night, near-photographic but built from flat, layered planes like an ukiyo-e print. Raw brutalist concrete, wet asphalt, glass. Palette dominated by sumi black (#0E0E10) and deep indigo (#1B2540); vermilion (#D0321E) is the main light colour; cyan (#45F0E0) and magenta (#FF3D81) only as small reflected glints, under 5% of the frame. Volumetric haze, gentle light halation, fine 35 mm film grain. Quiet and empty: no people, no vehicles. Restrained, never neon-saturated.

Full-width layer: every empty area around the described element is perfectly flat pure white #FFFFFF so it can be cut out; no glow spilling beyond the silhouette.

Avoid: any text, letters, kanji, numbers, signatures, seals, watermarks, logos, frames or borders, people, anime characters, lens flares, oversaturated neon, generic sci-fi HUD graphics, plastic 3D-render look, vignette.
```

#### J03 · `j03-vapor.png`

| Campo | Valor |
|---|---|
| ID | J03 |
| Archivo | `assets/proyectos/j03-vapor.png` |
| Sección | V · Proyectos |
| Prioridad | P1 |
| Función visual | Vapor de los puestos. Movimiento ambiental entre los rótulos. |
| Estilo | Bloque B · Futuro |
| Relación de aspecto | 16:9 |
| Resolución | Generar: máxima nativa 16:9 · Entregar: 3840×2160 |
| Formato | PNG |
| Transparencia | No (blend screen) |
| Parallax | Sí · capas 2 y 4 |
| Se combina con | J01–J03, J10, J11, TX06, K02. |

**Descripción.** Columnas de vapor que suben y se deshacen, sobre negro.

**Prompt**
```
Only wisps and columns of rising steam drifting upward and dissolving, soft and translucent, faintly tinted warm from below; nothing else.

Style: cinematic matte painting of Tokyo at night, near-photographic but built from flat, layered planes like an ukiyo-e print. Raw brutalist concrete, wet asphalt, glass. Palette dominated by sumi black (#0E0E10) and deep indigo (#1B2540); vermilion (#D0321E) is the main light colour; cyan (#45F0E0) and magenta (#FF3D81) only as small reflected glints, under 5% of the frame. Volumetric haze, gentle light halation, fine 35 mm film grain. Quiet and empty: no people, no vehicles. Restrained, never neon-saturated.

On a perfectly flat pure black #000000 background; the element is light or luminous only (it will be composited with screen blending).

Avoid: any text, letters, kanji, numbers, signatures, seals, watermarks, logos, frames or borders, people, anime characters, lens flares, oversaturated neon, generic sci-fi HUD graphics, plastic 3D-render look, vignette.
```

#### J04 · `j04-ghostnet.png`

| Campo | Valor |
|---|---|
| ID | J04 |
| Archivo | `assets/proyectos/j04-ghostnet.png` |
| Sección | V · Proyectos · GhostNet |
| Prioridad | P0 |
| Función visual | Imagen de GhostNet, el proyecto principal: foro, portada y sistema operativo corporativo-futurista. |
| Estilo | Bloque B · Futuro |
| Relación de aspecto | 3:4 |
| Resolución | Generar: máxima nativa 3:4 · Entregar: 2400×3200 |
| Formato | PNG |
| Transparencia | No |
| Parallax | Sí · dentro del rótulo |
| Se combina con | Va dentro del marco J10. Si hay captura real del proyecto, la captura va encima. |

**Descripción.** Ilustración conceptual: un velo translúcido, a medio camino entre fantasma y tela, tejido como una malla de red. Flota en un atrio corporativo brutalista, con nodos bermellón y un monolito-terminal.

**Prompt**
```
Conceptual illustration: a tall translucent ghost-like veil made of fine glowing network mesh drifts through a dark brutalist corporate atrium; small vermilion nodes on the mesh connected by hairline threads; a single tall terminal monolith with a dim screen of abstract illegible light bars; corporate, secretive, futuristic. The lower third is darker and calmer.

Style: cinematic matte painting of Tokyo at night, near-photographic but built from flat, layered planes like an ukiyo-e print. Raw brutalist concrete, wet asphalt, glass. Palette dominated by sumi black (#0E0E10) and deep indigo (#1B2540); vermilion (#D0321E) is the main light colour; cyan (#45F0E0) and magenta (#FF3D81) only as small reflected glints, under 5% of the frame. Volumetric haze, gentle light halation, fine 35 mm film grain. Quiet and empty: no people, no vehicles. Restrained, never neon-saturated.

Avoid: any text, letters, kanji, numbers, signatures, seals, watermarks, logos, frames or borders, people, anime characters, lens flares, oversaturated neon, generic sci-fi HUD graphics, plastic 3D-render look, vignette.
```

#### J05 · `j05-tema-redes.png`

| Campo | Valor |
|---|---|
| ID | J05 |
| Archivo | `assets/proyectos/j05-tema-redes.png` |
| Sección | V · Proyectos · tema «Redes y protocolos» |
| Prioridad | P1 |
| Función visual | Fondo temático para el rótulo de un proyecto real de tipo «Redes y protocolos». No representa a ningún proyecto concreto: se asigna cuando me pases tu lista. |
| Estilo | Bloque B · Futuro |
| Relación de aspecto | 3:4 |
| Resolución | Generar: máxima nativa 3:4 · Entregar: 2400×3200 |
| Formato | PNG |
| Transparencia | No |
| Parallax | Sí · dentro del rótulo |
| Se combina con | Va dentro del marco J10. Si hay captura real del proyecto, la captura va encima. |

**Descripción.** Racks de fibra óptica en una sala de servidores oscura; un único latiguillo bermellón lleva la luz entre otros grises.

**Prompt**
```
Macro of a rack of fibre-optic patch cables in a dark server room: dozens of grey cables and one single vermilion strand carrying light; soft cyan status LED bokeh in the background. The lower third is darker and calmer.

Style: cinematic matte painting of Tokyo at night, near-photographic but built from flat, layered planes like an ukiyo-e print. Raw brutalist concrete, wet asphalt, glass. Palette dominated by sumi black (#0E0E10) and deep indigo (#1B2540); vermilion (#D0321E) is the main light colour; cyan (#45F0E0) and magenta (#FF3D81) only as small reflected glints, under 5% of the frame. Volumetric haze, gentle light halation, fine 35 mm film grain. Quiet and empty: no people, no vehicles. Restrained, never neon-saturated.

Avoid: any text, letters, kanji, numbers, signatures, seals, watermarks, logos, frames or borders, people, anime characters, lens flares, oversaturated neon, generic sci-fi HUD graphics, plastic 3D-render look, vignette.
```

#### J06 · `j06-tema-seguridad.png`

| Campo | Valor |
|---|---|
| ID | J06 |
| Archivo | `assets/proyectos/j06-tema-seguridad.png` |
| Sección | V · Proyectos · tema «Seguridad» |
| Prioridad | P1 |
| Función visual | Fondo temático para el rótulo de un proyecto real de tipo «Seguridad». No representa a ningún proyecto concreto: se asigna cuando me pases tu lista. |
| Estilo | Bloque B · Futuro |
| Relación de aspecto | 3:4 |
| Resolución | Generar: máxima nativa 3:4 · Entregar: 2400×3200 |
| Formato | PNG |
| Transparencia | No |
| Parallax | Sí · dentro del rótulo |
| Se combina con | Va dentro del marco J10. Si hay captura real del proyecto, la captura va encima. |

**Descripción.** Candado japonés tradicional de hierro (wa-jō) colgado de una cadena contra hormigón mojado, iluminado por un rótulo.

**Prompt**
```
A traditional Japanese cast-iron padlock (wa-jo) hanging on a short chain against a wet raw-concrete wall, lit from the side by a vermilion sign glow, rain droplets on the metal. The lower third is darker and calmer.

Style: cinematic matte painting of Tokyo at night, near-photographic but built from flat, layered planes like an ukiyo-e print. Raw brutalist concrete, wet asphalt, glass. Palette dominated by sumi black (#0E0E10) and deep indigo (#1B2540); vermilion (#D0321E) is the main light colour; cyan (#45F0E0) and magenta (#FF3D81) only as small reflected glints, under 5% of the frame. Volumetric haze, gentle light halation, fine 35 mm film grain. Quiet and empty: no people, no vehicles. Restrained, never neon-saturated.

Avoid: any text, letters, kanji, numbers, signatures, seals, watermarks, logos, frames or borders, people, anime characters, lens flares, oversaturated neon, generic sci-fi HUD graphics, plastic 3D-render look, vignette.
```

#### J07 · `j07-tema-sistemas.png`

| Campo | Valor |
|---|---|
| ID | J07 |
| Archivo | `assets/proyectos/j07-tema-sistemas.png` |
| Sección | V · Proyectos · tema «Sistemas y terminal» |
| Prioridad | P1 |
| Función visual | Fondo temático para el rótulo de un proyecto real de tipo «Sistemas y terminal». No representa a ningún proyecto concreto: se asigna cuando me pases tu lista. |
| Estilo | Bloque B · Futuro |
| Relación de aspecto | 3:4 |
| Resolución | Generar: máxima nativa 3:4 · Entregar: 2400×3200 |
| Formato | PNG |
| Transparencia | No |
| Parallax | Sí · dentro del rótulo |
| Se combina con | Va dentro del marco J10. Si hay captura real del proyecto, la captura va encima. |

**Descripción.** Terminal CRT solitario en una sala de hormigón; la pantalla muestra líneas de luz ilegibles y un cable rojo baja al suelo.

**Prompt**
```
A lone CRT-style terminal on a concrete ledge in a dark concrete room, its screen glowing with abstract illegible grey-green scanlines (no readable text), a vermilion cable running down to the floor. The lower third is darker and calmer.

Style: cinematic matte painting of Tokyo at night, near-photographic but built from flat, layered planes like an ukiyo-e print. Raw brutalist concrete, wet asphalt, glass. Palette dominated by sumi black (#0E0E10) and deep indigo (#1B2540); vermilion (#D0321E) is the main light colour; cyan (#45F0E0) and magenta (#FF3D81) only as small reflected glints, under 5% of the frame. Volumetric haze, gentle light halation, fine 35 mm film grain. Quiet and empty: no people, no vehicles. Restrained, never neon-saturated.

Avoid: any text, letters, kanji, numbers, signatures, seals, watermarks, logos, frames or borders, people, anime characters, lens flares, oversaturated neon, generic sci-fi HUD graphics, plastic 3D-render look, vignette.
```

#### J08 · `j08-tema-senal.png`

| Campo | Valor |
|---|---|
| ID | J08 |
| Archivo | `assets/proyectos/j08-tema-senal.png` |
| Sección | V · Proyectos · tema «Señal y comunicaciones» |
| Prioridad | P1 |
| Función visual | Fondo temático para el rótulo de un proyecto real de tipo «Señal y comunicaciones». No representa a ningún proyecto concreto: se asigna cuando me pases tu lista. |
| Estilo | Bloque B · Futuro |
| Relación de aspecto | 3:4 |
| Resolución | Generar: máxima nativa 3:4 · Entregar: 2400×3200 |
| Formato | PNG |
| Transparencia | No |
| Parallax | Sí · dentro del rótulo |
| Se combina con | Va dentro del marco J10. Si hay captura real del proyecto, la captura va encima. |

**Descripción.** Antenas y parábolas en una azotea de noche contra nubes índigo, con una baliza bermellón.

**Prompt**
```
A rooftop antenna array and satellite dishes at night against low indigo clouds, faint rain haze, one vermilion aviation beacon. The lower third is darker and calmer.

Style: cinematic matte painting of Tokyo at night, near-photographic but built from flat, layered planes like an ukiyo-e print. Raw brutalist concrete, wet asphalt, glass. Palette dominated by sumi black (#0E0E10) and deep indigo (#1B2540); vermilion (#D0321E) is the main light colour; cyan (#45F0E0) and magenta (#FF3D81) only as small reflected glints, under 5% of the frame. Volumetric haze, gentle light halation, fine 35 mm film grain. Quiet and empty: no people, no vehicles. Restrained, never neon-saturated.

Avoid: any text, letters, kanji, numbers, signatures, seals, watermarks, logos, frames or borders, people, anime characters, lens flares, oversaturated neon, generic sci-fi HUD graphics, plastic 3D-render look, vignette.
```

#### J09 · `j09-tema-escritura.png`

| Campo | Valor |
|---|---|
| ID | J09 |
| Archivo | `assets/proyectos/j09-tema-escritura.png` |
| Sección | V · Proyectos · tema «Escritura, blog e ideas» |
| Prioridad | P1 |
| Función visual | Fondo temático para el rótulo de un proyecto real de tipo «Escritura, blog e ideas». No representa a ningún proyecto concreto: se asigna cuando me pases tu lista. |
| Estilo | Bloque B · Futuro |
| Relación de aspecto | 3:4 |
| Resolución | Generar: máxima nativa 3:4 · Entregar: 2400×3200 |
| Formato | PNG |
| Transparencia | No |
| Parallax | Sí · dentro del rótulo |
| Se combina con | Va dentro del marco J10. Si hay captura real del proyecto, la captura va encima. |

**Descripción.** Pilas de papel washi y cuadernos bajo una lámpara en una sala oscura de hormigón, con un pincel junto a un portátil cerrado: los dos mundos en una mesa.

**Prompt**
```
Stacks of washi paper sheets and plain notebooks under a single warm desk lamp in a dark concrete room, a calligraphy brush resting next to a closed laptop. The lower third is darker and calmer.

Style: cinematic matte painting of Tokyo at night, near-photographic but built from flat, layered planes like an ukiyo-e print. Raw brutalist concrete, wet asphalt, glass. Palette dominated by sumi black (#0E0E10) and deep indigo (#1B2540); vermilion (#D0321E) is the main light colour; cyan (#45F0E0) and magenta (#FF3D81) only as small reflected glints, under 5% of the frame. Volumetric haze, gentle light halation, fine 35 mm film grain. Quiet and empty: no people, no vehicles. Restrained, never neon-saturated.

Avoid: any text, letters, kanji, numbers, signatures, seals, watermarks, logos, frames or borders, people, anime characters, lens flares, oversaturated neon, generic sci-fi HUD graphics, plastic 3D-render look, vignette.
```

#### J10 · `j10-marco-rotulo.png`

| Campo | Valor |
|---|---|
| ID | J10 |
| Archivo | `assets/proyectos/j10-marco-rotulo.png` |
| Sección | V · Proyectos |
| Prioridad | P0 |
| Función visual | Marco físico del rótulo luminoso. Dentro va la imagen del proyecto. Sustituye a las «tarjetas». |
| Estilo | Bloque B · Futuro |
| Relación de aspecto | 3:4 |
| Resolución | Generar: máxima nativa 3:4 · Entregar: 2400×3200 |
| Formato | PNG |
| Transparencia | Sí (exterior e interior) |
| Parallax | Sí · cada rótulo a su profundidad |
| Se combina con | J04–J09. |

**Descripción.** Caja de luz vertical vacía de metal oscuro cepillado, con tornillos, gotas y un cable que baja. El panel interior es un rectángulo negro plano que yo vacío.

**Prompt**
```
An empty vertical lightbox signboard frame seen frontally: dark brushed-metal casing about 4% of the width thick, visible bolts at the corners, rain droplets, a thin cable hanging from the bottom-left corner, a faint vermilion light leak along the inner edge. The inner panel is a perfectly flat pure black #000000 rectangle with no texture (it will be replaced). Centred.

Style: cinematic matte painting of Tokyo at night, near-photographic but built from flat, layered planes like an ukiyo-e print. Raw brutalist concrete, wet asphalt, glass. Palette dominated by sumi black (#0E0E10) and deep indigo (#1B2540); vermilion (#D0321E) is the main light colour; cyan (#45F0E0) and magenta (#FF3D81) only as small reflected glints, under 5% of the frame. Volumetric haze, gentle light halation, fine 35 mm film grain. Quiet and empty: no people, no vehicles. Restrained, never neon-saturated.

Isolated on a perfectly flat pure white #FFFFFF background, no ground shadow, no paper texture outside the subject (background will be removed).

Avoid: any text, letters, kanji, numbers, signatures, seals, watermarks, logos, frames or borders, people, anime characters, lens flares, oversaturated neon, generic sci-fi HUD graphics, plastic 3D-render look, vignette.
```

#### J11 · `j11-linternas-sprites.png`

| Campo | Valor |
|---|---|
| ID | J11 |
| Archivo | `assets/proyectos/j11-linternas-sprites.png` |
| Sección | V · Proyectos |
| Prioridad | P1 |
| Función visual | Linternas chōchin sueltas para colocar a distintas profundidades en el callejón y balancearlas. |
| Estilo | Bloque B · Futuro |
| Relación de aspecto | 3:1 |
| Resolución | Generar: máxima nativa 3:1 · Entregar: 3072×1024 |
| Formato | PNG |
| Transparencia | No (blend screen) |
| Parallax | Sí · capas 3 y 5 |
| Se combina con | J01, J02. |

**Descripción.** Tres linternas rojas de papel, sin caracteres, encendidas por dentro, de formas ligeramente distintas y sobre negro.

**Prompt**
```
Three separate red paper chochin lanterns in a row with generous spacing, each a slightly different shape (round, elongated, short), lit from within so the ribbed paper glows vermilion, plain with no characters, black wooden caps, a short hanging cord above each.

Style: cinematic matte painting of Tokyo at night, near-photographic but built from flat, layered planes like an ukiyo-e print. Raw brutalist concrete, wet asphalt, glass. Palette dominated by sumi black (#0E0E10) and deep indigo (#1B2540); vermilion (#D0321E) is the main light colour; cyan (#45F0E0) and magenta (#FF3D81) only as small reflected glints, under 5% of the frame. Volumetric haze, gentle light halation, fine 35 mm film grain. Quiet and empty: no people, no vehicles. Restrained, never neon-saturated.

On a perfectly flat pure black #000000 background; the element is light or luminous only (it will be composited with screen blending).

Avoid: any text, letters, kanji, numbers, signatures, seals, watermarks, logos, frames or borders, people, anime characters, lens flares, oversaturated neon, generic sci-fi HUD graphics, plastic 3D-render look, vignette.
```

---

### C · Acto VI — Contacto «La azotea»

#### C01 · `c01-azotea.png`

| Campo | Valor |
|---|---|
| ID | C01 |
| Archivo | `assets/contacto/c01-azotea.png` |
| Sección | VI · Contacto |
| Prioridad | P0 |
| Función visual | Cierre de la experiencia: azotea tras la lluvia, sobre la ciudad. El sol (H02) vuelve como disco bajo en el hueco del cielo. |
| Estilo | Bloque B · Futuro |
| Relación de aspecto | 16:9 |
| Resolución | Generar: máxima nativa 16:9 · Entregar: 3840×2160 |
| Formato | PNG |
| Transparencia | No |
| Parallax | Sí · capa 1 |
| Se combina con | C01–C04, H02 (sol), K02, TX06. |

**Descripción.** Azotea de hormigón de noche con la lluvia amainando. Horizonte urbano al 55 %, hueco despejado a la derecha del centro para el sol, depósitos de agua y un pequeño santuario Inari de azotea con un torii diminuto a la izquierda.

**Prompt**
```
The rooftop of a concrete building at night just after rain, camera low at eye level looking out over the city skyline to a horizon at 55% height; the clouds are breaking, leaving a clear calm patch of sky right of centre just above the skyline where a low sun will be placed (do NOT paint a sun); rooftop water tanks and pipes; on the left a tiny rooftop Inari shrine with a miniature vermilion torii; puddles mirroring the sky.

Style: cinematic matte painting of Tokyo at night, near-photographic but built from flat, layered planes like an ukiyo-e print. Raw brutalist concrete, wet asphalt, glass. Palette dominated by sumi black (#0E0E10) and deep indigo (#1B2540); vermilion (#D0321E) is the main light colour; cyan (#45F0E0) and magenta (#FF3D81) only as small reflected glints, under 5% of the frame. Volumetric haze, gentle light halation, fine 35 mm film grain. Quiet and empty: no people, no vehicles. Restrained, never neon-saturated.

Avoid: any text, letters, kanji, numbers, signatures, seals, watermarks, logos, frames or borders, people, anime characters, lens flares, oversaturated neon, generic sci-fi HUD graphics, plastic 3D-render look, vignette.
```

#### C02 · `c02-parapeto.png`

| Campo | Valor |
|---|---|
| ID | C02 |
| Archivo | `assets/contacto/c02-parapeto.png` |
| Sección | VI · Contacto |
| Prioridad | P1 |
| Función visual | Primer plano de la azotea, que da profundidad a la última escena. |
| Estilo | Bloque B · Futuro |
| Relación de aspecto | 16:9 |
| Resolución | Generar: máxima nativa 16:9 · Entregar: 3840×2160 |
| Formato | PNG |
| Transparencia | Sí |
| Parallax | Sí · capa 5, velocidad 1,3 |
| Se combina con | C01–C04, H02 (sol), K02, TX06. |

**Descripción.** Borde de la azotea en el 25 % inferior: parapeto de hormigón, barandilla baja, charcos con reflejo bermellón y gotas en la barandilla.

**Prompt**
```
Only the foreground edge of the rooftop across the bottom 25% of the canvas: a raw concrete parapet and a low metal railing, puddles reflecting vermilion light, rain drops beading on the rail. Everything above is empty.

Style: cinematic matte painting of Tokyo at night, near-photographic but built from flat, layered planes like an ukiyo-e print. Raw brutalist concrete, wet asphalt, glass. Palette dominated by sumi black (#0E0E10) and deep indigo (#1B2540); vermilion (#D0321E) is the main light colour; cyan (#45F0E0) and magenta (#FF3D81) only as small reflected glints, under 5% of the frame. Volumetric haze, gentle light halation, fine 35 mm film grain. Quiet and empty: no people, no vehicles. Restrained, never neon-saturated.

Full-width layer: every empty area around the described element is perfectly flat pure white #FFFFFF so it can be cut out; no glow spilling beyond the silhouette.

Avoid: any text, letters, kanji, numbers, signatures, seals, watermarks, logos, frames or borders, people, anime characters, lens flares, oversaturated neon, generic sci-fi HUD graphics, plastic 3D-render look, vignette.
```

#### C03 · `c03-puerto-red.png`

| Campo | Valor |
|---|---|
| ID | C03 |
| Archivo | `assets/contacto/c03-puerto-red.png` |
| Sección | VI · Contacto |
| Prioridad | P0 |
| Función visual | Fin del hilo rojo: el cable queda enchufado. Los medios de contacto aparecen junto al puerto. |
| Estilo | Bloque B · Futuro |
| Relación de aspecto | 1:1 |
| Resolución | Generar: máxima nativa 1:1 · Entregar: 1600×1600 |
| Formato | PNG |
| Transparencia | Sí |
| Parallax | No |
| Se combina con | Hilo rojo SVG, terminal HTML. |

**Descripción.** Macro frontal de una toma de red de metal cepillado empotrada en hormigón. Un cable ethernet bermellón baja vertical desde el centro superior y está conectado en el puerto, con LED bermellón encendido.

**Prompt**
```
Frontal macro of a single brushed-metal network wall jack plate set into a small square of raw concrete; a vermilion ethernet cable descends perfectly vertically from the top edge at the exact horizontal centre and is plugged into the port; a small vermilion link LED glows beside it; rain droplets on the metal. The plate is centred, the cable is the only element touching the top edge.

Style: cinematic matte painting of Tokyo at night, near-photographic but built from flat, layered planes like an ukiyo-e print. Raw brutalist concrete, wet asphalt, glass. Palette dominated by sumi black (#0E0E10) and deep indigo (#1B2540); vermilion (#D0321E) is the main light colour; cyan (#45F0E0) and magenta (#FF3D81) only as small reflected glints, under 5% of the frame. Volumetric haze, gentle light halation, fine 35 mm film grain. Quiet and empty: no people, no vehicles. Restrained, never neon-saturated.

Isolated on a perfectly flat pure white #FFFFFF background, no ground shadow, no paper texture outside the subject (background will be removed).

Avoid: any text, letters, kanji, numbers, signatures, seals, watermarks, logos, frames or borders, people, anime characters, lens flares, oversaturated neon, generic sci-fi HUD graphics, plastic 3D-render look, vignette.
```

#### C04 · `c04-gotas-cristal.png`

| Campo | Valor |
|---|---|
| ID | C04 |
| Archivo | `assets/contacto/c04-gotas-cristal.png` |
| Sección | VI · Contacto |
| Prioridad | P2 |
| Función visual | Gotas sobre cristal para el panel de la terminal de contacto: refuerzan que estamos detrás de un vidrio bajo la lluvia. |
| Estilo | Bloque D · Material |
| Relación de aspecto | 16:9 |
| Resolución | Generar: máxima nativa 16:9 · Entregar: 2560×1440 |
| Formato | PNG |
| Transparencia | No (blend screen) |
| Parallax | No |
| Se combina con | Terminal HTML, TX07. |

**Descripción.** Gotas y regueros sobre cristal, solo los brillos, sobre negro.

**Prompt**
```
Raindrops and a few short trickles on a pane of glass, only their specular highlights and refraction edges visible, varied sizes, denser toward the bottom; nothing else.

Style: high-resolution flat scan of a physical material, orthographic, perfectly even lighting, no vignette, no perspective, no objects.

On a perfectly flat pure black #000000 background; the element is light or luminous only (it will be composited with screen blending).

Avoid: any text, letters, kanji, numbers, signatures, seals, watermarks, logos, frames or borders, people, anime characters, lens flares, oversaturated neon, generic sci-fi HUD graphics, plastic 3D-render look, vignette.
```

---

### S · Redes sociales

#### S01 · `s01-og.png`

| Campo | Valor |
|---|---|
| ID | S01 |
| Archivo | `assets/social/s01-og.png` |
| Sección | Metadatos · Open Graph |
| Prioridad | P1 |
| Función visual | Imagen para compartir en redes. El wordmark «Blanch.cc» se superpone en el build, no se genera. |
| Estilo | Bloque A · Tradicional |
| Relación de aspecto | 1.91:1 |
| Resolución | Generar: máxima nativa ~1.91:1 · Entregar: 2400×1260 |
| Formato | PNG |
| Transparencia | No |
| Parallax | No |
| Se combina con | REF01, REF02 como referencias. |

**Descripción.** Toda la web en un fotograma: la mitad izquierda es el valle de tinta al amanecer y la mitad derecha, el mismo valle como ciudad nocturna. La frontera es tinta que se rompe en píxeles.

**Prompt**
```
One wide frame summarising two eras of the same valley: the left half is the dawn ink-wash valley with the vermilion sun and torii on washi paper; it seamlessly becomes, on the right half, the same valley at night as a rain-wet brutalist city with a vermilion LED disc, rendered as a cinematic matte painting in indigo and sumi black. The boundary is an ink-wash edge breaking into crisp square pixels. Large calm negative space in the upper-left.

Style: contemporary sumi-e ink-wash painting fused with Edo-period ukiyo-e woodblock composition (Hiroshige landscape framing). Sumi black ink in four to five diluted tones on cool grey-cream washi paper (#DCD6C6) with visible fibres; flat, even early-morning light, no cast shadows, no airbrushed gradients, only ink washes; vermilion (#D0321E) appears only where specified; matte gold leaf (#B58B3A) only where specified. Restrained, generous negative space, museum-quality hand-made imperfections: crisp dry-brush edges, soft wet blooms.

Avoid: any text, letters, kanji, numbers, signatures, seals, watermarks, logos, frames or borders, people, anime characters, lens flares, oversaturated neon, generic sci-fi HUD graphics, plastic 3D-render look, vignette.
```

---

## 5. Lo que NO se genera (se construye en código)

| Elemento | Cómo se hace |
|---|---|
| Wordmark «Blanch.cc», frases, kanji, nombres de proyecto | HTML + Shippori Mincho B1 / DotGothic16 |
| Logomarca (sol + hilo) y favicon | SVG; textura TX08 como máscara |
| Hilo rojo completo | SVG con trazo animado según el scroll; enlaza con TX04, I05, T06 y C03 |
| Paso del amanecer al crepúsculo en el acto IV | Gradación CSS (filtros y capas de color) sobre las capas H |
| Halo y parpadeo de neón y LED | CSS (`filter`, `opacity`) |
| Partículas de lluvia cercana y píxeles flotantes | Canvas, a partir de TX06 y T08 |
| Terminal de contacto | HTML/CSS sobre TX07 + C04 |
| Wordmark sobre la imagen OG | Composición en el script de build sobre S01 |

## 6. Entrega

Entrega una carpeta `assets/` con esta estructura (los fotogramas `_ref` también, porque me sirven para comprobar la alineación):
```
assets/
├─ _ref/
│  ├─ ref01-valle-amanecer.png
│  ├─ ref02-valle-ciudad.png
├─ global/
│  ├─ tx01-washi.png
│  ├─ tx02-grano.png
│  ├─ tx03-mascara-tinta-vertical.png
│  ├─ tx04-pincelada.png
│  ├─ tx05-borde-rasgado.png
│  ├─ tx06-lluvia.png
│  ├─ tx07-washi-oscuro.png
│  ├─ tx08-hanko.png
├─ hero/
│  ├─ h01-cielo.png
│  ├─ h02-sol.png
│  ├─ h03-nubes-oro.png
│  ├─ h04-cordillera-lejana.png
│  ├─ h05-cordillera-media.png
│  ├─ h06-valle-cercano.png
│  ├─ h07-niebla.png
│  ├─ h08-torii.png
│  ├─ h09-rama-cerezo.png
│  ├─ h10-petalos-sprites.png
├─ intro/
│  ├─ i01-estancia-shoji.png
│  ├─ i02-sombras-shoji.png
│  ├─ i03-suzuri-pincel.png
│  ├─ i04-mesa-monitor.png
│  ├─ i05-cable-tatami.png
├─ filosofia/
│  ├─ p01-senda-torii.png
│  ├─ p02-bambu-medio.png
│  ├─ p03-bambu-cercano.png
│  ├─ p04-niebla-bosque.png
│  ├─ p05-torii-frontal.png
│  ├─ p06-hojas-bambu-sprites.png
│  ├─ p07-rayos-luz.png
├─ guardianes/
│  ├─ k01-kitsune-piedra.png
│  ├─ k02-kitsune-neon.png
├─ transicion/
│  ├─ t01-cielo-noche.png
│  ├─ t02-disco-led.png
│  ├─ t03-megaestructuras-lejanas.png
│  ├─ t04-ciudad-media.png
│  ├─ t05-ciudad-cercana.png
│  ├─ t06-puerta-hormigon.png
│  ├─ t07-cables-primer-plano.png
│  ├─ t08-tinta-pixeles-sprites.png
│  ├─ t09-smog-neon.png
├─ proyectos/
│  ├─ j01-callejon.png
│  ├─ j02-callejon-marco.png
│  ├─ j03-vapor.png
│  ├─ j04-ghostnet.png
│  ├─ j05-tema-redes.png
│  ├─ j06-tema-seguridad.png
│  ├─ j07-tema-sistemas.png
│  ├─ j08-tema-senal.png
│  ├─ j09-tema-escritura.png
│  ├─ j10-marco-rotulo.png
│  ├─ j11-linternas-sprites.png
├─ contacto/
│  ├─ c01-azotea.png
│  ├─ c02-parapeto.png
│  ├─ c03-puerto-red.png
│  ├─ c04-gotas-cristal.png
├─ social/
│  ├─ s01-og.png
```

Si un recurso falta o no te convence, entrégame el resto igualmente: lo marco en la Fase 5 y uso un placeholder hasta que llegue.

**Junto con las imágenes, necesito el contenido real** (ver §1 de la dirección creativa): la lista de proyectos con enlaces y capturas, los medios de contacto, los textos de presentación y filosofía (o permiso para redactar un borrador), si habrá foto tuya, si el blog entra en esta web y el idioma o idiomas del sitio.
