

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
  FileText,
  Trophy,
  LogIn,
  Gavel,
  MessageSquare,
  User,
  UserPlus,
  LogOut,
  Search,
  UserCircle,
  Users,
  Briefcase,
  MessagesSquare,
  FileScan,
} from 'lucide-react';
import { Logo } from '@/components/icons';
import { useAuth, useLogout } from '@/hooks/use-auth';

const navItems = [
  { href: '/', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/ai-assistant', label: 'AI Assistant', icon: Scale },
  { href: '/form-assistant', label: 'Form Assistant', icon: FileText },
  { href: '/demystify-document', label: 'Demystify Document', icon: FileScan },
  { href: '/community-qa', label: 'Community Q&A', icon: MessageSquare },
  { href: '/legal-documents', label: 'Legal Resources', icon: Gavel },
  { href: '/find-advocate', label: 'Find an Advocate', icon: Search },
  { href: '/leaderboard', label: 'Leaderboard', icon: Trophy },
];

const secondaryNavItemsLoggedIn = (isAdvocate: boolean) => [
    ...(isAdvocate 
        ? [
            { href: '/advocate/common-chats', label: 'Common Chats', icon: MessagesSquare },
            { href: '/client-hub', label: 'Client Hub', icon: Briefcase }
          ] 
        : [{ href: '/client-messages', label: 'Messages', icon: MessageSquare }, { href: '/following', label: 'Following', icon: Users }]),
    { href: '/profile', label: 'Profile', icon: UserCircle },
    { href: '#', label: 'Logout', icon: LogOut, action: 'logout' }
];


const secondaryNavItemsLoggedOut = [
  { href: '/user/login', label: 'User Login', icon: User },
  { href: '/user/signup', label: 'User Signup', icon: UserPlus },
  { href: '/advocate/login', label: 'Advocate Login', icon: LogIn },
];


export function MainLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { isLoggedIn, user } = useAuth();
  const logout = useLogout();
  
  const secondaryNavItems = isLoggedIn ? secondaryNavItemsLoggedIn(!!user?.isAdvocate) : secondaryNavItemsLoggedOut;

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
                 {item.action === 'logout' ? (
                  <SidebarMenuButton
                    onClick={logout}
                    tooltip={item.label}
                  >
                    <item.icon />
                    <span>{item.label}</span>
                  </SidebarMenuButton>
                ) : (
                  <SidebarMenuButton
                    asChild
                    isActive={pathname.startsWith(item.href)}
                    tooltip={item.label}
                  >
                    <Link href={item.href}>
                      <item.icon />
                      <span>{item.label}</span>
                    </Link>
                  </SidebarMenuButton>
                )}
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        </SidebarContent>
      </Sidebar>
      <SidebarInset>{children}</SidebarInset>
    </SidebarProvider>
  );
}
