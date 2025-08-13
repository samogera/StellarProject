
'use client';

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import Image from "next/image";
import { MapPin, Calendar, Users, CheckCircle } from "lucide-react";
import { useEffect, useState } from "react";
import { useToast } from "@/hooks/use-toast";
import { db } from "@/lib/firebase";
import { addDoc, collection, getDocs, serverTimestamp } from "firebase/firestore";
import { Skeleton } from "@/components/ui/skeleton";

interface Event {
  id: string;
  title: string;
  date: string;
  location: string;
  attendees: number;
  image: string;
}

export default function EventsPage() {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [location, setLocation] = useState('');
  const [isSubmitting, setSubmitting] = useState(false);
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

  const handleProposalSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !description || !date || !time || !location) {
      toast({
        variant: "destructive",
        title: "Missing Information",
        description: "Please fill out all fields to submit a proposal.",
      });
      return;
    }
    setSubmitting(true);
    
    try {
      await addDoc(collection(db, "eventProposals"), {
        title,
        description,
        eventDate: date,
        eventTime: time,
        location,
        submittedAt: serverTimestamp(),
        status: 'pending'
      });
      
      toast({
        title: "Event Proposal Submitted!",
        description: "Your event has been sent to the organizers for approval.",
      });

      // Reset form
      setTitle('');
      setDescription('');
      setDate('');
      setTime('');
      setLocation('');
    } catch (error) {
      console.error("Error submitting proposal: ", error);
      toast({
        variant: "destructive",
        title: "Submission Failed",
        description: "There was an error submitting your proposal. Please try again.",
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="space-y-8">
      <div className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight">Events Management</h1>
        <p className="text-muted-foreground">Propose new events and see what's on the calendar.</p>
      </div>
      
      <div className="grid gap-8 lg:grid-cols-3">
        <div className="lg:col-span-1">
          <form onSubmit={handleProposalSubmit}>
            <Card>
              <CardHeader>
                <CardTitle>Propose an Event</CardTitle>
                <CardDescription>Fill out the form to submit your event for approval.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Event Title</label>
                  <Input 
                    placeholder="e.g., Intro to Stellar" 
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Description</label>
                  <Textarea 
                    placeholder="Describe the event goals, agenda, and target audience." 
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    required
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                   <div className="space-y-2">
                      <label className="text-sm font-medium">Date</label>
                      <Input 
                        type="date"
                        value={date}
                        onChange={(e) => setDate(e.target.value)}
                        required
                      />
                    </div>
                     <div className="space-y-2">
                      <label className="text-sm font-medium">Time</label>
                      <Input 
                        type="time" 
                        value={time}
                        onChange={(e) => setTime(e.target.value)}
                        required
                      />
                    </div>
                </div>
                 <div className="space-y-2">
                  <label className="text-sm font-medium">Location / URL</label>
                  <Input 
                    placeholder="e.g., Online or Physical Address"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    required
                  />
                </div>
                <Button type="submit" className="w-full" disabled={isSubmitting}>
                  {isSubmitting ? 'Submitting...' : 'Submit for Approval'}
                </Button>
              </CardContent>
            </Card>
          </form>
        </div>
        
        <div className="lg:col-span-2">
            <h2 className="text-2xl font-bold tracking-tight mb-4">Upcoming Events</h2>
            <div className="grid gap-6">
                {loading ? (
                  Array.from({ length: 3 }).map((_, i) => (
                    <Card key={i} className="overflow-hidden flex flex-col sm:flex-row">
                      <div className="sm:w-1/3 bg-muted">
                        <Skeleton className="h-full w-full aspect-[4/3] sm:h-48" />
                      </div>
                      <div className="flex-1 p-6 space-y-3">
                        <Skeleton className="h-6 w-3/4" />
                        <Skeleton className="h-4 w-1/2" />
                        <Skeleton className="h-4 w-1/2" />
                        <Skeleton className="h-10 w-full" />
                      </div>
                    </Card>
                  ))
                ) : upcomingEvents.length > 0 ? (
                    upcomingEvents.map(event => {
                      const isRsvped = rsvpedEvents.includes(event.id);
                      return (
                        <Card key={event.id} className="overflow-hidden">
                            <div className="flex flex-col sm:flex-row">
                                <div className="sm:w-1/3 bg-muted">
                                    <Image src={`https://source.unsplash.com/random/400x300/?${event.image.split(' ').join(',')}`} width={400} height={300} alt={event.title} className="object-cover h-full w-full" data-ai-hint={event.image} />
                                </div>
                                <div className="flex flex-1 flex-col">
                                    <CardHeader>
                                        <CardTitle>{event.title}</CardTitle>
                                    </CardHeader>
                                    <CardContent className="space-y-3 flex-grow">
                                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                                            <Calendar className="h-4 w-4" />
                                            <span>{event.date}</span>
                                        </div>
                                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                                            <MapPin className="h-4 w-4" />
                                            <span>{event.location}</span>
                                        </div>
                                         <div className="flex items-center gap-2 text-sm text-muted-foreground">
                                            <Users className="h-4 w-4" />
                                            <span>{event.attendees} RSVPs</span>
                                        </div>
                                    </CardContent>
                                    <CardFooter>
                                        <Button className="w-full" onClick={() => handleRsvp(event.id)} disabled={isRsvped}>
                                          {isRsvped ? <><CheckCircle className="mr-2"/> Attending</> : 'RSVP Now'}
                                        </Button>
                                    </CardFooter>
                                </div>
                            </div>
                        </Card>
                      )
                    })
                ) : (
                  <Card>
                    <CardContent className="h-48 flex items-center justify-center">
                      <p className="text-muted-foreground">No upcoming events found.</p>
                    </CardContent>
                  </Card>
                )}
            </div>
        </div>
      </div>
    </div>
  );
}

    