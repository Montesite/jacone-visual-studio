import { Button } from "@/components/ui/button";
import { MessageCircle, Store } from "lucide-react";
import { Link } from "react-router-dom";
import heroLogo from "@/assets/hero-logo.png";
import heroBackground from "@/assets/hero-background.jpg";
const Hero = () => {
  return <section id="inicio" className="min-h-screen flex items-center justify-center relative overflow-hidden pt-16 md:pt-20 px-4">
      <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: `url(${heroBackground})` }}></div>
      <div className="absolute inset-0 bg-background/80 backdrop-blur-sm"></div>
      <div className="absolute inset-0 bg-gradient-multi opacity-10"></div>
      
      <div className="container mx-auto relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <div className="mb-8 animate-fade-in flex justify-center">
            <div className="relative inline-block">
              <div className="absolute inset-4 md:inset-6 lg:inset-8 bg-white rounded-full -z-10"></div>
              <img src={heroLogo} alt="Logo Gráfica Jaconé" className="h-64 md:h-80 lg:h-96 w-auto relative z-10" />
            </div>
          </div>
          
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 bg-gradient-multi bg-clip-text text-transparent animate-fade-in">
            Gráfica Jaconé
          </h1>
          
          <h2 className="text-xl md:text-2xl lg:text-3xl text-foreground/90 mb-8 animate-fade-in font-light">
            Transformando ideias em experiências visuais marcantes
          </h2>
          
          <p className="text-lg md:text-xl text-muted-foreground mb-10 max-w-2xl mx-auto animate-fade-in">
            Há mais de 10 anos oferecendo soluções criativas e inovadoras em comunicação visual com excelência, qualidade e compromisso.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in">
            <Button size="lg" className="bg-primary/10 text-primary border-2 border-primary/60 hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all" onClick={() => {
            const element = document.getElementById("contato");
            element?.scrollIntoView({
              behavior: "smooth"
            });
          }}>
              Fale conosco
            </Button>
            
            <Button size="lg" className="bg-cyan/10 text-cyan border-2 border-cyan/60 hover:bg-cyan hover:text-accent-foreground hover:border-cyan transition-all" onClick={() => {
            const element = document.getElementById("servicos");
            element?.scrollIntoView({
              behavior: "smooth"
            });
          }}>
              Nossos serviços
            </Button>

            <Button size="lg" asChild className="bg-accent/10 text-accent border-2 border-accent/60 hover:bg-accent hover:text-accent-foreground hover:border-accent transition-all">
              <Link to="/vitrine">
                <Store className="mr-2 h-5 w-5" />
                Ver Vitrine
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </section>;
};
export default Hero;