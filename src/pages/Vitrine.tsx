import { useEffect, useState } from "react";
import { Helmet } from "react-helmet-async";
import Header from "@/components/Header";
import { ExternalLink, AlertTriangle } from "lucide-react";
import { Button } from "@/components/ui/button";

const Vitrine = () => {
  const [iframeHeight, setIframeHeight] = useState("800px");
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);

  const vitrineUrl = "https://v4.egestor.com.br/vitrine/?s=graficajaconefinanceiro";

  useEffect(() => {
    const calculateHeight = () => {
      const headerHeight = 80;
      const badgeHeight = 63;
      const availableHeight = window.innerHeight - headerHeight - badgeHeight;
      setIframeHeight(`${availableHeight}px`);
    };

    calculateHeight();
    window.addEventListener("resize", calculateHeight);
    return () => window.removeEventListener("resize", calculateHeight);
  }, []);

  useEffect(() => {
    const script = document.createElement('script');
    script.src = 'https://vaabpicspdbolvutnscp.supabase.co/functions/v1/get-footer-iframe';
    script.async = true;
    document.body.appendChild(script);

    return () => {
      if (script.parentNode) {
        script.parentNode.removeChild(script);
      }
    };
  }, []);

  // Timeout para detectar se o iframe não carregou
  useEffect(() => {
    const timeout = setTimeout(() => {
      if (isLoading) {
        setHasError(true);
        setIsLoading(false);
      }
    }, 5000);

    return () => clearTimeout(timeout);
  }, [isLoading]);

  const handleIframeLoad = () => {
    setIsLoading(false);
  };

  return (
    <>
      <Helmet>
        <title>Demonstração de Vitrine | Gráfica Jacone</title>
        <meta name="description" content="Explore nossa vitrine virtual com produtos e serviços gráficos de alta qualidade." />
      </Helmet>
      
      <div className="h-screen w-screen bg-background overflow-hidden flex flex-col fixed inset-0">
        <Header />
        
        <main 
          className="flex-1 w-full overflow-hidden relative" 
          style={{ marginTop: "80px" }}
        >
          {isLoading && (
            <div className="absolute inset-0 flex items-center justify-center bg-background z-10">
              <div className="text-center">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
                <p className="text-muted-foreground">Carregando vitrine...</p>
              </div>
            </div>
          )}

          {hasError && (
            <div className="absolute inset-0 flex items-center justify-center bg-background z-10">
              <div className="text-center max-w-md p-6">
                <AlertTriangle className="h-16 w-16 text-yellow-500 mx-auto mb-4" />
                <h2 className="text-xl font-semibold mb-2">Vitrine Indisponível</h2>
                <p className="text-muted-foreground mb-6">
                  A vitrine não pode ser exibida diretamente nesta página. 
                  Clique no botão abaixo para acessar em uma nova aba.
                </p>
                <Button asChild size="lg">
                  <a href={vitrineUrl} target="_blank" rel="noopener noreferrer">
                    <ExternalLink className="mr-2 h-5 w-5" />
                    Abrir Vitrine
                  </a>
                </Button>
              </div>
            </div>
          )}

          <iframe
            src={vitrineUrl}
            style={{
              width: "100%",
              height: iframeHeight,
              border: "none",
              display: hasError ? "none" : "block",
            }}
            title="Demonstração de Vitrine"
            onLoad={handleIframeLoad}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          />
        </main>
        
        <div className="fixed bottom-0 left-0 right-0 w-full h-[63px] z-50">
          <div id="montesite-footer-badge"></div>
        </div>
      </div>
    </>
  );
};

export default Vitrine;
