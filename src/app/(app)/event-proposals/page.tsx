
'use client';

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { db } from "@/lib/firebase";
import { addDoc, collection, getDocs, query, serverTimestamp, where } from "firebase/firestore";
import { useEffect, useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Skeleton } from "@/components/ui/skeleton";

interface EventProposal {
    id: string;
    title: string;
    submittedAt: any;
    status: 'pending' | 'approved' | 'rejected';
}

export default function EventProposalsPage() {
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

    useEffect(() => {
        const name = localStorage.getItem('user-name') || 'Stellar Ambassador';
        setUserName(name);

        const fetchProposals = async () => {
            setLoadingProposals(true);
            try {
                // In a real app, you'd filter by the logged-in user's ID
                const q = query(collection(db, "eventProposals"), where("proposerName", "==", name));
                const querySnapshot = await getDocs(q);
                const proposalsData = querySnapshot.docs.map(doc => ({
                    id: doc.id,
                    ...doc.data()
                } as EventProposal));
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
        fetchProposals();
    }, [toast, userName]);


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
                proposerName: userName, // Use the stored user name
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
            // Refetch proposals
            const q = query(collection(db, "eventProposals"), where("proposerName", "==", userName));
            const querySnapshot = await getDocs(q);
            const proposalsData = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as EventProposal));
            setMyProposals(proposalsData);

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
                     <Card>
                        <CardHeader>
                            <CardTitle>Your Submitted Proposals</CardTitle>
                            <CardDescription>Track the approval status of your events here.</CardDescription>
                        </CardHeader>
                        <CardContent>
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
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    )
}
