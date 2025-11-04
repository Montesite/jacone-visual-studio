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

  return (
    <div className="min-h-screen bg-background overflow-hidden flex flex-col">
      <Header />
      <main className="flex-1 w-full" style={{ marginTop: "80px" }}>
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
      <div className="w-full h-[63px] flex items-center justify-center bg-background border-t border-border">
        <a
          href="https://lovable.dev"
          target="_blank"
          rel="noopener noreferrer"
          className="text-sm text-muted-foreground hover:text-primary transition-colors"
        >
          Criado com Lovable
        </a>
      </div>
    </div>
  );
};

export default Vitrine;
