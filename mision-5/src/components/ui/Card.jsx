import { cn } from "../../utils/cn.js";

/*
 * Contenedor reutilizable <Card> basado en los tokens de @theme:
 * - Usa rounded-card, bg-superficie / dark:bg-pizarra-card y bordes adaptados a cada tema.
 * - En modo oscuro las sombras apenas destacan, por eso reforzamos la separación con border-borde-oscuro.
 */
export default function Card({
	children,
	destacada = false,
	className,
	as: Etiqueta = "article",
	...props
}) {
	return (
		<Etiqueta
			className={cn(
				"rounded-card border p-6 transition duration-300",
				"bg-superficie text-tinta border-borde-claro shadow-xs",
				"dark:bg-pizarra-card dark:text-niebla dark:border-borde-oscuro dark:shadow-none",
				destacada &&
					"border-cobalto ring-2 ring-cobalto/20 shadow-lg dark:border-cian dark:ring-cian/25",
				className,
			)}
			{...props}
		>
			{children}
		</Etiqueta>
	);
}
