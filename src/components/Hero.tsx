import { Link } from "react-router-dom";
import plugsPhoto from "@/assets/inicio2.jpg";
import { plugsData } from "@/data/plugsData";

/*
  Encabezado de página (PageHeader del design system PROKAR):
  tema Grafito, titular display-xl, dos acciones, el tapón con su cota
  de diámetro (DimensionCallout) y una franja de datos verificables.
  Nada se mueve solo.
*/

// Rango real de diámetros métricos del catálogo, para la cota.
const metricSizes = plugsData
  .flatMap((c) => c.items)
  .map((i) => /^([\d.]+)\s*MM$/i.exec(i.Tamaño_de_Sello.trim()))
  .filter((m): m is RegExpExecArray => m !== null)
  .map((m) => parseFloat(m[1]));
const sizeRange = metricSizes.length
  ? `Ø ${Math.min(...metricSizes)} – ${Math.max(...metricSizes)} MM`
  : "";

const specs = [
  { label: "Materiales", value: "Bronce · Acero · Inoxidable" },
  { label: "Medidas", value: "Métricas y estándar" },
  { label: "Referencia cruzada", value: "US Tool · Pioneer" },
];

const label = "font-mono text-xs font-medium uppercase tracking-[0.14em]";
const focus =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brass-light";

const Hero = () => {
  const scrollTo = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <section className="bg-graphite text-graphite-ink">
      <div className="container mx-auto px-6 pb-8 pt-24 md:px-8 md:pb-10 md:pt-28">
        <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-6">
          <div className="lg:col-span-6">
            <p className={`${label} text-brass-light`}>PROKAR® · Sellos para monoblock</p>

            <h1
              className="mt-6 font-display text-[3.25rem] font-bold uppercase leading-[0.92] sm:text-7xl lg:text-[5.5rem]"
              style={{ fontStretch: "125%", letterSpacing: "-0.01em" }}
            >
              Sello{" "}
              <br />
              exacto.
            </h1>

            <p className="mt-6 max-w-[44ch] text-lg leading-7 text-graphite-muted">
              Tapones de congelación de bronce, acero e inoxidable para reconstructoras, refaccionarias y talleres.
              Medidas métricas y estándar.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => scrollTo("order-form")}
                className={`inline-flex h-[52px] items-center rounded-[2px] bg-prokar px-8 text-base font-medium text-white transition-colors duration-150 hover:bg-prokar-hover ${focus}`}
              >
                Solicitar cotización
              </button>
              <Link
                to="/plugs-individuales"
                className={`inline-flex h-[52px] items-center gap-3 rounded-[2px] border border-graphite-muted/60 px-8 text-base font-medium text-graphite-ink transition-colors duration-150 hover:border-graphite-ink ${focus}`}
              >
                Ver catálogo{" "}
                <span className="font-mono font-normal" aria-hidden="true">
                  →
                </span>
              </Link>
            </div>
          </div>

          {/* Firma de la marca: el tapón con su cota de diámetro */}
          <figure className="relative mx-auto aspect-square w-full max-w-[360px] sm:max-w-[480px] lg:col-span-6 lg:mr-0 lg:max-w-[600px]">
            <div className="absolute inset-[7%] overflow-hidden rounded-full bg-graphite-2">
              <img
                src={plugsPhoto}
                alt="Tapones de congelación de latón con grabado PROKAR"
                width={1600}
                height={1200}
                loading="eager"
                className="h-full w-full scale-[1.6] object-cover [object-position:45%_62%] [transform-origin:45%_62%]"
              />
            </div>
            <svg
              className="absolute inset-0 h-full w-full overflow-visible text-brass-light"
              viewBox="0 0 100 100"
              aria-hidden="true"
            >
              <g stroke="currentColor" strokeWidth="1" fill="none">
                <line x1="7" y1="0" x2="7" y2="50" strokeDasharray="1.2 1.2" vectorEffect="non-scaling-stroke" />
                <line x1="93" y1="0" x2="93" y2="50" strokeDasharray="1.2 1.2" vectorEffect="non-scaling-stroke" />
                <line x1="7" y1="2.5" x2="93" y2="2.5" vectorEffect="non-scaling-stroke" />
              </g>
              <path d="M7 2.5 L10.5 1.1 L10.5 3.9 Z" fill="currentColor" />
              <path d="M93 2.5 L89.5 1.1 L89.5 3.9 Z" fill="currentColor" />
            </svg>
            {sizeRange && (
              <figcaption className="absolute left-1/2 top-[2.5%] -translate-x-1/2 -translate-y-1/2 whitespace-nowrap bg-graphite px-2 py-1 font-mono text-sm text-brass-light">
                {sizeRange}
              </figcaption>
            )}
          </figure>
        </div>

        <dl className="mt-10 grid border-t border-graphite-rule sm:grid-cols-3">
          {specs.map((s, i) => (
            <div key={s.label} className={`border-b border-graphite-rule py-3 ${i > 0 ? "sm:border-l sm:pl-4" : ""}`}>
              <dt className={`${label} text-[11px] text-graphite-muted`}>{s.label}</dt>
              <dd className="mt-1 font-mono text-[15px] leading-[22px] text-graphite-ink">{s.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
};

export default Hero;
