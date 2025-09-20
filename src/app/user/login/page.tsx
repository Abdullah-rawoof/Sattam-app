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
import { LogIn, Loader2, User } from 'lucide-react';
import { useState } from 'react';
import { useToast } from '@/hooks/use-toast';
import { useRouter, useSearchParams } from 'next/navigation';

const formSchema = z.object({
  username: z.string().min(1, 'Username is required.'),
  password: z.string().min(1, 'Password is required.'),
});

type FormValues = z.infer<typeof formSchema>;

export default function UserLoginPage() {
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();
  const router = useRouter();
  const searchParams = useSearchParams();

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      username: '',
      password: '',
    },
  });

  async function onSubmit(values: FormValues) {
    setIsLoading(true);
    await new Promise((resolve) => setTimeout(resolve, 1000));

    if (values.username === 'sample' && values.password === 'sample') {
      // In a real app, you'd set a session cookie or token.
      // For this demo, we'll use localStorage.
      if (typeof window !== 'undefined') {
        localStorage.setItem('user', JSON.stringify({ name: 'Sample User', isAdvocate: false }));
      }
      toast({
        title: 'Login Successful',
        description: 'You are now logged in as Sample User.',
      });
      const redirect = searchParams.get('redirect') || '/';
      router.push(redirect);
    } else {
      toast({
        variant: 'destructive',
        title: 'Login Failed',
        description: 'Invalid username or password. Use sample/sample.',
      });
    }

    setIsLoading(false);
  }

  return (
    <>
      <Header title="User Login" />
      <main className="p-4 md:p-8 flex items-center justify-center">
        <Card className="w-full max-w-md">
          <CardHeader>
            <CardTitle className="font-headline flex items-center gap-2">
              <User className="text-primary" />
              User Portal
            </CardTitle>
            <CardDescription>
              Login to post questions in the community forum. <br/>
              (Hint: Use username <strong>sample</strong> and password <strong>sample</strong>)
            </CardDescription>
          </CardHeader>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)}>
              <CardContent className="space-y-4">
                <FormField
                  control={form.control}
                  name="username"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Username</FormLabel>
                      <FormControl>
                        <Input
                          placeholder="sample"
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
              </CardContent>
              <CardFooter className="flex-col items-stretch gap-4">
                <Button type="submit" disabled={isLoading}>
                  {isLoading ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Signing In...
                    </>
                  ) : (
                    'Sign In'
                  )}
                </Button>
                 <div className="text-center text-sm">
                  Don't have an account?{' '}
                  <Link href="/user/signup" className="underline">
                    Sign Up
                  </Link>
                </div>
                 <div className="text-center text-sm mt-2">
                  Are you an advocate?{' '}
                  <Link href="/advocate/login" className="underline">
                    Login here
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
