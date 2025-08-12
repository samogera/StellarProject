import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Crown, Trophy } from "lucide-react";

const generateLeaderboardData = (count: number) => {
  const data = [];
  const levels = [
    { name: 'Community Hero', min: 25000 },
    { name: 'Mentor Star', min: 15000 },
    { name: 'Event Organizer', min: 10000 },
    { name: 'Recruiter', min: 5000 },
    { name: 'Community Starter', min: 1000 },
  ];
  const firstNames = ['Aria', 'Leo', 'Zoe', 'Max', 'Mia', 'Kai', 'Eva', 'Eli', 'Noa', 'Ian'];
  const lastInitials = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J', 'K', 'L', 'M', 'N', 'O', 'P', 'Q', 'R', 'S', 'T'];

  for (let i = 1; i <= count; i++) {
    const points = Math.floor(30000 * Math.exp(-i / 40) + 1000 * Math.random());
    const level = levels.find(l => points >= l.min)?.name || 'Newcomer';
    
    if (i === 5) {
         data.push({ rank: 5, name: 'You', points: 12500, level: 'Mentor Star', avatar: 'user avatar' });
         continue;
    }

    const name = `${firstNames[Math.floor(Math.random() * firstNames.length)]} ${lastInitials[Math.floor(Math.random() * lastInitials.length)]}.`;

    data.push({
      rank: i,
      name: name,
      points: points,
      level: level,
      avatar: `person ${i}`
    });
  }
  return data;
};


const leaderboardData = generateLeaderboardData(100);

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
                  <AvatarImage src={`https://api.dicebear.com/8.x/lorelei/svg?seed=${user.name}`} alt={user.name} />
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
                            <AvatarImage src={`https://api.dicebear.com/8.x/lorelei/svg?seed=${user.name}`} alt={user.name} />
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
