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
import { LogIn, Loader2 } from 'lucide-react';
import { useState } from 'react';
import { useToast } from '@/hooks/use-toast';
import { useRouter, useSearchParams } from 'next/navigation';

const formSchema = z.object({
  email: z.string().min(1, 'Username/Email is required.'),
  password: z.string().min(1, 'Password is required.'),
});

type FormValues = z.infer<typeof formSchema>;

export default function AdvocateLoginPage() {
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();
  const router = useRouter();
  const searchParams = useSearchParams();

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      email: '',
      password: '',
    },
  });

  async function onSubmit(values: FormValues) {
    setIsLoading(true);
    await new Promise((resolve) => setTimeout(resolve, 1000));

    if (values.email === 'sample' && values.password === 'sample') {
       if (typeof window !== 'undefined') {
        localStorage.setItem('user', JSON.stringify({ name: 'Sample Advocate', isAdvocate: true }));
      }
      toast({
        title: 'Login Successful',
        description: 'You are now logged in as a sample advocate.',
      });
      const redirect = searchParams.get('redirect') || '/';
      router.push(redirect);
    } else {
       toast({
        variant: 'destructive',
        title: 'Login Failed',
        description: 'Invalid credentials. Use sample/sample for demo.',
      });
    }
    
    setIsLoading(false);
  }

  return (
    <>
      <Header title="Advocate Login" />
      <main className="p-4 md:p-8 flex items-center justify-center">
        <Card className="w-full max-w-md">
          <CardHeader>
            <CardTitle className="font-headline flex items-center gap-2">
              <LogIn className="text-primary" />
              Advocate Portal
            </CardTitle>
            <CardDescription>
              Access your professional dashboard. <br/>
              (Hint: Use username <strong>sample</strong> and password <strong>sample</strong>)
            </CardDescription>
          </CardHeader>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)}>
              <CardContent className="space-y-4">
                <FormField
                  control={form.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Username or Email</FormLabel>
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
                  <Link href="/advocate/signup" className="underline">
                    Sign up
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
