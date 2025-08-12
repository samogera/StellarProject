import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { CheckCircle, Users, BarChart, ShieldAlert } from "lucide-react";

export default function AdminPage() {
  return (
    <div className="space-y-8">
      <div className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight">Admin & Organizer Panel</h1>
        <p className="text-muted-foreground">Manage the Stellar Leap Ambassador Program.</p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <CheckCircle className="h-5 w-5 text-green-500" />
              Event Approvals
            </CardTitle>
            <CardDescription>3 pending proposals</CardDescription>
          </CardHeader>
          <CardContent>
            <Button className="w-full">Review Proposals</Button>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Users className="h-5 w-5 text-blue-500" />
              User Management
            </CardTitle>
            <CardDescription>150 active ambassadors</CardDescription>
          </CardHeader>
          <CardContent>
            <Button className="w-full">Manage Users</Button>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BarChart className="h-5 w-5 text-purple-500" />
              Analytics
            </CardTitle>
            <CardDescription>View program KPIs</CardDescription>
          </CardHeader>
          <CardContent>
            <Button className="w-full">View Analytics</Button>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <ShieldAlert className="h-5 w-5 text-red-500" />
              Fraud Detection
            </CardTitle>
            <CardDescription>2 suspicious activities</CardDescription>
          </CardHeader>
          <CardContent>
            <Button className="w-full" variant="destructive">Investigate</Button>
          </CardContent>
        </Card>
      </div>

       <Card>
        <CardHeader>
          <CardTitle>Platform Overview</CardTitle>
          <CardDescription>High-level view of the key program metrics.</CardDescription>
        </CardHeader>
        <CardContent>
           <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                <div className="p-4 bg-muted rounded-lg">
                    <p className="text-sm text-muted-foreground">Total Ambassadors</p>
                    <p className="text-2xl font-bold">152</p>
                </div>
                 <div className="p-4 bg-muted rounded-lg">
                    <p className="text-sm text-muted-foreground">Events This Month</p>
                    <p className="text-2xl font-bold">8</p>
                </div>
                 <div className="p-4 bg-muted rounded-lg">
                    <p className="text-sm text-muted-foreground">Mentorship Sessions</p>
                    <p className="text-2xl font-bold">24</p>
                </div>
                 <div className="p-4 bg-muted rounded-lg">
                    <p className="text-sm text-muted-foreground">Points Redeemed</p>
                    <p className="text-2xl font-bold">1.2M</p>
                </div>
           </div>
        </CardContent>
      </Card>
    </div>
  );
}
