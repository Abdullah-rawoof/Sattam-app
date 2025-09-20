

'use client';

import { useState, useRef, useEffect } from 'react';
import { Header } from '@/components/layout/header';
import { Input } from '@/components/ui/input';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  CardFooter,
} from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Search, UserPlus, Send, MessageCircle, Star, ImagePlus, X, Users, UserCheck } from 'lucide-react';
import { advocates as initialAdvocates, userFollows as initialUserFollows, followAdvocate, unfollowAdvocate } from '@/lib/data';
import { useAuth } from '@/hooks/use-auth';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

type Advocate = (typeof initialAdvocates)[0];


const AdvocateProfileCard = ({ advocate, isFollowing, onFollowToggle }: { advocate: Advocate, isFollowing: boolean, onFollowToggle: (name: string) => void }) => {
  const { user } = useAuth();
  const router = useRouter();
  
  const canMessage = !user?.isAdvocate || user.name !== advocate.name;

  const handleMessageClick = () => {
    if (user?.isAdvocate) {
      router.push(`/advocate/common-chats?userId=${advocate.name}`)
    } else {
      router.push(`/client-messages?advocateId=${advocate.rank}`)
    }
  }

  return (
    <Card className="transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
      <CardHeader className="flex-row items-center gap-4">
        <Avatar className="h-16 w-16">
          <AvatarImage src={advocate.avatarUrl} alt={advocate.name} data-ai-hint="person portrait" />
          <AvatarFallback>
            {advocate.name
              .split(' ')
              .map((n) => n[0])
              .join('')}
          </AvatarFallback>
        </Avatar>
        <div>
          <Link href={`/profile?advocateId=${advocate.name}`} className="font-headline text-xl hover:underline">{advocate.name}</Link>
          <CardDescription>
            <div className="flex flex-wrap gap-1 mt-2">
              {advocate.expertise.split(', ').map((tag) => (
                <Badge key={tag} variant="secondary">
                  {tag}
                </Badge>
              ))}
            </div>
          </CardDescription>
        </div>
      </CardHeader>
      <CardFooter className="gap-2">
        {user && !user.isAdvocate && (
            <Button
              onClick={() => onFollowToggle(advocate.name)}
              variant={isFollowing ? 'outline' : 'default'}
            >
              {isFollowing ? <UserCheck className="mr-2 h-4 w-4" /> : <UserPlus className="mr-2 h-4 w-4" />}
              {isFollowing ? 'Following' : 'Follow'}
            </Button>
        )}
        {canMessage && (
             <Button variant="secondary" onClick={handleMessageClick}>
              <MessageCircle className="mr-2 h-4 w-4" />
              Message
            </Button>
        )}
      </CardFooter>
    </Card>
  );
};

export default function FindAdvocatePage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [advocates, setAdvocates] = useState(initialAdvocates);
  const [userFollows, setUserFollows] = useState(initialUserFollows);

  useEffect(() => {
    const handleStorageChange = () => {
      const storedAdvocates = localStorage.getItem('snk_advocates');
      if (storedAdvocates) setAdvocates(JSON.parse(storedAdvocates));
      
      const storedFollows = localStorage.getItem('snk_userFollows');
      if (storedFollows) setUserFollows(JSON.parse(storedFollows));
    };

    handleStorageChange();
    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, []);

  const handleFollowToggle = (advocateName: string) => {
    if (userFollows.includes(advocateName)) {
      unfollowAdvocate(advocateName);
    } else {
      followAdvocate(advocateName);
    }
  };


  const filteredAdvocates = advocates.filter(
    (advocate) =>
      advocate.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      advocate.expertise.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <>
      <Header title="Find an Advocate" />
      <main className="p-4 md:p-8 fade-in-up">
        <div className="max-w-4xl mx-auto space-y-8">
          <Card>
            <CardHeader>
              <CardTitle className="font-headline flex items-center gap-2">
                <Search className="text-primary" />
                Search for Legal Professionals
              </CardTitle>
              <CardDescription>
                Find and connect with advocates based on their name or area of
                expertise.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <Input
                  placeholder="Search by name or expertise (e.g., 'Priya Singh' or 'Tax Law')"
                  className="pl-10"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
            </CardContent>
          </Card>

          <div className="grid gap-6 md:grid-cols-2">
            {filteredAdvocates.length > 0 ? (
              filteredAdvocates.map((advocate) => (
                <AdvocateProfileCard 
                  key={advocate.rank} 
                  advocate={advocate}
                  isFollowing={userFollows.includes(advocate.name)}
                  onFollowToggle={handleFollowToggle}
                />
              ))
            ) : (
              <p className="text-muted-foreground md:col-span-2 text-center">
                No advocates found matching your search.
              </p>
            )}
          </div>
        </div>
      </main>
    </>
  );
}
