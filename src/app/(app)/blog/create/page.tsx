
'use client'

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { db } from "@/lib/firebase";
import { addDoc, collection, serverTimestamp } from "firebase/firestore";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

export default function CreateBlogPostPage() {
    const [title, setTitle] = useState('');
    const [content, setContent] = useState('');
    const [imageKeywords, setImageKeywords] = useState('');
    const [isSubmitting, setSubmitting] = useState(false);
    const [userName, setUserName] = useState('Stellar Ambassador');
    const { toast } = useToast();
    const router = useRouter();

    useEffect(() => {
        const name = localStorage.getItem('user-name') || 'Stellar Ambassador';
        setUserName(name);
    }, []);


    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!title || !content || !imageKeywords) {
            toast({ variant: "destructive", title: "Missing fields", description: "Please fill out all fields." });
            return;
        }

        setSubmitting(true);
        try {
            await addDoc(collection(db, "blogPosts"), {
                title,
                content,
                image: imageKeywords,
                author: userName,
                authorAvatar: userName, // use name as seed for avatar
                likes: 0,
                commentCount: 0,
                createdAt: serverTimestamp(),
            });

            toast({ title: "Success!", description: "Your blog post has been published." });
            router.push('/blog');

        } catch (error) {
            console.error("Error creating post:", error);
            toast({ variant: "destructive", title: "Error", description: "Failed to create post." });
        } finally {
            setSubmitting(false);
        }
    };


    return (
        <div className="max-w-4xl mx-auto space-y-6">
            <div>
                <Button asChild variant="ghost" className="mb-4 -ml-4">
                    <Link href="/blog">
                        <ArrowLeft className="mr-2" />
                        Cancel
                    </Link>
                </Button>
                <h1 className="text-3xl font-bold tracking-tight">Create a New Blog Post</h1>
                <p className="text-muted-foreground">Share your knowledge and insights with the entire community.</p>
            </div>
            
            <form onSubmit={handleSubmit}>
                <Card>
                    <CardContent className="pt-6 space-y-4">
                        <div className="space-y-2">
                            <label className="text-sm font-medium">Post Title</label>
                            <Input 
                                placeholder="e.g., A Deep Dive into Stellar's Consensus Protocol" 
                                value={title}
                                onChange={(e) => setTitle(e.target.value)}
                                required
                            />
                        </div>
                         <div className="space-y-2">
                            <label className="text-sm font-medium">Cover Image Keywords</label>
                             <Input 
                                placeholder="e.g., blockchain, network" 
                                value={imageKeywords}
                                onChange={(e) => setImageKeywords(e.target.value)}
                                required
                            />
                            <p className="text-xs text-muted-foreground">Enter 1-2 keywords for Unsplash to find a cover image.</p>
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-medium">Content</label>
                            <Textarea 
                                placeholder="Write your article here. You can use multiple paragraphs."
                                value={content}
                                onChange={(e) => setContent(e.target.value)}
                                required
                                rows={15}
                            />
                        </div>
                        <div className="flex justify-end">
                            <Button type="submit" disabled={isSubmitting}>
                                {isSubmitting ? 'Publishing...' : 'Publish Post'}
                            </Button>
                        </div>
                    </CardContent>
                </Card>
            </form>
        </div>
    )
}
