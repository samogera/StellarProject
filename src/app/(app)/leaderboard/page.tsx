
'use client';

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Crown, Trophy, Search } from "lucide-react";
import { useState, useMemo, useEffect, useContext } from "react";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { generateLeaderboardData } from "@/lib/mock-data";
import { UserContext } from "@/context/user-context";

const allUsersRaw = generateLeaderboardData(100);

export default function LeaderboardPage() {
    const [levelFilter, setLevelFilter] = useState('All');
    const [countryFilter, setCountryFilter] = useState('All');
    const [skillSearch, setSkillSearch] = useState('');
    const [userAvatar, setUserAvatar] = useState('https://api.dicebear.com/8.x/lorelei/svg?seed=You');
    const { points } = useContext(UserContext);

    useEffect(() => {
        const savedAvatar = localStorage.getItem('user-avatar');
        if (savedAvatar) {
            setUserAvatar(savedAvatar);
        }
    }, []);

    const allUsers = useMemo(() => {
        const updatedUsers = allUsersRaw.map(user => {
            if (user.id === 'user-you') {
                return { ...user, points: points };
            }
            return user;
        });
        return updatedUsers.sort((a, b) => b.points - a.points).map((user, index) => ({...user, rank: index + 1}));
    }, [points]);


    const filteredLeaderboard = useMemo(() => {
        return allUsers.filter(user => {
            const levelMatch = levelFilter === 'All' || user.level === levelFilter;
            const countryMatch = countryFilter === 'All' || user.country === countryFilter;
            const skillMatch = skillSearch === '' || user.skills.some(skill => skill.toLowerCase().includes(skillSearch.toLowerCase()));
            return levelMatch && countryMatch && skillMatch;
        });
    }, [allUsers, levelFilter, countryFilter, skillSearch]);

  const getAvatarUrl = (user: (typeof allUsers)[0]) => {
    if (user.name === 'You') {
      return userAvatar;
    }
    return `https://api.dicebear.com/8.x/lorelei/svg?seed=${user.avatarSeed}`;
  }
  
  const topThree = allUsers.slice(0, 3);

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight">Leaderboard</h1>
        <p className="text-muted-foreground">See who's leading the Stellar Ambassador community!</p>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        {topThree.map((user, index) => (
          <Card key={user.rank} className={`relative transition-all duration-300 ${user.rank === 1 ? 'border-accent shadow-lg shadow-accent/20 scale-105' : 'hover:shadow-md'} ${user.name === 'You' ? 'bg-accent/10' : ''}`}>
            {user.rank === 1 && (
                <>
                    <Crown className="absolute -top-3 -right-3 h-8 w-8 text-accent rotate-12" />
                    <div className="absolute inset-0 bg-gradient-to-br from-accent/10 to-transparent rounded-lg" />
                </>
            )}
            <CardContent className="pt-6 flex flex-col items-center gap-2">
                <Trophy className={`h-8 w-8 transition-colors ${user.rank === 1 ? 'text-accent' : user.rank === 2 ? 'text-slate-400' : 'text-amber-600' }`} />
                <Avatar className="h-20 w-20 border-4 border-background ring-2 ring-border">
                  <AvatarImage src={getAvatarUrl(user)} alt={user.name} />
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
            <CardDescription>Filter by level, country, or search by skills.</CardDescription>
            <div className="flex flex-col gap-4 pt-4 sm:flex-row">
                <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input 
                        placeholder="Search by skill..." 
                        className="pl-9"
                        value={skillSearch}
                        onChange={(e) => setSkillSearch(e.target.value)}
                    />
                </div>
                <Select value={levelFilter} onValueChange={setLevelFilter}>
                    <SelectTrigger className="sm:w-[180px]">
                        <SelectValue placeholder="Filter by level" />
                    </SelectTrigger>
                    <SelectContent>
                        {['All', ...new Set(allUsers.map(u => u.level))].map(level => <SelectItem key={level} value={level}>{level}</SelectItem>)}
                    </SelectContent>
                </Select>
                <Select value={countryFilter} onValueChange={setCountryFilter}>
                    <SelectTrigger className="sm:w-[180px]">
                        <SelectValue placeholder="Filter by country" />
                    </SelectTrigger>
                    <SelectContent>
                        {['All', ...new Set(allUsers.map(u => u.country))].map(country => <SelectItem key={country} value={country}>{country}</SelectItem>)}
                    </SelectContent>
                </Select>
            </div>
        </CardHeader>
        <CardContent>
         <div className="w-full overflow-x-auto">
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
              {filteredLeaderboard.map((user) => (
                <TableRow key={user.rank} className={user.name === 'You' ? 'bg-accent/20' : ''}>
                  <TableCell className="font-bold text-lg">{user.rank}</TableCell>
                  <TableCell>
                    <div className="flex items-center gap-3">
                        <Avatar className="h-8 w-8">
                            <AvatarImage src={getAvatarUrl(user)} alt={user.name} />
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
         </div>
        </CardContent>
      </Card>
    </div>
  );
}

    