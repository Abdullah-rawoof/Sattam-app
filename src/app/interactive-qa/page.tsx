'use client';

import { Header } from '@/components/layout/header';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Bot, HelpCircle, Loader2 } from 'lucide-react';
import { useState, FormEvent } from 'react';
import { interactiveQa } from '@/ai/flows/interactive-qa-flow';
import { useToast } from '@/hooks/use-toast';

export default function InteractiveQAPage() {
  const [question, setQuestion] = useState('');
  const [answer, setAnswer] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!question.trim()) return;

    setIsLoading(true);
    setAnswer('');
    
    try {
      const output = await interactiveQa({ question });
      setAnswer(output.answer);
    } catch (error) {
      console.error('AI QA Error:', error);
      toast({
        variant: 'destructive',
        title: 'An error occurred',
        description: 'Failed to get an answer from the AI. Please try again later.',
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <Header title="Interactive Q&A" />
      <main className="p-4 md:p-8 flex-1">
        <div className="max-w-4xl mx-auto grid gap-8">
          <Card>
            <CardHeader>
              <CardTitle className="font-headline flex items-center gap-2">
                <HelpCircle className="text-primary" />
                Ask a Legal Question
              </CardTitle>
              <CardDescription>
                Get simplified answers to your questions about tax and rent law.
                This is for informational purposes only.
              </CardDescription>
            </CardHeader>
            <form onSubmit={handleSubmit}>
              <CardContent>
                <div className="grid w-full gap-1.5">
                  <Label htmlFor="question">Your Question</Label>
                  <Textarea
                    placeholder="Type your question here..."
                    id="question"
                    value={question}
                    onChange={(e) => setQuestion(e.target.value)}
                    rows={5}
                  />
                  <p className="text-sm text-muted-foreground">
                    Please provide as much detail as possible for a better
                    response.
                  </p>
                </div>
              </CardContent>
              <CardContent>
                <Button type="submit" disabled={isLoading || !question.trim()}>
                  {isLoading ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Getting Answer...
                    </>
                  ) : (
                    'Get Simplified Answer'
                  )}
                </Button>
              </CardContent>
            </form>
          </Card>

          {(isLoading || answer) && (
            <Card>
              <CardHeader>
                <CardTitle className="font-headline flex items-center gap-2">
                  <Bot />
                  Simplified Answer
                </CardTitle>
              </CardHeader>
              <CardContent>
                {isLoading && (
                  <div className="flex flex-col items-center justify-center text-center space-y-4 p-8">
                    <Loader2 className="w-12 h-12 animate-spin text-primary" />
                    <p className="text-muted-foreground">
                      Analyzing your question...
                    </p>
                  </div>
                )}
                {answer && (
                  <div className="prose prose-sm max-w-none text-foreground">
                    <p>{answer}</p>
                  </div>
                )}
              </CardContent>
            </Card>
          )}
        </div>
      </main>
    </>
  );
}
