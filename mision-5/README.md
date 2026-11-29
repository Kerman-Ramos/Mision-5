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

Utilicé la IA como apoyo puntual durante el desarrollo para:

- Verificar la sintaxis correcta de Tailwind CSS v4 en `src/index.css` (`@custom-variant dark`, registro de `@keyframes` dentro de `@theme` y extensión de `tailwind-merge` con `extendTailwindMerge` para los radios propios `rounded-card` y `rounded-pill`).
- Consultar la causa de dos problemas concretos de maquetación: el solapamiento de la navbar `sticky` al navegar con anclas internas (`#hero`, `#caracteristicas`, `#metricas`, `#planes`) y el desbordamiento horizontal de los badges en las tarjetas de métricas en anchos intermedios (`640px`).
- Revisar el contraste WCAG AA de la paleta Cobalto/Cian en modo oscuro y comprobar que no quedara deuda técnica (valores arbitrarios `[...]` o clases en conflicto).

### Qué cambiaste

- Descarté la carga externa de Google Fonts sugerida inicialmente y dejé únicamente pilas de fuentes nativas del sistema en `@theme` para evitar peticiones externas y ceñirme al temario.
- Ajusté los enlaces de la navbar (`#hero`) y añadí `scroll-mt-24` en las secciones para que el scroll se detenga limpio debajo de la cabecera fija.
- Cambié el salto del grid de métricas de `sm:grid-cols-3` a `md:grid-cols-3` y añadí `flex-wrap` en las cabeceras de tarjetas y botones del Hero tras comprobar en DevTools que en `640px` los badges se salían del borde.
- Ajusté manualmente los textos, los datos reales de Booble (Misión 3), la integración de los activos propios (`Logo.png`, `Casa_Icono.png`, `Pestaña.png`) y la accesibilidad por teclado (`focus-visible:ring-3`, `size-11`, `aria-label`).

### Qué entiendes

- **Mobile-first:** las clases sin prefijo aplican desde `0px`; prefijos como `md:` (`768px`) y `lg:` (`1024px`) abren tramos acumulativos «a partir de» donde el último en abrir manda sobre la misma propiedad.
- **Por qué `@theme` frente a `[...]`:** los tokens declarados una vez en `@theme` generan utilidades y variables CSS nativas en `:root`, garantizando consistencia y cambios centralizados imposibles con valores arbitrarios repetidos.
- **Flex vs. Grid:** uso `flex` cuando distribuyo elementos en un solo eje (navbar, toolbar de historial) y `grid` cuando el contenedor impone una estructura bidimensional de columnas y filas alineadas.
- **Reutilización y `cn()`:** en React encapsulo patrones repetidos en componentes en lugar de abusar de `@apply`, y uso `tailwind-merge` extendido con mis tokens para que sobrescribir `className` por props no deje utilidades en conflicto.
- **Accesibilidad real:** el modo oscuro se audita aparte porque cambia ambos términos del ratio de contraste; además, los iconos sin texto llevan `aria-label`, los botones táctiles miden al menos `44×44 px` (`size-11`), el foco usa `focus-visible:` y las animaciones respetan `prefers-reduced-motion`.
