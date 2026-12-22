import { SITE } from "./site";

export interface RouteSeo {
  path: string;
  title: string;
  description: string;
  /** Prioridad en sitemap.xml (0.0 – 1.0) */
  priority: number;
}

// Una entrada por página. El script de build genera un HTML estático por ruta
// con este título/descripción, y el sitemap.xml a partir de esta lista.
export const ROUTES_SEO: RouteSeo[] = [
  {
    path: "/",
    title: `${SITE.name} | Tapones de Congelación Monobloque para Motores`,
    description:
      "PROKAR fabrica y distribuye tapones de congelación (freeze plugs) monobloque para muscle cars y motores de alto rendimiento. Sets por marca y tapones individuales. Cotiza tu pedido.",
    priority: 1.0,
  },
  {
    path: "/catalogo-sets",
    title: `Sets de Tapones de Congelación por Marca de Motor | ${SITE.name}`,
    description:
      "Catálogo de sets de tapones de congelación para Chevrolet, Ford, Chrysler/Mopar, AMC, Volvo y más. Busca por número de parte, año y aplicación del motor.",
    priority: 0.9,
  },
  {
    path: "/plugs-individuales",
    title: `Tapones de Congelación Individuales: Acero, Latón y Pipe Plugs | ${SITE.name}`,
    description:
      "Tapones de congelación individuales en acero, acero inoxidable, latón y pipe plugs, en medidas métricas y estándar. Pedido mínimo de mayoreo 500 piezas.",
    priority: 0.9,
  },
];

export const seoForPath = (path: string): RouteSeo | undefined => {
  const clean = path.length > 1 ? path.replace(/\/+$/, "") : path;
  return ROUTES_SEO.find((r) => r.path === clean);
};
