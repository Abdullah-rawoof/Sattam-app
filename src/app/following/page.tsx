

'use client';

import { useState, useEffect } from 'react';
import { Header } from '@/components/layout/header';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  CardFooter,
} from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { UserCheck, MessageCircle, Users, UserX } from 'lucide-react';
import { advocates as initialAdvocates, userFollows as initialUserFollows, unfollowAdvocate } from '@/lib/data';
import { useAuth } from '@/hooks/use-auth';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

type Advocate = (typeof initialAdvocates)[0];

const FollowingPage = () => {
  const { user, isLoggedIn } = useAuth();
  const router = useRouter();
  const [followedNames, setFollowedNames] = useState(initialUserFollows);
  const [allAdvocates, setAllAdvocates] = useState(initialAdvocates);
  
  useEffect(() => {
    const handleStorageChange = () => {
      const storedFollows = localStorage.getItem('snk_userFollows');
      if (storedFollows) setFollowedNames(JSON.parse(storedFollows));
      const storedAdvocates = localStorage.getItem('snk_advocates');
      if (storedAdvocates) setAllAdvocates(JSON.parse(storedAdvocates));
    };

    handleStorageChange();
    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, []);

  if (!isLoggedIn) {
     return (
        <>
            <Header title="Following" />
            <main className="p-4 md:p-8 flex items-center justify-center">
                <Card>
                    <CardHeader>
                        <CardTitle>Please Log In</CardTitle>
                        <CardDescription>You need to be logged in to manage your followed advocates.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <Button asChild>
                            <Link href="/user/login?redirect=/following">Login</Link>
                        </Button>
                    </CardContent>
                </Card>
            </main>
        </>
    )
  }

  const followedAdvocates = allAdvocates.filter(advocate => followedNames.includes(advocate.name));
  
  const handleMessageClick = (advocate: Advocate) => {
    router.push(`/client-messages?advocateId=${advocate.rank}`)
  }
  
  const handleUnfollowClick = (advocateName: string) => {
      unfollowAdvocate(advocateName);
  }

  return (
    <>
      <Header title="Following" />
      <main className="p-4 md:p-8">
        <div className="max-w-4xl mx-auto space-y-8">
          <Card>
            <CardHeader>
              <CardTitle className="font-headline flex items-center gap-2">
                <Users className="text-primary" />
                Advocates You Follow
              </CardTitle>
              <CardDescription>
                Manage the legal professionals you follow and start conversations.
              </CardDescription>
            </CardHeader>
          </Card>

          <div className="grid gap-6 md:grid-cols-2">
            {followedAdvocates.length > 0 ? (
              followedAdvocates.map((advocate) => (
                <Card key={advocate.rank}>
                  <CardHeader className="flex-row items-center gap-4">
                    <Avatar className="h-16 w-16">
                      <AvatarImage src={advocate.avatarUrl} alt={advocate.name} data-ai-hint="person portrait" />
                      <AvatarFallback>
                        {advocate.name.split(' ').map((n) => n[0]).join('')}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <Link href={`/profile?advocateId=${advocate.name}`} className="font-headline text-xl hover:underline">{advocate.name}</Link>
                      <CardDescription>
                        <div className="flex flex-wrap gap-1 mt-2">
                          {advocate.expertise.split(', ').map((tag) => (
                            <Badge key={tag} variant="secondary">
                              {tag}
                            </Badge>
                          ))}
                        </div>
                      </CardDescription>
                    </div>
                  </CardHeader>
                  <CardFooter className="gap-2">
                    <Button
                      onClick={() => handleUnfollowClick(advocate.name)}
                      variant='outline'
                    >
                      <UserX className="mr-2 h-4 w-4" />
                      Unfollow
                    </Button>
                    <Button variant="secondary" onClick={() => handleMessageClick(advocate)}>
                      <MessageCircle className="mr-2 h-4 w-4" />
                      Message
                    </Button>
                  </CardFooter>
                </Card>
              ))
            ) : (
              <div className="text-muted-foreground md:col-span-2 text-center p-8 bg-card rounded-lg">
                <p>You are not following any advocates yet.</p>
                 <Button asChild variant="default" className="mt-4">
                  <Link href="/find-advocate">Find Advocates to Follow</Link>
                </Button>
              </div>
            )}
          </div>
        </div>
      </main>
    </>
  );
};

export default FollowingPage;
