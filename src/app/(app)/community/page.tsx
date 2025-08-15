
'use client';

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { MessageSquare, Pin, Search, ThumbsUp, PlusCircle, ArrowRight, BookOpen } from "lucide-react";
import { useEffect, useState } from "react";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { db } from "@/lib/firebase";
import { addDoc, collection, getDocs, serverTimestamp, query, orderBy, writeBatch, doc } from "firebase/firestore";
import { Skeleton } from "@/components/ui/skeleton";
import Link from 'next/link';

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

const seedDiscussions = async () => {
    const batch = writeBatch(db);
    const discussionsRef = collection(db, "discussions");
    
    const mockDiscussions = [
        {
            author: 'Leo B.',
            avatar: 'professional man',
            title: 'Thoughts on the new Soroban features?',
            content: 'The latest Soroban update is packed with powerful features. I\'m particularly excited about the improved contract lifecycle management. It makes development so much smoother. What are your favorite new additions?',
            category: 'tech',
            likes: 15,
            comments: 4,
            createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000), // 2 days ago
        },
        {
            author: 'Aria C.',
            avatar: 'woman portrait',
            title: 'Organizing a meetup in Nairobi!',
            content: 'Hey everyone! I\'m planning a Stellar meetup in Nairobi next month. We\'ll be discussing DeFi on Stellar and networking. Looking for speakers and sponsors. DM me if you\'re interested!',
            category: 'events',
            likes: 22,
            comments: 8,
            createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000), // 3 days ago
        },
        {
            author: 'Zoe F.',
            avatar: 'developer headshot',
            title: 'Best resources for learning Stellar?',
            content: 'I\'m new to the Stellar ecosystem and looking for the best tutorials, docs, and courses to get started. What do you recommend for a beginner developer?',
            category: 'general',
            likes: 8,
            comments: 5,
            createdAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000), // 1 day ago
        },
         {
            author: 'Max G.',
            avatar: 'person smiling',
            title: 'Coolest project you\'ve seen on Stellar?',
            content: 'Just curious to see what cool projects people are excited about. Share a link to a project that impressed you recently!',
            category: 'random',
            likes: 30,
            comments: 12,
            createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000), // 5 days ago
        }
    ];

    mockDiscussions.forEach(post => {
        const docRef = doc(collection(db, "discussions"));
        batch.set(docRef, { ...post, createdAt: serverTimestamp() });
    });

    await batch.commit();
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
             if (querySnapshot.empty) {
                await seedDiscussions();
                const updatedSnapshot = await getDocs(q);
                const postsData = updatedSnapshot.docs.map(doc => ({
                    id: doc.id,
                    ...doc.data()
                } as DiscussionPost));
                setPosts(postsData);
            } else {
                const postsData = querySnapshot.docs.map(doc => ({
                    id: doc.id,
                    ...doc.data()
                } as DiscussionPost));
                setPosts(postsData);
            }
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
             <Card>
                <CardHeader className="flex flex-row items-center gap-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary">
                        <BookOpen className="h-6 w-6" />
                    </div>
                    <div>
                        <CardTitle>Community Blog</CardTitle>
                        <CardDescription>Read in-depth articles and weekly updates from ambassadors.</CardDescription>
                    </div>
                </CardHeader>
                <CardFooter>
                    <Button asChild>
                        <Link href="/blog">
                           View Blog <ArrowRight className="ml-2" />
                        </Link>
                    </Button>
                </CardFooter>
            </Card>

            <div>
                <h2 className="text-2xl font-bold tracking-tight mb-4">Announcements</h2>
                <div className="space-y-4">
                    {announcements.map(ann => (
                        <Card key={ann.title} className="transition-all hover:shadow-md">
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
                    <div className="flex flex-col sm:flex-row flex-wrap gap-2 w-full sm:w-auto">
                         <div className="relative w-full sm:w-auto flex-grow sm:flex-grow-0">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                            <Input placeholder="Search discussions..." className="pl-9" />
                        </div>
                        <CreatePostDialog onPostCreated={fetchPosts} />
                    </div>
                 </div>
                 <Tabs defaultValue="general" className="w-full">
                    <TabsList className="w-full grid grid-cols-2 sm:grid-cols-4">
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
            <div className="space-y-4 mt-4">
                <Skeleton className="h-32 w-full" />
                <Skeleton className="h-32 w-full" />
                <Skeleton className="h-32 w-full" />
            </div>
        )
    }

    if (posts.length === 0) {
        return (
            <Card className="mt-4">
                <CardContent className="h-48 flex items-center justify-center">
                    <p className="text-muted-foreground">No discussions in this category yet. Be the first!</p>
                </CardContent>
            </Card>
        )
    }

    return (
         <div className="space-y-4 mt-4">
            {posts.map(post => (
                <Card key={post.id} className="hover:border-primary/50 transition-all hover:shadow-md">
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
                avatar: userName, // Use name for seed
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
                <Button className="w-full sm:w-auto">
                    <PlusCircle className="mr-2 h-4 w-4" />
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
