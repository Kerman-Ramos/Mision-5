# Booble — Landing Page Oficial (Misión 5 «Pixel Perfect»)

Landing page comercial de **Booble**, el buscador web y explorador de conocimiento ultrarrápido conectado a Wikipedia desarrollado en la Misión 3. Maquetada íntegramente con **React 19 + Vite** y **Tailwind CSS v4 (CSS-first)** sin CSS paralelo ni valores arbitrarios.

## Características del producto presentadas

1. **Caché instantánea en `localStorage`:** búsquedas repetidas servidas en `0 ms` sin consumir red.
2. **Barra inteligente híbrida:** distingue automáticamente URLs directas seguras de consultas de conocimiento.
3. **Historial integrado:** controles de navegación (`←`, `→`, `↺` refrescar caché y `Home`).
4. **Lectura limpia de Wikipedia:** extractos sin anuncios ni rastreadores.

## Estructura del proyecto

```text
booble-landing/
├── .prettierrc
├── index.html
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

Para compilar a producción y formatear el orden de clases con Prettier (configurado con tabs de tamaño 4):

```bash
npm run build
npx prettier --write .
```

## Decisiones de diseño y arquitectura

- **Tailwind CSS v4 CSS-first:** toda la configuración vive en `src/index.css` mediante `@import "tailwindcss";`, `@custom-variant dark (&:where(.dark, .dark *));` y `@theme`. No existe `tailwind.config.js` ni directivas heredadas de v3.
- **Sistema de diseño coherente y accesible (WCAG AA):** tokens extraídos de `Logo.png` (Cobalto `#1d4ed8` sobre papel en claro; Cian `#22d3ee` sobre pizarra `#090d16` en oscuro). Los botones primarios en oscuro usan `dark:bg-cian dark:text-pizarra` (`11.0:1`) para mantener contraste AAA.
- **Flexbox vs. Grid:** Flexbox en layouts 1D (navbar sticky, CTAs del Hero, barra de controles de historial) y Grid en estructuras 2D (Hero asimétrico, rejilla de características `1→2→3`, métricas con `tabular-nums`, planes con tarjeta destacada `lg:scale-105` y footer multicolumna).
- **Reutilización segura:** primitivas `<Boton>`, `<Card>` y `<Badge>` combinadas con `cn()` (`clsx` + `extendTailwindMerge` registrando `rounded-card` y `rounded-pill`).
- **Bonus de animación accesible:** `@keyframes entrada-suave` registrado en `@theme` como `--animate-entrada-suave` y aplicado con `motion-safe:` + `motion-reduce:animate-none`.
- **Cero deuda técnica:** sin valores arbitrarios `[...]`, sin `style=` en línea y sin concatenación dinámica de nombres de clase.

## Uso de IA

### Qué pediste
Solicité la arquitectura completa y el código de la landing page comercial de mi buscador **Booble** para la Misión 5 («Pixel Perfect») en React + Vite + Tailwind CSS v4 (JavaScript), exigiendo: configuración estrictamente CSS-first en `@theme` con mi paleta exacta Cobalto/Cian, cero librerías externas no vistas en clase, cero valores arbitrarios `[...]` ni estilos en línea, integración de mis activos (`Logo.png`, `Casa_Icono.png`, `Pestaña.png`), modo oscuro persistente con contraste WCAG AA y el bonus de `@keyframes` en `@theme`.

### Qué cambiaste
- Verifiqué visualmente la página en `360px`, `768px` y `1280px` comprobando que no hay scroll horizontal en la barra simulada del Hero ni en el escalado `lg:scale-105` del plan recomendado.
- Audité con las DevTools el contraste en modo claro y modo oscuro, comprobando el comportamiento del icono `Casa_Icono.png` (`invert dark:invert-0`) y el texto `dark:text-pizarra` sobre `dark:bg-cian`.
- Recorrí toda la landing exclusivamente con la tecla `Tab` para confirmar el orden del DOM y la visibilidad del anillo `focus-visible:ring-3` en cada botón y enlace.
- Ejecuté `npx prettier --write .` con `prettier-plugin-tailwindcss` (indentación con tabs de tamaño 4) para garantizar un orden de clases uniforme en todos los archivos.

### Qué entiendes
- **Mobile-first:** las clases sin prefijo aplican desde `0px`; prefijos como `md:` (`768px`) y `lg:` (`1024px`) abren tramos acumulativos «a partir de» donde el último en abrir manda sobre la misma propiedad.
- **Por qué `@theme` frente a `[...]`:** los tokens declarados una vez en `@theme` generan utilidades y variables CSS nativas en `:root`, garantizando consistencia y cambios centralizados imposibles con valores arbitrarios repetidos.
- **Flex vs. Grid:** uso `flex` cuando distribuyo elementos en un solo eje (navbar, toolbar de historial) y `grid` cuando el contenedor impone una estructura bidimensional de columnas y filas alineadas.
- **Reutilización y `cn()`:** en React encapsulo patrones repetidos en componentes en lugar de abusar de `@apply`, y uso `tailwind-merge` extendido con mis tokens para que sobrescribir `className` por props no deje utilidades en conflicto.
- **Accesibilidad real:** el modo oscuro se audita aparte porque cambia ambos términos del ratio de contraste; además, los iconos sin texto llevan `aria-label`, los botones táctiles miden al menos `44×44 px` (`size-11`), el foco usa `focus-visible:` y las animaciones respetan `prefers-reduced-motion`.

## Plan de commits sugerido (6 commits limpios)

1. `chore: configurar proyecto Vite + React con Tailwind CSS v4 y Prettier`
   *(Incluye `vite.config.js`, `.prettierrc`, `index.html` con favicon y dependencias).*
2. `style: definir sistema de diseño cobalto/cian, modo oscuro y @keyframes en @theme`
   *(Incluye `src/index.css` completo).*
3. `feat: crear helper cn() y primitivas UI reutilizables (Boton, Card, Badge)`
   *(Incluye `src/utils/cn.js` y `src/components/ui/*`).*
4. `feat: implementar Navbar sticky con selector de modo oscuro persistente y Hero interactivo`
   *(Incluye `src/App.jsx`, `src/data/contenidoBooble.js`, `Navbar.jsx` y `Hero.jsx`).*
5. `feat: añadir secciones de características, métricas con tabular-nums, ediciones y footer`
   *(Incluye `Caracteristicas.jsx`, `MetricasYPlanes.jsx` y `Footer.jsx`).*
6. `docs: documentar arquitectura, accesibilidad y sección Uso de IA en README`
   *(Incluye `README.md` y formateo final con Prettier).*
