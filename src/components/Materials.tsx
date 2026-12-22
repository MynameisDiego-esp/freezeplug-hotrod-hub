import { Link } from "react-router-dom";
import { ArrowUpRight, ShieldCheck, Ruler, Layers } from "lucide-react";
import stampedPlugs from "@/assets/inicio1.jpg";
import pipeImage from "@/assets/pipe.png";
import aceroInoxidableImage from "@/assets/acero-inoxidable.png";
import oroYZincImage from "@/assets/oro-y-zinc.png";
import aceroImage from "@/assets/acero.png";
import cobreImage from "@/assets/cobre.png";
import { plugsData } from "@/data/plugsData";

const totalPlugs = plugsData.reduce((n, c) => n + c.items.length, 0);

const materials = [
  { src: oroYZincImage, name: "Oro y zinc", note: "Acabado dorado" },
  { src: cobreImage, name: "Bronce", note: "Métricos e imperiales" },
  { src: aceroImage, name: "Acero", note: "Galvanizado" },
  { src: aceroInoxidableImage, name: "Inoxidable", note: "Alta resistencia" },
  { src: pipeImage, name: "Pipe plugs", note: "Roscados" },
];

const pillars = [
  {
    icon: ShieldCheck,
    title: "Resistencia a la corrosión",
    text: "Latón e inoxidable para sistemas de enfriamiento exigentes, marinos y de alto rendimiento.",
  },
  {
    icon: Ruler,
    title: "Medida exacta",
    text: "Diámetros métricos y estándar con referencia cruzada a US Tool y Pioneer.",
  },
  {
    icon: Layers,
    title: "Sets por aplicación",
    text: "Kits completos por marca, año y cilindrada para reconstruir sin buscar pieza por pieza.",
  },
];

const Materials = () => {
  return (
    <section id="materiales" className="surface-dark relative overflow-hidden py-24 md:py-32">
      <div className="container mx-auto px-6">
        <div className="grid items-center gap-16 lg:grid-cols-2">
          {/* Punto focal: el sello dorado */}
          <div className="relative mx-auto aspect-square w-full max-w-[520px]">
            <div className="absolute inset-[9%] overflow-hidden rounded-full bg-graphite-2 shadow-[inset_0_0_0_1px_hsl(var(--brass)),0_0_0_10px_hsl(var(--graphite)),0_0_0_11px_hsl(var(--graphite-rule))]">
              <img
                src={stampedPlugs}
                alt="Tapones de congelación de latón y acero"
                loading="lazy"
                className="h-full w-full scale-110 object-cover"
              />
            </div>
          </div>

          <div>
            <p className="eyebrow text-brass-light">El sello correcto</p>
            <h2 className="section-title mt-5">
              Un círculo de metal.
              <br />
              <span className="brass-text">Cero fugas.</span>
            </h2>
            <p className="mt-6 max-w-lg text-lg leading-relaxed text-graphite-muted">
              El tapón de congelación sella los conductos de fundición del monoblock. Si falla, el anticongelante se va y el
              motor se calienta. Por eso cada pieza PROKAR se fabrica con el material y la medida que tu aplicación necesita.
            </p>

            <ul className="mt-10 space-y-6">
              {pillars.map(({ icon: Icon, title, text }) => (
                <li key={title} className="flex gap-4">
                  <span className="mt-1 grid h-10 w-10 shrink-0 place-items-center rounded-full border border-brass/40 text-brass-light">
                    <Icon className="h-4 w-4" />
                  </span>
                  <div>
                    <h3 className="text-lg font-semibold text-white">{title}</h3>
                    <p className="mt-1 text-graphite-muted">{text}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Materiales */}
        <div className="mt-24 border-t border-graphite-rule pt-14">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h3 className="text-2xl font-semibold text-white md:text-3xl">Materiales disponibles</h3>
            <Link
              to="/plugs-individuales"
              className="group inline-flex items-center gap-2 text-sm font-medium tracking-wide text-brass-light hover:text-white"
            >
              Ver los {totalPlugs} números de parte
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>
          </div>

          <ul className="mt-10 grid grid-cols-2 gap-8 sm:grid-cols-3 lg:grid-cols-5">
            {materials.map((m) => (
              <li key={m.name}>
                <Link to="/plugs-individuales" className="group block text-center">
                  <span className="relative mx-auto block aspect-square w-full max-w-[180px] rounded-full p-[3px] brass-fill transition-transform duration-500 group-hover:-translate-y-1">
                    <span className="block h-full w-full overflow-hidden rounded-full bg-graphite">
                      <img
                        src={m.src}
                        alt={`Tapones de ${m.name.toLowerCase()}`}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                      />
                    </span>
                  </span>
                  <span className="mt-4 block font-display text-lg font-semibold text-white">{m.name}</span>
                  <span className="font-mono text-[0.68rem] uppercase tracking-[0.18em] text-graphite-muted">{m.note}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};

export default Materials;
