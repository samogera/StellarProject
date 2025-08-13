
'use client';

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { Coins, CheckCircle, Gift, UserPlus, MicVocal } from "lucide-react";
import Image from "next/image";
import { useContext, useRef, useState } from "react";
import { UserContext } from "@/context/user-context";

const rewardsList = [
  { id: 1, title: 'Stellar T-Shirt', description: 'Official Stellar branded t-shirt.', points: 5000, image: 'branded t-shirt' },
  { id: 2, title: 'Stellar Hoodie', description: 'Comfortable hoodie with the Stellar logo.', points: 8000, image: 'branded hoodie' },
  { id: 3, title: 'Ledger Nano S', description: 'A hardware wallet for your crypto assets.', points: 15000, image: 'hardware wallet' },
  { id: 4, title: 'Conference Ticket', description: 'Free ticket to the next Stellar conference.', points: 25000, image: 'conference ticket' },
  { id: 5, title: 'Stellar Mug', description: 'A mug to enjoy your favorite beverage.', points: 2500, image: 'coffee mug' },
  { id: 6, title: 'Sticker Pack', description: 'A pack of awesome Stellar-themed stickers.', points: 1000, image: 'cool stickers' },
];

const waysToEarn = [
  { icon: UserPlus, task: "Invite a new member", points: "+500 PTS" },
  { icon: MicVocal, task: "Host an approved event", points: "+1,000 PTS" },
  { icon: Gift, task: "Redeem your first reward", points: "+100 PTS" },
];

export default function RewardsPage() {
  const { points, setPoints } = useContext(UserContext);
  const [redeemedIds, setRedeemedIds] = useState<number[]>([]);
  const { toast } = useToast();
  const audioRef = useRef<HTMLAudioElement>(null);

  const handleRedeem = (reward: (typeof rewardsList)[0]) => {
    if (points >= reward.points && !redeemedIds.includes(reward.id)) {
      // Play sound
      audioRef.current?.play();
      
      // Trigger confetti
      window.dispatchEvent(new Event('celebrate'));

      setPoints(currentPoints => {
          const newPoints = currentPoints - reward.points;
          // Check for level up
          if (Math.floor(currentPoints / 5000) > Math.floor(newPoints / 5000)) {
              window.dispatchEvent(new CustomEvent('new-notification', {
                  detail: {
                    title: "Level Up!",
                    description: "You've reached a new level! Check the dashboard for your new badge.",
                    time: "Just now"
                  }
              }));
          }
          return newPoints;
      });
      setRedeemedIds(prev => [...prev, reward.id]);
      toast({
        title: "Reward Redeemed!",
        description: `You have successfully redeemed the ${reward.title}.`,
      });
      window.dispatchEvent(new CustomEvent('new-notification', {
          detail: {
            title: "Points Redeemed",
            description: `You spent ${reward.points.toLocaleString()} points on a ${reward.title}.`,
            time: "Just now"
          }
      }));
    }
  };

  return (
    <div className="space-y-8">
      <audio ref={audioRef} src="/chime.mp3" preload="auto" />
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div className="space-y-2">
            <h1 className="text-3xl font-bold tracking-tight">Points & Rewards</h1>
            <p className="text-muted-foreground">Redeem your hard-earned points for exclusive rewards.</p>
        </div>
        <Card className="self-start">
            <CardContent className="pt-6 flex items-center gap-3">
                <Coins className="h-6 w-6 text-accent" />
                <div>
                    <p className="text-sm text-muted-foreground">Your Points</p>
                    <p className="text-2xl font-bold">{points.toLocaleString()}</p>
                </div>
            </CardContent>
        </Card>
      </div>
      
      <Card>
          <CardHeader>
              <CardTitle>How to Earn Points</CardTitle>
              <CardDescription>Complete tasks to earn points and climb the leaderboard.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
              {waysToEarn.map((item, index) => (
                  <div key={index} className="flex items-center justify-between rounded-lg border p-4">
                      <div className="flex items-center gap-4">
                        <item.icon className="h-6 w-6 text-muted-foreground" />
                        <span className="font-medium">{item.task}</span>
                      </div>
                      <span className="font-semibold text-accent">{item.points}</span>
                  </div>
              ))}
          </CardContent>
      </Card>


      <div>
        <h2 className="text-2xl font-bold tracking-tight mb-4">Redeem Your Points</h2>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {rewardsList.map((reward) => {
            const isRedeemed = redeemedIds.includes(reward.id);
            const canAfford = points >= reward.points;
            return (
                <Card key={reward.id} className="flex flex-col">
                <CardHeader className="p-0">
                    <div className="aspect-video relative">
                        <Image src={`https://source.unsplash.com/random/600x400/?${reward.image.split(' ').join(',')}`} fill alt={reward.title} className="rounded-t-lg object-cover" data-ai-hint={reward.image} />
                    </div>
                    <div className="p-6">
                        <CardTitle>{reward.title}</CardTitle>
                        <CardDescription className="pt-1">{reward.description}</CardDescription>
                    </div>
                </CardHeader>
                <CardContent className="flex-grow" />
                <CardFooter className="flex-col items-start gap-4">
                    <div className="flex items-center gap-2">
                        <Coins className="h-5 w-5 text-accent" />
                        <span className="text-lg font-semibold">{reward.points.toLocaleString()} PTS</span>
                    </div>
                    <Button 
                        className="w-full" 
                        disabled={isRedeemed || !canAfford}
                        onClick={() => handleRedeem(reward)}
                    >
                        {isRedeemed ? <><CheckCircle className="mr-2"/> Redeemed</> : !canAfford ? 'Not Enough Points' : 'Redeem'}
                    </Button>
                </CardFooter>
                </Card>
            )
            })}
        </div>
      </div>
    </div>
  );
}
