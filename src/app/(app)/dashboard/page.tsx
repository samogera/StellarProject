
'use client';

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Calendar, Award, UserPlus, Mic, PlusCircle } from "lucide-react";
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
            <CardTitle className="text-sm font-medium">Total Invites</CardTitle>
            <UserPlus className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">152</div>
            <p className="text-xs text-muted-foreground">+20.1% from last month</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Events Hosted</CardTitle>
            <Mic className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">5</div>
            <p className="text-xs text-muted-foreground">+2 since last quarter</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Mentorship Sessions</CardTitle>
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

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Quarterly Goals</CardTitle>
            <CardDescription>Your progress towards Q3 goals.</CardDescription>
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
                <span>Content Creation</span>
                <span>5 / 10</span>
              </div>
              <Progress value={50} />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
            <CardDescription>Get started with your next contribution.</CardDescription>
          </CardHeader>
          <CardContent className="grid gap-4">
            <Button size="lg">
              <UserPlus className="mr-2" /> Invite a new Ambassador
            </Button>
            <Button size="lg" variant="secondary">
              <PlusCircle className="mr-2" /> Propose a New Event
            </Button>
            <Button size="lg" variant="secondary">
              <Calendar className="mr-2" /> Request a Mentor Session
            </Button>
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
