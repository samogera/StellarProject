
'use client';

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { Coins, CheckCircle, Gift, UserPlus, MicVocal, MessageSquare, Calendar as CalendarIcon, HeartHandshake, PenSquare, MessageCircle, FileQuestion } from "lucide-react";
import Image from "next/image";
import { useContext, useState } from "react";
import { UserContext } from "@/context/user-context";

const rewardsList = [
  { id: 1, title: 'Stellar T-Shirt', description: 'Official Stellar branded t-shirt.', points: 5000, image: 'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?q=80&w=1287&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', 'data-ai-hint': 'branded t-shirt' },
  { id: 2, title: 'Stellar Hoodie', description: 'Comfortable hoodie with the Stellar logo.', points: 8000, image: 'https://images.unsplash.com/photo-1556157382-97eda2d62296?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', 'data-ai-hint': 'branded hoodie' },
  { id: 3, title: 'Ledger Nano S', description: 'A hardware wallet for your crypto assets.', points: 15000, image: 'https://images.unsplash.com/photo-1622374895286-305b6cf1b4a3?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', 'data-ai-hint': 'hardware wallet' },
  { id: 4, title: 'Conference Ticket', description: 'Free ticket to the next Stellar conference.', points: 25000, image: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', 'data-ai-hint': 'conference ticket' },
  { id: 5, title: 'Stellar Mug', description: 'A mug to enjoy your favorite beverage.', points: 2500, image: 'https://images.unsplash.com/photo-1510251197878-1e0419385a8a?q=80&w=1287&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', 'data-ai-hint': 'coffee mug' },
  { id: 6, title: 'Sticker Pack', description: 'A pack of awesome Stellar-themed stickers.', points: 1000, image: 'https://images.unsplash.com/photo-1582095886221-422a599aa10b?q=80&w=1287&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', 'data-ai-hint': 'cool stickers' },
];

const initialWaysToEarn = [
  // One-time tasks
  { id: 'invite-first', icon: UserPlus, task: "Invite your first new member", points: 500, completed: false, repeatable: false },
  { id: 'propose-event', icon: MicVocal, task: "Submit your first event proposal", points: 250, completed: false, repeatable: false },
  { id: 'request-mentor', icon: HeartHandshake, task: "Request your first mentorship session", points: 150, completed: false, repeatable: false },
  { id: 'redeem-first', icon: Gift, task: "Redeem your first reward", points: 100, completed: false, repeatable: false },
  
  // Repeatable tasks
  { id: 'attend-event', icon: CalendarIcon, task: "RSVP and attend an event", points: 100, completed: false, repeatable: true },
  { id: 'create-post', icon: MessageSquare, task: "Create a quality community post", points: 50, completed: false, repeatable: true },
  { id: 'engage-community', icon: MessageCircle, task: "Engage in 5 community discussions", points: 75, completed: false, repeatable: true },
  { id: 'write-summary', icon: PenSquare, task: "Write a weekly tech summary", points: 300, completed: false, repeatable: true },
  { id: 'answer-question', icon: FileQuestion, task: "Help answer a question in the forum", points: 40, completed: false, repeatable: true },
];


export default function RewardsPage() {
  const { points, setPoints } = useContext(UserContext);
  const [redeemedIds, setRedeemedIds] = useState<number[]>([]);
  const [waysToEarn, setWaysToEarn] = useState(initialWaysToEarn);
  const { toast } = useToast();

  const handleRedeem = (reward: (typeof rewardsList)[0]) => {
    if (points >= reward.points && !redeemedIds.includes(reward.id)) {
      setPoints(currentPoints => currentPoints - reward.points);
      setRedeemedIds(prev => [...prev, reward.id]);
      
      window.dispatchEvent(new Event('celebrate'));
      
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

       // Mark "redeem" task as completed
       handleCompleteTask('redeem-first');
    }
  };

  const handleCompleteTask = (taskId: string) => {
    const task = waysToEarn.find(t => t.id === taskId);
    if (task && !task.completed) {
      setPoints(currentPoints => currentPoints + task.points);
      setWaysToEarn(currentTasks => 
        currentTasks.map(t => 
          (t.id === taskId && !t.repeatable) ? { ...t, completed: true } : t
        )
      );
      toast({
        title: "Points Earned!",
        description: `You earned ${task.points} points for: ${task.task}`,
      });
      window.dispatchEvent(new CustomEvent('new-notification', {
          detail: {
            title: "Points Earned!",
            description: `+${task.points} for "${task.task}"`,
            time: "Just now"
          }
      }));
    }
  }

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div className="space-y-2">
            <h1 className="text-3xl font-bold tracking-tight">Points & Rewards</h1>
            <p className="text-muted-foreground">Complete tasks, earn points, and redeem them for exclusive rewards.</p>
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
              <CardDescription>Complete tasks to earn points and climb the leaderboard. Click a task to claim your points.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
              {waysToEarn.map((item) => (
                  <Button 
                    key={item.id} 
                    variant="outline"
                    className="w-full justify-start h-auto p-4"
                    onClick={() => handleCompleteTask(item.id)}
                    disabled={item.completed}
                  >
                      <div className="flex items-center w-full">
                          <div className="flex items-center gap-4 flex-grow">
                              <item.icon className={`h-6 w-6 ${item.completed ? 'text-green-500' : 'text-muted-foreground'}`} />
                              <span className={`font-medium text-left ${item.completed ? 'line-through text-muted-foreground' : ''}`}>{item.task}</span>
                          </div>
                          {item.completed ? (
                              <div className="flex items-center gap-2 text-green-500 font-semibold shrink-0">
                                  <CheckCircle className="h-5 w-5" />
                                  <span>Done</span>
                              </div>
                          ) : (
                              <span className="font-semibold text-accent shrink-0 ml-4">+{item.points} PTS</span>
                          )}
                      </div>
                  </Button>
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
                        <Image src={reward.image} fill alt={reward.title} className="rounded-t-lg object-cover" data-ai-hint={reward['data-ai-hint']} />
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
