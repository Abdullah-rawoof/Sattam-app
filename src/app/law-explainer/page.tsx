'use client';

import { Header } from '@/components/layout/header';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Bot, Loader2, Scale } from 'lucide-react';
import { useState, FormEvent } from 'react';
import { lawExplainer } from '@/ai/flows/law-explainer-flow';
import { useToast } from '@/hooks/use-toast';

export default function LawExplainerPage() {
  const [topic, setTopic] = useState('');
  const [explanation, setExplanation] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!topic.trim()) return;

    setIsLoading(true);
    setExplanation('');

    try {
      const output = await lawExplainer({ topic });
      setExplanation(output.explanation);
    } catch (error) {
      console.error('AI Law Explainer Error:', error);
      toast({
        variant: 'destructive',
        title: 'An error occurred',
        description:
          'Failed to get an explanation from the AI. Please try again later.',
      });
    } finally {
      setIsLoading(false);
    }
  };
  return (
    <>
      <Header title="Law Explainer" />
      <main className="p-4 md:p-8 flex-1">
        <div className="max-w-4xl mx-auto grid gap-8">
          <Card>
            <CardHeader>
              <CardTitle className="font-headline flex items-center gap-2">
                <Scale className="text-primary" />
                Explain a Legal Topic
              </CardTitle>
              <CardDescription>
                Get simplified explanations for complex legal topics in India.
              </CardDescription>
            </CardHeader>
            <form onSubmit={handleSubmit}>
              <CardContent>
                <div className="grid w-full gap-1.5">
                  <Label htmlFor="topic">Legal Topic</Label>
                  <Textarea
                    placeholder="e.g., 'Income Tax Slabs', 'GST', 'Eviction Laws'"
                    id="topic"
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                    rows={3}
                  />
                  <p className="text-sm text-muted-foreground">
                    Enter a legal topic you want to understand.
                  </p>
                </div>
              </CardContent>
              <CardContent>
                <Button type="submit" disabled={isLoading || !topic.trim()}>
                  {isLoading ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Explaining...
                    </>
                  ) : (
                    'Explain Topic'
                  )}
                </Button>
              </CardContent>
            </form>
          </Card>

          {(isLoading || explanation) && (
            <Card>
              <CardHeader>
                <CardTitle className="font-headline flex items-center gap-2">
                  <Bot />
                  Simplified Explanation
                </CardTitle>
              </CardHeader>
              <CardContent>
                {isLoading && (
                  <div className="flex flex-col items-center justify-center text-center space-y-4 p-8">
                    <Loader2 className="w-12 h-12 animate-spin text-primary" />
                    <p className="text-muted-foreground">
                      Our AI is preparing your explanation...
                    </p>
                  </div>
                )}
                {explanation && (
                  <div className="prose prose-sm max-w-none text-foreground">
                    <p>{explanation}</p>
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
