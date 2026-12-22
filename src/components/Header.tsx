import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";
import logoProkar from "@/assets/logo-prokar-red.png";

const pageLinks = [
  { to: "/catalogo-sets", label: "Sets por motor" },
  { to: "/plugs-individuales", label: "Tapones individuales" },
];

const sectionLinks = [
  { id: "products", label: "Productos" },
  { id: "order-form", label: "Cotizar" },
];

const linkBase =
  "relative py-1 text-sm font-medium tracking-wide text-graphite-ink transition-colors hover:text-white after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:origin-left after:scale-x-0 after:bg-brass-light after:transition-transform hover:after:scale-x-100";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setIsMenuOpen(false), [location.pathname]);

  const scrollToSection = (id: string) => {
    if (location.pathname === "/") {
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    } else {
      navigate("/", { state: { scrollTo: id } });
    }
    setIsMenuOpen(false);
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-colors duration-300 ${
        scrolled || isMenuOpen ? "border-b border-graphite-rule bg-graphite" : "border-b border-transparent bg-graphite"
      }`}
    >
      <div className="container mx-auto px-6">
        <div className="flex h-20 items-center justify-between">
          <Link to="/" className="flex items-center" aria-label="PROKAR – inicio">
            <img src={logoProkar} alt="PROKAR" width={600} height={348} className="h-11 w-auto md:h-12" />
          </Link>

          {/* Escritorio */}
          <nav className="hidden items-center gap-8 md:flex" aria-label="Principal">
            <button onClick={() => scrollToSection(sectionLinks[0].id)} className={linkBase}>
              {sectionLinks[0].label}
            </button>
            {pageLinks.map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                className={({ isActive }) => `${linkBase} ${isActive ? "text-white after:scale-x-100" : ""}`}
              >
                {l.label}
              </NavLink>
            ))}
            <button onClick={() => scrollToSection("contact")} className={linkBase}>
              Contacto
            </button>
            <Button variant="primary" size="sm" className="h-10 px-5" onClick={() => scrollToSection("order-form")}>
              Solicitar cotización
            </Button>
          </nav>

          <button
            className="text-white md:hidden"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label={isMenuOpen ? "Cerrar menú" : "Abrir menú"}
            aria-expanded={isMenuOpen}
          >
            {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Móvil */}
        {isMenuOpen && (
          <nav className="space-y-1 border-t border-graphite-rule pb-6 pt-4 md:hidden" aria-label="Principal móvil">
            {location.pathname !== "/" && (
              <Link to="/" className="block py-3 font-display text-lg text-graphite-ink">
                Inicio
              </Link>
            )}
            <button onClick={() => scrollToSection("products")} className="block w-full py-3 text-left font-display text-lg text-graphite-ink">
              Productos
            </button>
            {pageLinks.map((l) => (
              <Link key={l.to} to={l.to} className="block py-3 font-display text-lg text-graphite-ink">
                {l.label}
              </Link>
            ))}
            <button onClick={() => scrollToSection("contact")} className="block w-full py-3 text-left font-display text-lg text-graphite-ink">
              Contacto
            </button>
            <Button variant="primary" className="mt-3 h-12 w-full" onClick={() => scrollToSection("order-form")}>
              Solicitar cotización
            </Button>
          </nav>
        )}
      </div>
    </header>
  );
};

export default Header;
