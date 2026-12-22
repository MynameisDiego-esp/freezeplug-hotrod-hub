import { useState } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import { Input } from "@/components/ui/input";
import { Accordion } from "@/components/ui/accordion";
import { Search } from "lucide-react";
import { useCart } from "@/contexts/CartContext";
import { toast } from "sonner";
import { plugsData, IndividualPlug } from "@/data/plugsData";
import { usePlugsFilter } from "@/hooks/usePlugsFilter";
import { CategoryAccordion } from "@/components/individual-plugs/CategoryAccordion";
import { PageHero } from "@/components/brand/PageHero";
import pipeImage from "@/assets/pipe.png";
import aceroInoxidableImage from "@/assets/acero-inoxidable.png";
import oroYZincImage from "@/assets/oro-y-zinc.png";
import aceroImage from "@/assets/acero.png";
import cobreImage from "@/assets/cobre.png";

const PlugsIndividuales = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [activeCategory, setActiveCategory] = useState<string>("");
  const { addItem, getItemQuantity, updateQuantity, items, removeItem } = useCart();
  
  const materialToCategoryMap: Record<string, string> = {
    "Pipe": "Pipe Plugs",
    "Acero Inoxidable": "Stainless Steel Cup Plugs",
    "Oro y Zinc": "Brass Cup Plugs",
    "Acero": "Steel Metric Cup Plugs",
    "Bronce": "Brass Metric Cup Plugs" // TODO: confirmar categoría de "Bronce"
  };
  
  const filteredCategories = usePlugsFilter(plugsData, searchTerm);

  const handleAddToCart = (plug: IndividualPlug, category: string, groupNumber: number) => {
    const details = [
      plug.tipo,
      plug.Diametro_recomendado_del_cilindro && plug.Diametro_recomendado_del_cilindro > 0 
        ? `Ø ${plug.Diametro_recomendado_del_cilindro}"` 
        : null
    ].filter(Boolean).join(" | ");
    
    addItem({
      id: plug.NumeroParte,
      name: `${plug.NumeroParte} - ${plug.Tamaño_de_Sello}`,
      type: 'individual',
      details: details || plug.Tamaño_de_Sello,
      category: category,
      groupNumber: groupNumber
    });
    toast.success("Agregado al carrito", {
      description: `${plug.NumeroParte} - ${plug.Tamaño_de_Sello}`
    });
  };

  const handleIncrement = (id: string) => {
    const currentQty = getItemQuantity(id);
    updateQuantity(id, currentQty + 1);
  };

  const handleDecrement = (id: string) => {
    const currentQty = getItemQuantity(id);
    updateQuantity(id, currentQty - 1);
  };

  const handleQuantityChange = (id: string, value: string) => {
    const numValue = parseInt(value);
    if (value === '' || isNaN(numValue)) {
      updateQuantity(id, 0);
    } else if (numValue >= 0) {
      updateQuantity(id, numValue);
    }
    // Si es negativo, no hacemos nada (ignoramos el valor)
  };

  const handleRemoveFromCart = (id: string) => {
    removeItem(id);
    toast.info("Eliminado del carrito");
  };

  const handleMaterialClick = (materialName: string) => {
    const categoryName = materialToCategoryMap[materialName];
    if (categoryName) {
      setActiveCategory(categoryName);
      setTimeout(() => {
        const element = document.getElementById(`category-${categoryName}`);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 100);
    }
  };

  return (
    <div className="min-h-screen">
      <Header />
      <main className="pt-20">
        <PageHero
          eyebrow="Catálogo · Tapones individuales"
          title={<>Tapones de congelación <span className="brass-text">individuales</span></>}
          description="Tapones de copa, cóncavos y pipe plugs en latón, acero e inoxidable. Medidas métricas y estándar para cada monoblock."
          image={oroYZincImage}
          imageAlt="Tapones de congelación de latón"
        />

        <section className="py-16 md:py-20 bg-background">
          <div className="container mx-auto px-6">
            <div className="max-w-6xl mx-auto">
              {/* Materiales: atajos a cada categoría */}
              <ul className="grid grid-cols-3 gap-6 sm:grid-cols-5">
                {[
                  { src: oroYZincImage, name: "Oro y Zinc" },
                  { src: cobreImage, name: "Bronce" },
                  { src: aceroImage, name: "Acero" },
                  { src: aceroInoxidableImage, name: "Acero Inoxidable" },
                  { src: pipeImage, name: "Pipe" },
                ].map((material) => (
                  <li key={material.name}>
                    <button
                      onClick={() => handleMaterialClick(material.name)}
                      className="group block w-full text-center"
                    >
                      <span className="mx-auto block aspect-square w-full max-w-[140px] rounded-full p-[2px] brass-fill transition-transform duration-500 group-hover:-translate-y-1">
                        <span className="block h-full w-full overflow-hidden rounded-full bg-graphite">
                          <img
                            src={material.src}
                            alt={`Tapones de ${material.name}`}
                            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                          />
                        </span>
                      </span>
                      <span className="mt-3 block font-display font-semibold">{material.name}</span>
                    </button>
                  </li>
                ))}
              </ul>

              {/* Condiciones de pedido */}
              <div className="mt-14 grid gap-4 md:grid-cols-2">
                <div className="rounded-md border border-border bg-card p-6 shadow-card">
                  <p className="eyebrow">Pedido mínimo</p>
                  <p className="mt-3 font-display text-2xl font-semibold">500 piezas por orden</p>
                  <p className="mt-1 text-sm text-muted-foreground">Para pedidos menores, consulta disponibilidad.</p>
                </div>
                <div className="rounded-md border border-primary/30 bg-secondary/70 p-6">
                  <p className="eyebrow">Condición obligatoria</p>
                  <p className="mt-3 font-display text-2xl font-semibold">100 piezas de segmentos prioritarios</p>
                  <p className="mt-1 text-sm text-muted-foreground">
                    Métricos de acero, pipe plugs, métricos de latón y cóncavos. Se marcan con ⚡ en el catálogo.
                  </p>
                </div>
              </div>

              <div className="mt-14 mb-8">
                <div className="relative max-w-md mx-auto">
                  <Search className="absolute left-0 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  <Input
                    type="text"
                    placeholder="Buscar por número de parte, diámetro, tipo..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    aria-label="Buscar tapones"
                    className="h-12 rounded-none border-0 border-b border-foreground/20 bg-transparent pl-7 text-base focus-visible:ring-0 focus-visible:ring-offset-0 focus-visible:border-primary"
                  />
                </div>
              </div>

              <Accordion 
                type="single" 
                collapsible 
                className="space-y-4"
                value={activeCategory}
                onValueChange={setActiveCategory}
              >
                {filteredCategories.map((category, categoryIndex) => (
                  <div key={categoryIndex} id={`category-${category.categoria}`}>
                    <CategoryAccordion
                      category={category}
                      items={items}
                      getItemQuantity={getItemQuantity}
                      onAddToCart={handleAddToCart}
                      onIncrement={handleIncrement}
                      onDecrement={handleDecrement}
                      onQuantityChange={handleQuantityChange}
                      onRemove={handleRemoveFromCart}
                    />
                  </div>
                ))}
              </Accordion>

              {filteredCategories.length === 0 && (
                <div className="text-center py-12">
                  <p className="text-muted-foreground text-lg">
                    No se encontraron productos que coincidan con tu búsqueda.
                  </p>
                </div>
              )}
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
};

export default PlugsIndividuales;
