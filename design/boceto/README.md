# Boceto · Blanch.cc «El mismo lugar, mil años después»

Prototipo navegable de la nueva dirección creativa. Es HTML, CSS y JavaScript nativos, sin dependencias. Sirve para validar la narrativa, el scroll y el movimiento antes de tener los recursos gráficos definitivos.

## Verlo en local
```bash
cd design/boceto
python3 -m http.server 8765    # o: npx serve .
# abrir http://localhost:8765
```
Hay que servirlo por HTTP: abriendo `index.html` directamente no cargan las máscaras.

## Qué hay
| Ruta | Contenido |
|---|---|
| `index.html` | Las 6 escenas + footer, con el contenido real del repo (proyectos, servicios, contacto). |
| `css/boceto.css` | Tokens, escenas con `position: sticky`, capas, movimiento reducido. |
| `js/boceto.js` | Motor único de scroll (`--p` por escena), hilo rojo, partículas, paneo móvil. |
| `assets/` | Recursos definitivos procesados (pack 1) y placeholders para lo que falta, con los nombres de `BLANCH_ASSET_GENERATION.md`. |
| `tools/process-assets.py` | Fase 5: procesa el pack del generador (quita fondos, máscaras, atlas de sprites, WebP). `python3 tools/process-assets.py RUTA_DEL_PACK` |
| `tools/placeholders.py` | Genera placeholders para recursos que aún no han llegado. |

## Cómo se sustituyen los placeholders
Cada archivo de `assets/` corresponde a un ID del inventario (`hero/h04-cordillera-lejana.webp` = H04). En la Fase 5 se convierten los PNG definitivos a WebP/AVIF con el mismo nombre y el boceto pasa a mostrarlos sin tocar código.

## Pendiente (no se inventa)
- Texto de presentación y de filosofía. La senda muestra por ahora los 4 servicios de `src/data/services.json`.
- Enlaces de Bastet, Blau360 y BitZeta. GhostNet enlaza a su artículo del blog.
- Fuentes: en el boceto se cargan desde Google Fonts; en la versión final irán autoalojadas.

## Integración prevista
El sitio actual es Next.js + OpenNext en Cloudflare Workers, con blog, RSS y base de datos. Lo razonable es conservar esa base para el blog y portar esta home como una ruta que use el mismo motor de scroll en JS nativo, sin Framer Motion en estas escenas. Se decide en la Fase 6.
