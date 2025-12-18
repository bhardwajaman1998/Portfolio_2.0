import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { ShippedApps } from "@/components/ShippedApps";
import { WorkExperience } from "@/components/WorkExperience";
import { EngineeringWork } from "@/components/EngineeringWork";
import { WritingMarquee } from "@/components/WritingMarquee";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <Hero />
        <ShippedApps />
        <WorkExperience />
        <EngineeringWork />
        <WritingMarquee />
        <Contact />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
