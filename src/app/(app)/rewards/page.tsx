import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Coins } from "lucide-react";
import Image from "next/image";

const rewards = [
  { title: 'Stellar T-Shirt', description: 'Official Stellar branded t-shirt.', points: 5000, image: 'branded t-shirt' },
  { title: 'Stellar Hoodie', description: 'Comfortable hoodie with the Stellar logo.', points: 8000, image: 'branded hoodie' },
  { title: 'Ledger Nano S', description: 'A hardware wallet for your crypto assets.', points: 15000, image: 'hardware wallet' },
  { title: 'Conference Ticket', description: 'Free ticket to the next Stellar conference.', points: 25000, image: 'conference ticket' },
  { title: 'Stellar Mug', description: 'A mug to enjoy your favorite beverage.', points: 2500, image: 'coffee mug' },
  { title: 'Sticker Pack', description: 'A pack of awesome Stellar-themed stickers.', points: 1000, image: 'cool stickers' },
];

export default function RewardsPage() {
  const userPoints = 12500; // This would typically come from user data

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div className="space-y-2">
            <h1 className="text-3xl font-bold tracking-tight">Rewards Catalog</h1>
            <p className="text-muted-foreground">Redeem your hard-earned points for exclusive rewards.</p>
        </div>
        <Card className="self-start">
            <CardContent className="pt-6 flex items-center gap-3">
                <Coins className="h-6 w-6 text-accent" />
                <div>
                    <p className="text-sm text-muted-foreground">Your Points</p>
                    <p className="text-2xl font-bold">{userPoints.toLocaleString()}</p>
                </div>
            </CardContent>
        </Card>
      </div>
      
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {rewards.map((reward) => (
          <Card key={reward.title} className="flex flex-col">
            <CardHeader className="p-0">
                <div className="aspect-video relative">
                    <Image src={`https://placehold.co/600x400.png`} fill alt={reward.title} className="rounded-t-lg object-cover" data-ai-hint={reward.image} />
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
                <Button className="w-full" disabled={userPoints < reward.points}>
                    {userPoints < reward.points ? 'Not Enough Points' : 'Redeem'}
                </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
}
