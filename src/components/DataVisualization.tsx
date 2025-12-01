import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, Area, AreaChart } from "recharts";

const DataVisualization = () => {
  // Sample data for visualizations
  const spamDistributionData = [
    { name: 'Ham (Clean)', value: 11573, color: '#10B981' },
    { name: 'Spam', value: 3847, color: '#EF4444' }
  ];

  const modelMetricsData = [
    { name: 'Accuracy', value: 98.7, target: 95 },
    { name: 'Precision', value: 97.9, target: 95 },
    { name: 'Recall', value: 98.2, target: 95 },
    { name: 'F1-Score', value: 98.0, target: 95 }
  ];

  const dailyProcessingData = [
    { day: 'Mon', messages: 2180, spam: 524 },
    { day: 'Tue', messages: 2340, spam: 589 },
    { day: 'Wed', messages: 2190, spam: 511 },
    { day: 'Thu', messages: 2520, spam: 634 },
    { day: 'Fri', messages: 2890, spam: 712 },
    { day: 'Sat', messages: 1670, spam: 398 },
    { day: 'Sun', messages: 1630, spam: 379 }
  ];

  const performanceMetricsData = [
    { time: '00:00', accuracy: 98.1, processing: 72 },
    { time: '04:00', accuracy: 98.3, processing: 68 },
    { time: '08:00', accuracy: 97.8, processing: 95 },
    { time: '12:00', accuracy: 98.6, processing: 110 },
    { time: '16:00', accuracy: 98.2, processing: 89 },
    { time: '20:00', accuracy: 98.4, processing: 78 }
  ];

  const spamTypesData = [
    { type: 'Promotional', count: 1547, percentage: 40.2 },
    { type: 'Phishing', count: 963, percentage: 25.0 },
    { type: 'Scam', count: 732, percentage: 19.0 },
    { type: 'Malware', count: 385, percentage: 10.0 },
    { type: 'Other', count: 220, percentage: 5.8 }
  ];

  const RADIAN = Math.PI / 180;
  const renderCustomizedLabel = ({ cx, cy, midAngle, innerRadius, outerRadius, percent }: any) => {
    const radius = innerRadius + (outerRadius - innerRadius) * 0.5;
    const x = cx + radius * Math.cos(-midAngle * RADIAN);
    const y = cy + radius * Math.sin(-midAngle * RADIAN);

    return (
      <text 
        x={x} 
        y={y} 
        fill="white" 
        textAnchor={x > cx ? 'start' : 'end'} 
        dominantBaseline="central"
        className="text-sm font-medium"
      >
        {`${(percent * 100).toFixed(0)}%`}
      </text>
    );
  };

  return (
    <section id="analytics" className="py-20 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold mb-4">Data Analytics & Insights</h2>
          <p className="text-xl text-muted-foreground">
            Visual representation of spam detection patterns and model performance metrics
          </p>
        </div>

        <div className="grid gap-8">
          {/* Row 1: Pie Chart and Bar Chart */}
          <div className="grid gap-8 md:grid-cols-2">
            <Card className="shadow-card">
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  Message Distribution
                  <Badge variant="outline">15,420 Total</Badge>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={spamDistributionData}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={renderCustomizedLabel}
                      outerRadius={80}
                      fill="#8884d8"
                      dataKey="value"
                    >
                      {spamDistributionData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip 
                      formatter={(value: any) => [value.toLocaleString(), 'Messages']}
                    />
                  </PieChart>
                </ResponsiveContainer>
                <div className="flex justify-center gap-6 mt-4">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-success rounded-full"></div>
                    <span className="text-sm">Clean Messages (75.1%)</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-destructive rounded-full"></div>
                    <span className="text-sm">Spam Messages (24.9%)</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="shadow-card">
              <CardHeader>
                <CardTitle>Logistic Regression Performance Metrics</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={modelMetricsData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                    <XAxis dataKey="name" stroke="hsl(var(--muted-foreground))" />
                    <YAxis stroke="hsl(var(--muted-foreground))" domain={[90, 100]} />
                    <Tooltip 
                      contentStyle={{ 
                        backgroundColor: 'hsl(var(--card))', 
                        border: '1px solid hsl(var(--border))',
                        borderRadius: '8px'
                      }}
                    />
                    <Bar dataKey="target" fill="hsl(var(--muted))" name="Target" />
                    <Bar dataKey="value" fill="hsl(var(--primary))" name="Achieved" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>

          {/* Row 2: Line Chart and Area Chart */}
          <div className="grid gap-8 md:grid-cols-2">
            <Card className="shadow-card">
              <CardHeader>
                <CardTitle>Daily Message Processing</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <AreaChart data={dailyProcessingData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                    <XAxis dataKey="day" stroke="hsl(var(--muted-foreground))" />
                    <YAxis stroke="hsl(var(--muted-foreground))" />
                    <Tooltip 
                      contentStyle={{ 
                        backgroundColor: 'hsl(var(--card))', 
                        border: '1px solid hsl(var(--border))',
                        borderRadius: '8px'
                      }}
                    />
                    <Area 
                      type="monotone" 
                      dataKey="messages" 
                      stroke="hsl(var(--primary))" 
                      fill="hsl(var(--primary))" 
                      fillOpacity={0.3}
                      name="Total Messages"
                    />
                    <Area 
                      type="monotone" 
                      dataKey="spam" 
                      stroke="hsl(var(--destructive))" 
                      fill="hsl(var(--destructive))" 
                      fillOpacity={0.3}
                      name="Spam Messages"
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card className="shadow-card">
              <CardHeader>
                <CardTitle>Performance Over Time</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={performanceMetricsData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                    <XAxis dataKey="time" stroke="hsl(var(--muted-foreground))" />
                    <YAxis yAxisId="left" stroke="hsl(var(--muted-foreground))" />
                    <YAxis yAxisId="right" orientation="right" stroke="hsl(var(--muted-foreground))" />
                    <Tooltip 
                      contentStyle={{ 
                        backgroundColor: 'hsl(var(--card))', 
                        border: '1px solid hsl(var(--border))',
                        borderRadius: '8px'
                      }}
                    />
                    <Line 
                      yAxisId="left"
                      type="monotone" 
                      dataKey="accuracy" 
                      stroke="hsl(var(--success))" 
                      strokeWidth={3}
                      name="Accuracy (%)"
                    />
                    <Line 
                      yAxisId="right"
                      type="monotone" 
                      dataKey="processing" 
                      stroke="hsl(var(--accent))" 
                      strokeWidth={3}
                      name="Processing Time (ms)"
                    />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>

          {/* Row 3: Spam Types Analysis */}
          <Card className="shadow-card">
            <CardHeader>
              <CardTitle>Spam Categories Analysis</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {spamTypesData.map((item, index) => (
                  <div key={item.type} className="flex items-center justify-between p-4 bg-muted/30 rounded-lg">
                    <div className="flex items-center gap-4">
                      <div className="text-lg font-semibold w-8">
                        #{index + 1}
                      </div>
                      <div>
                        <h4 className="font-medium">{item.type}</h4>
                        <p className="text-sm text-muted-foreground">{item.count.toLocaleString()} messages detected</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="w-40">
                        <Progress value={item.percentage} className="h-2" />
                      </div>
                      <Badge variant="outline" className="min-w-[60px] text-center">
                        {item.percentage}%
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default DataVisualization;