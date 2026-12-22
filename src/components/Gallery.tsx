import muscleCar1 from "@/assets/muscle-car-1.jpg";
import engineDetail from "@/assets/engine-detail.jpg";
import plugsOrganized from "@/assets/galeria1.jpg";
import plugsInstallation from "@/assets/galeria2.jpg";
import plugsVariety from "@/assets/freeze-plugs-variety.jpeg";

// Mosaico editorial: piezas grandes para los sellos (punto focal), autos como contexto.
const images = [
  { src: plugsVariety, alt: "Variedad de sellos en latón, acero y acero inoxidable", className: "md:col-span-2 md:row-span-2" },
  { src: plugsInstallation, alt: "Instalación profesional de sellos de congelación", className: "" },
  { src: engineDetail, alt: "Detalle de motor de alto rendimiento", className: "" },
  { src: muscleCar1, alt: "Muscle car clásico en exhibición", className: "" },
  { src: plugsOrganized, alt: "Set completo de sellos de motor organizados", className: "" },
];

const Gallery = () => {
  return (
    <section className="bg-secondary/60 py-24 md:py-32">
      <div className="container mx-auto px-6">
        <div className="mb-14 grid gap-6 md:grid-cols-2 md:items-end">
          <div>
            <p className="eyebrow">En el motor</p>
            <h2 className="section-title mt-4">
              Hechos para motores <span className="brass-text">que se respetan.</span>
            </h2>
          </div>
          <p className="text-lg text-muted-foreground md:justify-self-end md:max-w-md">
            Mecánicos, reconstructoras y entusiastas de muscle cars confían en PROKAR para sellar el bloque a la primera.
          </p>
        </div>

        <div className="grid auto-rows-[220px] grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-4">
          {images.map((image) => (
            <figure key={image.alt} className={`group relative overflow-hidden rounded-md ${image.className}`}>
              <img
                src={image.src}
                alt={image.alt}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <figcaption className="absolute inset-x-0 bottom-0 translate-y-2 bg-gradient-to-t from-graphite/85 to-transparent p-5 text-sm text-white opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                {image.alt}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Gallery;
