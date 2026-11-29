/*
 * Datos estructurados de la landing de Booble.
 * Mantener los datos separados de la vista permite renderizar todo con .map()
 * y claves `key` estables, evitando duplicar marcado JSX.
 */

export const ENLACES_NAV = [
	{ id: "caracteristicas", etiqueta: "Características", href: "#caracteristicas" },
	{ id: "metricas", etiqueta: "Rendimiento", href: "#metricas" },
	{ id: "planes", etiqueta: "Ediciones", href: "#planes" },
];

export const CONSULTAS_DEMO = [
	{
		id: "wiki-tailwind",
		entrada: "Tailwind CSS",
		modo: "busqueda",
		origen: "Caché localStorage",
		latencia: "0 ms",
		titulo: "Tailwind CSS — Extracto limpio de Wikipedia",
		resumen:
			"Framework de CSS orientado a utilidades (utility-first) que construye interfaces directamente desde el marcado mediante un sistema de tokens coherente, sin hojas de estilo huérfanas ni anuncios.",
		etiquetas: ["Wikipedia ES", "Sin rastreadores", "Lectura limpia"],
	},
	{
		id: "wiki-http",
		entrada: "Protocolo HTTP",
		modo: "busqueda",
		origen: "Wikipedia API",
		latencia: "118 ms",
		titulo: "Hypertext Transfer Protocol — Extracto de Wikipedia",
		resumen:
			"Protocolo de comunicación cliente-servidor que sostiene el intercambio de documentos en la Web mediante peticiones y respuestas estructuradas con cabeceras y códigos de estado.",
		etiquetas: ["Red optimizada", "Guardado en caché", "Cero cookies"],
	},
	{
		id: "url-directa",
		entrada: "https://es.wikipedia.org/wiki/React",
		modo: "url",
		origen: "Detector híbrido",
		latencia: "0 ms",
		titulo: "URL directa verificada (HTTPS)",
		resumen:
			"La barra inteligente ha detectado un protocolo seguro y prepara la apertura directa en pestaña aislada con atributos rel='noopener noreferrer', evitando llamadas innecesarias a la API.",
		etiquetas: ["Modo URL", "Apertura segura", "Cero peticiones API"],
	},
];

export const CARACTERISTICAS = [
	{
		id: "cache-localstorage",
		etiqueta: "0 ms en repeticiones",
		titulo: "Caché instantánea en localStorage",
		descripcion:
			"Cada búsqueda queda indexada localmente en tu navegador. Si vuelves a consultar un término, Booble responde en 0 ms exactos sin gastar ni un byte de red.",
		icono: "rayo",
	},
	{
		id: "barra-hibrida",
		etiqueta: "Búsqueda + URL",
		titulo: "Barra inteligente híbrida",
		descripcion:
			"Detecta automáticamente si escribes una dirección web directa para abrirla de forma segura o un concepto para consultar el índice de conocimiento.",
		icono: "brujula",
	},
	{
		id: "historial-integrado",
		etiqueta: "← → ↺ Home",
		titulo: "Navegación con historial integrado",
		descripcion:
			"Recorre tu sesión de investigación sin perder el hilo con controles propios: atrás, adelante, refresco forzado de caché y retorno instantáneo a Home.",
		icono: "historial",
	},
	{
		id: "wikipedia-limpia",
		etiqueta: "Sin ruido visual",
		titulo: "Extractos limpios de Wikipedia",
		descripcion:
			"Muestra únicamente el conocimiento relevante con tipografía cuidada y alto contraste. Sin banners invasivos, sin rastreadores y sin publicidad encubierta.",
		icono: "libro",
	},
	{
		id: "privacidad-local",
		etiqueta: "100% en tu cliente",
		titulo: "Tu historial nunca sale de tu equipo",
		descripcion:
			"No hay cuentas obligatorias ni perfiles de seguimiento. Toda la memoria de consultas vive exclusivamente en el almacenamiento local de tu navegador.",
		icono: "escudo",
	},
	{
		id: "teclado-primero",
		etiqueta: "Accesibilidad AA",
		titulo: "Diseñado para volar con el teclado",
		descripcion:
			"Foco visible de alto contraste, objetivos táctiles cómodos y modo oscuro calibrado para sesiones largas de estudio o desarrollo.",
		icono: "teclado",
	},
];

export const METRICAS = [
	{
		id: "tiempo-cache",
		cifra: "0 ms",
		etiqueta: "Tiempo en consultas cacheadas",
		variacion: "+100% más rápido",
		positivo: true,
	},
	{
		id: "anuncios",
		cifra: "0",
		etiqueta: "Anuncios y rastreadores cargados",
		variacion: "-100% ruido",
		positivo: true,
	},
	{
		id: "contraste",
		cifra: "11.0:1",
		etiqueta: "Contraste máximo en acentos",
		variacion: "WCAG AA+",
		positivo: true,
	},
];

export const PLANES = [
	{
		id: "web-libre",
		nombre: "Booble Web",
		etiqueta: "Gratuito para siempre",
		precio: "0 €",
		periodo: "/mes",
		descripcion:
			"Todo el motor de búsqueda limpio sobre Wikipedia directamente desde tu navegador.",
		destacado: false,
		puntos: [
			"Caché automática en localStorage (0 ms)",
			"Barra inteligente híbrida (URL + búsqueda)",
			"Lectura limpia sin anuncios ni rastreadores",
		],
		textoBoton: "Abrir Booble Web",
	},
	{
		id: "pro-estudio",
		nombre: "Booble Studio",
		etiqueta: "Recomendado",
		precio: "0 €",
		periodo: "/open source",
		descripcion:
			"La edición completa de Misión 3 optimizada para estudio, investigación técnica y modo oscuro.",
		destacado: true,
		puntos: [
			"Historial completo de sesión (←, →, ↺, Home)",
			"Refresco selectivo de caché bajo demanda",
			"Tema claro Cobalto y modo oscuro Cian HUD",
			"Navegación completa por teclado y WCAG AA",
		],
		textoBoton: "Probar demo interactiva",
	},
	{
		id: "self-hosted",
		nombre: "Booble Local",
		etiqueta: "Para desarrolladores",
		precio: "MIT",
		periodo: "/repositorio",
		descripcion:
			"Clona el proyecto en tu equipo con Vite + React y personaliza tus propios orígenes de datos.",
		destacado: false,
		puntos: [
			"Código fuente limpio en React + Tailwind v4",
			"Tokens editables en @theme sin configuración JS",
			"Cero dependencias pesadas ni telemetría",
		],
		textoBoton: "Ver arquitectura",
	},
];

export const COLUMNAS_FOOTER = [
	{
		id: "producto",
		titulo: "Producto",
		enlaces: [
			{ etiqueta: "Motor de caché 0 ms", href: "#caracteristicas" },
			{ etiqueta: "Barra híbrida", href: "#hero" },
			{ etiqueta: "Historial integrado", href: "#caracteristicas" },
			{ etiqueta: "Ediciones", href: "#planes" },
		],
	},
	{
		id: "tecnologia",
		titulo: "Tecnología",
		enlaces: [
			{ etiqueta: "React 19 + Vite", href: "#metricas" },
			{ etiqueta: "Tailwind CSS v4", href: "#metricas" },
			{ etiqueta: "Wikipedia API", href: "#caracteristicas" },
			{ etiqueta: "Estándar WCAG AA", href: "#metricas" },
		],
	},
	{
		id: "proyecto",
		titulo: "Proyecto U-tad",
		enlaces: [
			{ etiqueta: "Misión 3 — Buscador", href: "#hero" },
			{ etiqueta: "Misión 5 — Pixel Perfect", href: "#planes" },
			{ etiqueta: "Accesibilidad visual", href: "#caracteristicas" },
		],
	},
];
