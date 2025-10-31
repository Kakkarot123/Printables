import { Button } from "@/components/ui/button";
import heroImage from "@/assets/hero-image.jpg";

const Hero = () => {
  const scrollToOrders = () => {
    const orderSection = document.getElementById('orders');
    if (orderSection) {
      orderSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 z-0">
        <img 
          src={heroImage} 
          alt="Beautiful handmade planners and diaries workspace" 
          className="w-full h-full object-cover opacity-20"
        />
        <div className="absolute inset-0 warm-gradient opacity-10"></div>
      </div>
      
      <div className="relative z-10 text-center max-w-4xl mx-auto px-6">
        <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
          <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            Crafted with Love
          </span>
        </h1>
        
        <p className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-2xl mx-auto leading-relaxed">
          Beautiful custom diaries, planners, and albums designed to capture your most precious moments and organize your dreams.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Button 
            variant="hero" 
            size="lg" 
            onClick={scrollToOrders}
            className="text-lg px-8 py-6"
          >
            Start Your Custom Order
          </Button>
          
          <Button 
            variant="outline" 
            size="lg"
            onClick={() => {
              const portfolioSection = document.getElementById('portfolio');
              if (portfolioSection) {
                portfolioSection.scrollIntoView({ behavior: 'smooth' });
              }
            }}
            className="text-lg px-8 py-6"
          >
            View My Work
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Hero;