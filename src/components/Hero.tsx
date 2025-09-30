import { Button } from "@/components/ui/button";
import { Download, PlayCircle } from "lucide-react";
import heroImage from "@/assets/hero-stadium.jpg";

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div 
        className="absolute inset-0 z-0 animate-scale-in"
        style={{
          backgroundImage: `url(${heroImage})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-background/95 via-background/80 to-background"></div>
      </div>

      {/* Animated Glow Effect */}
      <div className="absolute inset-0 z-0 bg-[var(--gradient-glow)] animate-glow-pulse"></div>
      
      {/* Mesh Gradient */}
      <div className="absolute inset-0 z-0 bg-[var(--gradient-mesh)] opacity-50"></div>

      {/* Floating Decorative Elements */}
      <div className="absolute top-20 left-10 w-32 h-32 bg-primary/10 rounded-full blur-3xl animate-float"></div>
      <div className="absolute bottom-20 right-10 w-40 h-40 bg-primary/10 rounded-full blur-3xl animate-float-delay"></div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 py-20 text-center">
        <div className="max-w-4xl mx-auto space-y-8">
          <div className="animate-fade-in">
            <h1 className="text-5xl md:text-7xl font-bold bg-gradient-to-r from-primary via-primary-glow to-primary bg-clip-text text-transparent mb-4 animate-shimmer" style={{
              backgroundSize: '200% auto',
            }}>
              Mega Jogos
            </h1>
          </div>
          
          <h2 className="text-3xl md:text-5xl font-bold text-foreground animate-fade-in-slow">
            Resultados de futebol em tempo real
          </h2>
          
          <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto animate-fade-in" style={{ animationDelay: '0.2s', animationFillMode: 'both' }}>
            Baixe nosso aplicativo e fique por dentro de todos os resultados, estatísticas e notícias do mundo todo.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-8 animate-scale-in" style={{ animationDelay: '0.4s', animationFillMode: 'both' }}>
            <Button 
              size="lg" 
              className="group text-lg px-8 py-6 bg-gradient-to-r from-primary via-primary-glow to-primary hover:shadow-[var(--shadow-glow)] transition-all duration-500 hover:scale-110 animate-glow-pulse"
              style={{ backgroundSize: '200% auto' }}
            >
              <Download className="mr-2 h-5 w-5 group-hover:animate-bounce" />
              Baixar Aplicativo
            </Button>
            <Button 
              size="lg" 
              variant="outline"
              className="text-lg px-8 py-6 border-2 border-primary/50 hover:bg-primary/20 hover:border-primary transition-all duration-500 hover:scale-110 group"
            >
              <PlayCircle className="mr-2 h-5 w-5 group-hover:scale-125 transition-transform" />
              Ver Tutorial
            </Button>
          </div>
        </div>
      </div>

      {/* Decorative Bottom Gradient */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent z-10"></div>
    </section>
  );
};

export default Hero;