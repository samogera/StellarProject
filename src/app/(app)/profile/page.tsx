
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Camera } from "lucide-react";

export default function ProfilePage() {
  return (
    <div className="space-y-8">
      <div className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight">Your Profile</h1>
        <p className="text-muted-foreground">Manage your public profile information.</p>
      </div>
      
      <Card>
        <CardHeader>
          <CardTitle>Profile Details</CardTitle>
          <CardDescription>This information will be displayed on the leaderboard and mentorship hub.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="flex items-center gap-6">
            <div className="relative">
              <Avatar className="h-24 w-24">
                <AvatarImage src="https://placehold.co/100x100.png" alt="User avatar" data-ai-hint="female developer" />
                <AvatarFallback>SL</AvatarFallback>
              </Avatar>
              <Button size="icon" className="absolute bottom-0 right-0 rounded-full h-8 w-8">
                <Camera className="h-4 w-4" />
                <span className="sr-only">Change photo</span>
              </Button>
            </div>
            <div className="grid w-full max-w-sm items-center gap-1.5">
              <Label htmlFor="name">Full Name</Label>
              <Input id="name" defaultValue="Stellar Ambassador" />
            </div>
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="bio">Your Bio</Label>
            <Textarea id="bio" placeholder="Tell us a little about yourself" defaultValue="Passionate about decentralization and building the future on Stellar." />
          </div>

          <div className="space-y-2">
            <Label>Your Skills & Interests</Label>
            <p className="text-sm text-muted-foreground">
              This helps us recommend relevant opportunities and mentorship pairings.
            </p>
            {/* In a real app, this would be an interactive input */}
            <div className="flex flex-wrap gap-2 pt-2">
              <Badge>DeFi</Badge>
              <Badge>Soroban</Badge>
              <Badge>Community Building</Badge>
              <Badge>Event Planning</Badge>
              <Badge variant="secondary">Add a skill...</Badge>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="flex justify-end">
        <Button>Save Changes</Button>
      </div>
    </div>
  );
}
