import { cn } from '@/lib/utils';
import type { ReactNode } from 'react';

type PageHeadingProps = {
  title: string;
  description?: string;
  actions?: ReactNode;
  className?: string;
};

export function PageHeading({ title, description, actions, className }: PageHeadingProps) {
  return (
    <div className={cn('flex items-center justify-between gap-4', className)}>
      <div className="grid gap-1">
        <h1 className="font-headline text-3xl font-bold tracking-tight md:text-4xl">
          {title}
        </h1>
        {description && (
          <p className="text-muted-foreground">{description}</p>
        )}
      </div>
      {actions && <div className="flex-shrink-0">{actions}</div>}
    </div>
  );
}
