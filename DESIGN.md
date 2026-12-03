# DESIGN.md — Sistema de Diseño Minimalista Negro y Dorado

## Dirección Estética
Diseño editorial minimalista de precisión en negro obsidiana puro (`#060607`) y dorado metálico sobrio (`#D4AF37`), con amplio aire vertical, divisores finos horizontales, tipografía de alto contraste y cero ornamentos innecesarios ni fondos 3D pesados.

## Tipografía
- **Display (Titulares):** `Bricolage Grotesque`, sans-serif
- **Cuerpo e Interfaz:** `DM Sans`, sans-serif
- **Telemetría, Tickets y Código:** `JetBrains Mono`, monospace

### Escala Tipográfica
- `12px` — Etiquetas técnicas, código de monitor serie, metadatos mono
- `14px` — Navegación, pies de foto, etiquetas de formulario
- `16px` — Texto de cuerpo estándar y controles (`line-height: 1.6`)
- `18px` — Entradillas y subtítulos técnicos
- `22px` — Títulos de subsección y métricas (`h3`)
- `30px` — Encabezados de sección en móvil (`h2`)
- `44px` — Encabezados de sección en escritorio (`h2`) y titular principal en móvil (`h1`)
- `60px` — Titular principal en escritorio (`h1`)

## Paleta de Color (Negro y Dorado)
- **Fondo base:** `#060607`
- **Superficie primaria:** `#0D0D0F`
- **Superficie elevada:** `#141417`
- **Superficie hover:** `#1C1C21`
- **Borde estructural sutil:** `#222227`
- **Borde enfatizado bronce:** `#3A3426`
- **Texto primario (marfil):** `#F4F1EA`
- **Texto secundario (piedra cálida):** `#A6A095`
- **Dorado principal:** `#D4AF37` (texto encima: `#060607`)
- **Dorado claro / hover:** `#E8C96A`
- **Dorado discreto:** `#8C7328`
- **Estado operativo (estático):** `#52B788`
- **Estado resuelto (fondo / texto):** `#163024` / `#8FE3B6`

## Radios y Ritmo Espacial
- **Radios:** `0px`, `4px`, `8px`, `12px`, `9999px`
- **Espaciado:** Secciones directamente sobre `#060607` separadas por divisores `1px solid #222227` y respiro amplio (`88px` en escritorio, `56px` en móvil), manteniendo contenedores planos sin tarjetas anidadas.
- **Movimiento:** Línea superior de progreso dorada animada con GSAP ScrollTrigger (`scaleX`) y transiciones exponenciales suaves (`cubic-bezier(0.22, 1, 0.36, 1)`), sin rebotes ni puntos parpadeantes.
