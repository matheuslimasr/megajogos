import { Card } from "@/components/ui/card";
import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Carlos Silva",
    role: "Torcedor Palmeiras",
    content: "Melhor app de futebol que já usei! Os resultados são super rápidos e as notificações chegam na hora. Não consigo mais assistir jogos sem ele.",
    rating: 5,
    avatar: "CS",
  },
  {
    name: "Maria Santos",
    role: "Torcedora Flamengo",
    content: "Finalmente um app que mostra TODAS as ligas! Acompanho meu time na Libertadores e também os campeonatos europeus. Interface linda e fácil de usar.",
    rating: 5,
    avatar: "MS",
  },
  {
    name: "João Pedro",
    role: "Torcedor Corinthians",
    content: "As estatísticas são incríveis! Consigo ver tudo sobre os jogadores e times. Melhor que muito site por aí. Recomendo demais!",
    rating: 5,
    avatar: "JP",
  },
];

const Testimonials = () => {
  return (
    <section className="py-20 px-4 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-gradient-to-b from-primary/5 via-transparent to-primary/5"></div>
      <div className="absolute top-1/3 right-0 w-72 h-72 bg-primary/5 rounded-full blur-3xl animate-float"></div>
      
      <div className="container mx-auto max-w-7xl relative z-10">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            O que dizem nossos <span className="text-primary">usuários</span>
          </h2>
          <p className="text-xl text-muted-foreground">
            Milhares de torcedores já aprovaram. Confira os depoimentos!
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
          {testimonials.map((testimonial, index) => (
            <Card
              key={index}
              className="p-6 md:p-8 bg-[var(--gradient-card)] border-border/50 hover:border-primary/50 transition-all duration-500 hover:shadow-[var(--shadow-card)] hover:scale-105 hover:-translate-y-2 group animate-fade-in-left"
              style={{
                animationDelay: `${index * 0.15}s`,
                animationFillMode: 'both'
              }}
            >
              {/* Quote Icon */}
              <div className="mb-4 opacity-20 group-hover:opacity-30 transition-opacity duration-300">
                <Quote className="w-10 h-10 text-primary" />
              </div>

              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star
                    key={i}
                    className="w-5 h-5 text-primary fill-primary group-hover:scale-125 transition-transform duration-300"
                    style={{ transitionDelay: `${i * 0.05}s` }}
                  />
                ))}
              </div>

              {/* Content */}
              <p className="text-foreground mb-6 text-lg leading-relaxed">
                "{testimonial.content}"
              </p>

              {/* Author */}
              <div className="flex items-center gap-4 pt-4 border-t border-border/50">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-primary-glow flex items-center justify-center text-primary-foreground font-bold group-hover:animate-glow-pulse">
                  {testimonial.avatar}
                </div>
                <div>
                  <div className="font-bold text-foreground">{testimonial.name}</div>
                  <div className="text-sm text-muted-foreground">{testimonial.role}</div>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-12 animate-fade-in" style={{ animationDelay: '0.6s', animationFillMode: 'both' }}>
          <p className="text-muted-foreground text-lg">
            Junte-se a <span className="text-primary font-bold">500.000+</span> torcedores satisfeitos
          </p>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;