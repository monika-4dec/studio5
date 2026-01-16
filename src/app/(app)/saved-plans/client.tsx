'use client';

import { useMemo } from 'react';
import { useCollection, useFirestore, useUser, useMemoFirebase } from '@/firebase';
import { collection, query, where, orderBy } from 'firebase/firestore';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { ArchiveX } from 'lucide-react';
import { format } from 'date-fns';

// Define the type for a saved plan based on what's saved in account-planning/client.tsx
type SavedPlan = {
  id: string;
  accountName: string;
  currentServices: string;
  clientStrategicNeeds: string;
  desiredOutcomes: string;
  opportunities: any; // Define this better if possible
  userId: string;
  createdAt: {
    seconds: number;
    nanoseconds: number;
  };
};

export function SavedPlansClient() {
  const firestore = useFirestore();
  const { user } = useUser();

  const savedPlansQuery = useMemoFirebase(() => {
    if (!firestore || !user) return null;
    return query(
      collection(firestore, 'accounts'),
      where('userId', '==', user.uid),
      orderBy('createdAt', 'desc')
    );
  }, [firestore, user]);

  const { data: savedPlans, isLoading, error } = useCollection<SavedPlan>(savedPlansQuery);

  if (isLoading) {
    return (
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {[...Array(3)].map((_, i) => (
          <Card key={i}>
            <CardHeader>
              <Skeleton className="h-6 w-1/2" />
              <Skeleton className="h-4 w-3/4" />
            </CardHeader>
            <CardContent>
              <Skeleton className="h-4 w-full" />
            </CardContent>
          </Card>
        ))}
      </div>
    );
  }

  if (error) {
    return (
        <Alert variant="destructive">
            <AlertTitle>Error</AlertTitle>
            <AlertDescription>
            Failed to load saved plans. Please try again later.
            </AlertDescription>
        </Alert>
    );
  }

  if (!savedPlans || savedPlans.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center rounded-lg border-2 border-dashed border-muted-foreground/30 bg-muted/20 p-12 text-center">
        <ArchiveX className="mx-auto h-12 w-12 text-muted-foreground" />
        <h3 className="mt-4 text-lg font-semibold">No Saved Plans Found</h3>
        <p className="mt-2 text-sm text-muted-foreground">
          Go to the Account Planning page to generate and save a new plan.
        </p>
      </div>
    );
  }

  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {savedPlans.map(plan => (
        <Card key={plan.id}>
          <CardHeader>
            <CardTitle>{plan.accountName}</CardTitle>
            <CardDescription>
              {plan.createdAt ? `Saved on ${format(new Date(plan.createdAt.seconds * 1000), 'PPP')}` : 'Date not available'}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground line-clamp-3">
                {plan.clientStrategicNeeds}
            </p>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
