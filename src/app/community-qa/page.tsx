'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Header } from '@/components/layout/header';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { communityQuestions, addCommunityQuestion, addCommunityAnswer } from '@/lib/data';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { CheckCircle, MessageSquare, Send } from 'lucide-react';
import Link from 'next/link';

type User = {
  name: string;
  isAdvocate: boolean;
};

// Mock auth state hook
const useAuth = () => {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const storedUser = localStorage.getItem('user');
      if (storedUser) {
        try {
          const parsedUser = JSON.parse(storedUser);
          setUser(parsedUser);
        } catch (e) {
          console.error('Failed to parse user from localStorage', e);
          setUser(null);
        }
      } else {
        // MOCK: Default to a logged-in advocate for demo purposes if no user found
        // In a real app, this would be null
         setUser({ name: 'Priya Singh', isAdvocate: true });
      }
    }
  }, []);

  const isLoggedIn = !!user;
  return { isLoggedIn, user };
};


export default function CommunityQAPage() {
  const [questions, setQuestions] = useState(communityQuestions);
  const [newQuestion, setNewQuestion] = useState('');
  const [replyingTo, setReplyingTo] = useState<string | null>(null);
  const [replyContent, setReplyContent] = useState('');

  const { isLoggedIn, user } = useAuth();
  const router = useRouter();


  const handleQuestionSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isLoggedIn) {
      router.push('/user/login?redirect=/community-qa');
      return;
    }
    if (!newQuestion.trim() || !user) return;
    addCommunityQuestion({ question: newQuestion, author: user.name });
    setQuestions([...communityQuestions]);
    setNewQuestion('');
  };
  
  const handleReplySubmit = (questionId: string) => {
    if(!replyContent.trim() || !user) return;
     addCommunityAnswer(questionId, {
      answer: replyContent,
      author: user.name,
      isAdvocate: user.isAdvocate,
    });
    setQuestions([...communityQuestions]);
    setReplyingTo(null);
    setReplyContent('');
  };


  const formatTimestamp = (timestamp: string) => {
    return new Date(timestamp).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  return (
    <>
      <Header title="Community Q&A" />
      <main className="p-4 md:p-8">
        <div className="max-w-4xl mx-auto grid gap-8">
          <Card>
            <CardHeader>
              <CardTitle className="font-headline flex items-center gap-2">
                <MessageSquare className="text-primary" />
                Ask the Community
              </CardTitle>
              <CardDescription>
                Post your legal question and get answers from the community and
                verified advocates.
              </CardDescription>
            </CardHeader>
            <form onSubmit={handleQuestionSubmit}>
              <CardContent>
                <div className="grid w-full gap-1.5">
                  <Label htmlFor="new-question">Your Question</Label>
                  <Textarea
                    id="new-question"
                    placeholder="Type your question here..."
                    value={newQuestion}
                    onChange={(e) => setNewQuestion(e.target.value)}
                    rows={4}
                    disabled={!isLoggedIn}
                  />
                  {!isLoggedIn && (
                     <p className="text-sm text-muted-foreground">
                       Please <Link href="/user/login?redirect=/community-qa" className="underline">log in</Link> to post a question.
                    </p>
                  )}
                </div>
              </CardContent>
              <CardFooter>
                <Button type="submit" disabled={!isLoggedIn || !newQuestion.trim()}>Post Question</Button>
              </CardFooter>
            </form>
          </Card>

          <div className="space-y-6">
            <h2 className="text-2xl font-bold font-headline">Recent Questions</h2>
            {questions.map((q) => (
              <Card key={q.id}>
                <CardHeader>
                  <div className="flex justify-between items-start">
                    <p className="text-lg font-medium">{q.question}</p>
                     <div className="text-xs text-muted-foreground text-right whitespace-nowrap">
                        <p>Asked by {q.author}</p>
                        <p>{formatTimestamp(q.timestamp)}</p>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  {q.answers.map((ans) => (
                    <div key={ans.id} className="flex items-start gap-4 p-4 bg-secondary/50 rounded-lg">
                      <Avatar className="h-9 w-9">
                         <AvatarImage src={`https://picsum.photos/seed/${ans.author.replace(' ','')}/100/100`} data-ai-hint="person" />
                        <AvatarFallback>{ans.author.charAt(0)}</AvatarFallback>
                      </Avatar>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                           <p className="font-semibold">{ans.author}</p>
                           {ans.isAdvocate && <Badge variant="secondary" className="gap-1"><CheckCircle className="h-3 w-3 text-green-600" /> Advocate</Badge>}
                        </div>
                        <p className="text-sm">{ans.answer}</p>
                        <p className="text-xs text-muted-foreground mt-2">{formatTimestamp(ans.timestamp)}</p>
                      </div>
                    </div>
                  ))}
                </CardContent>
                 <CardFooter className="flex-col items-stretch gap-4">
                  {isLoggedIn && user?.isAdvocate ? (
                    replyingTo === q.id ? (
                      <div className="w-full space-y-2">
                        <Textarea 
                          placeholder={`Replying as ${user.name}...`}
                          value={replyContent}
                          onChange={(e) => setReplyContent(e.target.value)}
                        />
                        <div className="flex justify-end gap-2">
                          <Button variant="ghost" size="sm" onClick={() => setReplyingTo(null)}>Cancel</Button>
                          <Button size="sm" onClick={() => handleReplySubmit(q.id)}>
                            <Send className="mr-2 h-4 w-4" />
                            Submit Reply
                          </Button>
                        </div>
                      </div>
                    ) : (
                      <Button onClick={() => setReplyingTo(q.id)}>Reply as Advocate</Button>
                    )
                  ) : !isLoggedIn ? (
                     <Button asChild variant="outline">
                       <Link href="/advocate/login">Login as an Advocate to reply</Link>
                    </Button>
                  ) : null}
                </CardFooter>
              </Card>
            ))}
          </div>
        </div>
      </main>
    </>
  );
}
