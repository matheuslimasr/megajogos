import { Card } from "@/components/ui/card";
import { Play } from "lucide-react";

const VideoTutorial = () => {
  return (
    <section className="py-20 px-4 relative overflow-hidden">
      {/* Background Decorations */}
      <div className="absolute inset-0 bg-[var(--gradient-mesh)] opacity-30"></div>
      <div className="absolute top-1/4 left-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl animate-float"></div>
      <div className="absolute bottom-1/4 right-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl animate-float-delay"></div>
      
      <div className="container mx-auto max-w-5xl relative z-10">
        <div className="text-center mb-12 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Veja como é <span className="text-primary">fácil instalar</span>
          </h2>
          <p className="text-xl text-muted-foreground">
            Assista nosso tutorial rápido e comece a usar em minutos
          </p>
        </div>

        <Card className="relative overflow-hidden bg-[var(--gradient-card)] border-primary/30 group animate-scale-in hover:shadow-[var(--shadow-glow)] transition-all duration-500">
          {/* Video Thumbnail */}
          <div className="relative aspect-video bg-gradient-to-br from-primary/20 to-background">
            {/* Play Button Overlay */}
            <div className="absolute inset-0 flex items-center justify-center bg-background/40 group-hover:bg-background/20 transition-all duration-500 cursor-pointer">
              <div className="relative">
                <div className="absolute inset-0 bg-primary/30 rounded-full blur-2xl animate-glow-pulse"></div>
                <div className="relative w-20 h-20 md:w-24 md:h-24 rounded-full bg-gradient-to-br from-primary to-primary-glow flex items-center justify-center group-hover:scale-125 transition-transform duration-500 animate-bounce-slow">
                  <Play className="w-10 h-10 md:w-12 md:h-12 text-primary-foreground ml-1" fill="currentColor" />
                </div>
              </div>
            </div>

            {/* Video Info Overlay */}
            <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-background via-background/80 to-transparent">
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-primary animate-pulse"></div>
                <span className="text-sm text-muted-foreground">Tutorial • 2:30 min</span>
              </div>
              <h3 className="text-xl font-bold mt-2 text-foreground">Como instalar o Mega Jogos</h3>
            </div>
          </div>

          {/* Bottom Info */}
          <div className="p-6 border-t border-border/50">
            <div className="flex flex-wrap gap-4 justify-center text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-primary"></div>
                <span>Instalação em 3 passos</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-primary"></div>
                <span>Compatível com Android</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-primary"></div>
                <span>100% Seguro</span>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </section>
  );
};

export default VideoTutorial;