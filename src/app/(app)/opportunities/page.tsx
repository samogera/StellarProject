
'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Button } from '@/components/ui/button';
import { ArrowRight } from "lucide-react";
import { useEffect, useState } from "react";
import { collection, getDocs } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { useToast } from "@/hooks/use-toast";
import { Skeleton } from "@/components/ui/skeleton";
import Link from "next/link";

interface Opportunity {
    id: string;
    title: string;
    description: string;
    category: string;
    link?: string;
}

export default function OpportunitiesPage() {
    const [opportunities, setOpportunities] = useState<Opportunity[]>([]);
    const [loading, setLoading] = useState(true);
    const { toast } = useToast();

    useEffect(() => {
        const fetchOpportunities = async () => {
            setLoading(true);
            try {
                const querySnapshot = await getDocs(collection(db, "opportunities"));
                const opportunitiesData = querySnapshot.docs.map(doc => ({
                    id: doc.id,
                    ...doc.data()
                } as Opportunity));
                setOpportunities(opportunitiesData);
            } catch (error) {
                console.error("Error fetching opportunities:", error);
                toast({
                    variant: "destructive",
                    title: "Error",
                    description: "Could not fetch opportunities."
                });
            } finally {
                setLoading(false);
            }
        };

        fetchOpportunities();
    }, [toast]);

    return (
        <div className="space-y-8">
            <div className="space-y-2">
                <h1 className="text-3xl font-bold tracking-tight">Opportunities Hub</h1>
                <p className="text-muted-foreground">Discover scholarships, internships, grants, and training programs tailored for you.</p>
            </div>
            
            <div className="space-y-4">
                <h2 className="text-2xl font-bold tracking-tight">All Available Opportunities</h2>
                
                {loading ? (
                    <div className="grid gap-4 md:grid-cols-2">
                        <Skeleton className="h-48 w-full" />
                        <Skeleton className="h-48 w-full" />
                        <Skeleton className="h-48 w-full" />
                        <Skeleton className="h-48 w-full" />
                    </div>
                ) : opportunities.length > 0 ? (
                    <div className="grid gap-4 md:grid-cols-2">
                        {opportunities.map(op => (
                            <Card key={op.id} className="flex flex-col">
                                <CardHeader>
                                    <CardTitle>{op.title}</CardTitle>
                                    <CardDescription>{op.category}</CardDescription>
                                </CardHeader>
                                <CardContent className="flex-grow">
                                    <p className="text-sm text-muted-foreground">{op.description}</p>
                                </CardContent>
                                 <CardFooter>
                                    <Button asChild variant="secondary" className="w-full" disabled={!op.link}>
                                        <Link href={op.link || '#'} target="_blank" rel="noopener noreferrer">
                                            {op.link ? 'Apply Now' : 'Link not available'}
                                            {op.link && <ArrowRight className="ml-2 h-4 w-4" />}
                                        </Link>
                                    </Button>
                                </CardFooter>
                            </Card>
                        ))}
                    </div>
                ) : (
                    <Card>
                        <CardContent className="h-48 flex items-center justify-center">
                          <p className="text-muted-foreground">No available opportunities at the moment. Please check back later.</p>
                        </CardContent>
                    </Card>
                )}
            </div>
        </div>
    );
}
