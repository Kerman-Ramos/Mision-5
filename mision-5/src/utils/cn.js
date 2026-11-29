import { clsx } from "clsx";
import { extendTailwindMerge } from "tailwind-merge";

/*
 * Configuramos tailwind-merge para que reconozca nuestros radios propios de @theme
 * (rounded-card y rounded-pill). Así, si un componente tiene `rounded-card` y alguien
 * le pasa `className="rounded-none"`, tailwind-merge resuelve el conflicto y deja solo el último.
 */
const twMerge = extendTailwindMerge({
	extend: {
		classGroups: {
			rounded: ["rounded-card", "rounded-pill"],
		},
	},
});

/*
 * Helper cn(): combina la construcción condicional de clases (clsx)
 * con la resolución de conflictos de utilidades de Tailwind (twMerge).
 */
export function cn(...clases) {
	return twMerge(clsx(clases));
}
