
'use client'

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { generateLeaderboardData } from "@/lib/mock-data";
import { MessageSquare, Star } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";

const mentorsData = generateLeaderboardData(10);

export default function MentorshipPage() {
    const [userAvatar, setUserAvatar] = useState('https://api.dicebear.com/8.x/lorelei/svg?seed=You');
    
    useEffect(() => {
        const savedAvatar = localStorage.getItem('user-avatar');
        if (savedAvatar) {
            setUserAvatar(savedAvatar);
        }
    }, []);

    const getAvatarUrl = (user: (typeof mentorsData)[0]) => {
        if (user.name === 'You') {
          return userAvatar;
        }
        return `https://api.dicebear.com/8.x/lorelei/svg?seed=${user.avatarSeed}`;
    }

  return (
    <div className="space-y-8">
      <div className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight">Mentorship Hub</h1>
        <p className="text-muted-foreground">Connect with experienced ambassadors for guidance and support. Here are our top 10 ambassadors.</p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {mentorsData.map(mentor => (
            <Card key={mentor.id} className="flex flex-col">
                <CardHeader>
                    <div className="flex items-start gap-4">
                        <Avatar className="h-20 w-20 border-4 border-background ring-2 ring-primary">
                            <AvatarImage src={getAvatarUrl(mentor)} data-ai-hint={mentor.avatar} />
                            <AvatarFallback>{mentor.name.slice(0,2)}</AvatarFallback>
                        </Avatar>
                        <div className="space-y-1">
                            <CardTitle>{mentor.name}</CardTitle>
                            <CardDescription>{mentor.title}</CardDescription>
                            <div className="flex items-center gap-1 pt-1">
                                <Star className="h-4 w-4 text-accent fill-accent" />
                                <span className="text-sm font-medium">{mentor.level}</span>
                            </div>
                        </div>
                    </div>
                </CardHeader>
                <CardContent className="flex-grow space-y-4">
                    <div className="flex flex-wrap gap-2">
                        {mentor.skills.map(skill => (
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
