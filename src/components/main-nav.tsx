'use client';

import {
  Activity,
  Archive,
  BarChart3,
  Database,
  FileText,
  LayoutDashboard,
  PieChart,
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
  { href: '/strategic-plan', icon: FileText, label: 'Strategic Plan' },
  { href: '/dataset-upload', icon: Database, label: 'Dataset Uploader' },
  { href: '/data-insights', icon: PieChart, label: 'Data Insights' },
  { href: '/account-planning', icon: Activity, label: 'Account Planning' },
  { href: '/saved-plans', icon: Archive, label: 'Saved Plans' },
  { href: '/solution-showcase', icon: Presentation, label: 'Solution Showcase' },
  { href: '/operational-visualization', icon: BarChart3, label: 'Operational Viz' },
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
