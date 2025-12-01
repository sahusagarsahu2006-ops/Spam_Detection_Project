import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import SpamDetector from "@/components/SpamDetector";
import ModelPerformance from "@/components/ModelPerformance";
import DataVisualization from "@/components/DataVisualization";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Navigation />
      <Hero />
      <SpamDetector />
      <ModelPerformance />
      <DataVisualization />
      <Footer />
    </div>
  );
};

export default Index;
