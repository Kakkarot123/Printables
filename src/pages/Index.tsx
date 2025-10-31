import Hero from "@/components/Hero";
import Portfolio from "@/components/Portfolio";
import OrderForm from "@/components/OrderForm";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Hero />
      <Portfolio />
      <OrderForm />
      <Footer />
    </div>
  );
};

export default Index;
