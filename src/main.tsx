import { createRoot, hydrateRoot } from "react-dom/client";
import App from "./App.tsx";
import "./index.css";

const container = document.getElementById("root")!;

// En producción el HTML ya viene pre-generado: lo "hidratamos".
// En desarrollo (npm run dev) el root está vacío y renderizamos normal.
if (container.hasChildNodes()) {
  hydrateRoot(container, <App />);
} else {
  createRoot(container).render(<App />);
}
