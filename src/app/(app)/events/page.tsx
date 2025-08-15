
'use client';

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { db } from "@/lib/firebase";
import { addDoc, collection, getDocs, query, serverTimestamp, where, writeBatch, doc } from "firebase/firestore";
import { useEffect, useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Skeleton } from "@/components/ui/skeleton";
import Link from "next/link";
import Image from "next/image";
import { MapPin, Calendar, Users, CheckCircle } from "lucide-react";
import { generateEventsData } from "@/lib/mock-data";


interface Event {
  id: string;
  title: string;
  date: any;
  location: string;
  attendees: number;
  image: string;
  isOnline: boolean;
  registrationLink: string;
}

interface EventProposal {
    id: string;
    title: string;
    submittedAt: any;
    status: 'pending' | 'approved' | 'rejected';
}

const seedEvents = async () => {
    const batch = writeBatch(db);
    const mockEvents = generateEventsData();
    mockEvents.forEach(event => {
        const docRef = doc(collection(db, "events"));
        batch.set(docRef, event);
    });
    await batch.commit();
}


export default function EventsPage() {
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [date, setDate] = useState('');
    const [time, setTime] = useState('');
    const [location, setLocation] = useState('');
    const [isSubmitting, setSubmitting] = useState(false);
    const { toast } = useToast();

    const [myProposals, setMyProposals] = useState<EventProposal[]>([]);
    const [loadingProposals, setLoadingProposals] = useState(true);
    const [userName, setUserName] = useState('Stellar Ambassador');
    
    const [upcomingEvents, setUpcomingEvents] = useState<Event[]>([]);
    const [loadingEvents, setLoadingEvents] = useState(true);
    const [rsvpedEvents, setRsvpedEvents] = useState<string[]>([]);

    const fetchProposals = async (name: string) => {
        setLoadingProposals(true);
        try {
            const q = query(collection(db, "eventProposals"), where("proposerName", "==", name));
            const querySnapshot = await getDocs(q);
            const proposalsData = querySnapshot.docs.map(doc => ({
                id: doc.id,
                ...doc.data()
            } as EventProposal));
            
            // Sort client-side
            proposalsData.sort((a, b) => b.submittedAt.toDate() - a.submittedAt.toDate());

            setMyProposals(proposalsData);
        } catch (error) {
            console.error("Error fetching proposals:", error);
             toast({
                variant: "destructive",
                title: "Error",
                description: "Could not fetch your event proposals."
            });
        } finally {
            setLoadingProposals(false);
        }
    }

    const fetchEvents = async () => {
        setLoadingEvents(true);
      try {
        const eventsRef = collection(db, "events");
        const q = query(eventsRef, where("date", ">=", new Date()), where("date", "!=", null));
        const querySnapshot = await getDocs(q);
        if (querySnapshot.empty) {
            await seedEvents();
            const updatedSnapshot = await getDocs(q);
             const eventsData = updatedSnapshot.docs.map(doc => {
                const data = doc.data();
                if (data.date && data.date.toDate) {
                    data.date = data.date.toDate().toISOString();
                }
                return { id: doc.id, ...data } as Event;
            });
            setUpcomingEvents(eventsData.sort((a,b) => new Date(a.date).getTime() - new Date(b.date).getTime()));
        } else {
            const eventsData = querySnapshot.docs.map(doc => {
                const data = doc.data();
                if (data.date && data.date.toDate) {
                    data.date = data.date.toDate().toISOString();
                }
                return { id: doc.id, ...data } as Event;
            });
            setUpcomingEvents(eventsData.sort((a,b) => new Date(a.date).getTime() - new Date(b.date).getTime()));
        }
      } catch (error) {
        console.error("Error fetching events: ", error);
        toast({
          variant: "destructive",
          title: "Error",
          description: "Could not fetch upcoming events.",
        });
      } finally {
        setLoadingEvents(false);
      }
    };

    useEffect(() => {
        const name = localStorage.getItem('user-name') || 'Stellar Ambassador';
        setUserName(name);
        fetchProposals(name);
        fetchEvents();
    }, []);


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
                proposerName: userName,
                submittedAt: serverTimestamp(),
                status: 'pending'
            });
            
            toast({
                title: "Event Proposal Submitted!",
                description: "Your event has been sent to the organizers for approval.",
            });

            window.dispatchEvent(new CustomEvent('new-notification', {
              detail: {
                title: "Proposal Submitted",
                description: `Your event "${title}" is pending approval.`,
                time: "Just now"
              }
            }));


            // Reset form and refetch proposals
            setTitle('');
            setDescription('');
            setDate('');
            setTime('');
            setLocation('');
            fetchProposals(userName);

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
    
    const handleRsvp = (eventId: string, eventTitle: string) => {
        if (rsvpedEvents.includes(eventId)) return;

        setRsvpedEvents([...rsvpedEvents, eventId]);
        setUpcomingEvents(events => events.map(event => 
          event.id === eventId ? { ...event, attendees: event.attendees + 1 } : event
        ));
        toast({
          title: "RSVP Successful!",
          description: `You are now attending "${eventTitle}".`,
        });

         window.dispatchEvent(new CustomEvent('new-notification', {
            detail: {
            title: "RSVP Confirmed",
            description: `See you at "${eventTitle}"!`,
            time: "Just now"
            }
        }));
      }

    return (
        <div className="space-y-8">
             <div className="space-y-2">
                <h1 className="text-3xl font-bold tracking-tight">Events</h1>
                <p className="text-muted-foreground">Discover upcoming events, or propose your own idea to the community.</p>
            </div>

            <div className="space-y-4">
                 <h2 className="text-2xl font-bold tracking-tight">Upcoming Community Events</h2>
                 <div className="grid gap-6 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
                    {loadingEvents ? (
                        Array.from({ length: 3 }).map((_, i) => (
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
                            <Card key={event.id} className="overflow-hidden flex flex-col group transition-all hover:shadow-lg">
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
                                    <Button className="w-full" onClick={() => handleRsvp(event.id, event.title)} disabled={isRsvped}>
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

            <div className="grid gap-8 grid-cols-1 lg:grid-cols-3">
                <div className="lg:col-span-2">
                     <Card>
                        <CardHeader>
                            <CardTitle>Your Submitted Proposals</CardTitle>
                            <CardDescription>Track the approval status of your events here.</CardDescription>
                        </CardHeader>
                        <CardContent>
                          <div className="overflow-x-auto">
                            <Table>
                                <TableHeader>
                                    <TableRow>
                                        <TableHead>Event Title</TableHead>
                                        <TableHead>Date Submitted</TableHead>
                                        <TableHead className="text-right">Status</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {loadingProposals ? (
                                        Array.from({length: 3}).map((_, i) => (
                                            <TableRow key={i}>
                                                <TableCell><Skeleton className="h-5 w-3/4" /></TableCell>
                                                <TableCell><Skeleton className="h-5 w-24" /></TableCell>
                                                <TableCell className="text-right"><Skeleton className="h-6 w-20 ml-auto" /></TableCell>
                                            </TableRow>
                                        ))
                                    ) : myProposals.length > 0 ? (
                                        myProposals.map(proposal => (
                                            <TableRow key={proposal.id}>
                                                <TableCell className="font-medium">{proposal.title}</TableCell>
                                                <TableCell>{new Date(proposal.submittedAt?.toDate()).toLocaleDateString()}</TableCell>
                                                <TableCell className="text-right">
                                                    <Badge variant={proposal.status === 'approved' ? 'outline' : proposal.status === 'rejected' ? 'destructive' : 'secondary'} className={proposal.status === 'approved' ? 'text-green-600 border-green-600' : ''}>
                                                        {proposal.status}
                                                    </Badge>
                                                </TableCell>
                                            </TableRow>
                                        ))
                                    ) : (
                                        <TableRow>
                                            <TableCell colSpan={3} className="text-center h-24">You haven't submitted any event proposals yet.</TableCell>
                                        </TableRow>
                                    )}
                                </TableBody>
                            </Table>
                          </div>
                        </CardContent>
                    </Card>
                </div>
                <div className="lg:col-span-1">
                <form onSubmit={handleProposalSubmit}>
                    <Card>
                    <CardHeader>
                        <CardTitle>Propose an Event</CardTitle>
                        <CardDescription>Fill out the form to submit your event idea for approval.</CardDescription>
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
            </div>
        </div>
    )
}
