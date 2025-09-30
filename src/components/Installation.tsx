import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Download, Smartphone, CheckCircle } from "lucide-react";

const steps = [
  {
    number: "1",
    title: "Clique no botão de download",
    description: "Inicie o processo de instalação",
  },
  {
    number: "2",
    title: "Permita a instalação",
    description: "Aceite as permissões necessárias",
  },
  {
    number: "3",
    title: "Abra o aplicativo",
    description: "Comece a acompanhar seus jogos",
  },
];

const Installation = () => {
  return (
    <section className="py-20 px-4">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Instalação em apenas <span className="text-primary">alguns passos</span>
          </h2>
          <p className="text-xl text-muted-foreground">
            Siga estes passos simples para instalar o Mega Jogos no seu dispositivo Android.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {steps.map((step, index) => (
            <Card
              key={index}
              className="p-8 bg-[var(--gradient-card)] border-border/50 hover:border-primary/50 transition-all duration-500 hover:shadow-[var(--shadow-card)] hover:scale-110 hover:-translate-y-2 relative overflow-hidden group animate-fade-in"
              style={{
                animationDelay: `${index * 0.2}s`,
                animationFillMode: 'both'
              }}
            >
              <div className="absolute top-4 right-4 text-7xl font-bold text-primary/10 group-hover:text-primary/20 group-hover:scale-125 transition-all duration-500">
                {step.number}
              </div>
              <div className="relative">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary to-primary-glow flex items-center justify-center mb-4 group-hover:animate-glow-pulse group-hover:rotate-12 transition-transform duration-500">
                  <CheckCircle className="w-6 h-6 text-primary-foreground" />
                </div>
                <h3 className="text-2xl font-bold mb-3 text-foreground group-hover:text-primary transition-colors duration-300">{step.title}</h3>
                <p className="text-muted-foreground">{step.description}</p>
              </div>
            </Card>
          ))}
        </div>

        <Card className="p-12 bg-gradient-to-r from-primary/10 via-primary/5 to-transparent border-primary/30 text-center animate-scale-in hover:shadow-[var(--shadow-glow)] transition-all duration-500">
          <div className="max-w-2xl mx-auto">
            <Smartphone className="w-16 h-16 mx-auto mb-6 text-primary animate-bounce-slow" />
            <h3 className="text-3xl font-bold mb-4">Pronto para começar?</h3>
            <p className="text-muted-foreground text-lg mb-8">
              Junte-se a milhares de fãs de futebol que já usam o Mega Jogos para acompanhar seus times favoritos.
            </p>
            <Button 
              size="lg" 
              className="text-lg px-10 py-6 bg-gradient-to-r from-primary to-primary-glow hover:shadow-[var(--shadow-glow)] transition-all duration-500 hover:scale-110 group"
            >
              <Download className="mr-2 h-6 w-6 group-hover:animate-bounce" />
              Baixar Agora
            </Button>
          </div>
        </Card>
      </div>
    </section>
  );
};

export default Installation;