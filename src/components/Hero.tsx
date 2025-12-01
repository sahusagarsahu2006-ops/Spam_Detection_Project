import { Button } from "@/components/ui/button";
import { ArrowRight, Shield, Zap, BarChart3 } from "lucide-react";

const Hero = () => {
  const scrollToDetector = () => {
    document.getElementById('detector')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center bg-gradient-hero overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-primary-glow rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-secondary rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/2 w-64 h-64 bg-accent rounded-full blur-3xl animate-pulse delay-500"></div>
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-6 text-center text-white">
        <div className="animate-fade-in">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full border border-white/20 mb-8">
            <Shield className="w-4 h-4" />
            <span className="text-sm font-medium">AI-Powered Security Solution</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
            Smart Spam
            <br />
            <span className="bg-gradient-to-r from-white via-primary-glow to-accent bg-clip-text text-transparent">
              Detection System
            </span>
          </h1>
          
          <p className="text-xl md:text-2xl mb-8 text-white/90 max-w-3xl mx-auto leading-relaxed">
            Advanced Logistic Regression algorithm provides superior spam detection with real-time classification, 
            delivering 98.7% accuracy with exceptional interpretability and performance.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <Button 
              variant="hero" 
              size="lg" 
              onClick={scrollToDetector}
              className="group shadow-glow hover:shadow-primary transition-all duration-300"
            >
              Try Detection Live
              <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button 
              variant="ghost" 
              size="lg"
              className="text-white border-white/30 hover:bg-white/10 hover:border-white/50 transition-all duration-300"
            >
              View Performance
              <BarChart3 className="w-5 h-5 ml-2" />
            </Button>
          </div>
        </div>

        {/* Feature highlights */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16 animate-slide-up">
          <div className="bg-white/10 backdrop-blur-sm p-6 rounded-2xl border border-white/20 shadow-card">
            <div className="w-12 h-12 bg-primary/20 rounded-lg flex items-center justify-center mb-4 mx-auto">
              <Zap className="w-6 h-6 text-white" />
            </div>
            <h3 className="text-lg font-semibold mb-2">Real-time Detection</h3>
            <p className="text-white/80 text-sm">Instant spam classification with sub-second response times</p>
          </div>
          
          <div className="bg-white/10 backdrop-blur-sm p-6 rounded-2xl border border-white/20 shadow-card">
            <div className="w-12 h-12 bg-secondary/20 rounded-lg flex items-center justify-center mb-4 mx-auto">
              <BarChart3 className="w-6 h-6 text-white" />
            </div>
            <h3 className="text-lg font-semibold mb-2">98.7% Accuracy</h3>
            <p className="text-white/80 text-sm">Industry-leading precision with comprehensive model evaluation</p>
          </div>
          
          <div className="bg-white/10 backdrop-blur-sm p-6 rounded-2xl border border-white/20 shadow-card">
            <div className="w-12 h-12 bg-accent/20 rounded-lg flex items-center justify-center mb-4 mx-auto">
              <Shield className="w-6 h-6 text-white" />
            </div>
            <h3 className="text-lg font-semibold mb-2">Optimized Algorithm</h3>
            <p className="text-white/80 text-sm">Fine-tuned Logistic Regression for maximum performance</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;