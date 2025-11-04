import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link, useLocation } from "react-router-dom";

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();
  const isVitrineRoute = location.pathname === "/vitrine";

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;
      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
      setIsMobileMenuOpen(false);
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? "bg-background/95 backdrop-blur-md border-b border-border" : "bg-transparent"
      }`}
    >
      <nav className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img src="/logo.png" alt="Gráfica Jaconé" className="h-12 w-auto" />
            <span className="text-xl font-bold bg-gradient-primary bg-clip-text text-transparent">
              Gráfica Jaconé
            </span>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-6">
            {!isVitrineRoute ? (
              <>
                <button
                  onClick={() => scrollToSection("inicio")}
                  className="text-foreground hover:text-primary transition-colors"
                >
                  Início
                </button>
                <button
                  onClick={() => scrollToSection("sobre")}
                  className="text-foreground hover:text-primary transition-colors"
                >
                  Sobre
                </button>
                <button
                  onClick={() => scrollToSection("historia")}
                  className="text-foreground hover:text-primary transition-colors"
                >
                  História
                </button>
                <button
                  onClick={() => scrollToSection("servicos")}
                  className="text-foreground hover:text-primary transition-colors"
                >
                  Serviços
                </button>
                <button
                  onClick={() => scrollToSection("contato")}
                  className="text-foreground hover:text-primary transition-colors"
                >
                  Contato
                </button>
                <Link
                  to="/vitrine"
                  className="text-foreground hover:text-primary transition-colors"
                >
                  Vitrine
                </Link>
              </>
            ) : (
              <Link
                to="/"
                className="text-foreground hover:text-primary transition-colors"
              >
                Voltar
              </Link>
            )}
          </div>

          {/* Mobile Menu Button */}
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </Button>
        </div>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <div className="md:hidden mt-4 pb-4 flex flex-col gap-3 border-t border-border pt-4">
            {!isVitrineRoute ? (
              <>
                <button
                  onClick={() => scrollToSection("inicio")}
                  className="text-left text-foreground hover:text-primary transition-colors py-2"
                >
                  Início
                </button>
                <button
                  onClick={() => scrollToSection("sobre")}
                  className="text-left text-foreground hover:text-primary transition-colors py-2"
                >
                  Sobre
                </button>
                <button
                  onClick={() => scrollToSection("historia")}
                  className="text-left text-foreground hover:text-primary transition-colors py-2"
                >
                  História
                </button>
                <button
                  onClick={() => scrollToSection("servicos")}
                  className="text-left text-foreground hover:text-primary transition-colors py-2"
                >
                  Serviços
                </button>
                <button
                  onClick={() => scrollToSection("contato")}
                  className="text-left text-foreground hover:text-primary transition-colors py-2"
                >
                  Contato
                </button>
                <Link
                  to="/vitrine"
                  className="text-left text-foreground hover:text-primary transition-colors py-2"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  Vitrine
                </Link>
              </>
            ) : (
              <Link
                to="/"
                className="text-left text-foreground hover:text-primary transition-colors py-2"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Voltar
              </Link>
            )}
          </div>
        )}
      </nav>
    </header>
  );
};

export default Header;
