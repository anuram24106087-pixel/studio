import { CommunityFeed } from '@/components/community-feed';
import { AuthStatus } from '@/components/auth-status';
import { Button } from '@/components/ui/button';
import { Calendar } from 'lucide-react';
import Link from 'next/link';

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center p-4 sm:p-8 md:p-12 bg-muted/40">
      <div className="z-10 w-full max-w-5xl items-center justify-between text-center mb-6">
        <div className="flex justify-between items-center">
          <Button asChild variant="outline">
            <Link href="/calendar">
              <Calendar className="mr-2 h-4 w-4" />
              Calendar
            </Link>
          </Button>
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-primary">CampusConnect</h1>
          <AuthStatus />
        </div>
        <p className="mt-4 text-lg text-muted-foreground">
          Share your knowledge and learn from the community.
        </p>
      </div>
      <div className="w-full max-w-4xl">
        <CommunityFeed />
      </div>
    </main>
  );
}
