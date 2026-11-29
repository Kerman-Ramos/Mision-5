import { useState } from "react";
import logoBooble from "../assets/Logo.png";
import iconoCasa from "../assets/Casa_Icono.png";
import { CONSULTAS_DEMO } from "../data/contenidoBooble.js";
import Badge from "./ui/Badge.jsx";
import Boton from "./ui/Boton.jsx";
import { cn } from "../utils/cn.js";

/*
 * Sección Hero con Grid 2D asimétrico (mobile-first):
 * - En móvil (sin prefijo): 1 columna (`grid-cols-1`), el texto aparece primero y la maqueta debajo.
 * - Desde lg: (1024px): 12 columnas (`lg:grid-cols-12`), 5 para la propuesta de valor y 7 para la interfaz simulada de Booble.
 * - `scroll-mt-24` compensa la altura de la navbar sticky al navegar a #hero o #hero-demo.
 * - Aplica la animación de entrada de @theme respetando la preferencia del usuario (`motion-safe:` / `motion-reduce:`).
 */
export default function Hero() {
	// Índice dentro del historial simulado para demostrar ←, →, ↺ y Home en vivo
	const [indiceActual, setIndiceActual] = useState(0);
	const [cacheRefrescada, setCacheRefrescada] = useState(false);

	const consultaActiva = CONSULTAS_DEMO[indiceActual];
	const puedeIrAtras = indiceActual > 0;
	const puedeIrAdelante = indiceActual < CONSULTAS_DEMO.length - 1;

	function irAtras() {
		if (!puedeIrAtras) return;
		setCacheRefrescada(false);
		setIndiceActual((i) => i - 1);
	}

	function irAdelante() {
		if (!puedeIrAdelante) return;
		setCacheRefrescada(false);
		setIndiceActual((i) => i + 1);
	}

	function irInicio() {
		setCacheRefrescada(false);
		setIndiceActual(0);
	}

	function refrescarCache() {
		setCacheRefrescada(true);
	}

	function seleccionarConsulta(indice) {
		setCacheRefrescada(false);
		setIndiceActual(indice);
	}

	return (
		<section
			id="hero"
			className="mx-auto max-w-6xl scroll-mt-24 px-4 pt-12 pb-16 sm:px-6 sm:pt-16 lg:px-8 lg:pt-20 lg:pb-24"
		>
			{/* Grid 2D asimétrico: 1 columna en móvil -> 12 columnas (5 + 7) desde lg: */}
			<div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
				{/* Columna izquierda: propuesta de valor (5 columnas en escritorio) */}
				<div className="motion-safe:animate-entrada-suave motion-reduce:animate-none lg:col-span-5">
					<Badge variante="acento" className="mb-5">
						Conectado a Wikipedia · 0 anuncios
					</Badge>

					<h1 className="font-display text-tinta dark:text-niebla text-4xl leading-tight font-bold tracking-tight text-balance sm:text-5xl">
						Conocimiento al instante,{" "}
						<span className="text-cobalto dark:text-cian">
							sin ruido ni rastreadores.
						</span>
					</h1>

					<p className="text-tinta-suave dark:text-niebla-suave mt-5 text-base leading-relaxed sm:text-lg">
						Booble combina una barra inteligente híbrida con caché local en{" "}
						<strong className="text-tinta dark:text-niebla font-semibold">
							localStorage
						</strong>
						. Tus búsquedas repetidas cargan en{" "}
						<span className="font-semibold tabular-nums">0 ms</span>, con
						historial propio y extractos limpios de Wikipedia.
					</p>

					{/* Grupo de CTAs en Flexbox 1D: apilados en móvil, en fila con wrap desde sm: */}
					<div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
						<Boton href="#hero-demo" tamano="lg">
							Explorar interfaz
						</Boton>
						<Boton href="#caracteristicas" variante="secundario" tamano="lg">
							Ver cómo funciona
						</Boton>
					</div>

					{/* Lista breve de garantías en Flex con wrap para cero desbordamiento */}
					<ul className="text-tinta-suave dark:text-niebla-suave mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm">
						<li className="flex items-center gap-2">
							<span
								aria-hidden="true"
								className="bg-cobalto dark:bg-cian size-2 rounded-full"
							/>
							Caché local 0 ms
						</li>
						<li className="flex items-center gap-2">
							<span
								aria-hidden="true"
								className="bg-cobalto dark:bg-cian size-2 rounded-full"
							/>
							URL o término automático
						</li>
						<li className="flex items-center gap-2">
							<span
								aria-hidden="true"
								className="bg-cobalto dark:bg-cian size-2 rounded-full"
							/>
							Historial ← → ↺ Home
						</li>
					</ul>
				</div>

				{/* Columna derecha: maqueta visual interactiva de Booble (7 columnas en escritorio) */}
				<div
					id="hero-demo"
					className="motion-safe:animate-entrada-suave motion-reduce:animate-none scroll-mt-24 lg:col-span-7"
				>
					<div className="rounded-card border-borde-claro bg-superficie dark:border-borde-oscuro dark:bg-pizarra-card overflow-hidden border shadow-xl dark:shadow-none">
						{/* Barra superior de ventana simulada (Flex 1D con wrap defensivo para 360px) */}
						<div className="border-borde-claro bg-papel dark:border-borde-oscuro dark:bg-pizarra flex flex-wrap items-center justify-between gap-2 border-b px-4 py-3">
							<div className="flex items-center gap-2" aria-hidden="true">
								<span className="bg-borde-claro dark:bg-borde-oscuro size-3 rounded-full" />
								<span className="bg-borde-claro dark:bg-borde-oscuro size-3 rounded-full" />
								<span className="bg-cobalto dark:bg-cian size-3 rounded-full" />
							</div>

							<img
								src={logoBooble}
								alt="Logotipo de Booble en la interfaz"
								className="h-6 w-auto object-contain"
							/>

							<Badge variante="neutro" className="tabular-nums">
								{cacheRefrescada ? "Actualizada" : consultaActiva.latencia}
							</Badge>
						</div>

						{/* Cuerpo de la ventana de Booble */}
						<div className="space-y-5 p-4 sm:p-6">
							{/* Controles de historial (Flex 1D) + Barra híbrida */}
							<div className="flex flex-col gap-3 sm:flex-row sm:items-center">
								{/* Controles: ←, →, ↺, Home con objetivos táctiles accesibles */}
								<div
									role="toolbar"
									aria-label="Controles de historial de Booble"
									className="flex items-center gap-2"
								>
									<button
										type="button"
										onClick={irAtras}
										disabled={!puedeIrAtras}
										aria-label="Atrás en el historial"
										className="border-borde-claro bg-papel text-tinta hover:border-cobalto hover:text-cobalto dark:border-borde-oscuro dark:bg-pizarra dark:text-niebla dark:hover:border-cian dark:hover:text-cian focus-visible:ring-cobalto dark:focus-visible:ring-cian inline-flex size-11 cursor-pointer items-center justify-center rounded-lg border text-base font-bold transition disabled:cursor-not-allowed disabled:opacity-40 focus-visible:ring-3 focus-visible:outline-hidden"
									>
										<span aria-hidden="true">←</span>
									</button>

									<button
										type="button"
										onClick={irAdelante}
										disabled={!puedeIrAdelante}
										aria-label="Adelante en el historial"
										className="border-borde-claro bg-papel text-tinta hover:border-cobalto hover:text-cobalto dark:border-borde-oscuro dark:bg-pizarra dark:text-niebla dark:hover:border-cian dark:hover:text-cian focus-visible:ring-cobalto dark:focus-visible:ring-cian inline-flex size-11 cursor-pointer items-center justify-center rounded-lg border text-base font-bold transition disabled:cursor-not-allowed disabled:opacity-40 focus-visible:ring-3 focus-visible:outline-hidden"
									>
										<span aria-hidden="true">→</span>
									</button>

									<button
										type="button"
										onClick={refrescarCache}
										aria-label="Refrescar caché"
										className="border-borde-claro bg-papel text-tinta hover:border-cobalto hover:text-cobalto dark:border-borde-oscuro dark:bg-pizarra dark:text-niebla dark:hover:border-cian dark:hover:text-cian focus-visible:ring-cobalto dark:focus-visible:ring-cian inline-flex size-11 cursor-pointer items-center justify-center rounded-lg border text-base font-bold transition focus-visible:ring-3 focus-visible:outline-hidden"
									>
										<span aria-hidden="true">↺</span>
									</button>

									{/* Botón Home con Casa_Icono.png (blanco -> invertido en modo claro, original en oscuro) */}
									<button
										type="button"
										onClick={irInicio}
										aria-label="Inicio"
										className="border-borde-claro bg-papel hover:border-cobalto dark:border-borde-oscuro dark:bg-pizarra dark:hover:border-cian focus-visible:ring-cobalto dark:focus-visible:ring-cian inline-flex size-11 cursor-pointer items-center justify-center rounded-lg border transition focus-visible:ring-3 focus-visible:outline-hidden"
									>
										<img
											src={iconoCasa}
											alt=""
											className="size-5 invert dark:invert-0"
										/>
									</button>
								</div>

								{/* Barra inteligente híbrida simulada (crece con flex-1 y evita desbordes con min-w-0) */}
								<div className="border-cobalto/40 bg-papel dark:border-cian/40 dark:bg-pizarra flex min-w-0 flex-1 items-center justify-between gap-2 rounded-pill border px-4 py-2.5">
									<span className="text-tinta dark:text-niebla truncate text-sm font-medium">
										{consultaActiva.entrada}
									</span>
									<Badge
										variante={
											consultaActiva.modo === "url" ? "solido" : "acento"
										}
										className="shrink-0"
									>
										{consultaActiva.modo === "url" ? "URL" : "Wiki"}
									</Badge>
								</div>
							</div>

							{/* Selectores rápidos para probar el detector híbrido y la caché */}
							<div
								aria-label="Ejemplos de consulta"
								className="flex flex-wrap items-center gap-2"
							>
								{CONSULTAS_DEMO.map((consulta, indice) => {
									const activa = indice === indiceActual;
									return (
										<button
											key={consulta.id}
											type="button"
											onClick={() => seleccionarConsulta(indice)}
											className={cn(
												"min-h-10 cursor-pointer rounded-pill border px-3 py-2 text-xs font-semibold transition focus-visible:ring-3 focus-visible:outline-hidden",
												"focus-visible:ring-cobalto dark:focus-visible:ring-cian",
												activa
													? "border-cobalto bg-cobalto text-superficie dark:border-cian dark:bg-cian dark:text-pizarra"
													: "border-borde-claro bg-papel text-tinta-suave hover:border-cobalto hover:text-tinta dark:border-borde-oscuro dark:bg-pizarra dark:text-niebla-suave dark:hover:border-cian dark:hover:text-niebla",
											)}
										>
											{consulta.modo === "url"
												? "Modo URL directa"
												: consulta.entrada}
										</button>
									);
								})}
							</div>

							{/* Tarjeta de resultado limpio simulado */}
							<div className="border-borde-claro bg-papel dark:border-borde-oscuro dark:bg-pizarra rounded-card border p-4 sm:p-5">
								<div className="flex flex-wrap items-center justify-between gap-2">
									<span className="text-cobalto dark:text-cian text-xs font-semibold tracking-wide uppercase">
										{consultaActiva.origen}
									</span>
									<span className="text-tinta-suave dark:text-niebla-suave text-xs tabular-nums">
										Paso {indiceActual + 1} de {CONSULTAS_DEMO.length}
									</span>
								</div>

								<h2 className="font-display text-tinta dark:text-niebla mt-2 text-lg font-bold">
									{consultaActiva.titulo}
								</h2>

								<p className="text-tinta-suave dark:text-niebla-suave mt-2 text-sm leading-relaxed">
									{consultaActiva.resumen}
								</p>

								<div className="mt-4 flex flex-wrap gap-2">
									{consultaActiva.etiquetas.map((etiqueta) => (
										<Badge key={etiqueta} variante="neutro">
											{etiqueta}
										</Badge>
									))}
								</div>
							</div>
						</div>
					</div>
				</div>
			</div>
		</section>
	);
}