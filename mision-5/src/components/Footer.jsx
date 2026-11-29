import logoBooble from "../assets/Logo.png";
import { COLUMNAS_FOOTER } from "../data/contenidoBooble.js";

/*
 * Footer multicolumna con Grid 2D:
 * - Móvil (0px+): 1 columna apilada (`grid-cols-1`)
 * - Tablet pequeña (sm: 640px+): 2 columnas (`sm:grid-cols-2`)
 * - Escritorio (lg: 1024px+): 4 columnas (`lg:grid-cols-4`)
 */
export default function Footer() {
	return (
		<footer className="border-borde-claro bg-superficie dark:border-borde-oscuro dark:bg-pizarra-card border-t">
			<div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
				<div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
					{/* Columna de identidad */}
					<div className="space-y-4">
						<img
							src={logoBooble}
							alt="Booble"
							className="h-8 w-auto object-contain"
						/>
						<p className="text-tinta-suave dark:text-niebla-suave text-sm leading-relaxed">
							Explorador de conocimiento conectado a Wikipedia con caché local
							en 0 ms, barra híbrida y respeto total por tu privacidad.
						</p>
					</div>

					{/* Columnas de enlaces generadas desde el array con .map() */}
					{COLUMNAS_FOOTER.map((columna) => (
						<div key={columna.id}>
							<h2 className="font-display text-tinta dark:text-niebla text-sm font-bold tracking-wide uppercase">
								{columna.titulo}
							</h2>
							<ul className="mt-4 space-y-2.5">
								{columna.enlaces.map((enlace) => (
									<li key={enlace.etiqueta}>
										<a
											href={enlace.href}
											className="text-tinta-suave hover:text-cobalto dark:text-niebla-suave dark:hover:text-cian focus-visible:ring-cobalto dark:focus-visible:ring-cian rounded-sm text-sm underline-offset-4 transition-colors hover:underline focus-visible:ring-3 focus-visible:outline-hidden"
										>
											{enlace.etiqueta}
										</a>
									</li>
								))}
							</ul>
						</div>
					))}
				</div>

				{/* Franja legal/técnica inferior (Flex 1D) */}
				<div className="border-borde-claro text-tinta-suave dark:border-borde-oscuro dark:text-niebla-suave mt-10 flex flex-col items-start justify-between gap-3 border-t pt-6 text-xs sm:flex-row sm:items-center">
					<p>Booble · Misión 5 «Pixel Perfect» · Web Development I (U-tad)</p>
					<p>Tailwind CSS v4 CSS-first · WCAG AA · Cero rastreadores</p>
				</div>
			</div>
		</footer>
	);
}
