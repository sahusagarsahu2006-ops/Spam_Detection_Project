import { Shield, Github, Mail, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";

const Footer = () => {
  return (
    <footer className="bg-gradient-primary text-white py-16">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid gap-12 md:grid-cols-4">
          {/* Brand Section */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 bg-white/10 rounded-lg">
                <Shield className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-xl font-bold">SpamGuard AI</h3>
                <p className="text-white/80 text-sm">Advanced Spam Detection System</p>
              </div>
            </div>
            <p className="text-white/90 mb-6 max-w-md leading-relaxed">
              Leveraging optimized Logistic Regression algorithm to provide real-time spam detection 
              with industry-leading 98.7% accuracy and exceptional performance metrics.
            </p>
            <div className="flex gap-3">
              <Button variant="ghost" size="icon" className="text-white hover:bg-white/10">
                <Github className="w-5 h-5" />
              </Button>
              <Button variant="ghost" size="icon" className="text-white hover:bg-white/10">
                <Mail className="w-5 h-5" />
              </Button>
              <Button variant="ghost" size="icon" className="text-white hover:bg-white/10">
                <ExternalLink className="w-5 h-5" />
              </Button>
            </div>
          </div>

          {/* Technology Stack */}
          <div>
            <h4 className="font-semibold mb-4">Technology</h4>
            <ul className="space-y-2 text-sm text-white/80">
              <li>• Logistic Regression Classifier</li>
              <li>• Natural Language Processing</li>
              <li>• TF-IDF Vectorization</li>
              <li>• Feature Engineering</li>
              <li>• Cross-Validation</li>
              <li>• Real-time Analysis</li>
            </ul>
          </div>

          {/* Performance Metrics */}
          <div>
            <h4 className="font-semibold mb-4">Performance</h4>
            <ul className="space-y-2 text-sm text-white/80">
              <li>• 98.7% Accuracy Rate</li>
              <li>• 0.15% False Positives</li>
              <li>• Sub-second Processing</li>
              <li>• 50K+ Training Messages</li>
              <li>• Optimized Single Model</li>
              <li>• Continuous Learning</li>
            </ul>
          </div>
        </div>

        <div className="pt-8 mt-8 border-t border-white/20 flex flex-col md:flex-row justify-between items-center">
          <p className="text-white/60 text-sm">
            © 2025 SpamGuard AI. Advanced Machine Learning Project.
          </p>
          <div className="flex gap-6 mt-4 md:mt-0">
            <a href="#" className="text-white/60 hover:text-white text-sm transition-colors">
              Documentation
            </a>
            <a href="#" className="text-white/60 hover:text-white text-sm transition-colors">
              API Reference
            </a>
            <a href="#" className="text-white/60 hover:text-white text-sm transition-colors">
              Research Paper
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;