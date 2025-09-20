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
import { Bot, Loader2, Scale, Upload, X } from 'lucide-react';
import { useState, FormEvent, useRef } from 'react';
import { aiAssistant } from '@/ai/flows/ai-assistant-flow';
import { useToast } from '@/hooks/use-toast';
import { Input } from '@/components/ui/input';
import Image from 'next/image';


export default function AiAssistantPage() {
  const [request, setRequest] =useState('');
  const [response, setResponse] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [imageDataUri, setImageDataUri] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { toast } = useToast();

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
    if(fileInputRef.current) {
        fileInputRef.current.value = '';
    }
  };


  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!request.trim()) return;

    setIsLoading(true);
    setResponse('');

    try {
      const output = await aiAssistant({ request, photoDataUri: imageDataUri || undefined });
      setResponse(output.response);
    } catch (error) {
      console.error('AI Assistant Error:', error);
      toast({
        variant: 'destructive',
        title: 'An error occurred',
        description: 'Failed to get a response from the AI. Please try again.',
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <Header title="AI Assistant" />
      <main className="p-4 md:p-8 flex-1">
        <div className="max-w-4xl mx-auto grid gap-8">
          <Card>
            <CardHeader>
              <CardTitle className="font-headline flex items-center gap-2">
                <Scale className="text-primary" />
                Ask the AI Assistant
              </CardTitle>
              <CardDescription>
                Get simplified explanations for legal topics, request a step-by-step guide, or ask a specific question about Indian law. You can also upload an image for more context.
              </CardDescription>
            </CardHeader>
            <form onSubmit={handleSubmit}>
              <CardContent className="space-y-4">
                 <div className="grid w-full gap-1.5">
                  <Label htmlFor="request">Your Request</Label>
                  <Textarea
                    placeholder="e.g., 'Explain GST', 'Guide me on renting a property', or 'What is the penalty for...' "
                    id="request"
                    value={request}
                    onChange={(e) => setRequest(e.target.value)}
                    rows={4}
                  />
                  <p className="text-sm text-muted-foreground">
                    Enter a topic to explain, a situation for a guide, or a question to answer.
                  </p>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="image-upload">Upload Image (Optional)</Label>
                  <Input id="image-upload" type="file" accept="image/*" onChange={handleImageChange} ref={fileInputRef} />
                   {imagePreview && (
                    <div className="relative mt-2 w-48 h-48">
                      <Image
                        src={imagePreview}
                        alt="Selected preview"
                        layout="fill"
                        objectFit="cover"
                        className="rounded-md"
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
              <CardContent>
                <Button type="submit" disabled={isLoading || !request.trim()}>
                  {isLoading ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Generating...
                    </>
                  ) : (
                    'Get AI Response'
                  )}
                </Button>
              </CardContent>
            </form>
          </Card>

          {(isLoading || response) && (
            <Card>
              <CardHeader>
                <CardTitle className="font-headline flex items-center gap-2">
                  <Bot />
                  AI Generated Response
                </CardTitle>
              </CardHeader>
              <CardContent>
                {isLoading && (
                  <div className="flex flex-col items-center justify-center text-center space-y-4 p-8">
                    <Loader2 className="w-12 h-12 animate-spin text-primary" />
                    <p className="text-muted-foreground">
                      Our AI is preparing your response...
                    </p>
                  </div>
                )}
                {response && (
                  <div className="prose prose-sm max-w-none text-foreground whitespace-pre-wrap">
                    {response}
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
