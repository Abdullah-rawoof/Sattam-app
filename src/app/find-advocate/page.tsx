'use client';

import { useState } from 'react';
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
import { Search, UserPlus, Send, MessageCircle } from 'lucide-react';
import { advocates } from '@/lib/data';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Textarea } from '@/components/ui/textarea';

type Advocate = (typeof advocates)[0];

const MockChatClient = ({ advocate }: { advocate: Advocate }) => {
  const [messages, setMessages] = useState([
    {
      sender: 'Advocate',
      text: `Hello! You've connected with ${advocate.name}. How can I assist you today? Please note, this is a mock chat for demonstration.`,
    },
  ]);
  const [input, setInput] = useState('');

  const handleSend = () => {
    if (!input.trim()) return;
    setMessages([...messages, { sender: 'You', text: input }]);
    // Mock reply
    setTimeout(() => {
        setMessages(prev => [...prev, { sender: 'Advocate', text: 'Thank you for your message. I will get back to you shortly.'}]);
    }, 1500)
    setInput('');
  };

  return (
    <DialogContent className="sm:max-w-[425px]">
      <DialogHeader>
        <DialogTitle className="flex items-center gap-2">
            <MessageCircle />
            Chat with {advocate.name}
        </DialogTitle>
        <DialogDescription>
          This is a mock chat. Messages are not saved.
        </DialogDescription>
      </DialogHeader>
      <div className="space-y-4">
        <div className="h-64 overflow-y-auto p-4 border rounded-md bg-secondary/50 space-y-4">
          {messages.map((msg, index) => (
            <div
              key={index}
              className={`flex ${
                msg.sender === 'You' ? 'justify-end' : 'justify-start'
              }`}
            >
              <div
                className={`rounded-lg px-4 py-2 max-w-[80%] ${
                  msg.sender === 'You'
                    ? 'bg-primary text-primary-foreground'
                    : 'bg-background'
                }`}
              >
                {msg.text}
              </div>
            </div>
          ))}
        </div>
        <div className="flex gap-2">
          <Textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Type your message..."
            className="flex-1"
            rows={1}
          />
          <Button onClick={handleSend}>
            <Send className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </DialogContent>
  );
};


const AdvocateProfileCard = ({ advocate }: { advocate: Advocate }) => {
  const [isFollowing, setIsFollowing] = useState(false);

  return (
    <Card>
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
          <CardTitle className="font-headline text-xl">{advocate.name}</CardTitle>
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
        <Button
          onClick={() => setIsFollowing(!isFollowing)}
          variant={isFollowing ? 'outline' : 'default'}
        >
          <UserPlus className="mr-2 h-4 w-4" />
          {isFollowing ? 'Following' : 'Follow'}
        </Button>
        <Dialog>
          <DialogTrigger asChild>
            <Button variant="secondary">
              <MessageCircle className="mr-2 h-4 w-4" />
              Message
            </Button>
          </DialogTrigger>
          <MockChatClient advocate={advocate} />
        </Dialog>
      </CardFooter>
    </Card>
  );
};

export default function FindAdvocatePage() {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredAdvocates = advocates.filter(
    (advocate) =>
      advocate.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      advocate.expertise.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <>
      <Header title="Find an Advocate" />
      <main className="p-4 md:p-8">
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
                <AdvocateProfileCard key={advocate.rank} advocate={advocate} />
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
