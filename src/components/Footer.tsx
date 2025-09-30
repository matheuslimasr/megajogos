const Footer = () => {
  return (
    <footer className="py-12 px-4 border-t border-border/50">
      <div className="container mx-auto">
        <div className="text-center">
          <h3 className="text-2xl font-bold mb-2 bg-gradient-to-r from-primary to-primary-glow bg-clip-text text-transparent">
            Mega Jogos
          </h3>
          <p className="text-muted-foreground mb-6">
            Resultados de futebol em tempo real
          </p>
          <div className="flex flex-wrap justify-center gap-6 text-sm text-muted-foreground">
            <a href="#" className="hover:text-primary transition-colors duration-300">Privacidade</a>
            <a href="#" className="hover:text-primary transition-colors duration-300">Termos de Uso</a>
            <a href="#" className="hover:text-primary transition-colors duration-300">Contato</a>
            <a href="#" className="hover:text-primary transition-colors duration-300">Suporte</a>
          </div>
          <p className="text-sm text-muted-foreground mt-8">
            © 2025 Mega Jogos. Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;