'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

import { getUpsellOpportunities } from './actions';
import type { GenerateUpsellOpportunitiesOutput } from '@/ai/flows/generate-upsell-opportunities';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Loader2, TrendingUp, Wand2, Save } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { Skeleton } from '@/components/ui/skeleton';
import { useFirestore, useUser, addDocumentNonBlocking } from '@/firebase';
import { collection, serverTimestamp } from 'firebase/firestore';

const formSchema = z.object({
  accountName: z.string().min(3, 'Account name must be at least 3 characters.'),
  currentServices: z.string().min(10, 'Please provide more detail on current services.'),
  clientStrategicNeeds: z.string().min(10, 'Please provide more detail on client needs.'),
  desiredOutcomes: z.string().min(10, 'Please provide more detail on desired outcomes.'),
});

type FormData = z.infer<typeof formSchema>;

export function AccountPlanningClient() {
  const [result, setResult] = useState<GenerateUpsellOpportunitiesOutput | null>(null);
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();
  const firestore = useFirestore();
  const { user } = useUser();

  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      accountName: '',
      currentServices: '',
      clientStrategicNeeds: '',
      desiredOutcomes: '',
    },
  });

  const onSubmit = async (data: FormData) => {
    setLoading(true);
    setResult(null);
    const { data: resultData, error } = await getUpsellOpportunities(data);

    if (error) {
      toast({
        variant: 'destructive',
        title: 'Error Generating Opportunities',
        description: error.formErrors.join(', ') || 'An unexpected error occurred.',
      });
      setLoading(false);
      return;
    }

    setResult(resultData);
    setLoading(false);
  };
  
  const handleSave = () => {
    if (!user) {
      toast({
        variant: 'destructive',
        title: 'Authentication Error',
        description: 'You must be logged in to save a plan.',
      });
      return;
    }
    if (!firestore) {
      toast({
        variant: 'destructive',
        title: 'Database Error',
        description: 'Firestore is not available.',
      });
      return;
    }

    const formData = form.getValues();
    const dataToSave = {
      ...formData,
      opportunities: result,
      userId: user.uid,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    };

    const accountsCollection = collection(firestore, 'accounts');
    addDocumentNonBlocking(accountsCollection, dataToSave);

    toast({
      title: 'Plan Saved!',
      description: 'Your account plan has been saved successfully.',
    });
  };

  const chartData = result?.upsellOpportunities.map(opp => ({
    name: opp.opportunity.substring(0, 20) + '...',
    impact: parseFloat(opp.potentialFinancialImpact.replace(/[^0-9.-]+/g, '')),
  }));

  return (
    <div className="grid gap-8 lg:grid-cols-2">
      <Card>
        <CardHeader>
          <CardTitle>Account Details</CardTitle>
          <CardDescription>
            Provide information about the account to generate upsell opportunities.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <FormField
                control={form.control}
                name="accountName"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Account Name</FormLabel>
                    <FormControl>
                      <Input placeholder="e.g., Global Insurance Inc." {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="currentServices"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Current Services Provided</FormLabel>
                    <FormControl>
                      <Textarea placeholder="Describe the current services..." {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="clientStrategicNeeds"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Client Strategic Needs</FormLabel>
                    <FormControl>
                      <Textarea placeholder="Describe the client's strategic needs..." {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="desiredOutcomes"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Desired Outcomes</FormLabel>
                    <FormControl>
                      <Textarea placeholder="Describe the desired outcomes..." {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <div className="flex items-center gap-4">
                <Button type="submit" disabled={loading}>
                  {loading ? <Loader2 className="animate-spin" /> : <Wand2 />}
                  Generate Opportunities
                </Button>
                <Button type="button" variant="outline" onClick={handleSave} disabled={!result}>
                  <Save />
                  Save Plan
                </Button>
              </div>
            </form>
          </Form>
        </CardContent>
      </Card>
      <Card className="flex flex-col">
        <CardHeader>
          <CardTitle>Generated Opportunities</CardTitle>
          <CardDescription>
            AI-powered insights into potential upsell opportunities and their impact.
          </CardDescription>
        </CardHeader>
        <CardContent className="flex-1">
          {loading && (
            <div className="space-y-4">
              <Skeleton className="h-8 w-3/4" />
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-5/6" />
              <Skeleton className="h-40 w-full" />
            </div>
          )}
          {result && (
            <div className="space-y-6">
              <div>
                <h3 className="font-headline text-lg font-semibold">Summary</h3>
                <p className="text-sm text-muted-foreground">{result.summary}</p>
              </div>
              <div>
                <h3 className="font-headline text-lg font-semibold">Potential Financial Impact</h3>
                <ResponsiveContainer width="100%" height={200}>
                  <BarChart data={chartData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" fontSize={12} tickLine={false} axisLine={false} />
                    <YAxis fontSize={12} tickLine={false} axisLine={false} tickFormatter={(value) => `$${value/1000}k`} />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: 'hsl(var(--card))',
                        borderColor: 'hsl(var(--border))',
                      }}
                     />
                    <Bar dataKey="impact" fill="hsl(var(--accent))" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
              <div>
                <h3 className="font-headline text-lg font-semibold">Opportunities</h3>
                <ul className="space-y-4">
                  {result.upsellOpportunities.map((opp, index) => (
                    <li key={index} className="flex items-start gap-4 rounded-lg border bg-card p-4">
                      <TrendingUp className="mt-1 h-5 w-5 flex-shrink-0 text-primary" />
                      <div>
                        <p className="font-semibold">{opp.opportunity}</p>
                        <p className="text-sm text-muted-foreground">
                          <strong>Impact:</strong> {opp.potentialFinancialImpact}
                        </p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}
          {!loading && !result && (
            <div className="flex h-full items-center justify-center text-center">
              <p className="text-muted-foreground">
                Your generated upsell opportunities will appear here.
              </p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
