
'use client';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Copy } from "lucide-react";
import Image from "next/image";
import { useEffect, useState } from "react";
import { collection, getDocs, writeBatch } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { Skeleton } from "@/components/ui/skeleton";
import { useToast } from "@/hooks/use-toast";
import { subDays } from "date-fns";

interface Referral {
  id: string;
  name: string;
  date: string;
  status: 'Verified' | 'Pending';
  points: number;
}

const seedReferrals = async () => {
    const batch = writeBatch(db);
    const referralsRef = collection(db, "referrals");
    const firstNames = ['Alice', 'Bob', 'Charlie', 'Diana', 'Eve', 'Frank', 'Grace', 'Heidi', 'Ivan', 'Judy', 'Ken', 'Laura', 'Mallory', 'Nancy', 'Oscar'];
    const lastNames = ['Johnson', 'Williams', 'Brown', 'Jones', 'Garcia', 'Miller', 'Davis', 'Rodriguez', 'Martinez', 'Hernandez'];
    
    for (let i = 0; i < 30; i++) {
        const name = `${firstNames[Math.floor(Math.random() * firstNames.length)]} ${lastNames[Math.floor(Math.random() * lastNames.length)]}`;
        const isVerified = Math.random() > 0.3; // 70% chance of being verified
        const date = subDays(new Date(), Math.floor(Math.random() * 90) + 1).toISOString().split('T')[0];

        const referral = {
            name,
            date,
            status: isVerified ? 'Verified' : 'Pending',
            points: isVerified ? 500 : 0
        };

        const docRef = collection(db, "referrals").doc();
        batch.set(docRef, referral);
    }
    await batch.commit();
}


export default function ReferralsPage() {
  const [referrals, setReferrals] = useState<Referral[]>([]);
  const [loading, setLoading] = useState(true);
  const [referralLink, setReferralLink] = useState('');
  const { toast } = useToast();

  useEffect(() => {
    // Generate or retrieve referral code
    let code = localStorage.getItem('referralCode');
    if (!code) {
      code = Math.random().toString(36).substring(2, 10);
      localStorage.setItem('referralCode', code);
    }
    const link = `${window.location.origin}/join?ref=${code}`;
    setReferralLink(link);

    const fetchReferrals = async () => {
      setLoading(true);
      try {
        const querySnapshot = await getDocs(collection(db, "referrals"));
        if (querySnapshot.empty) {
            await seedReferrals();
            // Refetch after seeding
            const updatedSnapshot = await getDocs(collection(db, "referrals"));
            const referralsData = updatedSnapshot.docs.map(doc => ({
              id: doc.id,
              ...doc.data()
            } as Referral));
            setReferrals(referralsData);
        } else {
            const referralsData = querySnapshot.docs.map(doc => ({
              id: doc.id,
              ...doc.data()
            } as Referral));
            setReferrals(referralsData.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()));
        }
      } catch (error) {
        console.error("Error fetching referrals: ", error);
        toast({
          variant: "destructive",
          title: "Error",
          description: "Could not fetch referral data.",
        });
      } finally {
        setLoading(false);
      }
    };

    fetchReferrals();
  }, [toast]);

  const copyReferralLink = () => {
    navigator.clipboard.writeText(referralLink);
    toast({
      title: "Copied!",
      description: "Referral link copied to clipboard.",
    });
  };

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight">Invite & Referral System</h1>
        <p className="text-muted-foreground">Share your unique link to invite new members and earn points.</p>
      </div>

      <div className="grid gap-6 grid-cols-1 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Your Referral Link</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex gap-2">
              <Input readOnly value={referralLink} />
              <Button variant="outline" size="icon" onClick={copyReferralLink} disabled={!referralLink}>
                <Copy className="h-4 w-4" />
              </Button>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Referral QR Code</CardTitle>
          </CardHeader>
          <CardContent className="flex justify-center items-center">
             <div className="p-4 bg-white rounded-lg shadow-md">
                {referralLink ? (
                  <Image 
                    src={`https://api.dicebear.com/8.x/qr-code/svg?data=${encodeURIComponent(referralLink)}`} 
                    width={150} 
                    height={150} 
                    alt="Referral QR Code" 
                    data-ai-hint="qr code" 
                  />
                ) : (
                  <Skeleton className="h-[150px] w-[150px]" />
                )}
             </div>
          </CardContent>
        </Card>
      </div>
      
      <Card>
        <CardHeader>
          <CardTitle>Referral Tracking</CardTitle>
          <CardDescription>Track the status of your invited members.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Name</TableHead>
                  <TableHead>Date Joined</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Points Earned</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {loading ? (
                  Array.from({ length: 5 }).map((_, i) => (
                    <TableRow key={i}>
                      <TableCell><Skeleton className="h-5 w-24" /></TableCell>
                      <TableCell><Skeleton className="h-5 w-20" /></TableCell>
                      <TableCell><Skeleton className="h-5 w-16" /></TableCell>
                      <TableCell className="text-right"><Skeleton className="h-5 w-12 ml-auto" /></TableCell>
                    </TableRow>
                  ))
                ) : referrals.length > 0 ? (
                  referrals.map((referral) => (
                    <TableRow key={referral.id}>
                      <TableCell className="font-medium">{referral.name}</TableCell>
                      <TableCell>{referral.date}</TableCell>
                      <TableCell>
                        <Badge variant={referral.status === 'Verified' ? 'outline' : 'secondary'} className={referral.status === 'Verified' ? 'text-green-600 border-green-600' : ''}>{referral.status}</Badge>
                      </TableCell>
                      <TableCell className="text-right font-medium">{referral.points}</TableCell>
                    </TableRow>
                  ))
                ) : (
                   <TableRow>
                      <TableCell colSpan={4} className="text-center h-24">No referrals found.</TableCell>
                   </TableRow>
                )}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
