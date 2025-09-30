import { Users, Trophy, Star, Clock } from "lucide-react";

const stats = [
  { icon: Users, value: "500K+", label: "Downloads" },
  { icon: Trophy, value: "50+", label: "Ligas" },
  { icon: Star, value: "4.8★", label: "Avaliação" },
  { icon: Clock, value: "24/7", label: "Atualizações" },
];

const Stats = () => {
  return (
    <section className="py-20 px-4 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-primary/5 to-transparent"></div>
      
      <div className="container mx-auto relative z-10">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Todo o futebol no seu <span className="text-primary">bolso</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            O Mega Jogos oferece a experiência mais completa para você acompanhar seus times favoritos. De placares ao vivo a estatísticas detalhadas.
          </p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 max-w-5xl mx-auto">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="text-center group animate-scale-in hover:scale-110 transition-transform duration-500"
              style={{
                animationDelay: `${index * 0.15}s`,
                animationFillMode: 'both'
              }}
            >
              <div className="mb-4 inline-flex animate-float" style={{ animationDelay: `${index * 0.5}s` }}>
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary to-primary-glow flex items-center justify-center group-hover:animate-glow-pulse transition-all duration-500 group-hover:scale-125 group-hover:rotate-12">
                  <stat.icon className="w-8 h-8 text-primary-foreground" />
                </div>
              </div>
              <div className="text-4xl md:text-5xl font-bold text-primary mb-2 group-hover:scale-125 transition-transform duration-500">
                {stat.value}
              </div>
              <div className="text-muted-foreground text-lg">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Stats;