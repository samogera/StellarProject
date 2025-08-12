
'use client';

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Crown, Trophy, Search } from "lucide-react";
import { useState, useMemo, useEffect } from "react";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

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
  const countries = ['Kenya', 'Nigeria', 'South Africa', 'Ghana', 'Egypt', 'Tanzania'];
  const allSkills = ['DeFi', 'Soroban', 'Community', 'Events', 'Stellar Core', 'Marketing', 'Content', 'Go', 'Rust', 'JS'];

  for (let i = 1; i <= count; i++) {
    const points = Math.floor(30000 * Math.exp(-i / 40) + 1000 * Math.random());
    const level = levels.find(l => points >= l.min)?.name || 'Newcomer';
    
    const numSkills = Math.floor(Math.random() * 3) + 1;
    const userSkills = [...allSkills].sort(() => 0.5 - Math.random()).slice(0, numSkills);
    
    if (i === 5) {
         data.push({ 
             rank: 5, 
             name: 'You', 
             points: 12500, 
             level: 'Mentor Star', 
             avatarSeed: 'You', // Use a consistent seed for 'You'
             country: 'Kenya',
             skills: ['DeFi', 'Soroban', 'Community Building']
        });
         continue;
    }

    const name = `${firstNames[Math.floor(Math.random() * firstNames.length)]} ${lastInitials[Math.floor(Math.random() * lastInitials.length)]}.`;
    const country = countries[Math.floor(Math.random() * countries.length)];
    const avatarSeed = name;

    data.push({
      rank: i,
      name: name,
      points: points,
      level: level,
      avatarSeed: avatarSeed,
      country: country,
      skills: userSkills
    });
  }
  return data;
};

const allUsers = generateLeaderboardData(100);
const allLevels = ['All', ...new Set(allUsers.map(u => u.level))];
const allCountries = ['All', ...new Set(allUsers.map(u => u.country))];


export default function LeaderboardPage() {
    const [levelFilter, setLevelFilter] = useState('All');
    const [countryFilter, setCountryFilter] = useState('All');
    const [skillSearch, setSkillSearch] = useState('');
    const [userAvatar, setUserAvatar] = useState('https://api.dicebear.com/8.x/lorelei/svg?seed=You');

    useEffect(() => {
        const savedAvatar = localStorage.getItem('user-avatar');
        if (savedAvatar) {
            setUserAvatar(savedAvatar);
        }
    }, []);

    const filteredLeaderboard = useMemo(() => {
        return allUsers.filter(user => {
            const levelMatch = levelFilter === 'All' || user.level === levelFilter;
            const countryMatch = countryFilter === 'All' || user.country === countryFilter;
            const skillMatch = skillSearch === '' || user.skills.some(skill => skill.toLowerCase().includes(skillSearch.toLowerCase()));
            return levelMatch && countryMatch && skillMatch;
        });
    }, [levelFilter, countryFilter, skillSearch]);

  const getAvatarUrl = (user: (typeof allUsers)[0]) => {
    if (user.name === 'You') {
      return userAvatar;
    }
    return `https://api.dicebear.com/8.x/lorelei/svg?seed=${user.avatarSeed}`;
  }

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight">Leaderboard</h1>
        <p className="text-muted-foreground">See who's leading the Stellar Leap community!</p>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        {allUsers.slice(0, 3).map(user => (
          <Card key={user.rank} className={`relative ${user.rank === 1 ? 'border-accent shadow-lg' : ''}`}>
            {user.rank === 1 && <Crown className="absolute -top-3 -right-3 h-8 w-8 text-accent rotate-12" />}
            <CardContent className="pt-6 flex flex-col items-center gap-2">
                <Trophy className={`h-8 w-8 ${user.rank === 1 ? 'text-accent' : user.rank === 2 ? 'text-muted-foreground/80' : 'text-amber-700/80' }`} />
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
                <div className="relative sm:w-1/3">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input 
                        placeholder="Search by skill..." 
                        className="pl-9"
                        value={skillSearch}
                        onChange={(e) => setSkillSearch(e.target.value)}
                    />
                </div>
                 <Select value={levelFilter} onValueChange={setLevelFilter}>
                    <SelectTrigger className="sm:w-1/3">
                        <SelectValue placeholder="Filter by level" />
                    </SelectTrigger>
                    <SelectContent>
                        {allLevels.map(level => <SelectItem key={level} value={level}>{level}</SelectItem>)}
                    </SelectContent>
                </Select>
                <Select value={countryFilter} onValueChange={setCountryFilter}>
                    <SelectTrigger className="sm:w-1/3">
                        <SelectValue placeholder="Filter by country" />
                    </SelectTrigger>
                    <SelectContent>
                        {allCountries.map(country => <SelectItem key={country} value={country}>{country}</SelectItem>)}
                    </SelectContent>
                </Select>
            </div>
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
        </CardContent>
      </Card>
    </div>
  );
}
