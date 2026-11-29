import { useState } from "react";
import logoBooble from "../assets/Logo.png";
import { ENLACES_NAV } from "../data/contenidoBooble.js";
import Boton from "./ui/Boton.jsx";

/*
 * Navbar sticky con Flexbox (1D):
 * - En móvil (360px): muestra logo + botón de tema + botón de menú desplegable (cero scroll horizontal).
 * - A partir de md: (768px hacia arriba): muestra la navegación de escritorio (`hidden md:block`) con lista en flex.
 */
export default function Navbar({ esOscuro, onAlternarTema }) {
	const [menuAbierto, setMenuAbierto] = useState(false);

	return (
		<header className="bg-papel/90 border-borde-claro dark:bg-pizarra/90 dark:border-borde-oscuro sticky top-0 z-40 border-b backdrop-blur-md">
			<div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
				{/* Marca con el logotipo oficial de Booble */}
				<a
					href="#hero"
					className="focus-visible:ring-cobalto dark:focus-visible:ring-cian inline-flex items-center gap-2.5 rounded-lg focus-visible:ring-3 focus-visible:outline-hidden"
				>
					<img
						src={logoBooble}
						alt="Booble — Inicio"
						className="h-9 w-auto object-contain"
					/>
				</a>

				{/* Navegación de escritorio: oculta en móvil, visible desde md: (768px) */}
				<nav aria-label="Navegación principal" className="hidden md:block">
					<ul className="flex items-center gap-8">
						{ENLACES_NAV.map((enlace) => (
							<li key={enlace.id}>
								<a
									href={enlace.href}
									className="text-tinta-suave hover:text-cobalto dark:text-niebla-suave dark:hover:text-cian focus-visible:ring-cobalto dark:focus-visible:ring-cian rounded-md px-1 py-1 text-sm font-medium transition-colors focus-visible:ring-3 focus-visible:outline-hidden"
								>
									{enlace.etiqueta}
								</a>
							</li>
						))}
					</ul>
				</nav>

				{/* Grupo de acciones derechas (Flex 1D) */}
				<div className="flex items-center gap-2">
					{/* Botón de modo oscuro: tamaño táctil accesible size-11 (44x44px) */}
					<button
						type="button"
						onClick={onAlternarTema}
						aria-label={
							esOscuro ? "Activar modo claro" : "Activar modo oscuro"
						}
						aria-pressed={esOscuro}
						className="border-borde-claro bg-superficie text-tinta hover:border-cobalto hover:text-cobalto dark:border-borde-oscuro dark:bg-pizarra-card dark:text-niebla dark:hover:border-cian dark:hover:text-cian focus-visible:ring-cobalto focus-visible:ring-offset-papel dark:focus-visible:ring-cian dark:focus-visible:ring-offset-pizarra inline-flex size-11 cursor-pointer items-center justify-center rounded-pill border transition duration-200 focus-visible:ring-3 focus-visible:ring-offset-2 focus-visible:outline-hidden"
					>
						{esOscuro ? (
							/* Icono Sol (SVG nativo, decorativo porque el botón ya tiene aria-label) */
							<svg
								viewBox="0 0 24 24"
								fill="none"
								stroke="currentColor"
								strokeWidth="2"
								strokeLinecap="round"
								strokeLinejoin="round"
								aria-hidden="true"
								className="size-5"
							>
								<circle cx="12" cy="12" r="4" />
								<path d="M12 2v2" />
								<path d="M12 20v2" />
								<path d="m4.93 4.93 1.41 1.41" />
								<path d="m17.66 17.66 1.41 1.41" />
								<path d="M2 12h2" />
								<path d="M20 12h2" />
								<path d="m6.34 17.66-1.41 1.41" />
								<path d="m19.07 4.93-1.41 1.41" />
							</svg>
						) : (
							/* Icono Luna */
							<svg
								viewBox="0 0 24 24"
								fill="none"
								stroke="currentColor"
								strokeWidth="2"
								strokeLinecap="round"
								strokeLinejoin="round"
								aria-hidden="true"
								className="size-5"
							>
								<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
							</svg>
						)}
					</button>

					{/* CTA visible desde sm: (640px); apunta a #hero para subir arriba del todo */}
					<Boton
						href="#hero"
						tamano="sm"
						className="hidden sm:inline-flex"
					>
						Probar Booble
					</Boton>

					{/* Botón de menú móvil: visible solo por debajo de md: */}
					<button
						type="button"
						onClick={() => setMenuAbierto((abierto) => !abierto)}
						aria-label={menuAbierto ? "Cerrar menú" : "Abrir menú"}
						aria-expanded={menuAbierto}
						className="border-borde-claro bg-superficie text-tinta dark:border-borde-oscuro dark:bg-pizarra-card dark:text-niebla focus-visible:ring-cobalto dark:focus-visible:ring-cian inline-flex size-11 cursor-pointer items-center justify-center rounded-pill border transition md:hidden focus-visible:ring-3 focus-visible:outline-hidden"
					>
						<svg
							viewBox="0 0 24 24"
							fill="none"
							stroke="currentColor"
							strokeWidth="2"
							strokeLinecap="round"
							strokeLinejoin="round"
							aria-hidden="true"
							className="size-5"
						>
							{menuAbierto ? (
								<>
									<path d="M18 6 6 18" />
									<path d="m6 6 12 12" />
								</>
							) : (
								<>
									<path d="M4 7h16" />
									<path d="M4 12h16" />
									<path d="M4 17h16" />
								</>
							)}
						</svg>
					</button>
				</div>
			</div>

			{/* Panel de navegación móvil desplegable */}
			{menuAbierto && (
				<nav
					aria-label="Navegación móvil"
					className="border-borde-claro bg-superficie dark:border-borde-oscuro dark:bg-pizarra-card border-t px-4 py-4 md:hidden"
				>
					<ul className="flex flex-col gap-2">
						{ENLACES_NAV.map((enlace) => (
							<li key={enlace.id}>
								<a
									href={enlace.href}
									onClick={() => setMenuAbierto(false)}
									className="text-tinta hover:bg-papel dark:text-niebla dark:hover:bg-pizarra focus-visible:ring-cobalto dark:focus-visible:ring-cian block rounded-lg px-3 py-2.5 text-sm font-medium focus-visible:ring-3 focus-visible:outline-hidden"
								>
									{enlace.etiqueta}
								</a>
							</li>
						))}
						<li className="pt-2">
							<Boton
								href="#hero"
								className="w-full"
								onClick={() => setMenuAbierto(false)}
							>
								Probar Booble
							</Boton>
						</li>
					</ul>
				</nav>
			)}
		</header>
	);
}