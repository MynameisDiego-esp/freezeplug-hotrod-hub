import { useState } from "react";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Routes, Route } from "react-router-dom";
import { CartProvider } from "@/contexts/CartContext";
import FloatingCart from "@/components/FloatingCart";
import { useSeo } from "@/hooks/useSeo";
import Index from "./pages/Index";
import CatalogoSets from "./pages/CatalogoSets";
import PlugsIndividuales from "./pages/PlugsIndividuales";
import NotFound from "./pages/NotFound";

const SeoSync = () => {
  useSeo();
  return null;
};

/**
 * Todo el sitio sin el Router. El cliente lo envuelve en BrowserRouter (App.tsx)
 * y el build estático en StaticRouter (entry-server.tsx) para generar HTML por página.
 */
const AppRoutes = () => {
  const [queryClient] = useState(() => new QueryClient());
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <CartProvider>
          <Toaster />
          <Sonner />
          <SeoSync />
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/catalogo-sets" element={<CatalogoSets />} />
            <Route path="/plugs-individuales" element={<PlugsIndividuales />} />
            {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
            <Route path="*" element={<NotFound />} />
          </Routes>
          <FloatingCart />
        </CartProvider>
      </TooltipProvider>
    </QueryClientProvider>
  );
};

export default AppRoutes;
