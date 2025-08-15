
'use client';

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Calendar, Award, UserPlus, Mic, Star, HeartHandshake, ArrowRight, Lock } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useContext, useEffect, useState } from "react";
import { UserContext } from '@/context/user-context';
import CryptoPriceCard from "@/components/crypto-price-card";
import MobileCryptoPriceCard from "@/components/mobile-crypto-price-card";

export default function DashboardPage() {
  const [name, setName] = useState('Ambassador');
  const { points } = useContext(UserContext);

  useEffect(() => {
    const savedName = localStorage.getItem('user-name');
    if (savedName) {
      setName(savedName);
    }
  }, []);

  const progressPercentage = (points / 80000) * 100;

  return (
    <div className="space-y-8">
      <div className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight">Welcome, {name}!</h1>
        <p className="text-muted-foreground">Here's your progress and what's happening in the Stellar community.</p>
      </div>
      
      <div className="hidden md:block">
          <CryptoPriceCard coinId="stellar" coinName="Stellar" symbol="XLM" />
      </div>
       <div className="block md:hidden">
          <MobileCryptoPriceCard coinId="stellar" coinName="Stellar" symbol="XLM" />
      </div>


      <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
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
            <div className="text-2xl font-bold">{points.toLocaleString()} pts</div>
            <p className="text-xs text-muted-foreground">Level: Mentor Star</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 grid-cols-1 lg:grid-cols-3">
        <Card className="lg:col-span-2">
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
            <CardTitle>Quick Actions</CardTitle>
            <CardDescription>Engage with the community.</CardDescription>
          </CardHeader>
          <CardContent className="grid gap-3">
             <Button asChild variant="outline">
                <Link href="/referrals">
                    <UserPlus className="mr-2" />
                    Invite a Member
                </Link>
             </Button>
             <Button asChild>
                <Link href="/events">
                    <Calendar className="mr-2" />
                    Propose an Event
                </Link>
             </Button>
              <Button asChild variant="secondary">
                  <Link href="/mentorship">
                    <HeartHandshake className="mr-2" />
                    Request a Mentor Session
                  </Link>
              </Button>
          </CardContent>
        </Card>
      </div>
      
       <div className="grid gap-6 grid-cols-1 md:grid-cols-2">
           <Card>
              <CardHeader>
                <CardTitle>Progress to Next Level</CardTitle>
                <CardDescription>You're on your way to Community Hero!</CardDescription>
              </CardHeader>
              <CardContent className="flex flex-col items-center justify-center gap-3 text-center h-full">
                <div className="relative w-48 h-48">
                    <svg className="w-full h-full" viewBox="0 0 36 36">
                        <path
                            className="text-muted"
                            d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="3"
                        />
                        <path
                            className="text-primary transition-all duration-1000 ease-out"
                            strokeDasharray={`${progressPercentage}, 100`}
                            d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="3"
                        />
                    </svg>
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex items-center justify-center">
                        <Star className="h-12 w-12 text-accent fill-accent" />
                    </div>
                </div>
                <p className="text-2xl font-semibold">{points.toLocaleString()} / 80,000 PTS</p>
                <p className="text-sm text-muted-foreground">{Math.max(0, 80000 - points).toLocaleString()} points to the next level.</p>
                <Button asChild>
                    <Link href="/leaderboard">View Leaderboard <ArrowRight className="ml-2" /></Link>
                </Button>
              </CardContent>
            </Card>
            <div>
                <h2 className="text-2xl font-bold tracking-tight mb-4">Badge Unlocks</h2>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                    {[
                        { name: 'Community Starter', image: 'https://images.unsplash.com/photo-1521669246214-023b2e7b0a34?q=80&w=100&auto=format&fit=crop', 'data-ai-hint': 'community handshake' },
                        { name: 'First Event', image: 'https://images.unsplash.com/photo-1561489396-888724a1543d?q=80&w=100&auto=format&fit=crop', 'data-ai-hint': 'event launch' },
                        { name: 'Recruiter', image: 'https://images.unsplash.com/photo-1556742502-ec7c0e9f34b1?q=80&w=100&auto=format&fit=crop', 'data-ai-hint': 'team growth' },
                        { name: 'Mentor Star', image: 'https://images.unsplash.com/photo-1538323425725-3372f88390b2?q=80&w=100&auto=format&fit=crop', 'data-ai-hint': 'galaxy star' },
                        { name: 'Community Hero', image: 'https://images.unsplash.com/photo-1608845183492-a890a2d040e3?q=80&w=100&auto=format&fit=crop', 'data-ai-hint': 'superhero shield', locked: true },
                        { name: 'DeFi Expert', image: 'https://images.unsplash.com/photo-1642137233815-462555513813?q=80&w=100&auto=format&fit=crop', 'data-ai-hint': 'crypto currency', locked: true },
                        { name: 'Soroban Scholar', image: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?q=80&w=100&auto=format&fit=crop', 'data-ai-hint': 'graduation cap', locked: true },
                        { name: 'Top Ambassador', image: 'https://images.unsplash.com/photo-1572415494245-87c711586526?q=80&w=100&auto=format&fit=crop', 'data-ai-hint': 'gold medal', locked: true },
                    ].map((badge) => (
                        <div key={badge.name} className="flex flex-col items-center gap-2 text-center group">
                            <div className={`relative rounded-full bg-muted p-2 border-4 ${badge.locked ? 'border-dashed border-muted-foreground/50' : 'border-accent group-hover:animate-pulse'}`}>
                                <Image src={badge.image} width={80} height={80} alt={badge.name} className={`rounded-full transition-all group-hover:scale-105 ${badge.locked ? 'opacity-50 grayscale' : ''}`} data-ai-hint={badge['data-ai-hint']} />
                                 {badge.locked && (
                                    <div className="absolute inset-0 bg-background/60 rounded-full flex items-center justify-center">
                                        <Lock className="w-8 h-8 text-muted-foreground" />
                                    </div>
                                 )}
                            </div>
                            <span className="text-sm font-medium">{badge.name}</span>
                        </div>
                    ))}
                </div>
              </div>
        </div>

    </div>
  );
}
