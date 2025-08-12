import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Crown, Trophy } from "lucide-react";

const leaderboardData = [
  { rank: 1, name: 'Grace M.', points: 25800, level: 'Community Hero', avatar: 'professional woman' },
  { rank: 2, name: 'John D.', points: 24100, level: 'Mentor Star', avatar: 'professional man' },
  { rank: 3, name: 'Sam K.', points: 23500, level: 'Mentor Star', avatar: 'person smiling' },
  { rank: 4, name: 'Alice W.', points: 19800, level: 'Event Organizer', avatar: 'woman portrait' },
  { rank: 5, name: 'You', points: 12500, level: 'Mentor Star', avatar: 'user avatar' },
  { rank: 6, name: 'Ben O.', points: 11200, level: 'Event Organizer', avatar: 'man headshot' },
];

export default function LeaderboardPage() {
  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight">Leaderboard</h1>
        <p className="text-muted-foreground">See who's leading the Stellar Leap community!</p>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        {leaderboardData.slice(0, 3).map(user => (
          <Card key={user.rank} className={`relative ${user.rank === 1 ? 'border-accent shadow-lg' : ''}`}>
            {user.rank === 1 && <Crown className="absolute -top-3 -right-3 h-8 w-8 text-accent rotate-12" />}
            <CardContent className="pt-6 flex flex-col items-center gap-2">
                <Trophy className={`h-8 w-8 ${user.rank === 1 ? 'text-accent' : user.rank === 2 ? 'text-muted-foreground/80' : 'text-amber-700/80' }`} />
                <Avatar className="h-20 w-20 border-4 border-background ring-2 ring-border">
                  <AvatarImage src={`https://api.dicebear.com/8.x/lorelei/svg?seed=${user.name}`} data-ai-hint={user.avatar} />
                  <AvatarFallback>{user.name.slice(0,2)}</AvatarFallback>
                </Avatar>
                <p className="font-semibold text-lg">{user.name}</p>
                <p className="text-muted-foreground text-sm">{user.points.toLocaleString()} PTS</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card>
        <CardHeader>
            <CardTitle>All Rankings</CardTitle>
            <CardDescription>Filtered by All-Time.</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Rank</TableHead>
                <TableHead>Ambassador</TableHead>
                <TableHead>Level</TableHead>
                <TableHead className="text-right">Points</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {leaderboardData.map((user) => (
                <TableRow key={user.rank} className={user.name === 'You' ? 'bg-accent/20' : ''}>
                  <TableCell className="font-bold text-lg">{user.rank}</TableCell>
                  <TableCell>
                    <div className="flex items-center gap-3">
                        <Avatar className="h-8 w-8">
                            <AvatarImage src={`https://api.dicebear.com/8.x/lorelei/svg?seed=${user.name}`} data-ai-hint={user.avatar} />
                            <AvatarFallback>{user.name.slice(0,2)}</AvatarFallback>
                        </Avatar>
                        <span className="font-medium">{user.name}</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge variant="secondary">{user.level}</Badge>
                  </TableCell>
                  <TableCell className="text-right font-semibold">{user.points.toLocaleString()}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
