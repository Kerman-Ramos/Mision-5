import { useEffect, useState } from "react";
import Navbar from "./components/Navbar.jsx";
import Hero from "./components/Hero.jsx";
import Caracteristicas from "./components/Caracteristicas.jsx";
import MetricasYPlanes from "./components/MetricasYPlanes.jsx";
import Footer from "./components/Footer.jsx";

const CLAVE_TEMA = "booble-tema";

/*
 * Lee el tema inicial una sola vez (inicialización perezosa de useState):
 * 1. Prioriza lo guardado previamente en localStorage.
 * 2. Si no hay preferencia guardada, respeta la del sistema operativo.
 */
function obtenerTemaInicial() {
	try {
		const guardado = localStorage.getItem(CLAVE_TEMA);
		if (guardado === "oscuro") return true;
		if (guardado === "claro") return false;
	} catch {
		// Si el navegador bloquea el acceso a localStorage, continuamos sin romper la app
	}
	return window.matchMedia("(prefers-color-scheme: dark)").matches;
}

export default function App() {
	const [esOscuro, setEsOscuro] = useState(obtenerTemaInicial);

	/*
	 * useEffect sincroniza nuestro estado React con dos sistemas externos:
	 * - El nodo <html> del DOM (añadiendo o quitando la clase .dark que activa @custom-variant).
	 * - localStorage para recordar la elección al recargar.
	 */
	useEffect(() => {
		document.documentElement.classList.toggle("dark", esOscuro);
		try {
			localStorage.setItem(CLAVE_TEMA, esOscuro ? "oscuro" : "claro");
		} catch {
			// Fallo silencioso seguro si el almacenamiento está restringido
		}
	}, [esOscuro]);

	function alternarTema() {
		setEsOscuro((previo) => !previo);
	}

	return (
		<div className="bg-papel text-tinta dark:bg-pizarra dark:text-niebla min-h-screen overflow-x-clip transition-colors duration-300">
			<Navbar esOscuro={esOscuro} onAlternarTema={alternarTema} />
			<main>
				<Hero />
				<Caracteristicas />
				<MetricasYPlanes />
			</main>
			<Footer />
		</div>
	);
}
