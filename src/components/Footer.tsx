import { Mail, Phone, MapPin, MessageCircle } from "lucide-react";
import { Link } from "react-router-dom";
import { SITE, CONTACT, whatsappUrl } from "@/config/site";
import logoProkar from "@/assets/logo-prokar-red.png";

const linkClass = "text-graphite-muted hover:text-brass-light transition-colors";

const Footer = () => {
  const wa = whatsappUrl();
  return (
    <footer className="surface-dark pt-20 pb-10">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-[1.4fr_1fr_1fr]">
          {/* Company Info */}
          <div>
            <img src={logoProkar} alt={SITE.name} width={600} height={348} loading="lazy" className="h-14 w-auto" />
            <p className="mt-6 max-w-sm text-graphite-muted leading-relaxed">
              Tapones de congelación monobloque premium para muscle cars y motores de alto rendimiento. Calidad diseñada
              para confiabilidad.
            </p>
          </div>

          {/* Quick Links */}
          <nav aria-label="Enlaces del pie de página">
            <h4 className="eyebrow mb-5 text-brass-light">Enlaces Rápidos</h4>
            <ul className="space-y-3">
              <li><Link to="/catalogo-sets" className={linkClass}>Catálogo de Sets</Link></li>
              <li><Link to="/plugs-individuales" className={linkClass}>Tapones Individuales</Link></li>
              <li><Link to="/" state={{ scrollTo: "order-form" }} className={linkClass}>Realizar Pedido</Link></li>
              <li><Link to="/" state={{ scrollTo: "contact" }} className={linkClass}>Contáctanos</Link></li>
            </ul>
          </nav>

          {/* Contact Info */}
          <div>
            <h4 className="eyebrow mb-5 text-brass-light">Contacto</h4>
            <ul className="space-y-3">
              <li className="flex items-center gap-2 text-graphite-muted">
                <Mail className="w-5 h-5 text-brass-light" />
                <a href={`mailto:${CONTACT.email}`} className="hover:text-brass-light">{CONTACT.email}</a>
              </li>
              {wa && (
                <li className="flex items-center gap-2 text-graphite-muted">
                  <MessageCircle className="w-5 h-5 text-brass-light" />
                  <a href={wa} target="_blank" rel="noopener noreferrer" className="hover:text-brass-light">WhatsApp</a>
                </li>
              )}
              {CONTACT.phoneDisplay && (
                <li className="flex items-center gap-2 text-graphite-muted">
                  <Phone className="w-5 h-5 text-brass-light" />
                  <a href={`tel:${CONTACT.phoneDisplay.replace(/[^\d+]/g, "")}`} className="hover:text-brass-light">{CONTACT.phoneDisplay}</a>
                </li>
              )}
              {CONTACT.address && (
                <li className="flex items-center gap-2 text-graphite-muted">
                  <MapPin className="w-5 h-5 text-brass-light" />
                  <span>{CONTACT.address}</span>
                </li>
              )}
            </ul>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-2 border-t border-graphite-rule pt-8 text-sm text-graphite-muted md:flex-row md:justify-between">
          <p>&copy; {new Date().getFullYear()} {SITE.legalName}. Todos los derechos reservados.</p>
          <p className="font-mono text-xs uppercase tracking-[0.2em]">Sellos para monoblock · Desde 1967</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
