
'use client'
import * as React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LayoutDashboard, UserPlus, HelpCircle, User, Bot, Loader2, HeartHandshake, Gift, Settings, Users, ChevronDown, Trophy, Bell, Calendar, BookOpen } from 'lucide-react';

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
  SidebarMenuSubItem
} from '@/components/ui/sidebar';
import { Button } from '@/components/ui/button';
import AppLogo from '@/components/app-logo';
import UserNav from '@/components/user-nav';
import { useToast } from '@/hooks/use-toast';
import { DropdownMenu, DropdownMenuContent, DropdownMenuGroup, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { Badge } from '@/components/ui/badge';
import { UserProvider } from '@/context/user-context';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetDescription, SheetFooter, SheetTrigger, SheetClose } from '@/components/ui/sheet';
import { Input } from '@/components/ui/input';
import Confetti from '@/components/confetti';


const menuItems = [
  { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/referrals', label: 'Referrals', icon: UserPlus },
  { href: '/rewards', label: 'Rewards', icon: Gift },
];

const communityItems = [
    { href: '/community', label: 'Community Hub', icon: Users },
    { href: '/blog', label: 'Blog', icon: BookOpen },
    { href: '/events', label: 'Events', icon: Calendar },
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

interface Notification {
  title: string;
  description: string;
  time: string;
}

const initialNotifications: Notification[] = [
    { title: "New Badge Unlocked!", description: "You've earned the 'First Event' badge.", time: "2m ago" },
    { title: "Mentorship Reminder", description: "Your session with Grace M. is tomorrow at 10 AM.", time: "1h ago" },
    { title: "Points Redeemed", description: "You successfully redeemed 5,000 points for a T-Shirt.", time: "1d ago" },
];


export default function AppLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [isLoading, setLoading] = React.useState(true);
  const { toast } = useToast();
  const [userNavKey, setUserNavKey] = React.useState(0);
  const [notifications, setNotifications] = React.useState<Notification[]>(initialNotifications);
  const [showConfetti, setShowConfetti] = React.useState(false);
  const [isPageLoading, setPageLoading] = React.useState(false);

  React.useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1500); 

    const handleProfileUpdate = () => {
        setUserNavKey(prev => prev + 1);
    };

    const handleNewNotification = (event: Event) => {
        const customEvent = event as CustomEvent<Notification>;
        setNotifications(prev => [customEvent.detail, ...prev]);
    }

    const handleCelebration = () => {
        setShowConfetti(true);
        setTimeout(() => setShowConfetti(false), 5000); // Confetti for 5 seconds
    };

    window.addEventListener('profile-updated', handleProfileUpdate);
    window.addEventListener('new-notification', handleNewNotification);
    window.addEventListener('celebrate', handleCelebration);

    return () => {
      clearTimeout(timer);
      window.removeEventListener('profile-updated', handleProfileUpdate);
      window.removeEventListener('new-notification', handleNewNotification);
      window.removeEventListener('celebrate', handleCelebration);
    };
  }, []);

  React.useEffect(() => {
    setPageLoading(true);
    const timer = setTimeout(() => {
        setPageLoading(false);
    }, 500);
    return () => clearTimeout(timer);
  }, [pathname]);

  const getPageTitle = () => {
    const currentPath = pathname === '/' ? '/dashboard' : pathname;
    const allItems = [...menuItems, ...communityItems, ...secondaryMenuItems, { href: '/events', label: 'Events' }, { href: '/calendar', label: 'Calendar' }];
    
    if (pathname.startsWith('/events/')) return 'Event Details';
    if (pathname.startsWith('/mentorship/')) return 'Book a Session';
    if (pathname.startsWith('/blog/create')) return 'Create Blog Post';
    if (pathname.startsWith('/blog/')) return 'Blog Post';
    
    const currentItem = allItems.find(item => item.href && currentPath.startsWith(item.href));
    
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
      {showConfetti && <Confetti />}
      <SidebarProvider>
        <Sidebar>
          <SidebarContent>
            <SidebarHeader>
              <AppLogo />
            </SidebarHeader>
            <SidebarMenu>
              {menuItems.map((item) => (
                <SidebarMenuItem key={item.href}>
                  <SidebarMenuButton asChild isActive={pathname === item.href} tooltip={item.label}>
                      <Link href={item.href}>
                          <item.icon />
                          <span>{item.label}</span>
                      </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}

              <SidebarMenuItem>
                <Collapsible defaultOpen={communityItems.some(item => pathname.startsWith(item.href))}>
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
                                    <SidebarMenuSubButton asChild isActive={pathname.startsWith(item.href)}>
                                        <Link href={item.href}>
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
                  <HelpBot />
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
                    <Link href="/calendar">
                      <Calendar className="h-5 w-5" />
                      <span className="sr-only">Calendar</span>
                    </Link>
                  </Button>
                  <Button asChild variant="ghost" size="icon">
                    <Link href="/leaderboard">
                      <Trophy className="h-5 w-5" />
                      <span className="sr-only">Leaderboard</span>
                    </Link>
                  </Button>
                  <UserNav key={userNavKey} />
              </div>
          </header>
          <main className="flex-1 p-4 md:p-6 lg:p-8 bg-muted/30">
              {isPageLoading ? (
                 <div className="h-full w-full flex items-center justify-center">
                    <div className="animate-pulse">
                        <AppLogo />
                    </div>
                 </div>
              ) : (
                children
              )}
          </main>
        </SidebarInset>

      </SidebarProvider>
    </UserProvider>
  );
}


function HelpBot() {
  const [messages, setMessages] = React.useState<Message[]>([]);
  const [input, setInput] = React.useState('');
  const [isBotLoading, setBotLoading] = React.useState(false);
  const {toast} = useToast();

  const handleSend = async () => {
    if (!input) return;
    setBotLoading(true);
    setMessages(prev => [...prev, {role: 'user', text: input}]);
    setInput('');
    try {
      // In a real app, you would have a Genkit flow here
      await new Promise(resolve => setTimeout(resolve, 1000));
      const responseText = `This is a sample response for "${input}". In a real application, a Genkit flow would process this query. The flow would have access to the app's documentation and could answer questions about features, points, rewards, and community guidelines.`;
      setMessages(prev => [...prev, {role: 'bot', text: responseText}]);

    } catch (error) {
       toast({
        variant: 'destructive',
        title: 'Error',
        description: 'The AI assistant is not available right now.',
      });
      setMessages(prev => prev.slice(0,-1));
    } finally {
        setBotLoading(false);
    }
  }


  return (
     <Sheet>
        <SheetTrigger asChild>
          <SidebarMenuButton tooltip="Help & Support">
            <HelpCircle />
            <span>Help & Support</span>
          </SidebarMenuButton>
        </SheetTrigger>
        <SheetContent>
            <SheetHeader>
                <SheetTitle>AI Help Bot</SheetTitle>
                <SheetDescription>
                    Ask me anything about the Stellar Ambassador program!
                </SheetDescription>
            </SheetHeader>
            <div className="flex flex-col h-full overflow-y-auto">
                <div className="flex-grow p-4 space-y-4">
                    {messages.map((msg, index) => (
                        <div key={index} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                            <div className={`p-3 rounded-lg max-w-sm ${msg.role === 'user' ? 'bg-primary text-primary-foreground' : 'bg-muted'}`}>
                                {msg.text}
                            </div>
                        </div>
                    ))}
                    {isBotLoading && (
                       <div className="flex justify-start">
                         <div className="p-3 rounded-lg max-w-sm bg-muted flex items-center gap-2">
                            <Loader2 className="animate-spin h-4 w-4" />
                            <span>Thinking...</span>
                         </div>
                       </div>
                    )}
                </div>
                <div className="flex w-full gap-2 p-4 border-t">
                    <Input 
                        placeholder="Ask a question..."
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                        disabled={isBotLoading}
                        />
                    <Button onClick={handleSend} disabled={isBotLoading || !input}>Send</Button>
                </div>
            </div>
        </SheetContent>
     </Sheet>
  )
}
