'use client';

import {
  SidebarProvider,
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarInset,
} from '@/components/ui/sidebar';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard,
  Scale,
  HelpCircle,
  FileText,
  BookOpen,
  Trophy,
  LogIn,
  Gavel,
  MessageSquare,
  User,
} from 'lucide-react';
import { Logo } from '@/components/icons';

const navItems = [
  { href: '/', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/legal-ai-assistant', label: 'Legal AI Assistant', icon: Scale },
  { href: '/interactive-qa', label: 'Interactive Q&A', icon: HelpCircle },
  { href: '/form-assistant', label: 'Form Assistant', icon: FileText },
  { href: '/community-qa', label: 'Community Q&A', icon: MessageSquare },
  { href: '/legal-documents', label: 'Legal Resources', icon: Gavel },
  { href: '/leaderboard', label: 'Leaderboard', icon: Trophy },
];

const secondaryNavItems = [
  { href: '/user/login', label: 'User Login', icon: User },
  { href: '/advocate/login', label: 'Advocate Login', icon: LogIn },
];


export function MainLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <SidebarProvider>
      <Sidebar>
        <SidebarHeader>
          <Logo />
        </SidebarHeader>
        <SidebarContent>
          <SidebarMenu>
            {navItems.map((item) => (
              <SidebarMenuItem key={item.href}>
                <SidebarMenuButton
                  asChild
                  isActive={
                    item.href === '/'
                      ? pathname === item.href
                      : pathname.startsWith(item.href)
                  }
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
        </SidebarContent>
         <SidebarContent className="!flex-initial mt-auto">
          <SidebarMenu>
            {secondaryNavItems.map((item) => (
              <SidebarMenuItem key={item.href}>
                <SidebarMenuButton
                  asChild
                  isActive={
                    item.href === '/'
                      ? pathname === item.href
                      : pathname.startsWith(item.href)
                  }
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
        </SidebarContent>
      </Sidebar>
      <SidebarInset>{children}</SidebarInset>
    </SidebarProvider>
  );
}
