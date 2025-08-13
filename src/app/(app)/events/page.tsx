
'use client';

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import Image from "next/image";
import { MapPin, Calendar, Users, CheckCircle, PlusCircle } from "lucide-react";
import { useEffect, useState } from "react";
import { useToast } from "@/hooks/use-toast";
import { db } from "@/lib/firebase";
import { collection, getDocs } from "firebase/firestore";
import { Skeleton } from "@/components/ui/skeleton";
import Link from "next/link";

interface Event {
  id: string;
  title: string;
  date: string;
  location: string;
  attendees: number;
  image: string;
  isOnline: boolean;
}

export default function EventsPage() {
  const { toast } = useToast();

  const [upcomingEvents, setUpcomingEvents] = useState<Event[]>([]);
  const [loading, setLoading] = useState(true);
  const [rsvpedEvents, setRsvpedEvents] = useState<string[]>([]);

  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const querySnapshot = await getDocs(collection(db, "events"));
        const eventsData = querySnapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data()
        } as Event));
        setUpcomingEvents(eventsData);
      } catch (error) {
        console.error("Error fetching events: ", error);
        toast({
          variant: "destructive",
          title: "Error",
          description: "Could not fetch upcoming events.",
        });
      } finally {
        setLoading(false);
      }
    };
    fetchEvents();
  }, [toast]);

  const handleRsvp = (eventId: string) => {
    if (rsvpedEvents.includes(eventId)) return;

    setRsvpedEvents([...rsvpedEvents, eventId]);
    setUpcomingEvents(events => events.map(event => 
      event.id === eventId ? { ...event, attendees: event.attendees + 1 } : event
    ));
    toast({
      title: "RSVP Successful!",
      description: "You are now attending this event.",
    });
  }

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div className="space-y-2">
            <h1 className="text-3xl font-bold tracking-tight">Upcoming Events</h1>
            <p className="text-muted-foreground">Discover what's happening in the Stellar community.</p>
        </div>
        <Button asChild>
            <Link href="/event-proposals">
                <PlusCircle className="mr-2" />
                Propose an Event
            </Link>
        </Button>
      </div>
      
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {loading ? (
            Array.from({ length: 6 }).map((_, i) => (
              <Card key={i} className="overflow-hidden flex flex-col">
                <Skeleton className="h-48 w-full" />
                <div className="p-6 space-y-3 flex-1 flex flex-col">
                  <Skeleton className="h-6 w-3/4" />
                  <Skeleton className="h-4 w-1/2" />
                  <Skeleton className="h-4 w-1/2" />
                </div>
                 <div className="p-6 pt-0">
                    <Skeleton className="h-10 w-full" />
                 </div>
              </Card>
            ))
          ) : upcomingEvents.length > 0 ? (
              upcomingEvents.map(event => {
                const isRsvped = rsvpedEvents.includes(event.id);
                return (
                  <Card key={event.id} className="overflow-hidden flex flex-col group">
                      <div className="relative overflow-hidden">
                        <Link href={`/events/${event.id}`}>
                            <Image src={`https://source.unsplash.com/random/400x300/?${event.image.split(' ').join(',')}`} width={400} height={300} alt={event.title} className="object-cover h-48 w-full group-hover:scale-105 transition-transform duration-300" data-ai-hint={event.image} />
                            <div className="absolute inset-0 bg-black/20" />
                        </Link>
                      </div>
                      <div className="flex flex-1 flex-col p-6">
                          <CardTitle className="mb-2">
                            <Link href={`/events/${event.id}`} className="hover:underline">
                                {event.title}
                            </Link>
                          </CardTitle>
                          <div className="flex-grow space-y-3">
                              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                                  <Calendar className="h-4 w-4" />
                                  <span>{new Date(event.date).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</span>
                              </div>
                              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                                  <MapPin className="h-4 w-4" />
                                  <span>{event.location}</span>
                              </div>
                               <div className="flex items-center gap-2 text-sm text-muted-foreground">
                                  <Users className="h-4 w-4" />
                                  <span>{event.attendees.toLocaleString()} RSVPs</span>
                              </div>
                          </div>
                      </div>
                      <CardFooter>
                          <Button className="w-full" onClick={() => handleRsvp(event.id)} disabled={isRsvped}>
                            {isRsvped ? <><CheckCircle className="mr-2"/> Attending</> : 'RSVP Now'}
                          </Button>
                      </CardFooter>
                  </Card>
                )
              })
          ) : (
            <Card className="md:col-span-2 lg:col-span-3">
              <CardContent className="h-48 flex items-center justify-center">
                <p className="text-muted-foreground">No upcoming events found. Why not propose one?</p>
              </CardContent>
            </Card>
          )}
      </div>
    </div>
  );
}
