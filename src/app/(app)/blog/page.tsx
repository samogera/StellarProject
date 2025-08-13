
'use client'

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { useToast } from "@/hooks/use-toast";
import { db } from "@/lib/firebase";
import { collection, getDocs, orderBy, query, writeBatch, serverTimestamp, doc } from "firebase/firestore";
import { PlusCircle, ThumbsUp, MessageSquare } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

interface BlogPost {
    id: string;
    title: string;
    author: string;
    authorAvatar: string;
    createdAt: any;
    content: string;
    image: string;
    likes: number;
    commentCount: number;
}

const seedBlogPosts = async () => {
    const batch = writeBatch(db);
    const mockPosts = [
        {
            title: "Why Stellar is the Future of Cross-Border Payments",
            author: "Grace M.",
            authorAvatar: "Grace M.",
            content: "Stellar's unique design focusing on speed, low cost, and scalability makes it an ideal platform for remittances and cross-border transactions. In this post, we'll explore the Stellar Consensus Protocol (SCP) and how it enables near-instant settlement times, a critical feature for financial inclusion.\nWe will also look at real-world examples of companies leveraging Stellar to disrupt traditional banking systems, providing vital services to underserved populations across the globe.",
            image: "global network connection",
            likes: 42,
            commentCount: 8,
            createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000),
        },
        {
            title: "Getting Started with Soroban: A Beginner's Tutorial",
            author: "Leo B.",
            authorAvatar: "Leo B.",
            content: "Soroban brings Turing-complete smart contracts to the Stellar network, opening up a new universe of possibilities for developers. This tutorial will guide you through setting up your development environment, writing your first 'Hello, World!' contract in Rust, and deploying it to the testnet.\nBy the end of this guide, you'll have a foundational understanding of Soroban's architecture, including how it manages state and interacts with the classic Stellar protocol. No prior Rust experience is necessary, but familiarity with basic programming concepts is recommended.",
            image: "programming code screen",
            likes: 78,
            commentCount: 15,
            createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
        }
    ];

    mockPosts.forEach(post => {
        const postRef = doc(collection(db, "blogPosts"));
        batch.set(postRef, { ...post, createdAt: serverTimestamp() });
    });

    await batch.commit();
}


export default function BlogPage() {
    const [posts, setPosts] = useState<BlogPost[]>([]);
    const [loading, setLoading] = useState(true);
    const { toast } = useToast();

    const fetchPosts = async () => {
        setLoading(true);
        try {
            const q = query(collection(db, "blogPosts"), orderBy("createdAt", "desc"));
            const querySnapshot = await getDocs(q);
             if (querySnapshot.empty) {
                await seedBlogPosts();
                const updatedSnapshot = await getDocs(q);
                const postsData = updatedSnapshot.docs.map(doc => ({
                    id: doc.id,
                    ...doc.data()
                } as BlogPost));
                setPosts(postsData);
            } else {
                const postsData = querySnapshot.docs.map(doc => ({
                    id: doc.id,
                    ...doc.data()
                } as BlogPost));
                setPosts(postsData);
            }
        } catch (error) {
            console.error("Error fetching posts:", error);
            toast({ variant: "destructive", title: "Error", description: "Failed to fetch blog posts." });
        } finally {
            setLoading(false);
        }
    };
    
    useEffect(() => {
        fetchPosts();
    }, []);

    return (
        <div className="space-y-8">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                 <div className="space-y-2">
                    <h1 className="text-3xl font-bold tracking-tight">Community Blog</h1>
                    <p className="text-muted-foreground">In-depth articles and insights from the Stellar ambassador community.</p>
                </div>
                 <Button asChild>
                    <Link href="/blog/create">
                        <PlusCircle className="mr-2" />
                        Write a Post
                    </Link>
                </Button>
            </div>

            {loading ? (
                <div className="grid gap-8 lg:grid-cols-2">
                    <Skeleton className="h-96 w-full" />
                    <Skeleton className="h-96 w-full" />
                </div>
            ) : posts.length > 0 ? (
                <div className="grid gap-8 lg:grid-cols-2">
                    {posts.map(post => (
                        <Card key={post.id} className="flex flex-col group">
                             <Link href={`/blog/${post.id}`} className="block">
                                <div className="relative h-56 w-full overflow-hidden rounded-t-lg">
                                    <Image src={`https://source.unsplash.com/random/800x600/?${post.image.split(' ').join(',')}`} fill alt={post.title} className="object-cover transition-transform duration-300 group-hover:scale-105" data-ai-hint={post.image} />
                                    <div className="absolute inset-0 bg-black/20" />
                                </div>
                             </Link>
                             <CardHeader>
                                <CardTitle className="leading-tight">
                                    <Link href={`/blog/${post.id}`} className="hover:underline">
                                        {post.title}
                                    </Link>
                                </CardTitle>
                                <CardDescription>
                                    By {post.author} on {new Date(post.createdAt?.toDate()).toLocaleDateString()}
                                </CardDescription>
                             </CardHeader>
                             <CardContent className="flex-grow">
                                <p className="text-sm text-muted-foreground line-clamp-3">
                                    {post.content}
                                </p>
                             </CardContent>
                             <CardFooter className="flex items-center justify-between">
                                <div className="flex gap-4 text-muted-foreground text-sm">
                                    <div className="flex items-center gap-1.5">
                                        <ThumbsUp className="h-4 w-4" />
                                        <span>{post.likes}</span>
                                    </div>
                                    <div className="flex items-center gap-1.5">
                                        <MessageSquare className="h-4 w-4" />
                                        <span>{post.commentCount}</span>
                                    </div>
                                </div>
                                <Button asChild variant="secondary" size="sm">
                                     <Link href={`/blog/${post.id}`}>Read More</Link>
                                </Button>
                             </CardFooter>
                        </Card>
                    ))}
                </div>
            ) : (
                 <Card className="text-center h-64 flex items-center justify-center">
                    <CardContent>
                        <p className="text-muted-foreground">No blog posts yet. Be the first to write one!</p>
                    </CardContent>
                </Card>
            )}
        </div>
    )
}
