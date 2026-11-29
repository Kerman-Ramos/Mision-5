import { METRICAS, PLANES } from "../data/contenidoBooble.js";
import Badge from "./ui/Badge.jsx";
import Boton from "./ui/Boton.jsx";
import Card from "./ui/Card.jsx";
import { cn } from "../utils/cn.js";

/*
 * Bloque combinado de Métricas (con tabular-nums) y Ediciones/Planes:
 * - Métricas: Grid 1 columna hasta tablet y 3 columnas desde md: (768px), evitando
 *   comprimir las 3 tarjetas en 640px. La fila inferior usa `flex-wrap` para que
 *   el badge nunca se salga del borde en ningún ancho.
 * - Planes: Grid 1 -> 3 columnas desde lg: con la tarjeta central destacada (`lg:scale-105`).
 * - `scroll-mt-24` en #metricas y #planes evita que la navbar sticky tape el inicio de cada bloque.
 */
export default function MetricasYPlanes() {
	return (
		<section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
			{/* Subbloque 1: Métricas verificables */}
			<div id="metricas" className="scroll-mt-24">
				<div className="max-w-2xl">
					<Badge variante="acento">Rendimiento y claridad</Badge>
					<h2 className="font-display text-tinta dark:text-niebla mt-4 text-3xl font-bold tracking-tight sm:text-4xl">
						Números que se notan en cada consulta
					</h2>
				</div>

				{/* 1 columna en móvil/sm para evitar aplastamiento; 3 columnas desde md: (768px) */}
				<div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
					{METRICAS.map((metrica) => (
						<Card key={metrica.id} className="flex flex-col justify-between">
							{/* La etiqueta ocupa el 100% del ancho de la tarjeta: lectura limpia */}
							<span className="text-tinta-suave dark:text-niebla-suave text-sm font-medium">
								{metrica.etiqueta}
							</span>

							{/* Cifra + badge con flex-wrap: en escritorio van en línea; si falta espacio, el badge baja sin desbordar */}
							<div className="mt-4 flex flex-wrap items-baseline justify-between gap-2">
								<p className="font-display text-cobalto dark:text-cian text-4xl font-bold tracking-tight tabular-nums">
									{metrica.cifra}
								</p>
								{/* Nunca comunicamos solo con color: incluimos texto/signo en el Badge */}
								<Badge variante="acento">{metrica.variacion}</Badge>
							</div>
						</Card>
					))}
				</div>
			</div>

			{/* Subbloque 2: Ediciones / Planes con tarjeta destacada */}
			<div id="planes" className="mt-20 scroll-mt-24">
				<div className="mx-auto max-w-2xl text-center">
					<Badge variante="acento">Ediciones de Booble</Badge>
					<h2 className="font-display text-tinta dark:text-niebla mt-4 text-3xl font-bold tracking-tight sm:text-4xl">
						Abierto, rápido y sin letra pequeña
					</h2>
					<p className="text-tinta-suave dark:text-niebla-suave mt-3 text-base leading-relaxed">
						Elige cómo quieres usar Booble: en directo desde tu navegador o
						clonando su código fuente para adaptarlo a tu flujo de trabajo.
					</p>
				</div>

				{/*
				 * Grid de 3 columnas desde lg: (1024px).
				 * La tarjeta destacada aplica `lg:scale-105` y `lg:z-10` solo en escritorio
				 * para sobresalir visualmente sin generar scroll horizontal en móvil.
				 */}
				<div className="mt-12 grid grid-cols-1 items-stretch gap-8 lg:grid-cols-3">
					{PLANES.map((plan) => (
						<Card
							key={plan.id}
							destacada={plan.destacado}
							className={cn(
								"flex flex-col justify-between",
								plan.destacado && "lg:z-10 lg:scale-105",
							)}
						>
							<div>
								{/* flex-wrap protege título + badge contra choques en 360px y 1024px */}
								<div className="flex flex-wrap items-center justify-between gap-2">
									<h3 className="font-display text-tinta dark:text-niebla text-xl font-bold">
										{plan.nombre}
									</h3>
									<Badge variante={plan.destacado ? "solido" : "neutro"}>
										{plan.etiqueta}
									</Badge>
								</div>

								<p className="text-tinta-suave dark:text-niebla-suave mt-3 text-sm leading-relaxed">
									{plan.descripcion}
								</p>

								<div className="mt-6 flex items-baseline gap-1.5">
									<span className="font-display text-tinta dark:text-niebla text-4xl font-bold tabular-nums">
										{plan.precio}
									</span>
									<span className="text-tinta-suave dark:text-niebla-suave text-sm">
										{plan.periodo}
									</span>
								</div>

								<ul className="border-borde-claro dark:border-borde-oscuro mt-6 space-y-3 border-t pt-6 text-sm">
									{plan.puntos.map((punto) => (
										<li
											key={punto}
											className="text-tinta-suave dark:text-niebla-suave flex items-start gap-2.5"
										>
											<span
												aria-hidden="true"
												className="text-cobalto dark:text-cian mt-0.5 font-bold"
											>
												✓
											</span>
											<span>{punto}</span>
										</li>
									))}
								</ul>
							</div>

							<div className="mt-8">
								<Boton
									href="#hero"
									variante={plan.destacado ? "primario" : "secundario"}
									className="w-full"
								>
									{plan.textoBoton}
								</Boton>
							</div>
						</Card>
					))}
				</div>
			</div>
		</section>
	);
}