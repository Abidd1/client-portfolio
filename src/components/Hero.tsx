import { Button } from "@/components/ui/button";
import { ArrowDown } from "lucide-react";
import heroBg from "@/assets/hero-bg.jpg";

const Hero = () => {
  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-hero opacity-95" />
      
      {/* Background Image */}
      <div 
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage: `url(${heroBg})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      />

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 text-center animate-fade-in">
        <h1 className="text-5xl md:text-7xl font-bold text-white mb-6">
          Muhammad Awais Raza
        </h1>
        <p className="text-xl md:text-2xl text-white/90 mb-4 font-light">
          Graphic Designer & Digital Marketer
        </p>
        <p className="text-lg md:text-xl text-white/80 mb-8 max-w-2xl mx-auto">
          Transforming brands through creative design and strategic digital marketing
        </p>
        
        <div className="flex gap-4 justify-center flex-wrap">
          <Button 
            size="lg"
            className="bg-white text-primary hover:bg-white/90 shadow-glow"
            onClick={() => scrollToSection("services")}
          >
            View Services
          </Button>
          <Button 
            size="lg"
            variant="outline"
            className="border-white text-white hover:bg-white hover:text-primary"
            onClick={() => scrollToSection("contact")}
          >
            Get In Touch
          </Button>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-float">
          <ArrowDown className="w-6 h-6 text-white/60" />
        </div>
      </div>
    </section>
  );
};

export default Hero;
