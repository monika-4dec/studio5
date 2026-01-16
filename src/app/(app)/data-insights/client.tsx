'use client';

import { useState, useEffect, useMemo } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend, LineChart, Line } from 'recharts';
import { parse, format } from 'date-fns';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Loader2, Wand2, Lightbulb, AlertTriangle, TrendingUp, SearchX } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { getInsights } from './actions';
import type { GenerateDataInsightsOutput } from '@/ai/flows/generate-data-insights';
import { Skeleton } from '@/components/ui/skeleton';

type CsvData = Array<Record<string, string>>;

const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884d8'];

export function DataInsightsClient() {
  const [data, setData] = useState<CsvData | null>(null);
  const [insights, setInsights] = useState<GenerateDataInsightsOutput | null>(null);
  const [loadingInsights, setLoadingInsights] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    try {
      const savedData = localStorage.getItem('uploadedDataset');
      if (savedData) {
        setData(JSON.parse(savedData));
      }
    } catch (error) {
      console.error('Failed to load or parse dataset from localStorage', error);
      toast({
        variant: 'destructive',
        title: 'Failed to load data',
        description: 'Could not retrieve the dataset from your browser storage.',
      });
    }
  }, [toast]);

  const handleGenerateInsights = async () => {
    if (!data) return;
    setLoadingInsights(true);
    setInsights(null);
    const { data: resultData, error } = await getInsights(JSON.stringify(data));
    if (error) {
      toast({
        variant: 'destructive',
        title: 'Error Generating Insights',
        description: error,
      });
    } else {
      setInsights(resultData);
    }
    setLoadingInsights(false);
  };

  const { claimsByStatus, claimsByType, claimsOverTime } = useMemo(() => {
    if (!data) return { claimsByStatus: [], claimsByType: [], claimsOverTime: [] };

    const statusCounts = data.reduce((acc, row) => {
      const status = row.Status || 'Unknown';
      acc[status] = (acc[status] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);

    const typeAnalysis = data.reduce((acc, row) => {
      const type = row['Claim Type'] || 'Unknown';
      const amount = parseFloat(row['Claim Amount']);
      if (!acc[type]) {
        acc[type] = { totalAmount: 0, count: 0 };
      }
      if (!isNaN(amount)) {
        acc[type].totalAmount += amount;
      }
      acc[type].count += 1;
      return acc;
    }, {} as Record<string, { totalAmount: number; count: number }>);
    
    const timeAnalysis = data.reduce((acc, row) => {
      try {
        const date = parse(row['Date Filed'], 'yyyy-MM-dd', new Date());
        const month = format(date, 'yyyy-MM');
        acc[month] = (acc[month] || 0) + 1;
      } catch (e) {
        // Ignore invalid dates
      }
      return acc;
    }, {} as Record<string, number>);

    return {
      claimsByStatus: Object.entries(statusCounts).map(([name, value]) => ({ name, value })),
      claimsByType: Object.entries(typeAnalysis).map(([name, { totalAmount, count }]) => ({ name, 'Average Amount': totalAmount / count, 'Number of Claims': count })),
      claimsOverTime: Object.entries(timeAnalysis).sort(([a], [b]) => a.localeCompare(b)).map(([month, count]) => ({ month, count })),
    };
  }, [data]);

  if (!data) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2"><SearchX /> No Data Found</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">
            Please <a href="/dataset-upload" className="text-primary underline">upload a dataset</a> first to see visualizations and generate insights.
          </p>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-6">
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-5">
        <Card className="lg:col-span-3">
          <CardHeader>
            <CardTitle>Claims by Type</CardTitle>
            <CardDescription>Average claim amount and count by claim type.</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={claimsByType}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis yAxisId="left" orientation="left" stroke="hsl(var(--primary))" fontSize={12} />
                <YAxis yAxisId="right" orientation="right" stroke="hsl(var(--accent))" fontSize={12} />
                <Tooltip />
                <Legend />
                <Bar yAxisId="left" dataKey="Average Amount" fill="hsl(var(--primary))" />
                <Bar yAxisId="right" dataKey="Number of Claims" fill="hsl(var(--accent))" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Claims by Status</CardTitle>
            <CardDescription>Distribution of claims across different statuses.</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie data={claimsByStatus} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={80} label>
                  {claimsByStatus.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
            <CardTitle>Claims Over Time</CardTitle>
            <CardDescription>Number of claims filed per month.</CardDescription>
        </CardHeader>
        <CardContent>
            <ResponsiveContainer width="100%" height={300}>
                <LineChart data={claimsOverTime}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} />
                    <XAxis dataKey="month" fontSize={12} tickLine={false} axisLine={false} />
                    <YAxis fontSize={12} tickLine={false} axisLine={false} />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: 'hsl(var(--card))',
                        borderColor: 'hsl(var(--border))',
                      }}
                    />
                    <Legend />
                    <Line type="monotone" dataKey="count" name="Claims Filed" stroke="hsl(var(--primary))" strokeWidth={2} dot={false} />
                </LineChart>
            </ResponsiveContainer>
        </CardContent>
      </Card>
      
      <Card>
        <CardHeader>
          <CardTitle>AI-Powered Insights</CardTitle>
          <CardDescription>Generate a deeper analysis of your dataset using AI.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <Button onClick={handleGenerateInsights} disabled={loadingInsights}>
            {loadingInsights ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Wand2 className="mr-2 h-4 w-4" />}
            Generate Insights
          </Button>
          {loadingInsights && (
            <div className="space-y-4 pt-4">
              <Skeleton className="h-8 w-1/4" />
              <Skeleton className="h-16 w-full" />
              <Skeleton className="h-8 w-1/4" />
              <Skeleton className="h-24 w-full" />
            </div>
          )}
          {insights && (
            <div className="space-y-6 pt-4">
              <div>
                <h3 className="flex items-center gap-2 font-headline text-lg font-semibold"><Lightbulb className="h-5 w-5 text-primary" /> Summary</h3>
                <p className="text-muted-foreground">{insights.summary}</p>
              </div>
              <div>
                <h3 className="flex items-center gap-2 font-headline text-lg font-semibold"><TrendingUp className="h-5 w-5 text-primary" /> Trends</h3>
                <ul className="list-disc space-y-2 pl-5 text-muted-foreground">
                  {insights.trends.map((trend, i) => <li key={i}>{trend}</li>)}
                </ul>
              </div>
              <div>
                <h3 className="flex items-center gap-2 font-headline text-lg font-semibold"><AlertTriangle className="h-5 w-5 text-primary" /> Anomalies</h3>
                <ul className="list-disc space-y-2 pl-5 text-muted-foreground">
                  {insights.anomalies.map((anomaly, i) => <li key={i}>{anomaly}</li>)}
                </ul>
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
