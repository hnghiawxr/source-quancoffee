import { Button } from "@/components/ui/button";
import heroImage from "@/assets/hero-coffee.jpg";
import { Coffee } from "lucide-react";

const Hero = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${heroImage})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/70 to-background" />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 text-center pt-20">
        <div className="max-w-4xl mx-auto space-y-8 animate-fade-in">
          <div className="flex justify-center mb-6">
            <Coffee className="h-16 w-16 text-primary animate-pulse" />
          </div>
          
          <h1 className="font-serif text-5xl md:text-7xl font-bold text-foreground leading-tight">
            Nơi Hương Vị
            <br />
            <span className="text-primary">Café Thăng Hoa</span>
          </h1>
          
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Mỗi tách cà phê là một câu chuyện, mỗi hương vị là một kỷ niệm. 
            Hãy đến và trải nghiệm sự khác biệt tại The Aroma.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
            <Button size="lg" className="text-lg px-8 shadow-lg hover:shadow-xl transition-all duration-300">
              Khám phá thực đơn
            </Button>
            <Button 
              variant="outline" 
              size="lg" 
              className="text-lg px-8 border-2 hover:bg-primary hover:text-primary-foreground transition-all duration-300"
            >
              Đặt bàn ngay
            </Button>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-primary rounded-full flex items-start justify-center p-2">
          <div className="w-1 h-3 bg-primary rounded-full animate-pulse" />
        </div>
      </div>
    </section>
  );
};

export default Hero;
