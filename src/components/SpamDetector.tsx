import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Loader2, AlertTriangle, CheckCircle, Zap } from "lucide-react";

interface DetectionResult {
  isSpam: boolean;
  confidence: number;
  model: string;
  processingTime: number;
  features: {
    suspiciousWords: string[];
    urgencyLevel: string;
    linkCount: number;
    capsPercentage: number;
  };
}

const SpamDetector = () => {
  const [message, setMessage] = useState("");
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [result, setResult] = useState<DetectionResult | null>(null);

  // Mock analysis function that simulates ML processing
  const analyzeMessage = async (text: string): Promise<DetectionResult> => {
    // Simulate processing time
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    // Simple rule-based simulation for demo
    const spamKeywords = ['free', 'winner', 'click now', 'urgent', 'congratulations', 'prize', 'offer', 'limited time'];
    const suspiciousWords = spamKeywords.filter(word => 
      text.toLowerCase().includes(word.toLowerCase())
    );
    
    const linkCount = (text.match(/https?:\/\/|www\./g) || []).length;
    const capsPercentage = (text.match(/[A-Z]/g) || []).length / text.length * 100;
    const urgencyWords = ['urgent', 'now', 'immediately', 'asap'];
    const hasUrgency = urgencyWords.some(word => text.toLowerCase().includes(word));
    
    // Calculate spam probability
    let spamScore = 0;
    spamScore += suspiciousWords.length * 0.2;
    spamScore += linkCount * 0.15;
    spamScore += capsPercentage > 30 ? 0.3 : 0;
    spamScore += hasUrgency ? 0.2 : 0;
    spamScore += text.length < 20 ? 0.1 : 0;
    
    const isSpam = spamScore > 0.4;
    const confidence = Math.min(0.95, Math.max(0.65, isSpam ? 0.6 + spamScore : 0.9 - spamScore));
    
    const model = 'Logistic Regression';
    
    return {
      isSpam,
      confidence,
      model: model,
      processingTime: Math.random() * 200 + 100, // 100-300ms
      features: {
        suspiciousWords,
        urgencyLevel: hasUrgency ? 'High' : suspiciousWords.length > 0 ? 'Medium' : 'Low',
        linkCount,
        capsPercentage: Math.round(capsPercentage)
      }
    };
  };

  const handleAnalyze = async () => {
    if (!message.trim()) return;
    
    setIsAnalyzing(true);
    try {
      const analysisResult = await analyzeMessage(message);
      setResult(analysisResult);
    } catch (error) {
      console.error('Analysis failed:', error);
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleExampleMessage = (example: string) => {
    setMessage(example);
    setResult(null);
  };

  const exampleMessages = [
    "Congratulations! You've won $10,000! Click here now to claim your prize before it expires!",
    "Hi, this is a reminder about our meeting tomorrow at 3 PM. Please bring the quarterly reports.",
    "FREE OFFER!!! Get rich quick with this amazing opportunity! Limited time only - ACT NOW!",
    "Thank you for your purchase. Your order #12345 has been shipped and will arrive in 2-3 business days."
  ];

  return (
    <section id="detector" className="py-20 px-6">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold mb-4">Live Spam Detection</h2>
          <p className="text-xl text-muted-foreground">
            Test our AI-powered spam detection system in real-time
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2">
          {/* Input Section */}
          <Card className="shadow-card">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Zap className="w-5 h-5 text-primary" />
                Message Analysis
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <label htmlFor="message" className="text-sm font-medium mb-2 block">
                  Enter message to analyze:
                </label>
                <Textarea
                  id="message"
                  placeholder="Type or paste your message here..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="min-h-32 resize-none"
                />
              </div>
              
              <Button 
                onClick={handleAnalyze}
                disabled={!message.trim() || isAnalyzing}
                className="w-full"
                variant="default"
              >
                {isAnalyzing ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    Analyzing...
                  </>
                ) : (
                  'Analyze Message'
                )}
              </Button>

              <div className="pt-4 border-t">
                <p className="text-sm font-medium mb-2">Try these examples:</p>
                <div className="space-y-2">
                  {exampleMessages.map((example, index) => (
                    <Button
                      key={index}
                      variant="outline"
                      size="sm"
                      onClick={() => handleExampleMessage(example)}
                      className="w-full text-left h-auto py-2 px-3 text-xs leading-tight"
                    >
                      {example.length > 80 ? `${example.substring(0, 80)}...` : example}
                    </Button>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Results Section */}
          <Card className="shadow-card">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                {result ? (
                  result.isSpam ? (
                    <>
                      <AlertTriangle className="w-5 h-5 text-destructive" />
                      Spam Detected
                    </>
                  ) : (
                    <>
                      <CheckCircle className="w-5 h-5 text-success" />
                      Clean Message
                    </>
                  )
                ) : (
                  'Analysis Results'
                )}
              </CardTitle>
            </CardHeader>
            <CardContent>
              {result ? (
                <div className="space-y-4">
                  <div className="text-center p-6 rounded-lg bg-gradient-to-br from-muted/30 to-muted/10">
                    <Badge 
                      variant={result.isSpam ? "destructive" : "success"}
                      className="text-lg px-4 py-2 mb-4"
                    >
                      {result.isSpam ? 'SPAM' : 'HAM (Not Spam)'}
                    </Badge>
                    <div className="text-2xl font-bold mb-2">
                      {Math.round(result.confidence * 100)}% Confidence
                    </div>
                    <div className="text-sm text-muted-foreground">
                      Model: {result.model} • {Math.round(result.processingTime)}ms
                    </div>
                  </div>

                  <div className="space-y-3">
                    <h4 className="font-medium">Analysis Details:</h4>
                    
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <span className="text-muted-foreground">Urgency Level:</span>
                        <Badge variant="outline" className="ml-2">
                          {result.features.urgencyLevel}
                        </Badge>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Links Found:</span>
                        <span className="ml-2 font-medium">{result.features.linkCount}</span>
                      </div>
                      <div>
                        <span className="text-muted-foreground">CAPS Usage:</span>
                        <span className="ml-2 font-medium">{result.features.capsPercentage}%</span>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Spam Words:</span>
                        <span className="ml-2 font-medium">{result.features.suspiciousWords.length}</span>
                      </div>
                    </div>

                    {result.features.suspiciousWords.length > 0 && (
                      <div>
                        <span className="text-sm text-muted-foreground">Suspicious words found:</span>
                        <div className="flex flex-wrap gap-1 mt-1">
                          {result.features.suspiciousWords.map((word, index) => (
                            <Badge key={index} variant="destructive" className="text-xs">
                              {word}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              ) : (
                <div className="text-center py-12 text-muted-foreground">
                  <Zap className="w-12 h-12 mx-auto mb-4 opacity-30" />
                  <p>Enter a message and click "Analyze" to see results</p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default SpamDetector;