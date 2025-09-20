
'use client';

import { useState, useRef, useEffect } from 'react';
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
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  communityQuestions as initialCommunityQuestions,
  addCommunityQuestion,
  addCommunityAnswer,
  givePointToAdvocate,
} from '@/lib/data';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { CheckCircle, MessageSquare, Send, X, Star } from 'lucide-react';
import Link from 'next/link';
import { useAuth } from '@/hooks/use-auth';
import Image from 'next/image';
import { useToast } from '@/hooks/use-toast';
import { Slider } from '@/components/ui/slider';


export default function CommunityQAPage() {
  const [questions, setQuestions] = useState(initialCommunityQuestions);
  const [isClient, setIsClient] = useState(false);
  const [newQuestion, setNewQuestion] = useState('');
  const [replyingTo, setReplyingTo] = useState<string | null>(null);
  const [replyContent, setReplyContent] = useState('');
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [imageDataUri, setImageDataUri] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [rating, setRating] = useState(50);
  const [awardingTo, setAwardingTo] = useState<string | null>(null);


  const { isLoggedIn, user } = useAuth();
  const router = useRouter();
  const { toast } = useToast();
  
  useEffect(() => {
    setIsClient(true);
  }, []);


  useEffect(() => {
    const handleStorageChange = () => {
      const storedQuestions = localStorage.getItem('snk_communityQuestions');
      if (storedQuestions) {
        setQuestions(JSON.parse(storedQuestions));
      }
    };
    
    handleStorageChange();

    window.addEventListener('storage', handleStorageChange);
    return () => {
      window.removeEventListener('storage', handleStorageChange);
    };
  }, []);


  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (loadEvent) => {
        const dataUri = loadEvent.target?.result as string;
        setImageDataUri(dataUri);
        setImagePreview(URL.createObjectURL(file));
      };
      reader.readAsDataURL(file);
    }
  };

  const removeImage = () => {
    setImagePreview(null);
    setImageDataUri(null);
    if (fileInputRef.current) {
        fileInputRef.current.value = '';
    }
  };

  const handleQuestionSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isLoggedIn) {
      router.push('/user/login?redirect=/community-qa');
      return;
    }
    if (!newQuestion.trim() || !user) return;
    addCommunityQuestion({ 
        question: newQuestion, 
        author: user.name, 
        imageUrl: imagePreview 
    });
    setNewQuestion('');
    removeImage();
  };
  
  const handleReplySubmit = (questionId: string) => {
    if(!replyContent.trim() || !user) return;
     const result = addCommunityAnswer(questionId, {
      answer: replyContent,
      author: user.name,
      isAdvocate: user.isAdvocate,
    });
    setReplyingTo(null);
    setReplyContent('');

    if (result) {
        toast({
            title: 'Reply Posted!',
            description: `A notification has been sent to the question author.`,
        });
    }
  };

  const handleAwardPoint = (questionId: string, answerId: string, advocateName: string) => {
    givePointToAdvocate(advocateName, rating, questionId, answerId);
    toast({
      title: 'Points Awarded!',
      description: `You awarded ${rating} points to ${advocateName}. They have been notified.`,
    });
    setAwardingTo(null);
  };


  const formatTimestamp = (timestamp: string) => {
    return new Date(timestamp).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  if (!isClient) {
    return null; // or a loading spinner
  }

  return (
    <>
      <Header title="Community Q&A" />
      <main className="p-4 md:p-8">
        <div className="max-w-4xl mx-auto grid gap-8">
          {isLoggedIn && !user?.isAdvocate && (
            <Card>
              <CardHeader>
                <CardTitle className="font-headline flex items-center gap-2">
                  <MessageSquare className="text-primary" />
                  Ask the Community
                </CardTitle>
                <CardDescription>
                  Post your legal question and get answers from the community and
                  verified advocates. You can also upload an image.
                </CardDescription>
              </CardHeader>
              <form onSubmit={handleQuestionSubmit}>
                <CardContent className="space-y-4">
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
                  <div className="space-y-2">
                    <Label htmlFor="image-upload">Upload Image (Optional)</Label>
                      <div className="flex items-center gap-2">
                          <Input id="image-upload" type="file" accept="image/*" onChange={handleImageChange} ref={fileInputRef} disabled={!isLoggedIn} className="max-w-xs"/>
                      </div>
                    {imagePreview && (
                      <div className="relative mt-2 w-48 h-48">
                        <Image
                          src={imagePreview}
                          alt="Selected preview"
                          fill
                          className="rounded-md object-cover"
                        />
                        <Button
                          type="button"
                          variant="destructive"
                          size="icon"
                          className="absolute top-1 right-1 h-6 w-6"
                          onClick={removeImage}
                        >
                          <X className="h-4 w-4" />
                        </Button>
                      </div>
                    )}
                  </div>
                </CardContent>
                <CardFooter>
                  <Button type="submit" disabled={!isLoggedIn || !newQuestion.trim()}>Post Question</Button>
                </CardFooter>
              </form>
            </Card>
          )}

          {!isLoggedIn && (
            <Card className="text-center p-8">
              <CardTitle className="font-headline">Join the Conversation</CardTitle>
              <CardDescription className="my-4">You need to be logged in to ask questions.</CardDescription>
              <Button asChild>
                <Link href="/user/login?redirect=/community-qa">Login to Post</Link>
              </Button>
            </Card>
          )}

          <div className="space-y-6">
            <h2 className="text-2xl font-bold font-headline">Recent Questions</h2>
            {questions.map((q) => (
              <Card key={q.id}>
                <CardHeader>
                  <div className="flex justify-between items-start gap-4">
                    <div className="flex-grow">
                        <p className="text-lg font-medium">{q.question}</p>
                        {q.imageUrl && (
                            <div className="mt-4">
                                <a href={q.imageUrl} target="_blank" rel="noopener noreferrer">
                                    <Image src={q.imageUrl} alt="User uploaded image for question" width={300} height={200} className="rounded-md object-cover"/>
                                </a>
                            </div>
                        )}
                    </div>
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
                        <div className="flex items-center gap-2 mb-1 justify-between">
                           <div className="flex items-center gap-2">
                             <Link href={`/profile?advocateId=${ans.author}`} className="font-semibold hover:underline">{ans.author}</Link>
                             {ans.isAdvocate && <Badge variant="secondary" className="gap-1"><CheckCircle className="h-3 w-3 text-green-600" /> Advocate</Badge>}
                           </div>
                           {isLoggedIn && user?.name === q.author && ans.isAdvocate && !ans.pointsAwarded && (
                            <Button size="sm" variant="outline" onClick={() => setAwardingTo(ans.id)}>
                              <Star className="mr-2 h-4 w-4 text-accent" /> Rate Answer
                            </Button>
                           )}
                           {ans.pointsAwarded && (
                              <div className="text-sm text-muted-foreground flex items-center gap-1">
                                <Star className="h-4 w-4 text-accent" />
                                <span>{ans.pointsAwarded} points awarded</span>
                              </div>
                           )}
                        </div>
                        <p className="text-sm">{ans.answer}</p>
                        {awardingTo === ans.id && (
                          <div className="mt-4 p-4 bg-background rounded-md border space-y-3">
                            <Label>Rate this answer (1-100)</Label>
                             <div className="flex items-center gap-4">
                              <Slider
                                defaultValue={[50]}
                                max={100}
                                min={1}
                                step={1}
                                onValueChange={(value) => setRating(value[0])}
                                className="w-full"
                              />
                              <span className="font-bold text-lg w-12 text-center">{rating}</span>
                             </div>
                            <div className="flex gap-2">
                              <Button size="sm" onClick={() => handleAwardPoint(q.id, ans.id, ans.author)}>Confirm</Button>
                              <Button size="sm" variant="ghost" onClick={() => setAwardingTo(null)}>Cancel</Button>
                            </div>
                          </div>
                        )}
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
                          <Button variant="ghost" size="sm" onClick={() => setReplyingTo(null)}>Cancel</Button>                          <Button size="sm" onClick={() => handleReplySubmit(q.id)}>
                            <Send className="mr-2 h-4 w-4" />
                            Submit Reply
                          </Button>
                        </div>
                      </div>
                    ) : (
                      <Button onClick={() => setReplyingTo(q.id)}>Reply as Advocate</Button>
                    )
                  ) : null }
                   {isLoggedIn && !user?.isAdvocate && q.answers.filter(a => a.isAdvocate).length > 0 && (
                     <p className="text-sm text-muted-foreground text-center">Verified advocates have already replied to this question.</p>
                  )}
                  {!isLoggedIn && (
                     <Button asChild variant="outline">
                       <Link href="/advocate/login?redirect=/community-qa">Login as an Advocate to reply</Link>
                    </Button>
                  )}
                </CardFooter>
              </Card>
            ))}
          </div>
        </div>
      </main>
    </>
  );
}
