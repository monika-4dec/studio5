'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';

import { getCustomizedSolutions } from './actions';
import type { GenerateCustomizedSolutionsOutput } from '@/ai/flows/generate-customized-solutions';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Textarea } from '@/components/ui/textarea';
import { Loader2, Lightbulb, CheckCircle, Rocket, ListChecks, Wand2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { Skeleton } from '@/components/ui/skeleton';

const formSchema = z.object({
  clientNeeds: z.string().min(10, 'Please provide more detail on client needs.'),
  desiredOutcomes: z.string().min(10, 'Please provide more detail on desired outcomes.'),
  currentSolutions: z.string().min(10, 'Please provide more detail on current solutions.'),
  additionalContext: z.string().optional(),
});

type FormData = z.infer<typeof formSchema>;

export function SolutionShowcaseClient() {
  const [result, setResult] = useState<GenerateCustomizedSolutionsOutput | null>(null);
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();

  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      clientNeeds: '',
      desiredOutcomes: '',
      currentSolutions: '',
      additionalContext: '',
    },
  });

  const onSubmit = async (data: FormData) => {
    setLoading(true);
    setResult(null);
    const { data: resultData, error } = await getCustomizedSolutions(data);

    if (error) {
      toast({
        variant: 'destructive',
        title: 'Error Generating Solution',
        description: error.formErrors.join(', ') || 'An unexpected error occurred.',
      });
      setLoading(false);
      return;
    }

    setResult(resultData);
    setLoading(false);
  };

  return (
    <div className="grid gap-8 lg:grid-cols-2">
      <Card>
        <CardHeader>
          <CardTitle>Solution Builder</CardTitle>
          <CardDescription>
            Input client details to generate a customized EXL solution proposal.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <FormField
                control={form.control}
                name="clientNeeds"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Client Needs & Challenges</FormLabel>
                    <FormControl>
                      <Textarea placeholder="e.g., Reduce claims processing time by 30%..." {...field} rows={3} />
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
                    <FormLabel>Desired Outcomes & Objectives</FormLabel>
                    <FormControl>
                      <Textarea placeholder="e.g., Improve customer satisfaction scores..." {...field} rows={3} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="currentSolutions"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Current Solutions in Place</FormLabel>
                    <FormControl>
                      <Textarea placeholder="e.g., Manual data entry, legacy software..." {...field} rows={3} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="additionalContext"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Additional Context (Optional)</FormLabel>
                    <FormControl>
                      <Textarea placeholder="Any other relevant information..." {...field} rows={3} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="submit" disabled={loading}>
                {loading ? <Loader2 className="animate-spin" /> : <Wand2 />}
                Generate Solution
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>
      
      <Card className="flex flex-col">
        <CardHeader>
          <CardTitle>Generated EXL Solution</CardTitle>
          <CardDescription>
            A tailored solution designed to meet your client's unique needs.
          </CardDescription>
        </CardHeader>
        <CardContent className="flex-1">
          {loading && (
            <div className="space-y-6">
              <Skeleton className="h-8 w-1/2" />
              <Skeleton className="h-20 w-full" />
              <Skeleton className="h-8 w-1/2" />
              <Skeleton className="h-20 w-full" />
              <Skeleton className="h-8 w-1/2" />
              <Skeleton className="h-20 w-full" />
            </div>
          )}
          {result && (
            <div className="space-y-6">
              <div className="space-y-2">
                <h3 className="flex items-center gap-2 font-headline text-lg font-semibold"><Lightbulb className="h-5 w-5 text-primary" /> Solution Overview</h3>
                <p className="text-sm text-muted-foreground">{result.solutionOverview}</p>
              </div>
              <div className="space-y-2">
                <h3 className="flex items-center gap-2 font-headline text-lg font-semibold"><ListChecks className="h-5 w-5 text-primary" /> Key Components</h3>
                <p className="text-sm text-muted-foreground">{result.keyComponents}</p>
              </div>
              <div className="space-y-2">
                <h3 className="flex items-center gap-2 font-headline text-lg font-semibold"><CheckCircle className="h-5 w-5 text-primary" /> Expected Benefits</h3>
                <p className="text-sm text-muted-foreground">{result.expectedBenefits}</p>
              </div>
              <div className="space-y-2">
                <h3 className="flex items-center gap-2 font-headline text-lg font-semibold"><Rocket className="h-5 w-5 text-primary" /> Implementation Roadmap</h3>
                <p className="text-sm text-muted-foreground">{result.implementationRoadmap}</p>
              </div>
            </div>
          )}
          {!loading && !result && (
            <div className="flex h-full items-center justify-center text-center">
              <p className="text-muted-foreground">
                Your generated solution proposal will appear here.
              </p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
