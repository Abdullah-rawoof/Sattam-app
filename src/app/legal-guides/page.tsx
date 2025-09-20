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
import { Bot, Loader2, BookOpen } from 'lucide-react';
import { useState, FormEvent } from 'react';
import { legalGuide } from '@/ai/flows/legal-guide-flow';
import { useToast } from '@/hooks/use-toast';

export default function LegalGuidesPage() {
  const [situation, setSituation] = useState('');
  const [guide, setGuide] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!situation.trim()) return;

    setIsLoading(true);
    setGuide('');

    try {
      const output = await legalGuide({ situation });
      setGuide(output.guide);
    } catch (error) {
      console.error('AI Legal Guide Error:', error);
      toast({
        variant: 'destructive',
        title: 'An error occurred',
        description:
          'Failed to generate the guide from the AI. Please try again later.',
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <Header title="Legal Guides" />
      <main className="p-4 md:p-8 flex-1">
        <div className="max-w-4xl mx-auto grid gap-8">
          <Card>
            <CardHeader>
              <CardTitle className="font-headline flex items-center gap-2">
                <BookOpen className="text-primary" />
                Generate a Legal Guide
              </CardTitle>
              <CardDescription>
                Describe a common legal situation, and we'll generate a
                step-by-step guide for you.
              </CardDescription>
            </CardHeader>
            <form onSubmit={handleSubmit}>
              <CardContent>
                <div className="grid w-full gap-1.5">
                  <Label htmlFor="situation">Legal Situation</Label>
                  <Textarea
                    placeholder="e.g., 'Renting a property for the first time', 'How to handle a rent dispute', 'Filing my first income tax return'"
                    id="situation"
                    value={situation}
                    onChange={(e) => setSituation(e.target.value)}
                    rows={4}
                  />
                  <p className="text-sm text-muted-foreground">
                    Be as specific as you can for a more tailored guide.
                  </p>
                </div>
              </CardContent>
              <CardContent>
                <Button
                  type="submit"
                  disabled={isLoading || !situation.trim()}
                >
                  {isLoading ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Generating Guide...
                    </>
                  ) : (
                    'Generate Guide'
                  )}
                </Button>
              </CardContent>
            </form>
          </Card>

          {(isLoading || guide) && (
            <Card>
              <CardHeader>
                <CardTitle className="font-headline flex items-center gap-2">
                  <Bot />
                  AI-Generated Guide
                </CardTitle>
              </CardHeader>
              <CardContent>
                {isLoading && (
                  <div className="flex flex-col items-center justify-center text-center space-y-4 p-8">
                    <Loader2 className="w-12 h-12 animate-spin text-primary" />
                    <p className="text-muted-foreground">
                      Our AI is building your step-by-step guide...
                    </p>
                  </div>
                )}
                {guide && (
                  <div className="prose prose-sm max-w-none text-foreground whitespace-pre-line">
                    <p>{guide}</p>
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
