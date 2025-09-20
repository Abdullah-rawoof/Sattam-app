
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
} from 'lucide-react';
import { advocates, communityQuestions } from '@/lib/data';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { Dialog, DialogTrigger } from '@/components/ui/dialog';
import { MockChatClient } from '@/app/find-advocate/page';

export function AdvocateDashboard() {
  const { user } = useAuth();
  
  // In a real app, this data would be fetched from an API based on the logged-in advocate.
  // For now, we'll find the "Sample Advocate" or the first advocate as a fallback.
  const advocateDetails = advocates.find(a => a.name === user?.name) || advocates.find(a => a.name === 'Sample Advocate') || advocates[0];
  const totalAnswers = communityQuestions.reduce((acc, q) => {
    return acc + q.answers.filter(a => a.author === advocateDetails.name).length;
  }, 0);
  // Mock data
  const followers = 120; 
  const recentMessages = [
    { name: 'Ravi Kumar', message: 'Can we discuss my property case?', advocate: advocates[1] },
    { name: 'Sunita Devi', message: 'Thank you for the advice on GST!', advocate: advocates[3] },
  ];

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
              <div className="text-2xl font-bold">+{followers}</div>
              <p className="text-xs text-muted-foreground">People following you</p>
            </CardContent>
          </Card>
           <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Answers Provided</CardTitle>
              <MessageSquare className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{totalAnswers}</div>
              <p className="text-xs text-muted-foreground">In Community Q&A</p>
            </CardContent>
          </Card>
        </section>
        
        <div className="grid gap-8 lg:grid-cols-3">
          {/* Unanswered Questions Section */}
          <section className="lg:col-span-2">
             <h2 className="text-2xl font-bold font-headline mb-4">Community Questions</h2>
             <Card>
                <CardHeader>
                    <CardTitle className="text-lg">Unanswered Questions</CardTitle>
                    <CardDescription>Respond to these questions to help the community and earn points.</CardDescription>
                </CardHeader>
                <CardContent className="p-4 space-y-6">
                    {communityQuestions.filter(q => !q.answers.some(a => a.isAdvocate)).slice(0, 3).map(q => (
                        <div key={q.id} className="p-4 border rounded-lg">
                           <p className="font-semibold text-sm text-muted-foreground">
                                Asked by {q.author}
                            </p>
                            <p className="my-2">{q.question}</p>
                            <Button asChild size="sm">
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
          </section>

          {/* Followers & Messages Section */}
          <section>
            <h2 className="text-2xl font-bold font-headline mb-4">Client Messages</h2>
             <Card>
                <CardHeader>
                    <CardTitle className="text-lg">Recent Messages</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                    {recentMessages.map((msg, index) => (
                        <Dialog key={index}>
                          <div className="flex items-start gap-3 p-4 border rounded-lg">
                              <HelpCircle className="h-5 w-5 text-primary mt-1"/>
                              <div className="flex-1">
                                  <p className="font-semibold">{msg.name}</p>
                                  <p className="text-sm text-muted-foreground truncate">&quot;{msg.message}&quot;</p>
                                  <DialogTrigger asChild>
                                      <Button variant="secondary" size="sm" className="mt-2">View Chat</Button>
                                  </DialogTrigger>
                              </div>
                          </div>
                          <MockChatClient advocate={msg.advocate} />
                        </Dialog>
                    ))}
                </CardContent>
             </Card>
          </section>
        </div>
      </main>
    </div>
  );
}
