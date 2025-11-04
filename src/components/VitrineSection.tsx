import { Button } from "@/components/ui/button";
import { Store, ShoppingBag, Eye, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";

const VitrineSection = () => {
  return (
    <section id="vitrine-showcase" className="py-20 px-4 bg-gradient-to-br from-background via-background to-accent/5">
      <div className="container mx-auto">
        <div className="max-w-5xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12 animate-fade-in">
            <div className="inline-flex items-center gap-2 bg-accent/10 text-accent px-4 py-2 rounded-full mb-4">
              <Sparkles className="h-5 w-5" />
              <span className="font-semibold">Novidade</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-multi bg-clip-text text-transparent">
              Conheça Nossa Vitrine Online
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Explore nossos produtos e serviços de forma interativa. Uma experiência única para você conhecer tudo o que oferecemos.
            </p>
          </div>

          {/* Features Grid */}
          <div className="grid md:grid-cols-3 gap-6 mb-10">
            <div className="bg-card border border-border rounded-lg p-6 hover:shadow-lg transition-all hover:-translate-y-1">
              <div className="bg-primary/10 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                <Eye className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-lg font-semibold mb-2">Visualização Interativa</h3>
              <p className="text-muted-foreground">
                Navegue por nossos produtos com facilidade e veja todos os detalhes em alta qualidade.
              </p>
            </div>

            <div className="bg-card border border-border rounded-lg p-6 hover:shadow-lg transition-all hover:-translate-y-1">
              <div className="bg-cyan/10 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                <ShoppingBag className="h-6 w-6 text-cyan" />
              </div>
              <h3 className="text-lg font-semibold mb-2">Catálogo Completo</h3>
              <p className="text-muted-foreground">
                Acesse nosso portfólio completo de produtos e serviços gráficos em um só lugar.
              </p>
            </div>

            <div className="bg-card border border-border rounded-lg p-6 hover:shadow-lg transition-all hover:-translate-y-1">
              <div className="bg-accent/10 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                <Store className="h-6 w-6 text-accent" />
              </div>
              <h3 className="text-lg font-semibold mb-2">Experiência Premium</h3>
              <p className="text-muted-foreground">
                Interface moderna e intuitiva desenvolvida para proporcionar a melhor experiência.
              </p>
            </div>
          </div>

          {/* CTA */}
          <div className="text-center bg-gradient-to-r from-primary/10 via-cyan/10 to-accent/10 rounded-2xl p-8 md:p-12 border border-primary/20">
            <h3 className="text-2xl md:text-3xl font-bold mb-4">
              Pronto para explorar?
            </h3>
            <p className="text-muted-foreground mb-6 max-w-xl mx-auto">
              Descubra todas as possibilidades que nossa gráfica oferece. Clique no botão abaixo e explore nossa vitrine interativa.
            </p>
            <Button size="lg" asChild className="bg-gradient-multi text-white hover:opacity-90 transition-all shadow-lg hover:shadow-xl">
              <Link to="/vitrine">
                <Store className="mr-2 h-5 w-5" />
                Acessar Vitrine Agora
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default VitrineSection;
