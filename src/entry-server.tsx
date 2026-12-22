// Solo se usa en el build (npm run build) para pre-generar el HTML de cada página.
import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom/server";
import AppRoutes from "./AppRoutes";

export { ROUTES_SEO } from "./config/seo";
export { SITE, CONTACT } from "./config/site";

export const render = (url: string) =>
  renderToString(
    <StaticRouter location={url}>
      <AppRoutes />
    </StaticRouter>
  );
