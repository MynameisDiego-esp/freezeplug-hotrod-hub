import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { SITE } from "@/config/site";
import { seoForPath } from "@/config/seo";

const setMeta = (selector: string, attr: string, value: string) => {
  const el = document.head.querySelector(selector);
  if (el) el.setAttribute(attr, value);
};

/** Mantiene título, descripción y canonical al navegar entre páginas sin recargar. */
export const useSeo = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    const seo = seoForPath(pathname);
    if (!seo) return; // página 404: se queda con su propio título
    const url = SITE.url + (seo.path === "/" ? "/" : seo.path);
    document.title = seo.title;
    setMeta('meta[name="description"]', "content", seo.description);
    setMeta('meta[property="og:title"]', "content", seo.title);
    setMeta('meta[property="og:description"]', "content", seo.description);
    setMeta('meta[property="og:url"]', "content", url);
    setMeta('link[rel="canonical"]', "href", url);
  }, [pathname]);
};
