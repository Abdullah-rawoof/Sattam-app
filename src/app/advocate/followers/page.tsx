
'use client';

import { useState, useEffect } from 'react';
import { Header } from '@/components/layout/header';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { MessageCircle, UserX, Users } from 'lucide-react';
import { advocates, unfollowAdvocate } from '@/lib/data';
import { useAuth } from '@/hooks/use-auth';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useToast } from '@/hooks/use-toast';

const mockFollowers = [
    { name: 'Ravi Kumar', avatar: 'https://picsum.photos/seed/follower1/100/100' },
    { name: 'Sunita Devi', avatar: 'https://picsum.photos/seed/follower2/100/100' },
    { name: 'Amit Patel', avatar: 'https://picsum.photos/seed/follower3/100/100' },
    { name: 'Priya Sharma', avatar: 'https://picsum.photos/seed/follower4/100/100' },
    { name: 'Sanjay Verma', avatar: 'https://picsum.photos/seed/follower5/100/100' },
    { name: 'Meera Iyer', avatar: 'https://picsum.photos/seed/follower6/100/100' },
];


const AdvocateFollowersPage = () => {
  const { user, isLoggedIn } = useAuth();
  const router = useRouter();
  const { toast } = useToast();
  const [followers, setFollowers] = useState(mockFollowers);
  
  useEffect(() => {
    const handleStorageChange = () => {
      // In a real app, you would fetch the follower list from your backend
      // and update the state. For this demo, we'll just log it.
      console.log('Storage changed, would re-fetch followers now.');
    };

    window.addEventListener('storage', handleStorageChange);

    return () => {
      window.removeEventListener('storage', handleStorageChange);
    };
  }, []);

  if (!isLoggedIn || !user?.isAdvocate) {
     return (
        <>
            <Header title="My Followers" />
            <main className="p-4 md:p-8 flex items-center justify-center">
                <Card>
                    <CardHeader>
                        <CardTitle>Access Denied</CardTitle>
                        <CardDescription>You must be an advocate to view this page.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <Button asChild>
                            <Link href="/advocate/login?redirect=/advocate/followers">Login</Link>
                        </Button>
                    </CardContent>
                </Card>
            </main>
        </>
    )
  }

  const handleRemoveFollower = (followerName: string) => {
    setFollowers(followers.filter(f => f.name !== followerName));
    toast({
        title: 'Follower Removed',
        description: `${followerName} has been removed from your followers list.`,
    });
  }

  const handleMessageFollower = (followerName: string) => {
    // Navigate to the common chats, which is the entry point for new conversations
     router.push(`/advocate/common-chats?userId=${followerName}`);
  }


  return (
    <>
      <Header title="My Followers" />
      <main className="p-4 md:p-8">
        <div className="max-w-4xl mx-auto space-y-8">
          <Card>
            <CardHeader>
              <CardTitle className="font-headline flex items-center gap-2">
                <Users className="text-primary" />
                Manage Your Followers
              </CardTitle>
              <CardDescription>
                View, message, or remove users who are following you.
              </CardDescription>
            </CardHeader>
          </Card>

          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {followers.map((follower) => (
              <Card key={follower.name}>
                <CardContent className="p-4 flex flex-col items-center justify-center text-center">
                  <Avatar className="h-20 w-20 mb-4">
                    <AvatarImage src={follower.avatar} alt={follower.name} data-ai-hint="person" />
                    <AvatarFallback>{follower.name.charAt(0)}</AvatarFallback>
                  </Avatar>
                  <p className="font-semibold">{follower.name}</p>
                </CardContent>
                <CardContent className="flex justify-center gap-2 p-4 pt-0">
                  <Button variant="outline" size="sm" onClick={() => handleMessageFollower(follower.name)}>
                    <MessageCircle className="mr-2 h-4 w-4"/> Message
                  </Button>
                   <Button variant="destructive" size="sm" onClick={() => handleRemoveFollower(follower.name)}>
                    <UserX className="mr-2 h-4 w-4"/> Remove
                  </Button>
                </CardContent>
              </Card>
            ))}
             {followers.length === 0 && (
                <p className="text-muted-foreground md:col-span-3 text-center">You currently have no followers.</p>
            )}
          </div>
        </div>
      </main>
    </>
  );
};

export default AdvocateFollowersPage;
