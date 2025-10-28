import { Card } from "@/components/ui/card";
import { Eye, Target, Heart } from "lucide-react";

const About = () => {
  return (
    <section id="sobre" className="py-20 relative">
      <div className="absolute inset-0 bg-gradient-primary opacity-5"></div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-center mb-16">
            Sobre nós
          </h2>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 mb-16">
            <Card className="p-6 md:p-8 bg-card/50 backdrop-blur-sm border-primary/20 hover:border-primary/50 transition-all">
              <Eye className="h-12 w-12 text-cyan mb-4" />
              <h3 className="text-2xl font-bold mb-4 text-cyan">Visão</h3>
              <p className="text-muted-foreground leading-relaxed">
                Ser referência em soluções criativas e inovadoras em comunicação visual, transformando ideias em experiências visuais marcantes que fortalecem marcas e negócios em todo o país.
              </p>
            </Card>
            
            <Card className="p-6 md:p-8 bg-card/50 backdrop-blur-sm border-secondary/20 hover:border-secondary/50 transition-all">
              <Target className="h-12 w-12 text-pink mb-4" />
              <h3 className="text-2xl font-bold mb-4 text-pink">Missão</h3>
              <p className="text-muted-foreground leading-relaxed">
                Oferecer serviços e produtos de comunicação visual com excelência, combinando design, tecnologia e qualidade para transmitir mensagens de forma impactante, personalizada e eficaz, superando as expectativas dos clientes.
              </p>
            </Card>
            
            <Card className="p-6 md:p-8 bg-card/50 backdrop-blur-sm border-accent/20 hover:border-accent/50 transition-all sm:col-span-2 lg:col-span-1">
              <Heart className="h-12 w-12 text-orange mb-4" />
              <h3 className="text-2xl font-bold mb-4 text-orange">Valores</h3>
              <ul className="text-muted-foreground leading-relaxed space-y-2">
                <li>• Criatividade e inovação</li>
                <li>• Qualidade em cada detalhe</li>
                <li>• Compromisso e ética</li>
                <li>• Sustentabilidade</li>
                <li>• Trabalho em equipe</li>
                <li>• Satisfação do cliente</li>
              </ul>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
