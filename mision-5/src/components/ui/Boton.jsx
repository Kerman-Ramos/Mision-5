import { cn } from "../../utils/cn.js";

/*
 * Componente reutilizable <Boton>.
 * - En modo claro: fondo cobalto con texto blanco (contraste 6.7:1).
 * - En modo oscuro: fondo cian con texto pizarra (contraste 11.0:1; blanco sobre cian suspendería AA).
 * - En Tailwind v4 los <button> no llevan cursor pointer por defecto: añadimos cursor-pointer.
 * - Accesibilidad: focus-visible:outline-hidden + focus-visible:ring-3 visible solo con teclado.
 */
const VARIANTES_BOTON = {
	primario:
		"bg-cobalto text-superficie hover:bg-cobalto-hover dark:bg-cian dark:text-pizarra dark:hover:bg-cian-hover shadow-sm hover:shadow-md",
	secundario:
		"border border-borde-claro bg-superficie text-tinta hover:bg-papel dark:border-borde-oscuro dark:bg-pizarra-card dark:text-niebla dark:hover:bg-pizarra",
	fantasma:
		"text-tinta-suave hover:bg-borde-claro/40 hover:text-tinta dark:text-niebla-suave dark:hover:bg-borde-oscuro dark:hover:text-niebla",
};

const TAMANOS_BOTON = {
	sm: "min-h-10 px-4 py-2 text-sm",
	md: "min-h-11 px-5 py-2.5 text-sm",
	lg: "min-h-12 px-6 py-3 text-base",
};

export default function Boton({
	children,
	variante = "primario",
	tamano = "md",
	href,
	className,
	type = "button",
	...props
}) {
	const clasesFinales = cn(
		"inline-flex cursor-pointer items-center justify-center gap-2 rounded-pill font-semibold transition duration-200 active:scale-95",
		"focus-visible:outline-hidden focus-visible:ring-3 focus-visible:ring-cobalto focus-visible:ring-offset-2 focus-visible:ring-offset-papel",
		"dark:focus-visible:ring-cian dark:focus-visible:ring-offset-pizarra",
		"disabled:cursor-not-allowed disabled:opacity-50",
		VARIANTES_BOTON[variante],
		TAMANOS_BOTON[tamano],
		className,
	);

	// Si recibe href, se renderiza como enlace semántico <a> manteniendo el mismo aspecto
	if (href) {
		return (
			<a href={href} className={clasesFinales} {...props}>
				{children}
			</a>
		);
	}

	return (
		<button type={type} className={clasesFinales} {...props}>
			{children}
		</button>
	);
}
