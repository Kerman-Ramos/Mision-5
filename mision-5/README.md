# Booble — Landing Page Oficial (Misión 5 «Pixel Perfect»)

Landing page comercial de **Booble**, el buscador web y explorador de conocimiento ultrarrápido conectado a Wikipedia desarrollado en la Misión 3. Maquetada íntegramente con **React 19 + Vite** y **Tailwind CSS v4 (CSS-first)** sin CSS paralelo, sin peticiones externas de fuentes y sin valores arbitrarios.

## Características del producto presentadas

1. **Caché instantánea en `localStorage`:** búsquedas repetidas servidas en `0 ms` sin consumir red.
2. **Barra inteligente híbrida:** distingue automáticamente URLs directas seguras de consultas de conocimiento.
3. **Historial integrado:** controles de navegación (`←`, `→`, `↺` refrescar caché y `Home`).
4. **Lectura limpia de Wikipedia:** extractos sin anuncios ni rastreadores.

## Estructura del proyecto

```text
booble-landing/
├── README.md
├── index.html
├── package.json
├── vite.config.js
├── public/
│   └── Pestaña.png
└── src/
    ├── assets/
    │   ├── Casa_Icono.png
    │   └── Logo.png
    ├── components/
    │   ├── ui/
    │   │   ├── Badge.jsx
    │   │   ├── Boton.jsx
    │   │   └── Card.jsx
    │   ├── Caracteristicas.jsx
    │   ├── Footer.jsx
    │   ├── Hero.jsx
    │   ├── MetricasYPlanes.jsx
    │   └── Navbar.jsx
    ├── data/
    │   └── contenidoBooble.js
    ├── utils/
    │   └── cn.js
    ├── App.jsx
    ├── index.css
    └── main.jsx
```

## Instalación y uso

```bash
npm install
npm run dev
```

Para compilar a producción:

```bash
npm run build
```

## Decisiones de diseño y arquitectura

- **Tailwind CSS v4 CSS-first:** toda la configuración vive en `src/index.css` mediante `@import "tailwindcss";`, `@custom-variant dark (&:where(.dark, .dark *));` y `@theme`. No existe `tailwind.config.js` ni directivas heredadas de v3.
- **Sistema de diseño coherente y accesible (WCAG AA):** tokens extraídos de `Logo.png` (Cobalto `#1d4ed8` sobre papel en claro; Cian `#22d3ee` sobre pizarra `#090d16` en oscuro) y pilas tipográficas nativas del sistema sin peticiones externas. Los botones primarios en oscuro usan `dark:bg-cian dark:text-pizarra` (`11.0:1`) para mantener contraste AAA.
- **Flexbox vs. Grid:** Flexbox en layouts 1D (navbar sticky, CTAs del Hero, barra de controles de historial) y Grid en estructuras 2D (Hero asimétrico, rejilla de características `1→2→3`, métricas con `tabular-nums`, planes con tarjeta destacada `lg:scale-105` y footer multicolumna).
- **Reutilización segura:** primitivas `<Boton>`, `<Card>` y `<Badge>` combinadas con `cn()` (`clsx` + `extendTailwindMerge` registrando `rounded-card` y `rounded-pill`).
- **Bonus de animación accesible:** `@keyframes entrada-suave` registrado en `@theme` como `--animate-entrada-suave` y aplicado con `motion-safe:` + `motion-reduce:animate-none`.
- **Cero deuda técnica:** sin valores arbitrarios `[...]`, sin `style=` en línea y sin concatenación dinámica de nombres de clase.

## Uso de IA

### Qué pediste

Solicité la arquitectura completa y el código de la landing page comercial de mi buscador **Booble** para la Misión 5 («Pixel Perfect») en React + Vite + Tailwind CSS v4 (JavaScript), exigiendo: configuración estrictamente CSS-first en `@theme` con mi paleta exacta Cobalto/Cian, cero librerías externas no vistas en clase, cero valores arbitrarios `[...]` ni estilos en línea, integración de mis activos (`Logo.png`, `Casa_Icono.png`, `Pestaña.png`), modo oscuro persistente con contraste WCAG AA y el bonus de `@keyframes` en `@theme`.

### Qué cambiaste

- Eliminé los enlaces externos de Google Fonts en `index.html` y redefiní `--font-display` y `--font-sans` en `@theme` usando únicamente pilas de fuentes nativas del sistema para evitar peticiones externas.
- Corregí el desplazamiento de los enlaces internos bajo la navbar `sticky` añadiendo `scroll-mt-24` en las secciones y apuntando el botón «Probar Booble» a `#hero` para volver al inicio exacto de la página.
- Al probar anchos intermedios (`640px`), detecté que los badges de la sección de métricas se salían de las tarjetas en 3 columnas estrechas; lo corregí cambiando el salto a `md:grid-cols-3`, reorganizando la jerarquía interna con `flex-wrap` y añadiendo `flex-wrap` defensivo en las cabeceras de tarjetas y botones del Hero.
- Audité visualmente `360px`, `768px` y `1280px`, comprobé con DevTools el contraste en claro y oscuro (incluido `invert dark:invert-0` en `Casa_Icono.png`) y recorrí toda la página con `Tab` para verificar el anillo `focus-visible:ring-3` y la altura táctil de los controles.

### Qué entiendes

- **Mobile-first:** las clases sin prefijo aplican desde `0px`; prefijos como `md:` (`768px`) y `lg:` (`1024px`) abren tramos acumulativos «a partir de» donde el último en abrir manda sobre la misma propiedad.
- **Por qué `@theme` frente a `[...]`:** los tokens declarados una vez en `@theme` generan utilidades y variables CSS
