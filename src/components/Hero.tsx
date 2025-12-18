import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

export function Hero() {
  const scrollToApps = () => {
    document.getElementById("shipped-apps")?.scrollIntoView({ behavior: "smooth" });
  };

  const scrollToEngineering = () => {
    document.getElementById("engineering-work")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="pt-28 pb-8 md:pt-32 md:pb-10">
      <div className="container mx-auto px-6 max-w-3xl text-center">
        <div className="mb-8 flex justify-center">
          <div className="w-28 h-28 rounded-full glass-glow flex items-center justify-center text-4xl font-semibold text-foreground/70">
            JD
          </div>
        </div>

        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6 tracking-tight">
          iOS Engineer building production apps
        </h1>

        <p className="text-lg md:text-xl text-muted-foreground mb-10 max-w-2xl mx-auto leading-relaxed">
          Focused on Swift, SwiftUI, clean architecture, and performance. 
          I ship apps that users love and code that teams can maintain.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button size="lg" onClick={scrollToApps} className="gap-2 text-base px-8 py-6 h-auto shadow-lg hover:shadow-xl transition-all">
            View Apps
            <ArrowRight size={20} />
          </Button>
          <Button size="lg" variant="outline" onClick={scrollToEngineering} className="text-base px-8 py-6 h-auto glass-button border-0">
            Code & Extensions
          </Button>
        </div>
      </div>
    </section>
  );
}
