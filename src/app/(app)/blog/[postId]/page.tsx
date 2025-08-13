
'use client'

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { db } from "@/lib/firebase";
import { arrayUnion, collection, doc, getDoc, getDocs, increment, orderBy, query, serverTimestamp, updateDoc, writeBatch } from "firebase/firestore";
import { ArrowLeft, ThumbsUp, MessageSquare, Send } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

interface Comment {
    id: string;
    author: string;
    avatar: string;
    text: string;
    createdAt: any;
}
interface BlogPost {
    id: string;
    title: string;
    author: string;
    authorAvatar: string;
    createdAt: any;
    content: string;
    image: string;
    likes: number;
    comments: Comment[];
}

export default function BlogPostPage({ params }: { params: { postId: string } }) {
    const [post, setPost] = useState<BlogPost | null>(null);
    const [loading, setLoading] = useState(true);
    const [newComment, setNewComment] = useState('');
    const [isSubmittingComment, setSubmittingComment] = useState(false);
    const [userName, setUserName] = useState('Stellar Ambassador');
    const { toast } = useToast();

    const fetchPost = async () => {
        setLoading(true);
        try {
            const postRef = doc(db, "blogPosts", params.postId);
            const postSnap = await getDoc(postRef);

            if (postSnap.exists()) {
                const commentsRef = collection(postRef, "comments");
                const commentsQuery = query(commentsRef, orderBy("createdAt", "asc"));
                const commentsSnap = await getDocs(commentsQuery);
                const commentsData = commentsSnap.docs.map(doc => ({ id: doc.id, ...doc.data() } as Comment));
                
                setPost({ id: postSnap.id, ...postSnap.data(), comments: commentsData } as BlogPost);
            } else {
                toast({ variant: "destructive", title: "Not Found", description: "This blog post does not exist." });
            }
        } catch (error) {
            console.error("Error fetching post:", error);
            toast({ variant: "destructive", title: "Error", description: "Failed to fetch blog post." });
        } finally {
            setLoading(false);
        }
    };
    
    useEffect(() => {
        const name = localStorage.getItem('user-name') || 'Stellar Ambassador';
        setUserName(name);
        if (params.postId) {
            fetchPost();
        }
    }, [params.postId]);

    const handleLike = async () => {
        if (!post) return;
        const postRef = doc(db, "blogPosts", post.id);
        const newLikes = (post.likes || 0) + 1;
        setPost({ ...post, likes: newLikes });
        await updateDoc(postRef, { likes: increment(1) });
    };

    const handleCommentSubmit = async () => {
        if (!newComment.trim() || !post) return;
        setSubmittingComment(true);
        try {
            const commentsRef = collection(db, "blogPosts", post.id, "comments");
            const postRef = doc(db, "blogPosts", post.id);

            const batch = writeBatch(db);

            const newCommentRef = doc(commentsRef);
            batch.set(newCommentRef, {
                author: userName,
                avatar: userName,
                text: newComment,
                createdAt: serverTimestamp(),
            });
            
            batch.update(postRef, {
                commentCount: increment(1)
            });

            await batch.commit();

            setNewComment('');
            await fetchPost(); // Refetch post to show new comment
        } catch (error) {
            console.error("Error submitting comment:", error);
            toast({ variant: "destructive", title: "Error", description: "Failed to post comment." });
        } finally {
            setSubmittingComment(false);
        }
    };

    if (loading) return (
         <div className="space-y-6">
            <Skeleton className="h-10 w-48" />
            <Skeleton className="w-full h-96 rounded-lg" />
            <Skeleton className="h-8 w-3/4" />
            <Skeleton className="h-20 w-full" />
            <Skeleton className="h-20 w-full" />
        </div>
    )

    if (!post) return (
        <div className="text-center">
            <p className="text-muted-foreground">Post not found.</p>
            <Button asChild variant="link">
                <Link href="/blog">Back to Blog</Link>
            </Button>
        </div>
    )

    return (
        <div className="max-w-4xl mx-auto space-y-8">
            <div>
                 <Button asChild variant="ghost" className="mb-4 -ml-4">
                    <Link href="/blog">
                        <ArrowLeft className="mr-2" />
                        Back to All Posts
                    </Link>
                </Button>
                <div className="space-y-4">
                    <h1 className="text-4xl font-bold tracking-tight">{post.title}</h1>
                    <div className="flex items-center gap-4 text-muted-foreground">
                        <div className="flex items-center gap-2">
                            <Avatar className="h-8 w-8">
                                <AvatarImage src={`https://api.dicebear.com/8.x/lorelei/svg?seed=${post.authorAvatar}`} />
                                <AvatarFallback>{post.author.slice(0, 2)}</AvatarFallback>
                            </Avatar>
                            <span className="font-medium">{post.author}</span>
                        </div>
                        <span>&middot;</span>
                        <span>{new Date(post.createdAt?.toDate()).toLocaleDateString()}</span>
                    </div>
                     <div className="relative w-full h-96 rounded-lg overflow-hidden border">
                       <Image src={`https://source.unsplash.com/random/1200x800/?${post.image.split(' ').join(',')}`} fill alt={post.title} className="object-cover" data-ai-hint={post.image} />
                    </div>
                </div>
            </div>

            <article className="prose dark:prose-invert max-w-none text-foreground/90">
                 {post.content.split('\n').map((paragraph, index) => (
                    <p key={index}>{paragraph}</p>
                ))}
            </article>
            
            <div className="flex items-center gap-4">
                <Button variant="outline" onClick={handleLike}>
                    <ThumbsUp className="mr-2" /> Like ({post.likes})
                </Button>
                <div className="flex items-center gap-2 text-muted-foreground">
                    <MessageSquare />
                    <span>{post.comments.length} Comments</span>
                </div>
            </div>

            <Card>
                <CardHeader>
                    <CardTitle>Comments</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                    <div className="space-y-4">
                        {post.comments.map(comment => (
                            <div key={comment.id} className="flex items-start gap-4">
                                <Avatar>
                                    <AvatarImage src={`https://api.dicebear.com/8.x/lorelei/svg?seed=${comment.avatar}`} />
                                    <AvatarFallback>{comment.author.slice(0, 2)}</AvatarFallback>
                                </Avatar>
                                <div className="flex-1">
                                    <div className="flex items-baseline justify-between">
                                        <p className="font-semibold">{comment.author}</p>
                                        <p className="text-xs text-muted-foreground">{new Date(comment.createdAt?.toDate()).toLocaleString()}</p>
                                    </div>
                                    <p className="text-sm text-muted-foreground">{comment.text}</p>
                                </div>
                            </div>
                        ))}
                         {post.comments.length === 0 && <p className="text-muted-foreground text-sm text-center py-4">Be the first to comment!</p>}
                    </div>

                    <div className="flex items-start gap-4 pt-6 border-t">
                        <Avatar>
                            <AvatarImage src={`https://api.dicebear.com/8.x/lorelei/svg?seed=${userName}`} />
                            <AvatarFallback>{userName.slice(0, 2)}</AvatarFallback>
                        </Avatar>
                        <div className="flex-1 space-y-2">
                             <Textarea 
                                placeholder="Write a comment..." 
                                value={newComment}
                                onChange={e => setNewComment(e.target.value)}
                            />
                            <div className="flex justify-end">
                                <Button onClick={handleCommentSubmit} disabled={isSubmittingComment || !newComment.trim()}>
                                    {isSubmittingComment ? 'Posting...' : <><Send className="mr-2" /> Post Comment</>}
                                </Button>
                            </div>
                        </div>
                    </div>
                </CardContent>
            </Card>
        </div>
    )
}
