import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { MapPin, Phone, Mail, Clock, Instagram, Facebook } from "lucide-react";

const Contact = () => {
  return (
    <section id="contato" className="py-20 relative">
      <div className="absolute inset-0 bg-gradient-secondary opacity-5"></div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-center mb-16">
            Contato
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
            <div className="space-y-6">
              <Card className="p-6 bg-card/50 backdrop-blur-sm border-primary/20">
                <MapPin className="h-8 w-8 text-cyan mb-3" />
                <h3 className="text-xl font-bold mb-2">Endereço</h3>
                <p className="text-muted-foreground">
                  Rua Treze, 1243 - Loja 2<br />
                  Jaconé - Saquarema
                </p>
              </Card>
              
              <Card className="p-6 bg-card/50 backdrop-blur-sm border-primary/20">
                <Clock className="h-8 w-8 text-lime mb-3" />
                <h3 className="text-xl font-bold mb-2">Horário de funcionamento</h3>
                <p className="text-muted-foreground">
                  Segunda a Sexta<br />
                  9h às 18h
                </p>
              </Card>
            </div>
            
            <div className="space-y-6">
              <Card className="p-6 bg-card/50 backdrop-blur-sm border-secondary/20">
                <Phone className="h-8 w-8 text-pink mb-3" />
                <h3 className="text-xl font-bold mb-2">Telefone</h3>
                <a 
                  href="https://wa.me/5521987744699"
                  className="text-muted-foreground hover:text-secondary transition-colors"
                >
                  (21) 98774-4699
                </a>
              </Card>
              
              <Card className="p-6 bg-card/50 backdrop-blur-sm border-accent/20">
                <Mail className="h-8 w-8 text-orange mb-3" />
                <h3 className="text-xl font-bold mb-2">E-mail</h3>
                <a 
                  href="mailto:graficajacone@gmail.com"
                  className="text-muted-foreground hover:text-accent transition-colors"
                >
                  graficajacone@gmail.com
                </a>
              </Card>
            </div>
          </div>
          
          <div className="mt-12 text-center">
            <h3 className="text-xl md:text-2xl font-bold mb-6">Redes sociais</h3>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <Button
                size="lg"
                className="bg-pink/10 text-pink border-2 border-pink/60 hover:bg-pink hover:text-foreground hover:border-pink transition-all w-full sm:w-auto"
                onClick={() => window.open("https://instagram.com/graficajacone", "_blank")}
              >
                <Instagram className="h-5 w-5 mr-2" />
                @graficajacone
              </Button>
              
              <Button
                size="lg"
                className="bg-cyan/10 text-cyan border-2 border-cyan/60 hover:bg-cyan hover:text-accent-foreground hover:border-cyan transition-all w-full sm:w-auto"
                onClick={() => window.open("https://facebook.com/graficajacone", "_blank")}
              >
                <Facebook className="h-5 w-5 mr-2" />
                Gráfica Jaconé
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
