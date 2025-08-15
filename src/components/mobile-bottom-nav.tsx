
'use client'

import { cn } from "@/lib/utils";
import { BookOpen, Calendar, Home, Plus, User, Users } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "./ui/dialog";
import { Button } from "./ui/button";

const navItems = [
    { href: '/dashboard', icon: Home, label: 'Home' },
    { href: '/community', icon: Users, label: 'Community' },
    { href: '/events', icon: Calendar, label: 'Events' },
    { href: '/profile', icon: User, label: 'Profile' },
];

export default function MobileBottomNav() {
    const pathname = usePathname();

    return (
        <>
            <div className="md:hidden fixed bottom-0 left-0 right-0 h-16 bg-background border-t z-50">
                <nav className="flex h-full items-center justify-around">
                    {navItems.map((item) => {
                        const isActive = pathname.startsWith(item.href);
                        return (
                            <Link key={item.href} href={item.href} className="flex flex-col items-center justify-center w-full h-full">
                                <item.icon className={cn("h-6 w-6 transition-colors", isActive ? 'text-primary' : 'text-muted-foreground')} />
                                <span className={cn("text-xs mt-1 transition-colors", isActive ? 'text-primary' : 'text-muted-foreground')}>
                                    {item.label}
                                </span>
                                {isActive && <div className="absolute bottom-1 h-1 w-6 rounded-full bg-primary" />}
                            </Link>
                        )
                    })}
                </nav>
            </div>
             <div className="md:hidden fixed bottom-6 left-1/2 -translate-x-1/2 z-50">
                <CreateQuickActionDialog />
             </div>
        </>
    );
}

function CreateQuickActionDialog() {
    return (
        <Dialog>
            <DialogTrigger asChild>
                 <Button size="icon" className="rounded-full w-14 h-14 shadow-lg">
                    <Plus className="h-6 w-6" />
                </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[425px]">
                <DialogHeader>
                    <DialogTitle>Create New</DialogTitle>
                    <DialogDescription>
                        What would you like to create?
                    </DialogDescription>
                </DialogHeader>
                <div className="grid gap-4 py-4">
                    <Button asChild variant="outline">
                        <Link href="/blog/create">
                            <BookOpen className="mr-2" />
                            Write a Blog Post
                        </Link>
                    </Button>
                    <Button asChild>
                        <Link href="/events">
                            <Calendar className="mr-2" />
                            Propose an Event
                        </Link>
                    </Button>
                </div>
            </DialogContent>
        </Dialog>
    )
}
