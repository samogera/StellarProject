
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { MessageSquare, Pin, Search, ThumbsUp } from "lucide-react";

const announcements = [
    { 
        pinned: true,
        title: "Q3 Goals & Program Updates",
        author: "Admin Team",
        date: "3 days ago",
        snippet: "We're excited to announce the new goals for the third quarter! We're focusing on community growth and Soroban adoption. Plus, get a sneak peek at the new rewards coming to the catalog next month..."
    },
    {
        title: "Stellar Meridian Conference 2024",
        author: "Events Committee",
        date: "1 week ago",
        snippet: "Tickets for the annual Stellar Meridian conference are now available! Ambassador discounts apply. Join us for two days of insightful talks, workshops, and networking with the best in the ecosystem."
    }
];

const discussions = {
    general: [
        { id: 1, author: 'Leo B.', avatar: 'professional man', title: 'Favorite part of the Stellar ecosystem?', likes: 12, comments: 5 },
        { id: 2, author: 'Zoe A.', avatar: 'woman portrait', title: 'What are you building on Stellar?', likes: 8, comments: 3 },
    ],
    events: [
        { id: 3, author: 'Kai C.', avatar: 'person smiling', title: 'Ideas for a virtual hackathon?', likes: 22, comments: 15 },
    ],
    tech: [
        { id: 4, author: 'Max D.', avatar: 'developer headshot', title: 'Soroban smart contract best practices', likes: 45, comments: 18 },
        { id: 5, author: 'Aria E.', avatar: 'tech conference speaker', title: 'Understanding SEP-24 vs SEP-6', likes: 19, comments: 7 },
    ]
}


export default function CommunityPage() {
  return (
    <div className="space-y-8">
      <div className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight">Community Hub</h1>
        <p className="text-muted-foreground">Connect with fellow ambassadors, share ideas, and stay updated.</p>
      </div>

      <div className="grid gap-8 lg:grid-cols-3">
        <div className="lg:col-span-2 space-y-8">
            <div>
                <h2 className="text-2xl font-bold tracking-tight mb-4">Announcements</h2>
                <div className="space-y-4">
                    {announcements.map(ann => (
                        <Card key={ann.title}>
                           <CardHeader>
                            <CardTitle className="flex items-center gap-3">
                                {ann.pinned && <Pin className="h-5 w-5 text-accent rotate-[-45deg]" />}
                                {ann.title}
                            </CardTitle>
                             <CardDescription>
                               Posted by {ann.author} &middot; {ann.date}
                            </CardDescription>
                           </CardHeader>
                           <CardContent>
                                <p className="text-sm text-muted-foreground">{ann.snippet}</p>
                           </CardContent>
                        </Card>
                    ))}
                </div>
            </div>
            <div>
                 <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-4 gap-4">
                    <h2 className="text-2xl font-bold tracking-tight">Discussions</h2>
                    <div className="flex gap-2">
                         <div className="relative w-full sm:w-auto">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                            <Input placeholder="Search discussions..." className="pl-9" />
                        </div>
                        <Button>Create Post</Button>
                    </div>
                 </div>
                 <Tabs defaultValue="general" className="w-full">
                    <TabsList>
                        <TabsTrigger value="general">General</TabsTrigger>
                        <TabsTrigger value="events">Events</TabsTrigger>
                        <TabsTrigger value="tech">Tech</TabsTrigger>
                        <TabsTrigger value="random">Random</TabsTrigger>
                    </TabsList>
                    <TabsContent value="general">
                        <DiscussionList posts={discussions.general} />
                    </TabsContent>
                    <TabsContent value="events">
                         <DiscussionList posts={discussions.events} />
                    </TabsContent>
                    <TabsContent value="tech">
                         <DiscussionList posts={discussions.tech} />
                    </TabsContent>
                    <TabsContent value="random">
                        <Card>
                            <CardContent className="h-48 flex items-center justify-center">
                                <p className="text-muted-foreground">No discussions in this category yet.</p>
                            </CardContent>
                        </Card>
                    </TabsContent>
                </Tabs>
            </div>
        </div>
        <div className="lg:col-span-1">
             <Card className="sticky top-20">
                <CardHeader>
                    <CardTitle>Community Guidelines</CardTitle>
                </CardHeader>
                <CardContent className="text-sm text-muted-foreground space-y-4">
                    <p>1. Be respectful and constructive.</p>
                    <p>2. Keep discussions relevant to the channel topic.</p>
                    <p>3. No spam or self-promotion outside of designated areas.</p>
                    <p>4. Share knowledge and help others grow.</p>
                    <p>5. Report any violations to the admin team.</p>
                </CardContent>
             </Card>
        </div>
      </div>
    </div>
  );
}


function DiscussionList({ posts }: { posts: (typeof discussions.general) }) {
    return (
         <Card>
            <CardContent className="p-0">
                <div className="divide-y">
                    {posts.map(post => (
                        <div key={post.id} className="p-4 flex items-start gap-4 hover:bg-muted/50 transition-colors cursor-pointer">
                            <Avatar>
                                <AvatarImage src={`https://api.dicebear.com/8.x/lorelei/svg?seed=${post.author}`} data-ai-hint={post.avatar} />
                                <AvatarFallback>{post.author.slice(0,2)}</AvatarFallback>
                            </Avatar>
                            <div className="flex-1">
                                <p className="font-medium">{post.title}</p>
                                <p className="text-sm text-muted-foreground">Posted by {post.author}</p>
                            </div>
                            <div className="flex items-center gap-4 text-muted-foreground text-sm">
                                <div className="flex items-center gap-1">
                                    <ThumbsUp className="h-4 w-4" />
                                    <span>{post.likes}</span>
                                </div>
                                <div className="flex items-center gap-1">
                                    <MessageSquare className="h-4 w-4" />
                                    <span>{post.comments}</span>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </CardContent>
        </Card>
    )
}
