
'use client';

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Calendar, Award, UserPlus, Mic, PlusCircle, Star, TrendingUp } from "lucide-react";
import Image from "next/image";
import { useEffect, useState } from "react";

export default function DashboardPage() {
  const [name, setName] = useState('Ambassador');

  useEffect(() => {
    const savedName = localStorage.getItem('user-name');
    if (savedName) {
      setName(savedName);
    }
  }, []);

  return (
    <div className="space-y-8">
      <div className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight">Welcome, {name}!</h1>
        <p className="text-muted-foreground">Here's your progress and what's happening in the Stellar community.</p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Invites Sent</CardTitle>
            <UserPlus className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">30</div>
            <p className="text-xs text-muted-foreground">+5 from last month</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Events Hosted</CardTitle>
            <Mic className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">2</div>
            <p className="text-xs text-muted-foreground">+1 since last quarter</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Events Attended</CardTitle>
            <Calendar className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">12</div>
            <p className="text-xs text-muted-foreground">4 upcoming this month</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Points & Level</CardTitle>
            <Award className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">12,500 pts</div>
            <p className="text-xs text-muted-foreground">Level: Mentor Star</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        <Card className="md:col-span-2">
          <CardHeader>
            <CardTitle>Quarterly Goals</CardTitle>
            <CardDescription>Your progress towards Q3 goals set by the admin.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-1">
              <div className="flex justify-between text-sm">
                <span>New Invites</span>
                <span>30 / 50</span>
              </div>
              <Progress value={60} />
            </div>
            <div className="space-y-1">
              <div className="flex justify-between text-sm">
                <span>Events Hosted</span>
                <span>2 / 3</span>
              </div>
              <Progress value={66} />
            </div>
            <div className="space-y-1">
              <div className="flex justify-between text-sm">
                <span>Mentorship Sessions</span>
                <span>4 / 5</span>
              </div>
              <Progress value={80} />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Progress to Next Level</CardTitle>
            <CardDescription>You're on your way to Community Hero!</CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col items-center justify-center gap-3 text-center h-full">
            <div className="relative">
                <Progress value={25} className="h-2" />
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex items-center justify-center">
                    <Star className="h-8 w-8 text-accent fill-accent" />
                </div>
            </div>
            <p className="text-sm font-semibold">12,500 / 20,000 PTS</p>
            <p className="text-xs text-muted-foreground">7,500 points to the next level.</p>
          </CardContent>
        </Card>
      </div>

      <div>
        <h2 className="text-2xl font-bold tracking-tight mb-4">Badge Unlocks</h2>
        <div className="flex gap-4 overflow-x-auto pb-4">
            {[
                { name: 'Community Starter', image: 'community handshake' },
                { name: 'First Event', image: 'event launch' },
                { name: 'Recruiter', image: 'team growth' },
                { name: 'Mentor Star', image: 'galaxy star' },
                { name: 'Community Hero', image: 'superhero shield', locked: true },
            ].map((badge) => (
                <div key={badge.name} className="flex flex-col items-center gap-2 flex-shrink-0 w-32">
                    <div className={`relative rounded-full bg-muted p-2 border-4 ${badge.locked ? 'border-dashed border-muted-foreground/50' : 'border-accent'}`}>
                        <Image src={`https://placehold.co/100x100.png`} width={80} height={80} alt={badge.name} className={`rounded-full ${badge.locked ? 'opacity-50 grayscale' : ''}`} data-ai-hint={badge.image} />
                         {badge.locked && <div className="absolute inset-0 bg-background/50 rounded-full flex items-center justify-center" />}
                    </div>
                    <span className="text-sm font-medium text-center">{badge.name}</span>
                </div>
            ))}
        </div>
      </div>
    </div>
  );
}
