import { cn } from '@/lib/utils';
import Link from 'next/link';

export function Logo({ className }: { className?: string }) {
  return (
    <Link href="/dashboard" className={cn('flex items-center gap-2', className)}>
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-6 w-6 text-primary"
      >
        <path d="M12 5v14" />
        <path d="M5 12h14" />
      </svg>
      <span className="font-headline text-lg font-semibold text-sidebar-foreground group-data-[collapsible=icon]/sidebar:hidden">
        EXL
      </span>
    </Link>
  );
}
