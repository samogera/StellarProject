'use client';

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import Image from "next/image";
import { MapPin, Calendar, Users } from "lucide-react";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";

const upcomingEvents = [
  { title: 'Stellar Meetup Nairobi', date: 'October 28, 2024', location: 'iHub, Nairobi', attendees: 75, image: 'tech conference' },
  { title: 'Soroban Workshop Online', date: 'November 5, 2024', location: 'Online', attendees: 150, image: 'developer coding' },
  { title: 'University Blockchain Fair', date: 'November 12, 2024', location: 'UoN, Nairobi', attendees: 200, image: 'students lecture' },
];

export default function EventsPage() {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [location, setLocation] = useState('');
  const { toast } = useToast();

  const handleProposalSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real app, you'd send this data to a backend (e.g., Firestore)
    // for admin approval.
    const proposal = { title, description, date, time, location };
    console.log('Event Proposal Submitted:', proposal);
    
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
                <Button type="submit" className="w-full">Submit for Approval</Button>
              </CardContent>
            </Card>
          </form>
        </div>
        
        <div className="lg:col-span-2">
            <h2 className="text-2xl font-bold tracking-tight mb-4">Upcoming Events</h2>
            <div className="grid gap-6">
                {upcomingEvents.map(event => (
                    <Card key={event.title} className="overflow-hidden">
                        <div className="flex flex-col sm:flex-row">
                            <div className="sm:w-1/3 bg-muted">
                                <Image src={`https://placehold.co/400x300.png`} width={400} height={300} alt={event.title} className="object-cover h-full w-full" data-ai-hint={event.image} />
                            </div>
                            <div className="flex-1">
                                <CardHeader>
                                    <CardTitle>{event.title}</CardTitle>
                                </CardHeader>
                                <CardContent className="space-y-3">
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
                            </div>
                        </div>
                    </Card>
                ))}
            </div>
        </div>
      </div>
    </div>
  );
}
