import { createContext, useContext, useEffect, useRef, useState, ReactNode } from 'react';

export interface CartItem {
  id: string;
  name: string;
  quantity: number;
  type: 'set' | 'product' | 'individual';
  details?: string;
  category?: string;
  groupNumber?: number;
}

interface CartContextType {
  items: CartItem[];
  addItem: (item: Omit<CartItem, 'quantity'>) => void;
  removeItem: (id: string) => void;
  updateQuantity: (id: string, quantity: number) => void;
  clearCart: () => void;
  getTotalItems: () => number;
  getTotalPlugs: () => number;
  getItemQuantity: (id: string) => number;
  getBinarySegmentCount: () => number;
  canSubmitOrder: () => { valid: boolean; message?: string };
}

const BINARY_SEGMENTS = [
  "Steel Metric Cup Plugs",
  "Pipe Plugs", 
  "Brass Metric Cup Plugs",
  "Concave Cup Plugs"
];

const MIN_BINARY_SEGMENTS = 100;
const MIN_TOTAL_ORDER = 500;
const CART_STORAGE_KEY = 'prokar-cart';

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider = ({ children }: { children: ReactNode }) => {
  const [items, setItems] = useState<CartItem[]>([]);
  const loaded = useRef(false);

  // Guardar el carrito en el navegador para que no se pierda al recargar.
  // Se lee en un efecto (no en el estado inicial) para que coincida con el HTML pre-generado.
  useEffect(() => {
    try {
      const saved = localStorage.getItem(CART_STORAGE_KEY);
      if (saved) setItems(JSON.parse(saved));
    } catch { /* carrito guardado inválido: se ignora */ }
    loaded.current = true;
  }, []);

  useEffect(() => {
    if (!loaded.current) return;
    try { localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items)); } catch { /* sin espacio / modo privado */ }
  }, [items]);

  const addItem = (item: Omit<CartItem, 'quantity'>) => {
    setItems(prev => {
      const existingItem = prev.find(i => i.id === item.id);
      if (existingItem) {
        return prev.map(i =>
          i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i
        );
      }
      return [...prev, { ...item, quantity: 1 }];
    });
  };

  const removeItem = (id: string) => {
    setItems(prev => prev.filter(item => item.id !== id));
  };

  const updateQuantity = (id: string, quantity: number) => {
    setItems(prev =>
      prev.map(item => (item.id === id ? { ...item, quantity: Math.max(0, quantity) } : item))
    );
  };

  const clearCart = () => {
    setItems([]);
  };

  const getTotalItems = () => {
    return items.reduce((total, item) => total + item.quantity, 0);
  };

  const getTotalPlugs = () => {
    return items.filter(item => item.type === 'individual').reduce((total, item) => total + item.quantity, 0);
  };

  const getItemQuantity = (id: string) => {
    return items.find(item => item.id === id)?.quantity || 0;
  };

  const getBinarySegmentCount = () => {
    return items
      .filter(item => 
        item.category && 
        BINARY_SEGMENTS.includes(item.category) &&
        item.groupNumber !== undefined &&
        item.groupNumber % 2 === 1 // Solo grupos impares
      )
      .reduce((total, item) => total + item.quantity, 0);
  };

  const canSubmitOrder = () => {
    const totalPlugs = getTotalPlugs();
    const binarySegmentCount = getBinarySegmentCount();

    // Las reglas de mínimo aplican a tapones individuales. Un pedido solo de sets
    // o productos puede pasar directo a solicitar cotización.
    if (totalPlugs === 0) {
      return { valid: items.some(item => item.quantity > 0) };
    }

    if (totalPlugs < MIN_TOTAL_ORDER) {
      return {
        valid: false,
        message: `Pedido mínimo de ${MIN_TOTAL_ORDER} sellos. Actual: ${totalPlugs}`
      };
    }

    if (binarySegmentCount < MIN_BINARY_SEGMENTS) {
      return {
        valid: false,
        message: `Debes incluir mínimo ${MIN_BINARY_SEGMENTS} sellos de segmentos prioritarios. Actual: ${binarySegmentCount}`
      };
    }

    return { valid: true };
  };

  return (
    <CartContext.Provider
      value={{ 
        items, 
        addItem, 
        removeItem, 
        updateQuantity, 
        clearCart, 
        getTotalItems, 
        getTotalPlugs, 
        getItemQuantity,
        getBinarySegmentCount,
        canSubmitOrder
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within CartProvider');
  }
  return context;
};
