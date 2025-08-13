
'use client'

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { useToast } from "@/hooks/use-toast";
import { db } from "@/lib/firebase";
import { doc, getDoc } from "firebase/firestore";
import { ArrowLeft, Calendar, User, Users, Video, MapPin, Ticket } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

interface Event {
    id: string;
    title: string;
    description: string;
    date: string;
    time: string;
    location: string;
    organizer: string;
    organizerAvatar: string;
    attendees: number;
    image: string;
    isOnline: boolean;
    registrationLink: string;
}


export default function EventDetailPage({ params }: { params: { eventId: string } }) {
    const [event, setEvent] = useState<Event | null>(null);
    const [loading, setLoading] = useState(true);
    const { toast } = useToast();

    useEffect(() => {
        if (!params.eventId) return;

        const fetchEvent = async () => {
            setLoading(true);
            try {
                const docRef = doc(db, "events", params.eventId);
                const docSnap = await getDoc(docRef);

                if (docSnap.exists()) {
                    const eventData = docSnap.data();
                    // Convert timestamp to string if needed
                    if (eventData.date && eventData.date.toDate) {
                        eventData.date = eventData.date.toDate().toISOString();
                    }
                    setEvent({ id: docSnap.id, ...eventData } as Event);
                } else {
                     toast({
                        variant: "destructive",
                        title: "Error",
                        description: "Event not found.",
                    });
                }
            } catch (error) {
                console.error("Error fetching event:", error);
                toast({
                    variant: "destructive",
                    title: "Error",
                    description: "Could not fetch event details.",
                });
            } finally {
                setLoading(false);
            }
        }
        fetchEvent();

    }, [params.eventId, toast]);

    if (loading) {
        return (
            <div className="space-y-6">
                <Skeleton className="h-10 w-48" />
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    <div className="lg:col-span-2 space-y-4">
                        <Skeleton className="w-full h-96 rounded-lg" />
                        <Skeleton className="h-8 w-3/4" />
                        <Skeleton className="h-20 w-full" />
                    </div>
                    <div className="space-y-4">
                        <Skeleton className="h-64 w-full" />
                    </div>
                </div>
            </div>
        )
    }

    if (!event) {
        return (
             <div>
                <Button asChild variant="ghost" className="mb-4 -ml-4">
                    <Link href="/events">
                        <ArrowLeft className="mr-2" />
                        Back to Events
                    </Link>
                </Button>
                <Card>
                    <CardContent className="h-48 flex items-center justify-center">
                        <p className="text-muted-foreground">Event not found.</p>
                    </CardContent>
                </Card>
            </div>
        )
    }


    return (
        <div className="space-y-6">
             <div>
                <Button asChild variant="ghost" className="mb-4 -ml-4">
                    <Link href="/events">
                        <ArrowLeft className="mr-2" />
                        Back to All Events
                    </Link>
                </Button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2 space-y-6">
                    <Card className="overflow-hidden">
                       <div className="relative w-full h-64 md:h-96">
                         <Image src={`https://source.unsplash.com/random/1200x800/?${event.image.split(' ').join(',')}`} fill alt={event.title} className="object-cover" data-ai-hint={event.image} />
                       </div>
                    </Card>
                    
                    <h1 className="text-4xl font-bold tracking-tight">{event.title}</h1>
                    <p className="text-lg text-muted-foreground">{event.description}</p>
                </div>
                <div className="space-y-6">
                    <Card>
                        <CardHeader>
                            <CardTitle>Event Details</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="flex items-center gap-3">
                                <Calendar className="h-5 w-5 text-muted-foreground" />
                                <div>
                                    <p className="font-medium">{new Date(event.date).toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</p>
                                    <p className="text-sm text-muted-foreground">{event.time}</p>
                                </div>
                            </div>
                             <div className="flex items-center gap-3">
                                {event.isOnline ? <Video className="h-5 w-5 text-muted-foreground" /> : <MapPin className="h-5 w-5 text-muted-foreground" />}
                                <div>
                                    <p className="font-medium">{event.isOnline ? 'Online Event' : 'In-Person Event'}</p>
                                    <p className="text-sm text-muted-foreground">{event.location}</p>
                                </div>
                            </div>
                            <div className="flex items-center gap-3">
                                <Users className="h-5 w-5 text-muted-foreground" />
                                <div>
                                    <p className="font-medium">{event.attendees.toLocaleString()} RSVPs</p>
                                    <p className="text-sm text-muted-foreground">Join fellow ambassadors!</p>
                                </div>
                            </div>
                             <div className="flex items-center gap-3">
                                <Avatar className="h-8 w-8">
                                    <AvatarImage src={`https://api.dicebear.com/8.x/lorelei/svg?seed=${event.organizerAvatar}`} />
                                    <AvatarFallback>{event.organizer.slice(0,2)}</AvatarFallback>
                                </Avatar>
                                <div>
                                    <p className="font-medium">Organized by</p>
                                    <p className="text-sm text-muted-foreground">{event.organizer}</p>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                    <Button asChild size="lg" className="w-full">
                        <Link href={event.registrationLink} target="_blank">
                            <Ticket className="mr-2" />
                            Register Now
                        </Link>
                    </Button>
                </div>

            </div>

        </div>
    )
}
