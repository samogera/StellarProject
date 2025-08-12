import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { MessageSquare, Star } from "lucide-react";
import Link from "next/link";

const mentors = [
  {
    id: 'grace-m',
    name: 'Grace M.',
    title: 'Top Ambassador, DeFi Specialist',
    avatar: 'professional woman',
    specialties: ['DeFi', 'Soroban', 'Community Building'],
    bio: 'Grace is a DeFi expert with over 3 years of experience building on Stellar. She loves helping newcomers navigate the ecosystem.'
  },
  {
    id: 'john-d',
    name: 'John D.',
    title: 'Top Ambassador, Core Developer',
    avatar: 'professional man',
    specialties: ['Stellar Core', 'Go', 'Protocol Design'],
    bio: 'John is a core contributor to the Stellar protocol. He enjoys mentoring developers on complex technical topics.'
  },
  {
    id: 'alice-w',
    name: 'Alice W.',
    title: 'Event Organizer, Marketing Guru',
    avatar: 'woman portrait',
    specialties: ['Event Planning', 'Marketing', 'Public Speaking'],
    bio: 'Alice has organized some of the largest Stellar meetups in East Africa. She can help you create and promote amazing events.'
  },
    {
    id: 'sam-k',
    name: 'Sam K.',
    title: 'Community Moderator, Content Creator',
    avatar: 'person smiling',
    specialties: ['Content Creation', 'Social Media', 'Moderation'],
    bio: 'Sam is passionate about creating educational content and fostering a positive community environment.'
  },
];

export default function MentorshipPage() {
  return (
    <div className="space-y-8">
      <div className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight">Mentorship Hub</h1>
        <p className="text-muted-foreground">Connect with experienced ambassadors for guidance and support.</p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {mentors.map(mentor => (
            <Card key={mentor.name} className="flex flex-col">
                <CardHeader>
                    <div className="flex items-start gap-4">
                        <Avatar className="h-20 w-20 border-4 border-background ring-2 ring-primary">
                            <AvatarImage src={`https://placehold.co/100x100.png`} data-ai-hint={mentor.avatar} />
                            <AvatarFallback>{mentor.name.slice(0,2)}</AvatarFallback>
                        </Avatar>
                        <div className="space-y-1">
                            <CardTitle>{mentor.name}</CardTitle>
                            <CardDescription>{mentor.title}</CardDescription>
                            <div className="flex items-center gap-1 pt-1">
                                <Star className="h-4 w-4 text-accent fill-accent" />
                                <span className="text-sm font-medium">Top Rated</span>
                            </div>
                        </div>
                    </div>
                </CardHeader>
                <CardContent className="flex-grow space-y-4">
                    <div className="flex flex-wrap gap-2">
                        {mentor.specialties.map(skill => (
                            <Badge key={skill} variant="secondary">{skill}</Badge>
                        ))}
                    </div>
                    <p className="text-sm text-muted-foreground">{mentor.bio}</p>
                </CardContent>
                <CardFooter>
                    <Button asChild className="w-full">
                        <Link href={`/mentorship/${mentor.id}`}>
                            <MessageSquare className="mr-2 h-4 w-4" />
                            Request a Session
                        </Link>
                    </Button>
                </CardFooter>
            </Card>
        ))}
      </div>
    </div>
  );
}
