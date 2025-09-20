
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
} from 'lucide-react';
import { advocates, communityQuestions } from '@/lib/data';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { useRouter } from 'next/navigation';


export function AdvocateDashboard() {
  const { user } = useAuth();
  const router = useRouter();
  
  const advocateDetails = advocates.find(a => a.name === user?.name) || advocates.find(a => a.name === 'Sample Advocate') || advocates[0];
  const totalAnswers = communityQuestions.reduce((acc, q) => {
    return acc + q.answers.filter(a => a.author === advocateDetails.name).length;
  }, 0);
  
  const answeredQuestions = communityQuestions.filter(q => q.answers.some(a => a.author === advocateDetails.name));

  const followers = [
    { name: 'Ravi Kumar', avatar: 'https://picsum.photos/seed/follower1/100/100', advocate: advocates[1] },
    { name: 'Sunita Devi', avatar: 'https://picsum.photos/seed/follower2/100/100', advocate: advocates[3] },
    { name: 'Amit Patel', avatar: 'https://picsum.photos/seed/follower3/100/100', advocate: advocates[0] },
    { name: 'Priya Sharma', avatar: 'https://picsum.photos/seed/follower4/100/100', advocate: advocates[2] },
  ]
  
  const handleClientClick = (advocate: any) => {
    router.push(`/client-messages?advocateId=${advocate.rank}`);
  };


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
            <div className="grid gap-6 md:grid-cols-2">
              <Card>
                <CardHeader>
                    <CardTitle className="text-lg">Unanswered Questions</CardTitle>
                    <CardDescription>Respond to earn points.</CardDescription>
                </CardHeader>
                <CardContent className="p-4 space-y-4 max-h-96 overflow-y-auto">
                    {communityQuestions.filter(q => !q.answers.some(a => a.isAdvocate)).slice(0, 5).map(q => (
                        <div key={q.id} className="p-3 border rounded-lg">
                          <p className="font-semibold text-sm text-muted-foreground">Asked by {q.author}</p>
                            <p className="my-1 text-sm">{q.question}</p>
                            <Button asChild size="sm" variant="secondary">
                                <Link href="/community-qa">View and Answer</Link>
                            </Button>
                        </div>
                    ))}
                    {communityQuestions.filter(q => !q.answers.some(a => a.isAdvocate)).length === 0 && (
                        <div className="text-center text-muted-foreground p-8">
                            <p>No unanswered questions right now. Great job!</p>
                        </div>
                    )}
                </CardContent>
              </Card>
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg flex items-center gap-2"><History /> Your Answer History</CardTitle>
                  <CardDescription>Review your recent contributions.</CardDescription>
                </CardHeader>
                  <CardContent className="p-4 space-y-4 max-h-96 overflow-y-auto">
                    {answeredQuestions.slice(0, 5).map(q => (
                        <div key={q.id} className="p-3 border rounded-lg">
                            <p className="font-semibold text-sm">{q.question}</p>
                            <p className="my-2 text-sm text-muted-foreground border-l-2 pl-2">
                              Your answer: {q.answers.find(a => a.author === advocateDetails.name)?.answer}
                            </p>
                        </div>
                    ))}
                      {answeredQuestions.length === 0 && (
                        <div className="text-center text-muted-foreground p-8">
                            <p>You haven't answered any questions yet.</p>
                        </div>
                    )}
                </CardContent>
              </Card>
            </div>
          </section>
          
          {/* Client Management Section */}
          <section className="space-y-8">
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
                          Click a client to view their messages and activity.
                      </CardDescription>
                  </CardHeader>
                    <CardContent className="space-y-3 max-h-96 overflow-y-auto">
                      {followers.map(follower => (
                          <button key={follower.name} onClick={() => handleClientClick(follower.advocate)} className="w-full text-left p-2 rounded-md hover:bg-secondary">
                            <div className="flex items-center gap-3">
                                <Avatar className="h-9 w-9">
                                    <AvatarImage src={follower.avatar} alt={follower.name} data-ai-hint="person"/>
                                    <AvatarFallback>{follower.name.charAt(0)}</AvatarFallback>
                                </Avatar>
                                <p className="font-medium text-sm">{follower.name}</p>
                            </div>
                          </button>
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
