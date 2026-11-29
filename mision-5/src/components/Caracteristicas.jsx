import { CARACTERISTICAS } from "../data/contenidoBooble.js";
import Badge from "./ui/Badge.jsx";
import Card from "./ui/Card.jsx";

/*
 * Iconos SVG nativos (sin librerías externas) para reforzar visualmente cada característica.
 * Cada icono es decorativo (`aria-hidden="true"`) porque la tarjeta tiene su propio título textual.
 */
function IconoCaracteristica({ tipo }) {
	const propsBase = {
		viewBox: "0 0 24 24",
		fill: "none",
		stroke: "currentColor",
		strokeWidth: "2",
		strokeLinecap: "round",
		strokeLinejoin: "round",
		"aria-hidden": true,
		className: "size-5",
	};

	switch (tipo) {
		case "rayo":
			return (
				<svg {...propsBase}>
					<path d="M13 2 3 14h9l-1 8 10-12h-9l1-8Z" />
				</svg>
			);
		case "brujula":
			return (
				<svg {...propsBase}>
					<circle cx="12" cy="12" r="10" />
					<polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76" />
				</svg>
			);
		case "historial":
			return (
				<svg {...propsBase}>
					<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
					<path d="M3 3v5h5" />
					<path d="M12 7v5l4 2" />
				</svg>
			);
		case "libro":
			return (
				<svg {...propsBase}>
					<path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
					<path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
				</svg>
			);
		case "escudo":
			return (
				<svg {...propsBase}>
					<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
				</svg>
			);
		default:
			return (
				<svg {...propsBase}>
					<rect width="20" height="14" x="2" y="5" rx="2" />
					<path d="M6 9h.01" />
					<path d="M10 9h.01" />
					<path d="M14 9h.01" />
					<path d="M18 9h.01" />
					<path d="M8 15h8" />
				</svg>
			);
	}
}

/*
 * Rejilla de características con Grid 2D mobile-first:
 * - Móvil (0px+): 1 columna (`grid-cols-1`)
 * - Tablet (md: 768px+): 2 columnas (`md:grid-cols-2`)
 * - Escritorio (lg: 1024px+): 3 columnas (`lg:grid-cols-3`)
 * - `scroll-mt-24` evita que la navbar sticky tape la sección al navegar con anclas.
 * - Usa `group` en cada tarjeta para coordinar microinteracciones con `group-hover:`.
 */
export default function Caracteristicas() {
	return (
		<section
			id="caracteristicas"
			className="border-borde-claro bg-superficie/60 dark:border-borde-oscuro dark:bg-pizarra-card/40 scroll-mt-24 border-y py-16 sm:py-20"
		>
			<div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
				<div className="max-w-2xl">
					<Badge variante="acento">Arquitectura del buscador</Badge>
					<h2 className="font-display text-tinta dark:text-niebla mt-4 text-3xl font-bold tracking-tight sm:text-4xl">
						Cada pieza diseñada para eliminar la fricción
					</h2>
					<p className="text-tinta-suave dark:text-niebla-suave mt-3 text-base leading-relaxed">
						Desde el almacenamiento en caché local hasta la detección automática
						de URLs, Booble prioriza la velocidad real y la lectura sin
						distracciones.
					</p>
				</div>

				{/* Grid 2D responsivo: 1 -> 2 -> 3 columnas */}
				<div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
					{CARACTERISTICAS.map((item) => (
						<Card
							key={item.id}
							className="group hover:border-cobalto dark:hover:border-cian flex flex-col justify-between hover:shadow-md dark:hover:shadow-none"
						>
							<div>
								{/* Cabecera interna en Flex 1D con wrap defensivo */}
								<div className="flex flex-wrap items-center justify-between gap-3">
									<div className="bg-cobalto/10 text-cobalto group-hover:bg-cobalto group-hover:text-superficie dark:bg-cian/10 dark:text-cian dark:group-hover:bg-cian dark:group-hover:text-pizarra inline-flex size-11 items-center justify-center rounded-xl transition-colors duration-200">
										<IconoCaracteristica tipo={item.icono} />
									</div>
									<Badge variante="neutro">{item.etiqueta}</Badge>
								</div>

								<h3 className="font-display text-tinta group-hover:text-cobalto dark:text-niebla dark:group-hover:text-cian mt-5 text-lg font-bold transition-colors duration-200">
									{item.titulo}
								</h3>

								<p className="text-tinta-suave dark:text-niebla-suave mt-2.5 text-sm leading-relaxed">
									{item.descripcion}
								</p>
							</div>
						</Card>
					))}
				</div>
			</div>
		</section>
	);
}