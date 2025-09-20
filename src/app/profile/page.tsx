'use client';

import { useState, useRef } from 'react';
import { useAuth } from '@/hooks/use-auth';
import { Header } from '@/components/layout/header';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { advocates } from '@/lib/data';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { Loader2, UserCircle, X } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';

export default function ProfilePage() {
  const { user, isLoggedIn } = useAuth();
  const { toast } = useToast();
  const [isLoading, setIsLoading] = useState(false);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);


  // In a real app, you'd fetch this data. We'll find it from our mock data.
  const advocateDetails = user?.isAdvocate
    ? advocates.find((a) => a.name === user.name)
    : null;

  const [name, setName] = useState(user?.name || '');
  const [expertise, setExpertise] = useState(advocateDetails?.expertise || '');

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (loadEvent) => {
        setImagePreview(loadEvent.target?.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    // Mock API call
    await new Promise((resolve) => setTimeout(resolve, 1000));

    // In a real app, you'd update the user data in the database
    // and then maybe update the local auth state.
    // For now, we just show a toast.
    toast({
      title: 'Profile Updated',
      description: 'Your details have been saved.',
    });

    setIsLoading(false);
  };

  if (!isLoggedIn) {
     return (
        <>
            <Header title="Profile" />
            <main className="p-4 md:p-8 flex items-center justify-center">
                <Card>
                    <CardHeader>
                        <CardTitle>Please Log In</CardTitle>
                        <CardDescription>You need to be logged in to view your profile.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <Button asChild>
                            <Link href="/user/login">Login</Link>
                        </Button>
                    </CardContent>
                </Card>
            </main>
        </>
    )
  }

  return (
    <>
      <Header title="Edit Profile" />
      <main className="p-4 md:p-8 flex items-center justify-center">
        <Card className="w-full max-w-2xl">
          <CardHeader>
            <CardTitle className="font-headline flex items-center gap-2">
                <UserCircle className="text-primary"/>
                Manage Your Profile
            </CardTitle>
            <CardDescription>
              Update your personal information here.
            </CardDescription>
          </CardHeader>
          <form onSubmit={handleSubmit}>
            <CardContent className="space-y-6">
                <div className="flex items-center gap-4">
                    <Avatar className="h-20 w-20">
                        <AvatarImage src={imagePreview || advocateDetails?.avatarUrl} />
                        <AvatarFallback>{user?.name.charAt(0)}</AvatarFallback>
                    </Avatar>
                     <Button variant="outline" size="sm" type="button" onClick={() => fileInputRef.current?.click()}>Change Picture</Button>
                     <Input type="file" ref={fileInputRef} className="hidden" accept="image/*" onChange={handleImageChange} />
                </div>
              <div className="space-y-2">
                <Label htmlFor="name">Name</Label>
                <Input
                  id="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </div>
              {user?.isAdvocate && (
                <div className="space-y-2">
                  <Label htmlFor="expertise">Expertise</Label>
                  <Input
                    id="expertise"
                    value={expertise}
                    onChange={(e) => setExpertise(e.target.value)}
                    placeholder="e.g., Tax Law, Corporate Law"
                  />
                   <p className="text-sm text-muted-foreground">
                    Separate different areas of expertise with a comma.
                  </p>
                </div>
              )}
               <Button type="submit" disabled={isLoading}>
                {isLoading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Saving...
                  </>
                ) : (
                  'Save Changes'
                )}
              </Button>
            </CardContent>
          </form>
        </Card>
      </main>
    </>
  );
}
