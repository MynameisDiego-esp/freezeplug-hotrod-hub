import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Products from "@/components/Products";
import Materials from "@/components/Materials";
import Gallery from "@/components/Gallery";
import OrderForm from "@/components/OrderForm";
import ContactForm from "@/components/ContactForm";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import { PromotionPopup } from "@/components/PromotionPopup";

const Index = () => {
  const location = useLocation();

  useEffect(() => {
    // Soporta navegar con state ({ scrollTo }) o con hash (/#contact)
    const target = location.state?.scrollTo || location.hash.replace("#", "");
    if (target) {
      const timer = setTimeout(() => {
        document.getElementById(target)?.scrollIntoView({ behavior: 'smooth' });
      }, 50);
      return () => clearTimeout(timer);
    }
  }, [location]);

  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <Hero />
        <Products />
        <Materials />
        <Gallery />
        <OrderForm />
        <ContactForm />
      </main>
      <Footer />
      <WhatsAppButton />
      <PromotionPopup />
    </div>
  );
};

export default Index;
