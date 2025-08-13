
'use client'
import * as React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Calendar, LayoutDashboard, Sparkles, Trophy, UserPlus, HelpCircle, FileDown, User, Bot, Loader2, HeartHandshake, Gift, Shield, Bell, Settings, Users, ChevronDown } from 'lucide-react';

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
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { useToast } from '@/hooks/use-toast';
import { askHelpBot } from '@/ai/flows/help-bot';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { DropdownMenu, DropdownMenuContent, DropdownMenuGroup, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { Badge } from '@/components/ui/badge';
import ThemeToggle from '@/components/theme-toggle';
import { UserProvider } from '@/context/user-context';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible';
import { cn } from '@/lib/utils';


const menuItems = [
  { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/referrals', label: 'Referrals', icon: UserPlus },
  { href: '/rewards', label: 'Rewards', icon: Gift },
  { href: '/resources', label: 'Resources', icon: FileDown },
];

const communityItems = [
    { href: '/community', label: 'Discussions', icon: Users },
    { href: '/mentorship', label: 'Mentorship', icon: HeartHandshake },
    { href: '/opportunities', label: 'Opportunities', icon: Sparkles },
]

const secondaryMenuItems = [
    { href: '/settings', label: 'Settings', icon: Settings },
    { href: '/help', label: 'Help & Support', icon: HelpCircle },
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
  const [isHelpOpen, setHelpOpen] = React.useState(false);
  const [helpMessages, setHelpMessages] = React.useState<Message[]>([
    { role: 'bot', text: "Welcome to the Stellar Ambassador AI assistant! I can help you with questions about events, referrals, points, and more." }
  ]);
  const [helpInput, setHelpInput] = React.useState('');
  const [isBotLoading, setBotLoading] = React.useState(false);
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
    const allItems = [...menuItems, ...communityItems, ...secondaryMenuItems];
    const currentItem = allItems.find(item => currentPath.startsWith(item.href));
    return currentItem ? currentItem.label : 'Dashboard';
  };

  const handleSendHelpMessage = async () => {
    if (!helpInput.trim()) return;

    const newMessages: Message[] = [...helpMessages, { role: 'user', text: helpInput }];
    setHelpMessages(newMessages);
    setHelpInput('');
    setBotLoading(true);

    try {
        const result = await askHelpBot({ question: helpInput });
        setHelpMessages([...newMessages, { role: 'bot', text: result.answer }]);
    } catch (error) {
        console.error("Error asking help bot:", error);
        toast({
            variant: 'destructive',
            title: 'Error',
            description: 'Failed to get a response from the AI. Please try again.',
        });
    } finally {
        setBotLoading(false);
    }
  }
  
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
                                    <SidebarMenuSubButton asChild isActive={pathname.startsWith(item.href)}>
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
                          <SidebarMenuButton asChild isActive={pathname.startsWith(item.href)} tooltip={item.label} onClick={item.href === '/help' ? () => setHelpOpen(true) : undefined}>
                               <Link href={item.href === '/help' ? '#' : item.href}>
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
                  {helpMessages.map((msg, index) => (
                      <div key={index} className={`flex items-start gap-3 ${msg.role === 'user' ? 'justify-end' : ''}`}>
                         {msg.role === 'bot' && (
                             <Avatar className="h-8 w-8 bg-primary text-primary-foreground">
                                 <AvatarFallback><Bot className="h-5 w-5" /></AvatarFallback>
                             </Avatar>
                         )}
                         <div className={`rounded-lg p-3 max-w-[80%] ${msg.role === 'user' ? 'bg-primary text-primary-foreground' : 'bg-background'}`}>
                             <p className="text-sm">{msg.text}</p>
                         </div>
                         {msg.role === 'user' && (
                              <Avatar className="h-8 w-8">
                                  <AvatarFallback><User className="h-5 w-5" /></AvatarFallback>
                              </Avatar>
                         )}
                     </div>
                  ))}
                  {isBotLoading && (
                      <div className="flex items-start gap-3">
                          <Avatar className="h-8 w-8 bg-primary text-primary-foreground">
                              <AvatarFallback><Bot className="h-5 w-5" /></AvatarFallback>
                          </Avatar>
                          <div className="bg-background rounded-lg p-3">
                             <Loader2 className="h-5 w-5 animate-spin" />
                          </div>
                      </div>
                  )}
              </div>
              <div className="mt-4 flex gap-2">
                  <Input 
                    placeholder="Type your question..." 
                    value={helpInput} 
                    onChange={(e) => setHelpInput(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleSendHelpMessage()}
                    disabled={isBotLoading}
                  />
                  <Button onClick={handleSendHelpMessage} disabled={isBotLoading}>Send</Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </SidebarProvider>
    </UserProvider>
  );
}

    