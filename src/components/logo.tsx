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
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-7 w-7 text-primary"
      >
        <path d="M3 3v18h18" />
        <path d="M18.7 8a6 6 0 0 0-8.4-8.4" />
        <path d="M14.3 12.4a6 6 0 0 0-8.4-8.4" />
      </svg>
      <span className="font-headline text-lg font-semibold text-sidebar-foreground group-data-[collapsible=icon]/sidebar:hidden">
        L&amp;A Growth
      </span>
    </Link>
  );
}
