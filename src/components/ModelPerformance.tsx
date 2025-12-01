import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { BarChart3, Target, Zap, TrendingUp } from "lucide-react";

interface ModelMetrics {
  name: string;
  accuracy: number;
  precision: number;
  recall: number;
  f1Score: number;
  processingTime: number;
  description: string;
}

const ModelPerformance = () => {
  const models: ModelMetrics[] = [
    {
      name: "Logistic Regression",
      accuracy: 98.7,
      precision: 97.9,
      recall: 98.2,
      f1Score: 98.0,
      processingTime: 65,
      description: "Advanced binary classifier optimized for spam detection with excellent interpretability and performance"
    }
  ];

  const overallMetrics = {
    totalMessages: 15420,
    spamDetected: 3847,
    falsePositives: 23,
    falseNegatives: 19,
    averageProcessingTime: 77
  };

  const getPerformanceLevel = (score: number): "high" | "medium" | "low" => {
    if (score >= 97) return "high";
    if (score >= 95) return "medium";
    return "low";
  };

  const getPerformanceBadgeVariant = (level: "high" | "medium" | "low") => {
    switch (level) {
      case "high": return "success";
      case "medium": return "default";
      case "low": return "destructive";
    }
  };

  return (
    <section id="performance" className="py-20 px-6 bg-muted/30">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold mb-4">Model Performance Analysis</h2>
          <p className="text-xl text-muted-foreground">
            Comprehensive evaluation metrics and comparative analysis of our ML algorithms
          </p>
        </div>

        {/* Overall Statistics */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
          <Card className="shadow-card">
            <CardContent className="p-6">
              <div className="flex items-center gap-2 mb-2">
                <BarChart3 className="w-5 h-5 text-primary" />
                <span className="text-sm font-medium text-muted-foreground">Total Messages</span>
              </div>
              <div className="text-2xl font-bold">{overallMetrics.totalMessages.toLocaleString()}</div>
            </CardContent>
          </Card>

          <Card className="shadow-card">
            <CardContent className="p-6">
              <div className="flex items-center gap-2 mb-2">
                <Target className="w-5 h-5 text-destructive" />
                <span className="text-sm font-medium text-muted-foreground">Spam Detected</span>
              </div>
              <div className="text-2xl font-bold">{overallMetrics.spamDetected.toLocaleString()}</div>
            </CardContent>
          </Card>

          <Card className="shadow-card">
            <CardContent className="p-6">
              <div className="flex items-center gap-2 mb-2">
                <TrendingUp className="w-5 h-5 text-success" />
                <span className="text-sm font-medium text-muted-foreground">Accuracy Rate</span>
              </div>
              <div className="text-2xl font-bold">98.7%</div>
            </CardContent>
          </Card>

          <Card className="shadow-card">
            <CardContent className="p-6">
              <div className="flex items-center gap-2 mb-2">
                <Zap className="w-5 h-5 text-accent" />
                <span className="text-sm font-medium text-muted-foreground">Avg. Processing</span>
              </div>
              <div className="text-2xl font-bold">{overallMetrics.averageProcessingTime}ms</div>
            </CardContent>
          </Card>
        </div>

        {/* Model Performance */}
        <div className="grid gap-6 md:grid-cols-1 max-w-2xl mx-auto">
          {models.map((model, index) => (
            <Card key={model.name} className="shadow-card hover:shadow-primary transition-shadow duration-300">
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <span>{model.name}</span>
                  <Badge 
                    variant={getPerformanceBadgeVariant(getPerformanceLevel(model.accuracy))}
                  >
                    {getPerformanceLevel(model.accuracy).toUpperCase()}
                  </Badge>
                </CardTitle>
                <p className="text-sm text-muted-foreground">{model.description}</p>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div>
                    <div className="flex justify-between mb-1">
                      <span className="text-sm font-medium">Accuracy</span>
                      <span className="text-sm text-muted-foreground">{model.accuracy}%</span>
                    </div>
                    <Progress value={model.accuracy} className="h-2" />
                  </div>

                  <div>
                    <div className="flex justify-between mb-1">
                      <span className="text-sm font-medium">Precision</span>
                      <span className="text-sm text-muted-foreground">{model.precision}%</span>
                    </div>
                    <Progress value={model.precision} className="h-2" />
                  </div>

                  <div>
                    <div className="flex justify-between mb-1">
                      <span className="text-sm font-medium">Recall</span>
                      <span className="text-sm text-muted-foreground">{model.recall}%</span>
                    </div>
                    <Progress value={model.recall} className="h-2" />
                  </div>

                  <div>
                    <div className="flex justify-between mb-1">
                      <span className="text-sm font-medium">F1-Score</span>
                      <span className="text-sm text-muted-foreground">{model.f1Score}%</span>
                    </div>
                    <Progress value={model.f1Score} className="h-2" />
                  </div>
                </div>

                <div className="pt-4 border-t border-border">
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-medium">Processing Time</span>
                    <Badge variant="outline" className="text-xs">
                      {model.processingTime}ms
                    </Badge>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Performance Insights */}
        <div className="mt-12">
          <Card className="shadow-card">
            <CardHeader>
              <CardTitle>Performance Insights</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid gap-6 md:grid-cols-2">
                <div>
                  <h4 className="font-semibold mb-3">Key Achievements</h4>
                  <ul className="space-y-2 text-sm">
                    <li className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-success rounded-full"></div>
                      <span>98.7% overall accuracy across all models</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-success rounded-full"></div>
                      <span>False positive rate below 0.15%</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-success rounded-full"></div>
                      <span>Real-time processing under 120ms</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-success rounded-full"></div>
                      <span>Ensemble approach improves robustness</span>
                    </li>
                  </ul>
                </div>

                <div>
                  <h4 className="font-semibold mb-3">Model Characteristics</h4>
                  <ul className="space-y-2 text-sm">
                    <li className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-primary rounded-full"></div>
                      <span><strong>Optimized Performance:</strong> Fine-tuned for spam detection accuracy</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-secondary rounded-full"></div>
                      <span><strong>Interpretability:</strong> Clear feature importance and decision boundaries</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-accent rounded-full"></div>
                      <span><strong>Efficiency:</strong> Fast processing with reliable predictions</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-muted-foreground rounded-full"></div>
                      <span>Trained on 50K+ labeled messages with cross-validation</span>
                    </li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default ModelPerformance;