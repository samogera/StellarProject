import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Copy } from "lucide-react";
import Image from "next/image";

const referrals = [
  { name: 'Alice M.', date: '2023-10-15', status: 'Verified', points: 100 },
  { name: 'Bob K.', date: '2023-10-12', status: 'Verified', points: 100 },
  { name: 'Charles O.', date: '2023-10-11', status: 'Pending', points: 0 },
  { name: 'David P.', date: '2023-10-09', status: 'Verified', points: 100 },
  { name: 'Eva L.', date: '2023-10-05', status: 'Verified', points: 100 },
];

export default function ReferralsPage() {
  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight">Invite & Referral System</h1>
        <p className="text-muted-foreground">Share your unique link to invite new members and earn points.</p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Your Referral Link</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex gap-2">
              <Input readOnly value="https://stellar-leap.com/join?ref=ambassador123" />
              <Button variant="outline" size="icon">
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
                <Image src="https://placehold.co/150x150.png" width={150} height={150} alt="Referral QR Code" data-ai-hint="referral qrcode" />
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
              {referrals.map((referral) => (
                <TableRow key={referral.name}>
                  <TableCell className="font-medium">{referral.name}</TableCell>
                  <TableCell>{referral.date}</TableCell>
                  <TableCell>
                    <Badge variant={referral.status === 'Verified' ? 'outline' : 'secondary'} className={referral.status === 'Verified' ? 'text-green-600 border-green-600' : ''}>{referral.status}</Badge>
                  </TableCell>
                  <TableCell className="text-right font-medium">{referral.points}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
