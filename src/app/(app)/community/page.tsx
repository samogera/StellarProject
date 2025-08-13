
'use client';

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { MessageSquare, Pin, Search, ThumbsUp, PlusCircle } from "lucide-react";
import { useEffect, useState } from "react";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { db } from "@/lib/firebase";
import { addDoc, collection, getDocs, serverTimestamp, query, orderBy } from "firebase/firestore";
import { Skeleton } from "@/components/ui/skeleton";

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

interface DiscussionPost {
    id: string;
    author: string;
    avatar: string;
    title: string;
    content: string;
    category: 'general' | 'events' | 'tech' | 'random';
    likes: number;
    comments: number;
    createdAt: any;
}


export default function CommunityPage() {
    const [posts, setPosts] = useState<DiscussionPost[]>([]);
    const [loading, setLoading] = useState(true);
    const { toast } = useToast();

    const fetchPosts = async () => {
        setLoading(true);
        try {
            const q = query(collection(db, "discussions"), orderBy("createdAt", "desc"));
            const querySnapshot = await getDocs(q);
            const postsData = querySnapshot.docs.map(doc => ({
                id: doc.id,
                ...doc.data()
            } as DiscussionPost));
            setPosts(postsData);
        } catch (error) {
            console.error("Error fetching posts: ", error);
            toast({
                variant: "destructive",
                title: "Error",
                description: "Could not fetch community discussions.",
            });
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        fetchPosts();
    }, []);

    const filterPosts = (category: string) => posts.filter(p => p.category === category);
    
    const handleLike = (postId: string) => {
        setPosts(posts.map(p => p.id === postId ? {...p, likes: p.likes + 1} : p))
    }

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
                        <CreatePostDialog onPostCreated={fetchPosts} />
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
                        <DiscussionList posts={filterPosts('general')} loading={loading} onLike={handleLike} />
                    </TabsContent>
                    <TabsContent value="events">
                         <DiscussionList posts={filterPosts('events')} loading={loading} onLike={handleLike} />
                    </TabsContent>
                    <TabsContent value="tech">
                         <DiscussionList posts={filterPosts('tech')} loading={loading} onLike={handleLike} />
                    </TabsContent>
                    <TabsContent value="random">
                       <DiscussionList posts={filterPosts('random')} loading={loading} onLike={handleLike} />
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


function DiscussionList({ posts, loading, onLike }: { posts: DiscussionPost[], loading: boolean, onLike: (id: string) => void }) {
    if (loading) {
        return (
            <div className="space-y-4">
                <Skeleton className="h-32 w-full" />
                <Skeleton className="h-32 w-full" />
                <Skeleton className="h-32 w-full" />
            </div>
        )
    }

    if (posts.length === 0) {
        return (
            <Card>
                <CardContent className="h-48 flex items-center justify-center">
                    <p className="text-muted-foreground">No discussions in this category yet. Be the first!</p>
                </CardContent>
            </Card>
        )
    }

    return (
         <div className="space-y-4">
            {posts.map(post => (
                <Card key={post.id} className="hover:border-primary/50 transition-all">
                    <CardHeader>
                        <div className="flex items-start gap-4">
                            <Avatar>
                                <AvatarImage src={`https://api.dicebear.com/8.x/lorelei/svg?seed=${post.author}`} data-ai-hint={post.avatar} />
                                <AvatarFallback>{post.author.slice(0,2)}</AvatarFallback>
                            </Avatar>
                            <div>
                               <CardTitle>{post.title}</CardTitle>
                               <CardDescription>Posted by {post.author} &middot; {new Date(post.createdAt?.toDate()).toLocaleDateString()}</CardDescription>
                            </div>
                        </div>
                    </CardHeader>
                    <CardContent>
                        <p className="text-sm text-muted-foreground line-clamp-3">{post.content}</p>
                    </CardContent>
                    <CardContent className="flex items-center justify-between">
                         <div className="flex items-center gap-4 text-muted-foreground text-sm">
                            <div className="flex items-center gap-1">
                                <Button variant="ghost" size="icon" onClick={() => onLike(post.id)}>
                                    <ThumbsUp className="h-4 w-4" />
                                </Button>
                                <span>{post.likes}</span>
                            </div>
                            <div className="flex items-center gap-1">
                                <MessageSquare className="h-4 w-4" />
                                <span>{post.comments}</span>
                            </div>
                        </div>
                        <Button variant="secondary" size="sm">Read More</Button>
                    </CardContent>
                </Card>
            ))}
        </div>
    )
}

function CreatePostDialog({ onPostCreated }: { onPostCreated: () => void }) {
    const [isOpen, setOpen] = useState(false);
    const [title, setTitle] = useState('');
    const [content, setContent] = useState('');
    const [category, setCategory] = useState('general');
    const [isSubmitting, setSubmitting] = useState(false);
    const { toast } = useToast();
    const [userName, setUserName] = useState('Stellar Ambassador');
    
    useEffect(() => {
        const name = localStorage.getItem('user-name') || 'Stellar Ambassador';
        setUserName(name);
    }, []);

    const handleSubmit = async () => {
        if (!title || !content) {
            toast({
                variant: 'destructive',
                title: 'Missing Fields',
                description: 'Please provide a title and content for your post.',
            });
            return;
        }
        setSubmitting(true);
        try {
            await addDoc(collection(db, 'discussions'), {
                title,
                content,
                category,
                author: userName,
                avatar: 'user', 
                likes: 0,
                comments: 0,
                createdAt: serverTimestamp(),
            });
            toast({
                title: 'Post Created!',
                description: 'Your discussion has been successfully posted.',
            });
            onPostCreated();
            setOpen(false);
            setTitle('');
            setContent('');
            setCategory('general');
        } catch (error) {
            console.error(error);
            toast({
                variant: 'destructive',
                title: 'Error',
                description: 'Failed to create post. Please try again.',
            });
        } finally {
            setSubmitting(false);
        }
    }

    return (
        <Dialog open={isOpen} onOpenChange={setOpen}>
            <DialogTrigger asChild>
                <Button>
                    <PlusCircle className="mr-2" />
                    Create Post
                </Button>
            </DialogTrigger>
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>Create a New Discussion Post</DialogTitle>
                    <DialogDescription>
                        Share your thoughts with the community. Choose a relevant category to help others find your post.
                    </DialogDescription>
                </DialogHeader>
                <div className="space-y-4 py-4">
                    <Input 
                        placeholder="Post Title" 
                        value={title}
                        onChange={(e) => setTitle(e.target.value)} 
                    />
                    <Textarea 
                        placeholder="What's on your mind?" 
                        value={content}
                        onChange={(e) => setContent(e.target.value)}
                        rows={5}
                    />
                     <Tabs defaultValue="general" onValueChange={(value) => setCategory(value as any)}>
                        <TabsList>
                            <TabsTrigger value="general">General</TabsTrigger>
                            <TabsTrigger value="events">Events</TabsTrigger>
                            <TabsTrigger value="tech">Tech</TabsTrigger>
                            <TabsTrigger value="random">Random</TabsTrigger>
                        </TabsList>
                    </Tabs>
                </div>
                <DialogFooter>
                    <Button variant="ghost" onClick={() => setOpen(false)}>Cancel</Button>
                    <Button onClick={handleSubmit} disabled={isSubmitting}>
                        {isSubmitting ? 'Posting...' : 'Post'}
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    )
}

    