
'use client'

import { addDays, addMonths, eachDayOfInterval, endOfMonth, startOfMonth, getDay } from 'date-fns';
import { Badge } from "@/components/ui/badge";
import { Calendar as CalendarIcon, CheckCircle, Clock, Users } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Calendar } from '@/components/ui/calendar';
import { useState } from 'react';

// Mock data for calendar events
const mentorshipSessions = [
  { date: addDays(new Date(), 3), time: '10:00 AM', title: 'Mentorship with Grace M.' },
  { date: addDays(new Date(), 10), time: '2:00 PM', title: 'Mentorship with Leo B.' },
];

const rsvpedEvents = [
  { date: new Date(new Date().getFullYear(), new Date().getMonth(), new Date().getDate() + 14), title: 'Soroban Smart Contracts Workshop' },
  { date: new Date(new Date().getFullYear(), 9, 18), title: 'Stellar Meridian 2024' },
];

const getThursdays = (start: Date, end: Date) => {
    const allDays = eachDayOfInterval({ start, end });
    // getDay returns 4 for Thursday
    return allDays.filter(day => getDay(day) === 4);
}

export default function CalendarPage() {
    const [date, setDate] = useState<Date | undefined>(new Date());
    
    // Generate events for the current, previous, and next month
    const today = new Date();
    const startOfThisMonth = startOfMonth(today);
    const endOfNextMonth = endOfMonth(addMonths(today, 1));
    const weeklyCalls = getThursdays(startOfThisMonth, endOfNextMonth).map(d => ({
        date: d,
        title: "Stellar EA Community Call"
    }));

    const allEvents = [...mentorshipSessions, ...rsvpedEvents, ...weeklyCalls];

    const selectedDayEvents = allEvents.filter(
        (event) => date && event.date.toDateString() === date.toDateString()
    ).sort((a, b) => {
        const timeA = (a as any).time ? parseInt((a as any).time.split(':')[0]) : 0;
        const timeB = (b as any).time ? parseInt((b as any).time.split(':')[0]) : 0;
        return timeA - timeB;
    });

  return (
    <div className="space-y-8">
        <div className="space-y-2">
            <h1 className="text-3xl font-bold tracking-tight">Your Calendar</h1>
            <p className="text-muted-foreground">Stay on top of your events, calls, and mentorship sessions.</p>
        </div>
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            <div className="lg:col-span-2">
                <Card>
                    <CardContent className="p-2">
                         <Calendar
                            mode="single"
                            selected={date}
                            onSelect={setDate}
                            className="w-full"
                            modifiers={{
                                event: allEvents.map(e => e.date)
                            }}
                            modifiersClassNames={{
                                event: 'relative !bg-accent/20 after:content-[""] after:absolute after:bottom-1 after:left-1/2 after:-translate-x-1/2 after:h-1 after:w-1 after:rounded-full after:bg-accent'
                            }}
                        />
                    </CardContent>
                </Card>
            </div>
            <div className="lg:col-span-1">
                 <Card>
                    <CardHeader>
                        <CardTitle>
                            Schedule for {date ? date.toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' }) : 'Today'}
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        {selectedDayEvents.length > 0 ? (
                            selectedDayEvents.map((event, index) => (
                                <div key={index} className="flex items-start gap-4 rounded-lg border p-4">
                                     <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-muted">
                                         {'time' in event ? <Clock className="h-5 w-5 text-muted-foreground" /> : <CalendarIcon className="h-5 w-5 text-muted-foreground" />}
                                     </div>
                                    <div>
                                        <p className="font-semibold">{event.title}</p>
                                        {'time' in event && <p className="text-sm text-muted-foreground">{event.time}</p>}
                                        {event.title.includes('Call') && <Badge variant="secondary">Recurring</Badge>}
                                        {event.title.includes('Workshop') && <Badge variant="outline">Workshop</Badge>}
                                    </div>
                                </div>
                            ))
                        ) : (
                            <p className="text-muted-foreground">No events scheduled for this day.</p>
                        )}
                    </CardContent>
                </Card>
            </div>
        </div>
    </div>
  );
}
