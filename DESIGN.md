# DESIGN.md — Sistema de Diseño Mineral Industrial (Ártico + Tungsteno)

## Dirección Estética
Arquitectura mineral oscura inspirada en entornos WebGL de alta precisión: geometría facetada sobria en obsidiana y pizarra fría iluminada internamente por tungsteno cálido en el canvas 3D, acompañada de paneles HTML nítidos de alto contraste sin halos difuminados ni gradientes artificiales.

## Tipografía
- **Display (Titulares):** `Bricolage Grotesque`, sans-serif
- **Cuerpo e Interfaz:** `DM Sans`, sans-serif
- **Telemetría, Tickets y Código:** `JetBrains Mono`, monospace

### Escala Tipográfica
- `12px` — Etiquetas de telemetría, badges técnicos, código de monitor serie
- `14px` — Navegación, metadatos secundarios, etiquetas de formulario
- `16px` — Texto de cuerpo estándar y controles de formulario (`line-height: 1.6`)
- `18px` — Entradillas y subtítulos técnicos
- `22px` — Títulos de subsección y tarjetas (`h3`)
- `30px` — Encabezados de sección en móvil / subtítulos destacados (`h2`)
- `44px` — Encabezados de sección en escritorio (`h2`) y titular principal en móvil (`h1`)
- `60px` — Titular principal en escritorio (`h1`)

## Paleta de Color
- **Fondo base:** `#0B0D10`
- **Panel primario:** `#12161D` (translúcido sobre WebGL: `rgba(18, 22, 29, 0.88)`)
- **Panel elevado / interactivo:** `#1A202B`
- **Superficie hover:** `#232B38`
- **Borde estructural:** `#2A3241`
- **Borde enfatizado:** `#3B4659`
- **Texto primario:** `#EDF1F5`
- **Texto secundario:** `#A5B0BF`
- **Acento primario (Tungsteno Ámbar):** `#E59A3C` (texto encima: `#0B0D10`)
- **Acento hover / resaltado:** `#F2B661`
- **Estado operativo (estático):** `#52B788`
- **Alerta / Incidencia:** `#D96B52`

## Radios y Ritmo Espacial
- **Radios:** `0px`, `4px`, `8px`, `12px`, `16px`, `9999px`
- **Espaciado:** Bloques amplios entre estaciones (`120px` en escritorio, `72px` en móvil), `16px–24px` de relleno en paneles y separación clara entre secciones para permitir apreciar el viaje 3D.
- **Movimiento:** Curvas exponenciales de desaceleración suave (`cubic-bezier(0.22, 1, 0.36, 1)`), nunca rebotes elásticos ni puntos parpadeantes decorativos.
