'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';

import { getStrategicPlan } from './actions';
import type { GenerateStrategicAccountPlansOutput } from '@/ai/flows/generate-strategic-account-plans';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Loader2, FileText, Wand2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { Skeleton } from '@/components/ui/skeleton';

const formSchema = z.object({
  accountName: z.string().min(3, 'Account name must be at least 3 characters.'),
  businessProblem: z.string().min(10, 'Please provide more detail on the business problem.'),
  expectedOutcomes: z.string().min(10, 'Please provide more detail on expected outcomes.'),
  currentState: z.string().min(10, 'Please provide more detail on the current state.'),
  desiredState: z.string().min(10, 'Please provide more detail on the desired state.'),
});

type FormData = z.infer<typeof formSchema>;

export function StrategicPlanClient() {
  const [result, setResult] = useState<GenerateStrategicAccountPlansOutput | null>(null);
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();

  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      accountName: '',
      businessProblem: '',
      expectedOutcomes: '',
      currentState: '',
      desiredState: '',
    },
  });

  const onSubmit = async (data: FormData) => {
    setLoading(true);
    setResult(null);
    const { data: resultData, error } = await getStrategicPlan(data);

    if (error) {
      toast({
        variant: 'destructive',
        title: 'Error Generating Plan',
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
          <CardTitle>Account Strategy Inputs</CardTitle>
          <CardDescription>
            Fill in the details below to generate a new strategic account plan.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
              <FormField
                control={form.control}
                name="accountName"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Account Name</FormLabel>
                    <FormControl>
                      <Input placeholder="e.g., Apex Life & Annuity" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="businessProblem"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Primary Business Problem</FormLabel>
                    <FormControl>
                      <Textarea placeholder="Describe the account's primary challenge..." {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="expectedOutcomes"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Expected Outcomes</FormLabel>
                    <FormControl>
                      <Textarea placeholder="What are the desired results and improvements?" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="currentState"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Current State</FormLabel>
                    <FormControl>
                      <Textarea placeholder="Describe the current situation, processes, and pain points." {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
               <FormField
                control={form.control}
                name="desiredState"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Desired Future State</FormLabel>
                    <FormControl>
                      <Textarea placeholder="Describe the ideal future state for the account." {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="submit" disabled={loading}>
                {loading ? <Loader2 className="animate-spin" /> : <Wand2 />}
                Generate Plan
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>
      <Card className="flex flex-col">
        <CardHeader>
          <CardTitle>Generated Strategic Plan</CardTitle>
          <CardDescription>
            An AI-crafted strategic plan to guide your account growth efforts.
          </CardDescription>
        </CardHeader>
        <CardContent className="flex-1">
          {loading && (
            <div className="space-y-4">
              <Skeleton className="h-8 w-3/4" />
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-5/6" />
              <Skeleton className="h-64 w-full" />
            </div>
          )}
          {result && (
             <div className="prose prose-sm dark:prose-invert max-w-none whitespace-pre-wrap rounded-md border bg-secondary/30 p-4 text-sm">
                {result.strategicPlan}
             </div>
          )}
          {!loading && !result && (
            <div className="flex h-full items-center justify-center text-center">
              <p className="text-muted-foreground">
                Your generated strategic plan will appear here.
              </p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
