'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Heart, MessageCircle, Share2, PlusCircle } from 'lucide-react';
import { initialPosts, Post as PostType } from '@/lib/community-data';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';

export function CommunityFeed() {
  const [posts] = useState<PostType[]>(initialPosts);

  return (
    <div className="space-y-6">
       <Card className="shadow-lg">
        <CardHeader>
          <div className="flex items-center gap-4">
            <Avatar>
              <AvatarImage src="https://github.com/shadcn.png" alt="You" />
              <AvatarFallback>U</AvatarFallback>
            </Avatar>
            <div className="flex-1">
              <input 
                placeholder="What's on your mind? Share your knowledge..."
                className="w-full bg-muted/50 rounded-full px-4 py-2 border border-transparent focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
              />
            </div>
            <Button>
              <PlusCircle className="mr-2 h-4 w-4" />
              Create Post
            </Button>
          </div>
        </CardHeader>
      </Card>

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
            <Button variant="ghost" className="text-muted-foreground">
              <Heart className="mr-2 h-4 w-4" />
              {post.likes} Likes
            </Button>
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
