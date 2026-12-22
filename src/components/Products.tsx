import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Search, ShoppingCart, Plus, Minus } from "lucide-react";
import { useCart } from "@/contexts/CartContext";
import { toast } from "sonner";

// Importaciones de imágenes
import fzb1Image from "@/assets/FZB-12.jpg";
import fzb2Image from "@/assets/FZB-2.jpg";
import fzb3And4Image from "@/assets/FZB-3-AND-4-2.jpg";
import fss1Image from "@/assets/FSS-1-2.jpg";
import fzb10Image from "@/assets/doble-storage-cart-2.jpg";

interface Product {
  id: string;
  name: string;
  size: string;
  material: string;
  description: string;
  image: string;
}

const products: Product[] = [
  {
    id: "FZB-1",
    name: "Brass Dodge Assortment Case",
    size: "1.5\" - 2.0\"",
    material: "Latón",
    description: "Set completo para motores small block",
    image: fzb1Image
  },
  {
    id: "FZB-2",
    name: "Brass Toyota Assortment Case",
    size: "2.0\" - 2.5\"",
    material: "Latón",
    description: "Construcción robusta de latón para V8 big block",
    image: fzb2Image
  },
  {
    id: "FZB-3",
    name: "Brass Chevrolet Assortment Case",
    size: "Varios",
    material: "Latón",
    description: "Acero inoxidable premium para construcciones de alto rendimiento",
    image: fzb3And4Image
  },
  {
    id: "FZB-4",
    name: "Brass Ford Assortment Case",
    size: "1.0\" - 2.5\"",
    material: "Latón",
    description: "Kit versátil para varias aplicaciones de motor",
    image: fzb3And4Image
  },
  {
    id: "FSS-1",
    name: "Stainless Steel Assortment Case",
    size: "2.0\" - 2.25\"",
    material: "Acero Inoxidable",
    description: "Aluminio ligero para aplicaciones de carreras",
    image: fss1Image
  },
  {
    id: "FZB-10",
    name: "Brass Complete Shop Stock Cart",
    size: "1.75\" - 2.5\"",
    material: "Latón",
    description: "Este carro completo de tapones de latón está diseñado para cubrir todas tus necesidades en el taller.",
    image: fzb10Image
  },
];

const Products = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const { items, addItem, updateQuantity } = useCart();

  const filteredProducts = products.filter(product =>
    product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    product.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
    product.material.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getItemQuantity = (id: string) => {
    const item = items.find(i => i.id === id);
    return item ? item.quantity : 0;
  };

  const handleAddToCart = (product: Product) => {
    addItem({
      id: product.id,
      name: product.name,
      type: 'product',
      details: `${product.size} | ${product.material}`
    });
    toast.success("Agregado al carrito", {
      description: product.name
    });
  };

  const handleIncrement = (id: string) => {
    const currentQty = getItemQuantity(id);
    updateQuantity(id, currentQty + 1);
  };

  const handleDecrement = (id: string) => {
    const currentQty = getItemQuantity(id);
    if (currentQty > 0) {
      updateQuantity(id, currentQty - 1);
    }
  };

  const handleQuantityChange = (id: string, value: string) => {
    const numValue = parseInt(value) || 0;
    if (numValue >= 0) {
      updateQuantity(id, numValue);
    }
  };

  return (
    <section id="products" className="py-24 md:py-32 bg-background">
      <div className="container mx-auto px-6">
        <div className="mb-14 flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="eyebrow">Estuches surtidos</p>
            <h2 className="section-title mt-4">
              Todo el surtido, <span className="brass-text">listo para el taller.</span>
            </h2>
            <p className="mt-5 text-lg text-muted-foreground">
              Estuches y carros organizados por marca para reconstructoras y refaccionarias.
            </p>
          </div>

          <div className="relative w-full md:max-w-xs">
            <Search className="absolute left-0 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              type="text"
              placeholder="Buscar estuche o material"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              aria-label="Buscar productos"
              className="h-11 rounded-none border-0 border-b border-foreground/20 bg-transparent pl-7 text-base focus-visible:ring-0 focus-visible:ring-offset-0 focus-visible:border-primary"
            />
          </div>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 gap-x-8 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
          {filteredProducts.map((product) => {
            const quantity = getItemQuantity(product.id);
            return (
              <article key={product.id} className="group flex flex-col">
                <div className="relative aspect-[4/3] overflow-hidden rounded-md bg-muted">
                  <img
                    src={product.image}
                    alt={product.name}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <span className="absolute left-4 top-4 rounded-full bg-graphite/85 px-3 py-1 font-mono text-[0.68rem] tracking-[0.15em] text-brass-light backdrop-blur">
                    {product.id}
                  </span>
                </div>

                <div className="flex flex-1 flex-col pt-6">
                  <h3 className="text-xl font-semibold">{product.name}</h3>
                  <p className="mt-2 text-muted-foreground">{product.description}</p>
                  <dl className="mt-5 grid grid-cols-2 border-y border-border py-3 text-sm">
                    <div>
                      <dt className="font-mono text-[0.65rem] uppercase tracking-[0.18em] text-muted-foreground">Medida</dt>
                      <dd className="mt-0.5 font-medium">{product.size}</dd>
                    </div>
                    <div>
                      <dt className="font-mono text-[0.65rem] uppercase tracking-[0.18em] text-muted-foreground">Material</dt>
                      <dd className="mt-0.5 font-medium">{product.material}</dd>
                    </div>
                  </dl>
                  <div className="mt-5">
                  {quantity === 0 ? (
                    <Button
                      variant="dark"
                      className="h-11 w-full"
                      onClick={() => handleAddToCart(product)}
                    >
                      <ShoppingCart />
                      Agregar a cotización
                    </Button>
                  ) : (
                    <div className="flex items-center justify-center gap-2 bg-muted rounded-md p-2">
                      <Button
                        size="icon"
                        variant="ghost"
                        onClick={() => handleDecrement(product.id)}
                      >
                        <Minus className="w-4 h-4" />
                      </Button>
                      <Input
                        type="number"
                        min="0"
                        value={quantity}
                        onChange={(e) => handleQuantityChange(product.id, e.target.value)}
                        className="w-16 text-center font-bold h-8 px-1"
                      />
                      <Button
                        size="icon"
                        variant="ghost"
                        onClick={() => handleIncrement(product.id)}
                      >
                        <Plus className="w-4 h-4" />
                      </Button>
                    </div>
                  )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {filteredProducts.length === 0 && (
          <div className="text-center py-12">
            <p className="text-muted-foreground text-lg">No se encontraron productos. Intenta con otro término de búsqueda.</p>
          </div>
        )}
      </div>
    </section>
  );
};

export default Products;