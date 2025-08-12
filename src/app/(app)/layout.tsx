'use client'
import * as React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Calendar, LayoutDashboard, Sparkles, Trophy, UserPlus, HelpCircle, FileDown } from 'lucide-react';

import {
  SidebarProvider,
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarTrigger,
  SidebarInset,
} from '@/components/ui/sidebar';
import { Button } from '@/components/ui/button';
import AppLogo from '@/components/app-logo';
import UserNav from '@/components/user-nav';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';

const menuItems = [
  { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/referrals', label: 'Referrals', icon: UserPlus },
  { href: '/events', label: 'Events', icon: Calendar },
  { href: '/leaderboard', label: 'Leaderboard', icon: Trophy },
  { href: '/opportunities', label: 'Opportunities', icon: Sparkles },
  { href: '/resources', label: 'Resources', icon: FileDown },
];

export default function AppLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [isHelpOpen, setHelpOpen] = React.useState(false);

  const getPageTitle = () => {
    const currentPath = pathname === '/' ? '/dashboard' : pathname;
    const currentItem = menuItems.find(item => currentPath.startsWith(item.href));
    return currentItem ? currentItem.label : 'Dashboard';
  };
  
  return (
    <SidebarProvider>
      <Sidebar>
        <SidebarContent>
          <SidebarHeader>
            <AppLogo />
          </SidebarHeader>
          <SidebarMenu>
            {menuItems.map((item) => (
              <SidebarMenuItem key={item.href}>
                <SidebarMenuButton asChild isActive={pathname.startsWith(item.href)} tooltip={item.label}>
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
      <SidebarInset>
        <header className="flex h-14 items-center justify-between gap-4 border-b bg-background/80 backdrop-blur-sm px-4 lg:px-6 sticky top-0 z-30">
            <div className="flex items-center gap-2">
                <SidebarTrigger className="md:hidden" />
                <h1 className="text-lg font-semibold">{getPageTitle()}</h1>
            </div>
            <div className="flex items-center gap-4">
                <Button variant="ghost" size="icon" onClick={() => setHelpOpen(true)}>
                    <HelpCircle className="h-5 w-5" />
                    <span className="sr-only">AI Help</span>
                </Button>
                <UserNav />
            </div>
        </header>
        <main className="flex-1 p-4 md:p-6 lg:p-8 bg-muted/30">
            {children}
        </main>
      </SidebarInset>

      <Dialog open={isHelpOpen} onOpenChange={setHelpOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>AI Help Bot</DialogTitle>
            <DialogDescription>
              How can I help you today? Ask me anything about the Stellar Ambassador Program.
            </DialogDescription>
          </DialogHeader>
          <div className="flex flex-col h-96">
            <div className="flex-1 p-4 bg-muted/50 rounded-lg space-y-4 overflow-y-auto">
                <div className="flex items-start gap-3">
                    <div className="p-2 rounded-full bg-primary text-primary-foreground">
                        <Sparkles className="h-5 w-5" />
                    </div>
                    <div className="bg-background rounded-lg p-3">
                        <p className="text-sm">Welcome to the Stellar Leap AI assistant! I can help you with questions about events, referrals, points, and more.</p>
                    </div>
                </div>
            </div>
            <div className="mt-4 flex gap-2">
                <Input placeholder="Type your question..." />
                <Button>Send</Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </SidebarProvider>
  );
}
