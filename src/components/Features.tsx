import { Activity, Globe, Zap, Shield } from "lucide-react";
import { Card } from "@/components/ui/card";

const features = [
  {
    icon: Activity,
    title: "Resultados ao Vivo",
    description: "Acompanhe todas as partidas em tempo real",
  },
  {
    icon: Globe,
    title: "Várias Ligas",
    description: "Cobertura completa de ligas mundiais",
  },
  {
    icon: Zap,
    title: "Atualizações rápidas",
    description: "Notificações instantâneas de gols",
  },
  {
    icon: Shield,
    title: "Aplicativo seguro",
    description: "Instalação 100% segura e confiável",
  },
];

const Features = () => {
  return (
    <section className="py-20 px-4">
      <div className="container mx-auto">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Por que escolher <span className="text-primary">Mega Jogos</span>?
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            O aplicativo mais completo para acompanhar o futebol mundial. Fique por dentro dos placares, estatísticas e muito mais.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
          {features.map((feature, index) => (
            <Card
              key={index}
              className="p-6 bg-[var(--gradient-card)] border-border/50 hover:border-primary/50 transition-all duration-500 hover:shadow-[var(--shadow-card)] hover:scale-110 hover:-translate-y-2 group animate-fade-in"
              style={{
                animationDelay: `${index * 0.1}s`,
                animationFillMode: 'both'
              }}
            >
              <div className="mb-4">
                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-primary to-primary-glow flex items-center justify-center group-hover:animate-glow-pulse group-hover:rotate-12 transition-transform duration-500">
                  <feature.icon className="w-7 h-7 text-primary-foreground" />
                </div>
              </div>
              <h3 className="text-xl font-bold mb-2 text-foreground group-hover:text-primary transition-colors duration-300">{feature.title}</h3>
              <p className="text-muted-foreground">{feature.description}</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;