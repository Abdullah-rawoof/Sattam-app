'use client';

import { useState, useRef, useEffect } from 'react';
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
import { advocates as initialAdvocates, communityQuestions as initialCommunityQuestions } from '@/lib/data';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { Loader2, UserCircle, Edit, Check, X, Camera, Star, Users, HelpCircle } from 'lucide-react';
import Link from 'next/link';
import { Textarea } from '@/components/ui/textarea';


export default function ProfilePage() {
  const { user, isLoggedIn } = useAuth();
  const { toast } = useToast();
  const [isLoading, setIsLoading] = useState(false);
  const [isEditing, setIsEditing] = useState(false);

  const [advocates, setAdvocates] = useState(initialAdvocates);
  const [communityQuestions, setCommunityQuestions] = useState(initialCommunityQuestions);

  useEffect(() => {
    const handleStorageChange = () => {
      const storedAdvocates = localStorage.getItem('snk_advocates');
      if (storedAdvocates) setAdvocates(JSON.parse(storedAdvocates));
      const storedQuestions = localStorage.getItem('snk_communityQuestions');
       if (storedQuestions) setCommunityQuestions(JSON.parse(storedQuestions));
    };

    handleStorageChange();
    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, []);

  const advocateDetails = user?.isAdvocate
    ? advocates.find((a) => a.name === user.name)
    : null;
    
  const totalAnswers = advocateDetails ? communityQuestions.reduce((acc, q) => {
    return acc + q.answers.filter(a => a.author === advocateDetails.name).length;
  }, 0) : 0;
  
  const totalFollowers = user?.isAdvocate ? 6 : 2; // Mock data

  // Form State
  const [name, setName] = useState(user?.name || '');
  const [expertise, setExpertise] = useState(advocateDetails?.expertise || '');
  const [bio, setBio] = useState(user?.isAdvocate ? "Expert in Tax and Corporate Law with over 10 years of experience. Passionate about helping people navigate complex legal systems." : "A concerned citizen interested in understanding Indian law better.");
  const [avatar, setAvatar] = useState(advocateDetails?.avatarUrl || `https://picsum.photos/seed/${user?.name || 'user'}/400/400`);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleAvatarChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (loadEvent) => {
        setAvatar(loadEvent.target?.result as string);
      };
      reader.readAsDataURL(file);
    }
  };
  
  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 1000));
    // Here you would save the data to your backend
    toast({ title: "Profile Updated", description: "Your changes have been saved." });
    setIsLoading(false);
    setIsEditing(false);
  }

  if (!isLoggedIn || !user) {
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
              <Button asChild><Link href="/user/login?redirect=/profile">Login</Link></Button>
            </CardContent>
          </Card>
        </main>
      </>
    );
  }

  return (
    <>
      <Header title="Profile" />
      <main className="p-4 md:p-8">
        <div className="max-w-3xl mx-auto">
          <Card>
            <form onSubmit={handleSave}>
              <CardContent className="p-6">
                <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6">
                  <div className="relative group">
                    <Avatar className="h-32 w-32 border-4 border-background ring-2 ring-primary">
                      <AvatarImage src={avatar} alt={name} data-ai-hint="person" />
                      <AvatarFallback>{name.charAt(0)}</AvatarFallback>
                    </Avatar>
                    {isEditing && (
                      <button type="button" onClick={() => fileInputRef.current?.click()} className="absolute inset-0 bg-black/50 flex items-center justify-center rounded-full opacity-0 group-hover:opacity-100 transition-opacity">
                        <Camera className="text-white h-8 w-8" />
                      </button>
                    )}
                     <Input type="file" ref={fileInputRef} className="hidden" accept="image/*" onChange={handleAvatarChange} />
                  </div>
                  <div className="flex-1 text-center sm:text-left">
                    {isEditing ? (
                      <Input value={name} onChange={e => setName(e.target.value)} className="text-2xl font-bold mb-2" />
                    ) : (
                      <h1 className="text-3xl font-bold font-headline">{name}</h1>
                    )}
                    <p className="text-muted-foreground">{user.isAdvocate ? 'Advocate' : 'Community Member'}</p>
                    <div className="mt-4">
                      {isEditing ? (
                        <div className="flex items-center gap-2">
                          <Button type="submit" size="sm" disabled={isLoading}>
                            {isLoading ? <Loader2 className="animate-spin" /> : <Check />}
                            Save
                          </Button>
                          <Button type="button" size="sm" variant="ghost" onClick={() => setIsEditing(false)}><X /> Cancel</Button>
                        </div>
                      ) : (
                        <Button type="button" size="sm" variant="outline" onClick={() => setIsEditing(true)}>
                          <Edit className="mr-2" /> Edit Profile
                        </Button>
                      )}
                    </div>
                  </div>
                </div>

                <div className="mt-8 flex justify-center sm:justify-start border-t pt-4">
                   {user.isAdvocate && advocateDetails && (
                     <div className="flex gap-8 text-center">
                        <div>
                          <p className="text-2xl font-bold">{advocateDetails.points}</p>
                          <p className="text-sm text-muted-foreground">Points</p>
                        </div>
                         <div>
                          <p className="text-2xl font-bold">{totalFollowers}</p>
                          <p className="text-sm text-muted-foreground">Followers</p>
                        </div>
                         <div>
                          <p className="text-2xl font-bold">{totalAnswers}</p>
                          <p className="text-sm text-muted-foreground">Answers</p>
                        </div>
                     </div>
                   )}
                   {!user.isAdvocate && (
                      <div className="flex gap-8 text-center">
                          <div>
                            <p className="text-2xl font-bold">{totalFollowers}</p>
                            <p className="text-sm text-muted-foreground">Following</p>
                          </div>
                      </div>
                   )}
                </div>
                 <div className="mt-6 border-t pt-6">
                    <Label htmlFor="bio" className="text-base font-semibold">Bio</Label>
                    {isEditing ? (
                        <Textarea id="bio" value={bio} onChange={e => setBio(e.target.value)} className="mt-2" rows={4}/>
                    ) : (
                        <p className="mt-2 text-muted-foreground">{bio}</p>
                    )}
                 </div>

                  {user.isAdvocate && (
                    <div className="mt-6 border-t pt-6">
                        <Label htmlFor="expertise" className="text-base font-semibold">Expertise</Label>
                        {isEditing ? (
                            <Input id="expertise" value={expertise} onChange={e => setExpertise(e.target.value)} className="mt-2" placeholder="e.g., Tax Law, Corporate Law" />
                        ) : (
                           <p className="mt-2 text-muted-foreground">{expertise}</p>
                        )}
                    </div>
                  )}

              </CardContent>
            </form>
          </Card>
        </div>
      </main>
    </>
  );
}
