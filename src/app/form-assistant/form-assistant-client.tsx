'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { formFillingAssistant } from '@/ai/flows/form-filling-assistant';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Wand2, Loader2, Bot } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

const formSchema = z.object({
  formName: z
    .string()
    .min(2, 'Form name must be at least 2 characters.')
    .max(100, 'Form name must be less than 100 characters.'),
  userInput: z
    .string()
    .min(10, 'Your question must be at least 10 characters.')
    .max(500, 'Your question must be less than 500 characters.'),
});

type FormValues = z.infer<typeof formSchema>;

export function FormAssistantClient() {
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<string | null>(null);
  const { toast } = useToast();

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      formName: '',
      userInput: '',
    },
  });

  async function onSubmit(values: FormValues) {
    setIsLoading(true);
    setResult(null);
    try {
      const output = await formFillingAssistant(values);
      setResult(output.stepByStepGuide);
    } catch (error) {
      console.error('AI Form Assistant Error:', error);
      toast({
        variant: 'destructive',
        title: 'An error occurred',
        description:
          'Failed to get assistance from the AI. Please try again later.',
      });
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="grid gap-8 md:grid-cols-2">
      <Card className="shadow-sm">
        <CardHeader>
          <CardTitle className="font-headline flex items-center gap-2">
            <Wand2 className="text-accent" />
            AI Form Assistant
          </CardTitle>
          <CardDescription>
            Tell us which form you need help with and ask your question. Our AI
            will provide a step-by-step guide.
          </CardDescription>
        </CardHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)}>
            <CardContent className="space-y-4">
              <FormField
                control={form.control}
                name="formName"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Form Name</FormLabel>
                    <FormControl>
                      <Input
                        placeholder="e.g., Form 16, Rent Agreement"
                        {...field}
                      />
                    </FormControl>
                    <FormDescription>
                      The name of the legal form you are filling out.
                    </FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="userInput"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Your Question</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="e.g., How do I declare my HRA? What clauses are important in a rent agreement?"
                        rows={4}
                        {...field}
                      />
                    </FormControl>
                    <FormDescription>
                      Describe what you need help with.
                    </FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </CardContent>
            <CardFooter>
              <Button type="submit" disabled={isLoading}>
                {isLoading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Generating...
                  </>
                ) : (
                  <>Get Assistance</>
                )}
              </Button>
            </CardFooter>
          </form>
        </Form>
      </Card>

      <Card
        className={`shadow-sm transition-opacity duration-500 ${
          isLoading || result ? 'opacity-100' : 'opacity-50'
        }`}
      >
        <CardHeader>
          <CardTitle className="font-headline flex items-center gap-2">
            <Bot />
            AI Generated Guide
          </CardTitle>
          <CardDescription>
            The step-by-step guide will appear here.
          </CardDescription>
        </CardHeader>
        <CardContent>
          {isLoading && (
            <div className="flex flex-col items-center justify-center text-center space-y-4 p-8">
              <Loader2 className="w-12 h-12 animate-spin text-primary" />
              <p className="text-muted-foreground">
                Our AI is crafting your guide...
              </p>
            </div>
          )}
          {result && (
            <div className="prose prose-sm max-w-none text-foreground">
              {result.split('\n').map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>
          )}
          {!isLoading && !result && (
            <div className="text-center text-muted-foreground p-8">
              Your personalized guide will be displayed here once generated.
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
