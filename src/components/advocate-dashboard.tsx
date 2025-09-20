
'use client';

import { useAuth } from '@/hooks/use-auth';
import { Header } from '@/components/layout/header';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Trophy,
  Star,
  Users,
  MessageSquare,
  HelpCircle,
  History,
  UserX,
} from 'lucide-react';
import { advocates as initialAdvocates, communityQuestions as initialCommunityQuestions } from '@/lib/data';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { useToast } from '@/hooks/use-toast';


export function AdvocateDashboard() {
  const { user } = useAuth();
  const router = useRouter();
  const { toast } = useToast();
  const [advocates, setAdvocates] = useState(initialAdvocates);
  const [communityQuestions, setCommunityQuestions] = useState(initialCommunityQuestions);

  useEffect(() => {
    const handleStorageChange = () => {
      const storedAdvocates = localStorage.getItem('snk_advocates');
      if (storedAdvocates) {
        setAdvocates(JSON.parse(storedAdvocates));
      }
      const storedQuestions = localStorage.getItem('snk_communityQuestions');
       if (storedQuestions) {
        setCommunityQuestions(JSON.parse(storedQuestions));
      }
    };

    handleStorageChange();
    window.addEventListener('storage', handleStorageChange);
    return () => {
      window.removeEventListener('storage', handleStorageChange);
    };
  }, []);
  
  const advocateDetails = advocates.find(a => a.name === user?.name) || advocates.find(a => a.name === 'Sample Advocate') || advocates[0];
  const totalAnswers = communityQuestions.reduce((acc, q) => {
    return acc + q.answers.filter(a => a.author === advocateDetails.name).length;
  }, 0);
  
  const answeredQuestions = communityQuestions.filter(q => q.answers.some(a => a.author === advocateDetails.name));

  const followers = [
    { name: 'Ravi Kumar', avatar: 'https://picsum.photos/seed/follower1/100/100', advocate: initialAdvocates[1] },
    { name: 'Sunita Devi', avatar: 'https://picsum.photos/seed/follower2/100/100', advocate: initialAdvocates[3] },
    { name: 'Amit Patel', avatar: 'https://picsum.photos/seed/follower3/100/100', advocate: initialAdvocates[0] },
    { name: 'Priya Sharma', avatar: 'https://picsum.photos/seed/follower4/100/100', advocate: initialAdvocates[2] },
  ]
  
  const handleClientClick = (advocate: any) => {
    router.push(`/client-messages?advocateId=${advocate.rank}`);
  };

  const handleRemoveFollower = (followerName: string) => {
    toast({
        title: 'Follower Removed (Mock)',
        description: `${followerName} has been removed from your client list.`
    })
    // In a real app, this would trigger a state update
  }


  return (
    <div className="flex flex-col min-h-screen">
      <Header title="Advocate Dashboard" />
      <main className="flex-1 p-4 md:p-8">
        <h1 className="text-3xl font-bold font-headline mb-6">
          Welcome, {advocateDetails.name}
        </h1>
        
        {/* Stats Section */}
        <section className="grid gap-6 md:grid-cols-2 lg:grid-cols-4 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Leaderboard Rank</CardTitle>
              <Trophy className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">#{advocateDetails.rank}</div>
              <p className="text-xs text-muted-foreground">Your current position</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Points</CardTitle>
              <Star className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{advocateDetails.points}</div>
              <p className="text-xs text-muted-foreground">Earned from helpful answers</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Followers</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">+{followers.length}</div>
              <p className="text-xs text-muted-foreground">People following you</p>
            </CardContent>
          </Card>
           <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Answers Provided</CardTitle>
              <HelpCircle className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{totalAnswers}</div>
              <p className="text-xs text-muted-foreground">In Community Q&A</p>
            </CardContent>
          </Card>
        </section>
        
        <div className="grid grid-cols-1 gap-8">
          
          {/* Community Engagement Section */}
          <section>
            <h2 className="text-2xl font-bold font-headline mb-4">Community Engagement</h2>
            <div className="grid gap-6 md:grid-cols-1">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg flex items-center gap-2"><History /> Your Answer History</CardTitle>
                  <CardDescription>Review your recent contributions and points awarded by users.</CardDescription>
                </CardHeader>
                  <CardContent className="p-4 space-y-4 max-h-96 overflow-y-auto">
                    {answeredQuestions.map(q => {
                      const yourAnswer = q.answers.find(a => a.author === advocateDetails.name);
                      return (
                        <div key={q.id} className="p-3 border rounded-lg">
                            <p className="font-semibold text-sm">{q.question}</p>
                            <p className="my-2 text-sm text-muted-foreground border-l-2 pl-2">
                              Your answer: {yourAnswer?.answer}
                            </p>
                             <div className="text-xs text-muted-foreground mt-2 flex items-center gap-1">
                              <Star className="h-3 w-3 text-accent" />
                              <span>
                                {yourAnswer?.pointsAwarded ? `Points Awarded: ${yourAnswer.pointsAwarded}` : 'No rating provided'}
                              </span>
                            </div>
                        </div>
                      );
                    })}
                      {answeredQuestions.length === 0 && (
                        <div className="text-center text-muted-foreground p-8">
                            <p>You haven't answered any questions yet.</p>
                             <Button asChild variant="outline" className="mt-4">
                                <Link href="/community-qa">Answer Questions</Link>
                            </Button>
                        </div>
                    )}
                </CardContent>
              </Card>
            </div>
          </section>
          
          {/* Client Management Section */}
           <section>
              <h2 className="text-2xl font-bold font-headline mb-4">Client Management</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                      <CardTitle className="text-lg">Client Messages</CardTitle>
                      <CardDescription>
                          Manage and respond to client inquiries.
                      </CardDescription>
                  </CardHeader>
                  <CardContent>
                      <Button asChild className="w-full">
                          <Link href="/client-messages">
                              <MessageSquare className="mr-2 h-4 w-4" />
                              Open Messages
                          </Link>
                      </Button>
                  </CardContent>
                </Card>
                <Card>
                    <CardHeader>
                      <CardTitle className="text-lg">My Clients</CardTitle>
                      <CardDescription>
                          View your list of clients and manage them.
                      </CardDescription>
                  </CardHeader>
                    <CardContent className="space-y-1 max-h-96 overflow-y-auto">
                      {followers.map(follower => (
                          <div key={follower.name} className="flex items-center justify-between p-2 rounded-md hover:bg-secondary">
                            <button onClick={() => handleClientClick(follower.advocate)} className="w-full text-left">
                                <div className="flex items-center gap-3">
                                    <Avatar className="h-9 w-9">
                                        <AvatarImage src={follower.avatar} alt={follower.name} data-ai-hint="person"/>
                                        <AvatarFallback>{follower.name.charAt(0)}</AvatarFallback>
                                    </Avatar>
                                    <p className="font-medium text-sm">{follower.name}</p>
                                </div>
                            </button>
                            <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => handleRemoveFollower(follower.name)}>
                                <UserX className="h-4 w-4 text-destructive" />
                                <span className="sr-only">Remove Follower</span>
                            </Button>
                          </div>
                      ))}
                    </CardContent>
                </Card>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}
