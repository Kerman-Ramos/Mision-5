import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";

// StrictMode activa comprobaciones extra en desarrollo (no afecta a producción)
createRoot(document.getElementById("root")).render(
	<StrictMode>
		<App />
	</StrictMode>,
);
