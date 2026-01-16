import { SidebarTrigger } from '@/components/ui/sidebar';
import { UserNav } from '@/components/user-nav';

export function Header() {
  return (
    <header className="sticky top-0 z-10 flex h-16 items-center gap-4 border-b bg-card px-4 sm:px-8">
      <SidebarTrigger className="md:hidden" />
      <div className="flex-1" />
      <UserNav />
    </header>
  );
}
