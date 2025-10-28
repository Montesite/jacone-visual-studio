import { Card } from "@/components/ui/card";
import { Building2, ShoppingBag, PartyPopper, Car, Palette } from "lucide-react";

const Services = () => {
  const services = [
    {
      icon: Building2,
      title: "Empresarial e Corporativo",
      cardClass: "border-cyan/20 hover:border-cyan/50",
      iconClass: "text-cyan",
      titleClass: "text-cyan",
      description: "Materiais institucionais e promocionais — fachadas, placas, adesivos, banners, totens, impressões personalizadas, cartões de visita e brindes — ajudando na construção e manutenção da imagem da marca."
    },
    {
      icon: ShoppingBag,
      title: "Comercial e Varejo",
      cardClass: "border-lime/20 hover:border-lime/50",
      iconClass: "text-lime",
      titleClass: "text-lime",
      description: "Comunicação visual para lojas, supermercados, restaurantes e outros pontos de venda. Fachadas iluminadas, adesivação de vitrines e sinalização interna que valorizam o espaço e atraem clientes."
    },
    {
      icon: PartyPopper,
      title: "Eventos e Promoções",
      cardClass: "border-pink/20 hover:border-pink/50",
      iconClass: "text-pink",
      titleClass: "text-pink",
      description: "Materiais personalizados para eventos corporativos, feiras, festas e campanhas sazonais. Painéis, displays, impressões temáticas e lembranças, cuidando de cada detalhe visual."
    },
    {
      icon: Car,
      title: "Personalização Automotiva",
      cardClass: "border-orange/20 hover:border-orange/50",
      iconClass: "text-orange",
      titleClass: "text-orange",
      description: "Envelopamento e adesivação de veículos, murais decorativos, painéis e adesivos personalizados para ambientes comerciais e residenciais."
    },
    {
      icon: Palette,
      title: "Design e Criação Visual",
      cardClass: "border-primary/20 hover:border-primary/50",
      iconClass: "text-primary",
      titleClass: "text-primary",
      description: "Projetos de identidade visual, logotipos, layouts e peças publicitárias que traduzem a essência de cada cliente com criatividade e profissionalismo."
    }
  ];

  return (
    <section id="servicos" className="py-20 relative">
      <div className="absolute inset-0 bg-gradient-primary opacity-5"></div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-center mb-6">
            Mercado de atuação
          </h2>
          
          <p className="text-xl text-muted-foreground text-center mb-16 max-w-3xl mx-auto">
            Atuamos no mercado de comunicação visual, oferecendo soluções completas para empresas, comércios, eventos e profissionais liberais que desejam fortalecer sua identidade visual e destacar sua marca.
          </p>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, index) => (
              <Card 
                key={index}
                className={`p-6 bg-card/50 backdrop-blur-sm ${service.cardClass} transition-all hover:scale-105`}
              >
                <service.icon className={`h-10 w-10 ${service.iconClass} mb-4`} />
                <h3 className={`text-xl font-bold mb-3 ${service.titleClass}`}>
                  {service.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed text-sm">
                  {service.description}
                </p>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;
