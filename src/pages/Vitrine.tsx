import { useEffect, useState } from "react";
import Header from "@/components/Header";

const Vitrine = () => {
  const [iframeHeight, setIframeHeight] = useState("800px");

  useEffect(() => {
    const calculateHeight = () => {
      const headerHeight = 80; // 80px
      const badgeHeight = 63; // 63px
      const availableHeight = window.innerHeight - headerHeight - badgeHeight;
      setIframeHeight(`${availableHeight}px`);
    };

    calculateHeight();
    window.addEventListener("resize", calculateHeight);
    return () => window.removeEventListener("resize", calculateHeight);
  }, []);

  useEffect(() => {
    // Carregar o script do MonteSite badge
    const script = document.createElement('script');
    script.src = 'https://vaabpicspdbolvutnscp.supabase.co/functions/v1/get-footer-iframe';
    script.async = true;
    document.body.appendChild(script);

    return () => {
      // Cleanup: remover o script quando o componente desmontar
      if (script.parentNode) {
        script.parentNode.removeChild(script);
      }
    };
  }, []);

  return (
    <div className="h-screen w-screen bg-background overflow-hidden flex flex-col fixed inset-0">
      <Header />
      <main className="flex-1 w-full overflow-hidden" style={{ marginTop: "80px" }}>
        <iframe
          src="https://v4.egestor.com.br/vitrine/?s=graficajaconefinanceiro"
          style={{
            width: "100%",
            height: iframeHeight,
            border: "none",
          }}
          title="Demonstração de Vitrine"
        />
      </main>
      
      {/* Badge do MonteSite */}
      <div className="fixed bottom-0 left-0 right-0 w-full h-[63px] z-50">
        <div id="montesite-footer-badge"></div>
      </div>
    </div>
  );
};

export default Vitrine;
