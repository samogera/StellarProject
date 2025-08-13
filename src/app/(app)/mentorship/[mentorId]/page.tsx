
'use client'
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Calendar } from "@/components/ui/calendar";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { db } from "@/lib/firebase";
import { addDoc, collection, serverTimestamp } from "firebase/firestore";
import { ArrowLeft, Star } from "lucide-react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useState } from "react";

// Mock data, this would come from an API
const mentor = {
    id: 'grace-m',
    name: 'Grace M.',
    title: 'Top Ambassador, DeFi Specialist',
    avatar: 'professional woman',
    specialties: ['DeFi', 'Soroban', 'Community Building'],
    bio: 'Grace is a DeFi expert with over 3 years of experience building on Stellar. She loves helping newcomers navigate the ecosystem.'
};

const availableTimes = ['09:00 AM', '10:00 AM', '02:00 PM', '03:00 PM'];

export default function MentorBookingPage() {
  const params = useParams<{ mentorId: string }>();
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(new Date());
  const [selectedTime, setSelectedTime] = useState<string | undefined>();
  const [goals, setGoals] = useState('');
  const [isSubmitting, setSubmitting] = useState(false);
  const { toast } = useToast();

  const handleBookingSubmit = async () => {
    if (!selectedDate || !selectedTime || !goals) {
        toast({
            variant: 'destructive',
            title: 'Missing Information',
            description: 'Please select a date, time, and describe what you want to discuss.',
        });
        return;
    }
    setSubmitting(true);
    try {
        const bookingDate = selectedDate.toISOString().split('T')[0];
        await addDoc(collection(db, 'bookings'), {
            mentorId: params.mentorId,
            mentorName: mentor.name,
            requesterId: 'user-you', // This would be the logged-in user's ID
            requesterName: 'Stellar Ambassador', // This would be the logged-in user's name
            date: bookingDate,
            time: selectedTime,
            goals: goals,
            status: 'pending',
            submittedAt: serverTimestamp(),
        });

        toast({
            title: 'Session Requested!',
            description: "Your mentorship request has been sent. The mentor will review and confirm.",
        });

        window.dispatchEvent(new CustomEvent('new-notification', {
          detail: {
            title: "Mentorship Request Sent",
            description: `Your request for a session with ${mentor.name} is pending.`,
            time: "Just now"
          }
        }));

        // Reset form
        setSelectedTime(undefined);
        setGoals('');

    } catch(error) {
        console.error("Error submitting booking request:", error);
        toast({
            variant: 'destructive',
            title: 'Request Failed',
            description: "There was an error submitting your request. Please try again.",
        });
    } finally {
        setSubmitting(false);
    }
  }
  
  return (
    <div className="space-y-6">
      <div>
        <Button asChild variant="ghost" className="mb-4 -ml-4">
            <Link href="/mentorship">
                <ArrowLeft className="mr-2" />
                Back to Mentors
            </Link>
        </Button>
      </div>
      <div className="grid gap-8 md:grid-cols-3">
        <div className="md:col-span-1">
            <Card className="sticky top-20">
                <CardHeader className="items-center text-center">
                    <Avatar className="h-24 w-24 border-4 border-background ring-2 ring-primary">
                        <AvatarImage src={`https://source.unsplash.com/random/100x100/?${mentor.avatar.split(' ').join(',')}`} data-ai-hint={mentor.avatar} />
                        <AvatarFallback>{mentor.name.slice(0,2)}</AvatarFallback>
                    </Avatar>
                    <CardTitle className="pt-2">{mentor.name}</CardTitle>
                    <CardDescription>{mentor.title}</CardDescription>
                     <div className="flex items-center gap-1 pt-1">
                        <Star className="h-4 w-4 text-accent fill-accent" />
                        <span className="text-sm font-medium">Top Rated</span>
                    </div>
                </CardHeader>
                <CardContent>
                    <div className="flex flex-wrap justify-center gap-2">
                        {mentor.specialties.map(skill => (
                            <Badge key={skill} variant="secondary">{skill}</Badge>
                        ))}
                    </div>
                    <p className="text-sm text-muted-foreground mt-4 text-center">{mentor.bio}</p>
                </CardContent>
            </Card>
        </div>
        <div className="md:col-span-2">
            <Card>
                <CardHeader>
                    <CardTitle>Book a Session</CardTitle>
                    <CardDescription>Select a date and time that works for you.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                    <div className="grid gap-6 md:grid-cols-2">
                        <div>
                            <Label className="mb-2 block">1. Select a Date</Label>
                            <Calendar
                                mode="single"
                                selected={selectedDate}
                                onSelect={setSelectedDate}
                                className="rounded-md border"
                                disabled={(date) => date < new Date(new Date().setDate(new Date().getDate() - 1))}
                            />
                        </div>
                        <div>
                            <Label className="mb-2 block">2. Select a Time</Label>
                            <RadioGroup 
                                value={selectedTime}
                                onValueChange={setSelectedTime}
                                className="grid grid-cols-2 gap-2"
                            >
                                {availableTimes.map(time => (
                                    <Label key={time} htmlFor={time} className={`rounded-md border p-4 text-center font-medium cursor-pointer ${selectedTime === time ? 'bg-primary text-primary-foreground' : ''}`}>
                                        <RadioGroupItem value={time} id={time} className="sr-only" />
                                        {time}
                                    </Label>
                                ))}
                            </RadioGroup>
                        </div>
                    </div>
                    <div>
                        <Label htmlFor="goals" className="mb-2 block">3. What would you like to discuss?</Label>
                        <Textarea 
                            id="goals" 
                            placeholder="e.g., I need help understanding Soroban smart contracts..."
                            value={goals}
                            onChange={(e) => setGoals(e.target.value)}
                        />
                    </div>

                    <Button className="w-full" size="lg" disabled={!selectedDate || !selectedTime || isSubmitting || !goals} onClick={handleBookingSubmit}>
                        {isSubmitting ? 'Requesting...' : 'Confirm Booking'}
                    </Button>
                </CardContent>
            </Card>
        </div>
      </div>
    </div>
  );
}
