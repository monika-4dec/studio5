'use client';

import {
  Activity,
  BarChart3,
  Database,
  FileText,
  LayoutDashboard,
  Presentation,
} from 'lucide-react';
import { usePathname } from 'next/navigation';
import Link from 'next/link';

import {
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
} from '@/components/ui/sidebar';

const navItems = [
  { href: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
  { href: '/account-planning', icon: Activity, label: 'Account Planning' },
  { href: '/solution-showcase', icon: Presentation, label: 'Solution Showcase' },
  { href: '/operational-visualization', icon: BarChart3, label: 'Operational Viz' },
  { href: '/strategic-plan', icon: FileText, label: 'Strategic Plan' },
  { href: '/dataset-upload', icon: Database, label: 'Dataset Uploader' },
];

export function MainNav() {
  const pathname = usePathname();

  return (
    <SidebarMenu>
      {navItems.map((item) => (
        <SidebarMenuItem key={item.href}>
          <SidebarMenuButton
            asChild
            isActive={pathname === item.href}
            tooltip={item.label}
          >
            <Link href={item.href}>
              <item.icon />
              <span>{item.label}</span>
            </Link>
          </SidebarMenuButton>
        </SidebarMenuItem>
      ))}
    </SidebarMenu>
  );
}
