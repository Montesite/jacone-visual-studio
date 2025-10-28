import { MapPin, Phone, Mail, Clock, Facebook, Instagram } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-background border-t border-border/50 py-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8 mb-8">
          {/* Sobre */}
          <div>
            <h3 className="text-xl font-bold mb-4 bg-gradient-multi bg-clip-text text-transparent">
              Gráfica Jaconé
            </h3>
            <p className="text-muted-foreground text-sm">
              Transformando ideias em experiências visuais marcantes há mais de 10 anos.
            </p>
          </div>

          {/* Contato */}
          <div>
            <h4 className="text-lg font-semibold mb-4 text-foreground">Contato</h4>
            <div className="space-y-3 text-sm">
              <a 
                href="https://wa.me/5521987744699" 
                className="flex items-start gap-2 text-muted-foreground hover:text-primary transition-colors"
              >
                <Phone className="h-4 w-4 mt-0.5 flex-shrink-0" />
                <span>(21) 98774-4699</span>
              </a>
              <a 
                href="mailto:graficajacone@gmail.com"
                className="flex items-start gap-2 text-muted-foreground hover:text-primary transition-colors"
              >
                <Mail className="h-4 w-4 mt-0.5 flex-shrink-0" />
                <span>graficajacone@gmail.com</span>
              </a>
            </div>
          </div>

          {/* Endereço */}
          <div>
            <h4 className="text-lg font-semibold mb-4 text-foreground">Endereço</h4>
            <div className="space-y-3 text-sm">
              <div className="flex items-start gap-2 text-muted-foreground">
                <MapPin className="h-4 w-4 mt-0.5 flex-shrink-0" />
                <span>Rua Treze, 1243 - Loja 2<br />Jaconé - Saquarema</span>
              </div>
              <div className="flex items-start gap-2 text-muted-foreground">
                <Clock className="h-4 w-4 mt-0.5 flex-shrink-0" />
                <span>Segunda a Sexta<br />9h às 18h</span>
              </div>
            </div>
          </div>

          {/* Redes Sociais */}
          <div>
            <h4 className="text-lg font-semibold mb-4 text-foreground">Redes Sociais</h4>
            <div className="flex gap-4">
              <a
                href="https://instagram.com/graficajacone"
                target="_blank"
                rel="noopener noreferrer"
                className="h-10 w-10 rounded-full bg-primary/10 border border-primary/60 flex items-center justify-center text-primary hover:bg-primary hover:text-primary-foreground transition-all"
              >
                <Instagram className="h-5 w-5" />
              </a>
              <a
                href="https://facebook.com/GraficaJacone"
                target="_blank"
                rel="noopener noreferrer"
                className="h-10 w-10 rounded-full bg-cyan/10 border border-cyan/60 flex items-center justify-center text-cyan hover:bg-cyan hover:text-accent-foreground transition-all"
              >
                <Facebook className="h-5 w-5" />
              </a>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="pt-8 border-t border-border/50 text-center">
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} Gráfica Jaconé. Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
