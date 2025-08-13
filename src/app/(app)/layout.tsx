
'use client'
import * as React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LayoutDashboard, UserPlus, HelpCircle, User, Bot, Loader2, HeartHandshake, Gift, Settings, Users, ChevronDown, Trophy, Bell, Calendar, PlusCircle } from 'lucide-react';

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
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
} from '@/components/ui/sidebar';
import { Button } from '@/components/ui/button';
import AppLogo from '@/components/app-logo';
import UserNav from '@/components/user-nav';
import { useToast } from '@/hooks/use-toast';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { DropdownMenu, DropdownMenuContent, DropdownMenuGroup, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { Badge } from '@/components/ui/badge';
import ThemeToggle from '@/components/theme-toggle';
import { UserProvider } from '@/context/user-context';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible';


const menuItems = [
  { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/referrals', label: 'Referrals', icon: UserPlus },
  { href: '/rewards', label: 'Rewards', icon: Gift },
];

const communityItems = [
    { href: '/community', label: 'Discussions', icon: Users },
    { href: '/events', label: 'Events', icon: Calendar },
    { href: '/event-proposals', label: 'Event Proposals', icon: PlusCircle },
    { href: '/mentorship', label: 'Mentorship', icon: HeartHandshake },
    { href: '/opportunities', label: 'Opportunities', icon: HeartHandshake },
]

const secondaryMenuItems = [
    { href: '/settings', label: 'Settings', icon: Settings },
]

interface Message {
    role: 'user' | 'bot';
    text: string;
}

const initialNotifications = [
    { title: "New Badge Unlocked!", description: "You've earned the 'First Event' badge.", time: "2m ago" },
    { title: "Mentorship Reminder", description: "Your session with Grace M. is tomorrow at 10 AM.", time: "1h ago" },
    { title: "Points Redeemed", description: "You successfully redeemed 5,000 points for a T-Shirt.", time: "1d ago" },
];


export default function AppLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [isLoading, setLoading] = React.useState(true);
  const { toast } = useToast();
  const [userNavKey, setUserNavKey] = React.useState(0);
  const [notifications, setNotifications] = React.useState(initialNotifications);
  
  React.useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1500); 

    const handleProfileUpdate = () => {
        setUserNavKey(prev => prev + 1);
    };
    window.addEventListener('profile-updated', handleProfileUpdate);

    return () => {
      clearTimeout(timer);
      window.removeEventListener('profile-updated', handleProfileUpdate);
    };
  }, []);

  const getPageTitle = () => {
    const currentPath = pathname === '/' ? '/dashboard' : pathname;
    const allItems = [...menuItems, ...communityItems, ...secondaryMenuItems, { href: '/event-proposals', label: 'Event Proposals' }];
    const currentItem = allItems.find(item => item.href && currentPath.startsWith(item.href));
    if (pathname.startsWith('/events/')) return 'Event Details';
    return currentItem ? currentItem.label : 'Dashboard';
  };
  
  if (isLoading) {
    return (
        <div className="h-screen w-screen flex items-center justify-center bg-background">
            <div className="animate-pulse">
                <AppLogo />
            </div>
        </div>
    )
  }

  return (
    <UserProvider>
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

              <SidebarMenuItem>
                <Collapsible>
                    <CollapsibleTrigger asChild>
                        <SidebarMenuButton className="group/button w-full" tooltip="Community">
                            <Users />
                            <span>Community</span>
                            <ChevronDown className="ml-auto h-4 w-4 shrink-0 transition-transform duration-200 group-data-[state=open]/button:rotate-180" />
                        </SidebarMenuButton>
                    </CollapsibleTrigger>
                    <CollapsibleContent>
                        <SidebarMenuSub>
                             {communityItems.map((item) => (
                                <SidebarMenuSubItem key={item.href}>
                                    <SidebarMenuSubButton asChild isActive={pathname.startsWith(item.href) && (item.href !== '/events' || pathname === '/events')}>
                                        <Link href={item.href}>
                                            <item.icon />
                                            <span>{item.label}</span>
                                        </Link>
                                    </SidebarMenuSubButton>
                                </SidebarMenuSubItem>
                            ))}
                        </SidebarMenuSub>
                    </CollapsibleContent>
                </Collapsible>
              </SidebarMenuItem>

            </SidebarMenu>
            <div className="mt-auto">
              <SidebarMenu>
                   {secondaryMenuItems.map((item) => (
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
            </div>
          </SidebarContent>
        </Sidebar>
        <SidebarInset>
          <header className="flex h-14 items-center justify-between gap-4 border-b bg-background/80 backdrop-blur-sm px-4 lg:px-6 sticky top-0 z-30">
              <div className="flex items-center gap-2">
                  <SidebarTrigger className="md:hidden" />
                  <h1 className="text-lg font-semibold">{getPageTitle()}</h1>
              </div>
              <div className="flex items-center gap-2">
                   <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="icon" className="relative">
                              <Bell className="h-5 w-5" />
                              {notifications.length > 0 && <Badge className="absolute -top-1 -right-1 h-4 w-4 justify-center p-0">{notifications.length}</Badge>}
                              <span className="sr-only">Notifications</span>
                          </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent className="w-80" align="end">
                          <DropdownMenuLabel>Notifications</DropdownMenuLabel>
                          <DropdownMenuSeparator />
                          {notifications.length > 0 ? (
                             <>
                               <DropdownMenuGroup className="overflow-y-auto max-h-80">
                                  {notifications.map((n, i) => (
                                      <DropdownMenuItem key={i} className="flex-col items-start gap-1">
                                          <p className="font-medium">{n.title}</p>
                                          <p className="text-xs text-muted-foreground">{n.description}</p>
                                          <p className="text-xs text-muted-foreground self-end">{n.time}</p>
                                      </DropdownMenuItem>
                                  ))}
                              </DropdownMenuGroup>
                              <DropdownMenuSeparator />
                              <DropdownMenuItem className="justify-center" onClick={() => setNotifications([])}>
                                  Mark all as read
                              </DropdownMenuItem>
                             </>
                          ) : (
                              <p className="p-4 text-sm text-center text-muted-foreground">No new notifications</p>
                          )}
                      </DropdownMenuContent>
                  </DropdownMenu>
                  <Button asChild variant="ghost" size="icon">
                    <Link href="/leaderboard">
                      <Trophy className="h-5 w-5" />
                      <span className="sr-only">Leaderboard</span>
                    </Link>
                  </Button>
                  <ThemeToggle />
                  <UserNav key={userNavKey} />
              </div>
          </header>
          <main className="flex-1 p-4 md:p-6 lg:p-8 bg-muted/30">
              {children}
          </main>
        </SidebarInset>

      </SidebarProvider>
    </UserProvider>
  );
}
