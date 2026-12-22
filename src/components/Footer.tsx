import { Mail, Phone, MapPin, MessageCircle } from "lucide-react";
import { Link } from "react-router-dom";
import { SITE, CONTACT, whatsappUrl } from "@/config/site";

const linkClass = "text-background/80 hover:text-primary transition-colors";

const Footer = () => {
  const wa = whatsappUrl();
  return (
    <footer className="bg-foreground text-background py-12 border-t-4 border-primary">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Company Info */}
          <div>
            <h3 className="text-2xl font-black text-primary mb-4">{SITE.name}</h3>
            <p className="text-background/80 mb-4">
              Tapones de congelación monobloque premium para muscle cars y motores de alto rendimiento. Calidad diseñada
              para confiabilidad.
            </p>
          </div>

          {/* Quick Links */}
          <nav aria-label="Enlaces del pie de página">
            <h4 className="text-lg font-bold mb-4 text-primary">Enlaces Rápidos</h4>
            <ul className="space-y-2">
              <li><Link to="/catalogo-sets" className={linkClass}>Catálogo de Sets</Link></li>
              <li><Link to="/plugs-individuales" className={linkClass}>Tapones Individuales</Link></li>
              <li><Link to="/" state={{ scrollTo: "order-form" }} className={linkClass}>Realizar Pedido</Link></li>
              <li><Link to="/" state={{ scrollTo: "contact" }} className={linkClass}>Contáctanos</Link></li>
            </ul>
          </nav>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-bold mb-4 text-primary">Contacto</h4>
            <ul className="space-y-3">
              <li className="flex items-center gap-2 text-background/80">
                <Mail className="w-5 h-5 text-primary" />
                <a href={`mailto:${CONTACT.email}`} className="hover:text-primary">{CONTACT.email}</a>
              </li>
              {wa && (
                <li className="flex items-center gap-2 text-background/80">
                  <MessageCircle className="w-5 h-5 text-primary" />
                  <a href={wa} target="_blank" rel="noopener noreferrer" className="hover:text-primary">WhatsApp</a>
                </li>
              )}
              {CONTACT.phoneDisplay && (
                <li className="flex items-center gap-2 text-background/80">
                  <Phone className="w-5 h-5 text-primary" />
                  <a href={`tel:${CONTACT.phoneDisplay.replace(/[^\d+]/g, "")}`} className="hover:text-primary">{CONTACT.phoneDisplay}</a>
                </li>
              )}
              {CONTACT.address && (
                <li className="flex items-center gap-2 text-background/80">
                  <MapPin className="w-5 h-5 text-primary" />
                  <span>{CONTACT.address}</span>
                </li>
              )}
            </ul>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-background/20 text-center text-background/60">
          <p>&copy; {new Date().getFullYear()} {SITE.legalName}. Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
