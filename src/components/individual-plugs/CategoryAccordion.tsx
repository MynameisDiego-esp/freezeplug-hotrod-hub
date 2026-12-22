import { AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { PlugCategory, IndividualPlug } from "@/data/plugsData";
import { PlugCard } from "./PlugCard";
import { translateCategory } from "@/lib/utils";

interface CategoryAccordionProps {
  category: PlugCategory;
  items: any[];
  getItemQuantity: (id: string) => number;
  onAddToCart: (plug: IndividualPlug, category: string, groupNumber: number) => void;
  onIncrement: (id: string) => void;
  onDecrement: (id: string) => void;
  onQuantityChange: (id: string, value: string) => void;
  onRemove: (id: string) => void;
}

export const CategoryAccordion = ({
  category,
  items,
  getItemQuantity,
  onAddToCart,
  onIncrement,
  onDecrement,
  onQuantityChange,
  onRemove
}: CategoryAccordionProps) => {
  return (
    <AccordionItem 
      value={category.categoria}
      className="bg-card rounded-md border border-border shadow-card overflow-hidden"
    >
      <AccordionTrigger className="px-6 py-5 hover:bg-secondary/60 hover:no-underline">
        <div className="flex-1 text-left pr-4">
          <h3 className="text-xl font-semibold mb-1">
            {translateCategory(category.categoria)}
          </h3>
          <p className="text-sm text-muted-foreground font-normal">
            {category.descripcion}
          </p>
          <p className="mt-2 font-mono text-[0.68rem] uppercase tracking-[0.18em] text-primary">
            {category.items.length} productos disponibles
          </p>
        </div>
      </AccordionTrigger>
      <AccordionContent forceMount className="p-4 border-t border-border space-y-6">
        {category.items.reduce((acc, plug, plugIndex) => {
          const groupIndex = Math.floor(plugIndex / 5);
          if (!acc[groupIndex]) {
            acc[groupIndex] = [];
          }
          acc[groupIndex].push({ plug, plugIndex });
          return acc;
        }, [] as { plug: IndividualPlug; plugIndex: number }[][]).map((group, groupIndex) => {
          const groupNumber = groupIndex + 1;
          const isOddGroup = groupNumber % 2 === 1;
          
          return (
            <div key={groupIndex} className="space-y-3">
              <div className="flex items-center gap-2">
                <div className="h-px flex-1 bg-border" />
                <span className={`font-mono text-[0.68rem] uppercase tracking-[0.15em] px-2 ${isOddGroup ? 'text-primary' : 'text-muted-foreground'}`}>
                  Grupo {String(groupNumber).padStart(2, "0")}
                </span>
                <div className="h-px flex-1 bg-border" />
              </div>
              {group.map(({ plug, plugIndex }) => {
                const id = plug.NumeroParte;
                const quantity = getItemQuantity(id);
                
                return (
                  <PlugCard
                    key={plugIndex}
                    plug={plug}
                    quantity={quantity}
                    items={items}
                    onAddToCart={() => onAddToCart(plug, category.categoria, groupNumber)}
                    onIncrement={() => onIncrement(id)}
                    onDecrement={() => onDecrement(id)}
                    onQuantityChange={(value) => onQuantityChange(id, value)}
                    onRemove={() => onRemove(id)}
                  />
                );
              })}
            </div>
          );
        })}
      </AccordionContent>
    </AccordionItem>
  );
};
