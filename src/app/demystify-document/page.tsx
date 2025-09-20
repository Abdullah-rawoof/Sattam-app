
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
import { Bot, Loader2, Upload, X, FileScan } from 'lucide-react';
import { useState, FormEvent, useRef } from 'react';
import { demystifyDocument } from '@/ai/flows/demystify-document-flow';
import { useToast } from '@/hooks/use-toast';
import { Input } from '@/components/ui/input';
import Image from 'next/image';

export default function DemystifyDocumentPage() {
  const [userRequest, setUserRequest] = useState('');
  const [explanation, setExplanation] = useState('');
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
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!imageDataUri || !userRequest.trim()) {
      toast({
        variant: 'destructive',
        title: 'Missing Information',
        description:
          'Please upload an image of the document and enter your question.',
      });
      return;
    }

    setIsLoading(true);
    setExplanation('');

    try {
      const output = await demystifyDocument({
        photoDataUri: imageDataUri,
        userRequest,
      });
      setExplanation(output.explanation);
    } catch (error) {
      console.error('Demystify Document Error:', error);
      toast({
        variant: 'destructive',
        title: 'An error occurred',
        description:
          'Failed to get an explanation from the AI. Please try again.',
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <Header title="Demystify Document" />
      <main className="p-4 md:p-8 flex-1">
        <div className="max-w-4xl mx-auto grid gap-8">
          <Card>
            <CardHeader>
              <CardTitle className="font-headline flex items-center gap-2">
                <FileScan className="text-primary" />
                Demystify a Legal Document
              </CardTitle>
              <CardDescription>
                Upload an image of a legal document and ask our AI to explain it in simple terms.
              </CardDescription>
            </CardHeader>
            <form onSubmit={handleSubmit}>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="image-upload">1. Upload Document Image</Label>
                   {imagePreview ? (
                    <div className="relative mt-2 w-full h-64 border-dashed border-2 rounded-md flex items-center justify-center">
                      <Image
                        src={imagePreview}
                        alt="Selected preview"
                        layout="fill"
                        objectFit="contain"
                        className="rounded-md"
                      />
                      <Button
                        type="button"
                        variant="destructive"
                        size="icon"
                        className="absolute top-2 right-2 h-7 w-7"
                        onClick={removeImage}
                      >
                        <X className="h-4 w-4" />
                      </Button>
                    </div>
                  ) : (
                     <div className="mt-2 flex justify-center rounded-lg border border-dashed border-border px-6 py-10">
                        <div className="text-center">
                            <Upload className="mx-auto h-12 w-12 text-muted-foreground"/>
                            <Label htmlFor="image-upload" className="relative cursor-pointer rounded-md bg-background font-semibold text-primary focus-within:outline-none focus-within:ring-2 focus-within:ring-ring focus-within:ring-offset-2 hover:text-primary/80">
                                <span>Upload a file</span>
                                <Input id="image-upload" type="file" className="sr-only" accept="image/*" onChange={handleImageChange} ref={fileInputRef} />
                            </Label>
                             <p className="pl-1 text-xs text-muted-foreground">PNG, JPG, GIF up to 10MB</p>
                        </div>
                    </div>
                  )}
                </div>

                <div className="grid w-full gap-1.5">
                  <Label htmlFor="request">2. Ask Your Question</Label>
                  <Textarea
                    placeholder="e.g., 'What does clause 5 mean for me?' or 'Summarize this document.'"
                    id="request"
                    value={userRequest}
                    onChange={(e) => setUserRequest(e.target.value)}
                    rows={3}
                  />
                  <p className="text-sm text-muted-foreground">
                    Be specific for the best results.
                  </p>
                </div>
              </CardContent>
              <CardContent>
                <Button
                  type="submit"
                  disabled={isLoading || !imageDataUri || !userRequest.trim()}
                >
                  {isLoading ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Analyzing...
                    </>
                  ) : (
                    'Demystify Document'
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
                  AI Generated Explanation
                </CardTitle>
              </CardHeader>
              <CardContent>
                {isLoading && (
                  <div className="flex flex-col items-center justify-center text-center space-y-4 p-8">
                    <Loader2 className="w-12 h-12 animate-spin text-primary" />
                    <p className="text-muted-foreground">
                      Our AI is analyzing your document...
                    </p>
                  </div>
                )}
                {explanation && (
                  <div
                    className="prose prose-sm max-w-none text-foreground whitespace-pre-wrap"
                  >
                    {explanation}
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
