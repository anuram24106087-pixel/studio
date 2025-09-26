'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Heart, MessageCircle, Share2, PlusCircle, ThumbsUp, ThumbsDown } from 'lucide-react';
import { initialPosts, Post as PostType } from '@/lib/community-data';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter, DialogClose } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { useForm, SubmitHandler } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Form, FormField, FormItem, FormLabel, FormControl, FormMessage } from '@/components/ui/form';
import { useAuth } from '@/hooks/use-auth';

const createPostSchema = z.object({
  title: z.string().min(1, { message: 'Title is required' }),
  content: z.string().min(1, { message: 'Content is required' }),
  tags: z.string().optional(),
});

type CreatePostFormValues = z.infer<typeof createPostSchema>;

type Reaction = 'like' | 'dislike' | null;

export function CommunityFeed() {
  const [posts, setPosts] = useState<PostType[]>(initialPosts);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const { user } = useAuth();
  const [reactions, setReactions] = useState<Record<number, Reaction>>({});

  const form = useForm<CreatePostFormValues>({
    resolver: zodResolver(createPostSchema),
    defaultValues: {
      title: '',
      content: '',
      tags: '',
    },
  });

  const onSubmit: SubmitHandler<CreatePostFormValues> = (data) => {
    const newPost: PostType = {
      id: posts.length + 1,
      author: {
        name: user?.name || 'You',
        avatarUrl: user?.avatarUrl || 'https://github.com/shadcn.png',
      },
      timeAgo: 'Just now',
      title: data.title,
      content: data.content,
      tags: data.tags ? data.tags.split(',').map(tag => tag.trim()) : [],
      likes: 0,
      dislikes: 0,
      comments: 0,
    };
    setPosts([newPost, ...posts]);
    form.reset();
    setIsDialogOpen(false);
  };

  const handleReaction = (postId: number, reaction: 'like' | 'dislike') => {
    if (!user) {
      // Or show a toast message
      alert('Please log in to react to posts.');
      return;
    }

    setPosts(posts.map(p => {
      if (p.id === postId) {
        const currentReaction = reactions[postId];
        let newLikes = p.likes;
        let newDislikes = p.dislikes;

        if (currentReaction === reaction) { // Undoing the reaction
          if (reaction === 'like') newLikes--;
          else newDislikes--;
          setReactions(prev => ({ ...prev, [postId]: null }));
        } else {
          if (currentReaction === 'like') newLikes--;
          if (currentReaction === 'dislike') newDislikes--;

          if (reaction === 'like') newLikes++;
          else newDislikes++;
          setReactions(prev => ({ ...prev, [postId]: reaction }));
        }
        return { ...p, likes: newLikes, dislikes: newDislikes };
      }
      return p;
    }));
  };

  return (
    <div className="space-y-6">
      {user && (
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Card className="shadow-lg cursor-pointer hover:bg-muted/50 transition-colors">
              <CardHeader>
                <div className="flex items-center gap-4">
                  <Avatar>
                    <AvatarImage src={user.avatarUrl} alt={user.name} />
                    <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
                  </Avatar>
                  <div className="flex-1 text-muted-foreground">
                    What's on your mind? Share your knowledge...
                  </div>
                  <Button>
                    <PlusCircle className="mr-2 h-4 w-4" />
                    Create Post
                  </Button>
                </div>
              </CardHeader>
            </Card>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[625px]">
            <DialogHeader>
              <DialogTitle>Create a new post</DialogTitle>
            </DialogHeader>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                <FormField
                  control={form.control}
                  name="title"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Title</FormLabel>
                      <FormControl>
                        <Input placeholder="e.g. Tips for mastering React Hooks" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="content"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Content</FormLabel>
                      <FormControl>
                        <Textarea
                          placeholder="Share your thoughts with the community..."
                          className="resize-none"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="tags"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Tags (comma-separated)</FormLabel>
                      <FormControl>
                        <Input placeholder="e.g. React, JavaScript, WebDev" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <DialogFooter>
                  <DialogClose asChild>
                    <Button type="button" variant="secondary">
                      Cancel
                    </Button>
                  </DialogClose>
                  <Button type="submit">Post</Button>
                </DialogFooter>
              </form>
            </Form>
          </DialogContent>
        </Dialog>
      )}

      {posts.map((post) => (
        <Card key={post.id} className="w-full shadow-lg">
          <CardHeader>
            <div className="flex items-start gap-4">
              <Avatar>
                <AvatarImage src={post.author.avatarUrl} alt={post.author.name} />
                <AvatarFallback>{post.author.name.charAt(0)}</AvatarFallback>
              </Avatar>
              <div className="flex-1">
                <CardTitle className="text-xl">{post.title}</CardTitle>
                <CardDescription>
                  By {post.author.name} &middot; <span className="text-xs text-muted-foreground">{post.timeAgo}</span>
                </CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground mb-4">
              {post.content}
            </p>
            <div className="flex flex-wrap gap-2">
              {post.tags.map((tag) => (
                <Badge key={tag} variant="secondary">{tag}</Badge>
              ))}
            </div>
          </CardContent>
          <Separator className="my-0" />
          <CardFooter className="p-4 flex justify-between">
            <div className="flex gap-2">
                <Button variant="ghost" size="sm" onClick={() => handleReaction(post.id, 'like')} className={`text-muted-foreground ${reactions[post.id] === 'like' ? 'text-primary' : ''}`}>
                    <ThumbsUp className={`mr-2 h-4 w-4 ${reactions[post.id] === 'like' ? 'fill-current' : ''}`} />
                    {post.likes}
                </Button>
                <Button variant="ghost" size="sm" onClick={() => handleReaction(post.id, 'dislike')} className={`text-muted-foreground ${reactions[post.id] === 'dislike' ? 'text-destructive' : ''}`}>
                    <ThumbsDown className={`mr-2 h-4 w-4 ${reactions[post.id] === 'dislike' ? 'fill-current' : ''}`} />
                    {post.dislikes}
                </Button>
            </div>
            <Button variant="ghost" className="text-muted-foreground">
              <MessageCircle className="mr-2 h-4 w-4" />
              {post.comments} Comments
            </Button>
            <Button variant="ghost" className="text-muted-foreground">
              <Share2 className="mr-2 h-4 w-4" />
              Share
            </Button>
          </CardFooter>
        </Card>
      ))}
    </div>
  );
}
