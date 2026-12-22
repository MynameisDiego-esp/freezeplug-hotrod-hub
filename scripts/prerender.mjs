// Genera un HTML estático por página (con contenido real, título y descripción
// propios), sitemap.xml y robots.txt. Se ejecuta solo con `npm run build`.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const dist = path.join(root, "dist");
const ssrDir = path.join(root, "dist-ssr");

const { render, ROUTES_SEO, SITE, CONTACT } = await import(
  pathToFileURL(path.join(ssrDir, "entry-server.js")).href
);

const template = fs.readFileSync(path.join(dist, "index.html"), "utf8");
const esc = (s) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
const pageUrl = (p) => SITE.url + (p === "/" ? "/" : p);

const orgJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: SITE.name,
  url: SITE.url + "/",
  logo: SITE.url + "/apple-touch-icon.png",
  email: CONTACT.email,
  ...(CONTACT.phoneDisplay ? { telephone: CONTACT.phoneDisplay } : {}),
  description: SITE.slogan,
};

for (const route of ROUTES_SEO) {
  const url = pageUrl(route.path);
  const appHtml = render(route.path);
  const jsonLd = [
    orgJsonLd,
    {
      "@context": "https://schema.org",
      "@type": "WebPage",
      name: route.title,
      description: route.description,
      url,
      inLanguage: "es-MX",
      isPartOf: { "@type": "WebSite", name: SITE.name, url: SITE.url + "/" },
    },
  ];

  let html = template
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${esc(route.title)}</title>`)
    .replace(/(<meta name="description" content=")[^"]*/, `$1${esc(route.description)}`)
    .replace(/(<meta property="og:title" content=")[^"]*/, `$1${esc(route.title)}`)
    .replace(/(<meta property="og:description" content=")[^"]*/, `$1${esc(route.description)}`)
    .replace(/(<meta property="og:url" content=")[^"]*/, `$1${url}`)
    .replace(/(<link rel="canonical" href=")[^"]*/, `$1${url}`)
    .replaceAll("https://prokar.mx", SITE.url)
    .replace(
      "<!--json-ld-->",
      `<script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g, "\\u003c")}</script>`
    )
    .replace("<!--app-html-->", appHtml);

  const outDir = route.path === "/" ? dist : path.join(dist, route.path);
  fs.mkdirSync(outDir, { recursive: true });
  fs.writeFileSync(path.join(outDir, "index.html"), html);
  console.log(`prerender: ${route.path} -> ${path.relative(root, path.join(outDir, "index.html"))}`);
}

// Página 404 (la usa .htaccess para rutas que no existen)
const notFound = template
  .replace(/<title>[\s\S]*?<\/title>/, `<title>Página no encontrada | ${SITE.name}</title>`)
  .replace("<!--json-ld-->", '<meta name="robots" content="noindex" />')
  .replace("<!--app-html-->", render("/404"));
fs.writeFileSync(path.join(dist, "404.html"), notFound);

const today = new Date().toISOString().slice(0, 10);
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${ROUTES_SEO.map(
  (r) => `  <url><loc>${pageUrl(r.path)}</loc><lastmod>${today}</lastmod><priority>${r.priority.toFixed(1)}</priority></url>`
).join("\n")}
</urlset>
`;
fs.writeFileSync(path.join(dist, "sitemap.xml"), sitemap);
fs.writeFileSync(path.join(dist, "robots.txt"), `User-agent: *\nAllow: /\n\nSitemap: ${SITE.url}/sitemap.xml\n`);

fs.rmSync(ssrDir, { recursive: true, force: true });
console.log("prerender: sitemap.xml, robots.txt y 404.html listos");
