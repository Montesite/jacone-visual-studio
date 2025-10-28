import { Card } from "@/components/ui/card";
import { Calendar, Store, TrendingUp } from "lucide-react";

const History = () => {
  return (
    <section id="historia" className="py-20 relative">
      <div className="absolute inset-0 bg-gradient-secondary opacity-5"></div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-center mb-16">
            Nossa história
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 mb-8 md:mb-12">
            <Card className="p-6 md:p-8 bg-card/50 backdrop-blur-sm border-primary/20">
              <Calendar className="h-12 w-12 text-primary mb-4" />
              <h3 className="text-2xl font-bold mb-4">Mais de 10 anos de história</h3>
              <p className="text-muted-foreground leading-relaxed">
                A Gráfica Jaconé nasceu há mais de 10 anos, impulsionada por um sonho: transformar ideias em imagens, cores e formas que comunicam com impacto. Desde o início, nossa paixão pela comunicação visual nos guiou a criar soluções criativas e personalizadas para cada cliente — sempre unindo qualidade, inovação e compromisso.
              </p>
            </Card>
            
            <Card className="p-6 md:p-8 bg-card/50 backdrop-blur-sm border-secondary/20">
              <Store className="h-12 w-12 text-secondary mb-4" />
              <h3 className="text-2xl font-bold mb-4">5 anos de loja física</h3>
              <p className="text-muted-foreground leading-relaxed">
                Há 5 anos, demos um passo ainda mais importante com a inauguração da nossa loja física, um espaço pensado para atender nossos clientes com conforto, proximidade e atendimento personalizado. A loja se tornou um ponto de encontro entre criatividade e tecnologia, onde as ideias ganham vida e se transformam em resultados visuais impressionantes.
              </p>
            </Card>
          </div>
          
          <Card className="p-6 md:p-8 bg-gradient-multi/10 backdrop-blur-sm border-primary/30">
            <TrendingUp className="h-12 w-12 text-accent mb-4 mx-auto" />
            <p className="text-muted-foreground leading-relaxed text-center text-lg">
              Ao longo dos anos, crescemos junto com nossos parceiros e conquistamos espaço no mercado pela confiança, agilidade e excelência nos serviços prestados. Cada projeto entregue representa não apenas um trabalho, mas uma história visual contada com dedicação e profissionalismo. Hoje, a Gráfica Jaconé é sinônimo de qualidade, credibilidade e inovação no segmento de comunicação visual.
            </p>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default History;
