'use client';

import { Header } from '@/components/layout/header';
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
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import Link from 'next/link';
import { UserPlus, Loader2 } from 'lucide-react';
import { useState } from 'react';
import { useToast } from '@/hooks/use-toast';
import { advocateSignup } from '@/ai/flows/advocate-signup-flow';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';

const formSchema = z.object({
  email: z.string().email('Please enter a valid email address.'),
  password: z.string().min(8, 'Password must be at least 8 characters.'),
  barCouncilLicense: z.string().min(5, 'Please enter a valid license number.'),
});

type FormValues = z.infer<typeof formSchema>;

export default function AdvocateSignupPage() {
  const [isLoading, setIsLoading] = useState(false);
  const [signupMessage, setSignupMessage] = useState<{
    success: boolean;
    message: string;
  } | null>(null);
  const { toast } = useToast();

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      email: '',
      password: '',
      barCouncilLicense: '',
    },
  });

  async function onSubmit(values: FormValues) {
    setIsLoading(true);
    setSignupMessage(null);
    try {
      const result = await advocateSignup(values);
      setSignupMessage({
        success: result.success,
        message: result.message,
      });

      if (result.success) {
        toast({
          title: 'Signup Successful',
          description: result.message,
        });
        form.reset();
      }
    } catch (error) {
      console.error('Advocate Signup Error:', error);
      toast({
        variant: 'destructive',
        title: 'An error occurred',
        description: 'Failed to process signup. Please try again later.',
      });
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <>
      <Header title="Advocate Signup" />
      <main className="p-4 md:p-8 flex items-center justify-center">
        <Card className="w-full max-w-md">
          <CardHeader>
            <CardTitle className="font-headline flex items-center gap-2">
              <UserPlus className="text-primary" />
              Create Advocate Account
            </CardTitle>
            <CardDescription>
              Join our network of verified legal professionals.
            </CardDescription>
          </CardHeader>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)}>
              <CardContent className="space-y-4">
                {signupMessage && (
                  <Alert variant={signupMessage.success ? 'default' : 'destructive'}>
                    <AlertTitle>{signupMessage.success ? 'Success' : 'Error'}</AlertTitle>
                    <AlertDescription>{signupMessage.message}</AlertDescription>
                  </Alert>
                )}
                {!signupMessage?.success && (
                <>
                <FormField
                  control={form.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Email Address</FormLabel>
                      <FormControl>
                        <Input
                          type="email"
                          placeholder="you@advocate.com"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="password"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Password</FormLabel>
                      <FormControl>
                        <Input
                          type="password"
                          placeholder="••••••••"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="barCouncilLicense"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Bar Council License Number</FormLabel>
                      <FormControl>
                        <Input
                          placeholder="e.g., BCI/12345"
                          {...field}
                        />
                      </FormControl>
                       <FormDescription>
                        Your license will be verified to activate your account.
                      </FormDescription>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                </>
                )}
              </CardContent>
              <CardFooter className="flex-col items-stretch gap-4">
                {signupMessage?.success ? (
                   <Button asChild>
                    <Link href="/advocate/login">Proceed to Login</Link>
                  </Button>
                ) : (
                  <Button type="submit" disabled={isLoading}>
                    {isLoading ? (
                      <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        Verifying & Creating Account...
                      </>
                    ) : (
                      'Sign Up'
                    )}
                  </Button>
                )}
                <div className="text-center text-sm">
                  Already have an account?{' '}
                  <Link href="/advocate/login" className="underline">
                    Sign in
                  </Link>
                </div>
              </CardFooter>
            </form>
          </Form>
        </Card>
      </main>
    </>
  );
}
