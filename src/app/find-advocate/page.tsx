'use client';

import { useState, useRef } from 'react';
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
import { Search, UserPlus, Send, MessageCircle, Star, ImagePlus, X, Users } from 'lucide-react';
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
import { useAuth } from '@/hooks/use-auth';
import Image from 'next/image';
import { useToast } from '@/hooks/use-toast';

type Advocate = (typeof advocates)[0];

const MockChatClient = ({ advocate }: { advocate: Advocate }) => {
  const [messages, setMessages] = useState([
    {
      sender: 'Advocate',
      text: `Hello! You've connected with ${advocate.name}. How can I assist you today? Please note, this is a mock chat for demonstration.`,
      image: null,
    },
  ]);
  const [input, setInput] = useState('');
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { user } = useAuth();
  const { toast } = useToast();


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

  const removeImage = () => {
    setImagePreview(null);
    if(fileInputRef.current) {
        fileInputRef.current.value = '';
    }
  };

  const handleSend = () => {
    if (!input.trim() && !imagePreview) return;
    
    const isAdvocateSpeaking = user?.isAdvocate && user.name === advocate.name;
    const senderName = isAdvocateSpeaking ? advocate.name : 'You';

    setMessages([...messages, { sender: senderName, text: input, image: imagePreview }]);
    setInput('');
    removeImage();

    // Mock reply logic
    if (senderName === 'You') {
        // Mock reply from advocate
        setTimeout(() => {
            setMessages(prev => [...prev, { sender: 'Advocate', text: 'Thank you for your message. I am reviewing it now and will get back to you shortly.', image: null }]);
        }, 1500)
    } else if (isAdvocateSpeaking) {
        // Mock reply from user
        setTimeout(() => {
            setMessages(prev => [...prev, { sender: 'You', text: 'Thank you for your quick reply!', image: null }]);
        }, 1500)
    }
  };
  
  const handleAddToGroup = () => {
    toast({
      title: 'Action Mocked',
      description: `This user has been added to a client group for easier management.`,
    });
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
        <div className="h-96 overflow-y-auto p-4 border rounded-md bg-secondary/50 space-y-4">
          {messages.map((msg, index) => (
            <div
              key={index}
              className={`flex flex-col ${
                msg.sender === 'You' ? 'items-end' : 'items-start'
              }`}
            >
              <div
                className={`rounded-lg px-4 py-2 max-w-[80%] ${
                  msg.sender === 'You'
                    ? 'bg-primary text-primary-foreground'
                    : 'bg-background'
                }`}
              >
                {msg.text && <p>{msg.text}</p>}
                {msg.image && (
                    <div className="mt-2">
                        <Image src={msg.image} alt="Sent image" width={200} height={150} className="rounded-md"/>
                    </div>
                )}
              </div>
               <p className="text-xs text-muted-foreground mt-1 px-1">
                {msg.sender === 'Advocate' ? advocate.name : msg.sender}
              </p>
            </div>
          ))}
        </div>
        { imagePreview && (
            <div className="relative w-32 h-24">
                <Image src={imagePreview} alt="Preview" fill className="rounded-md object-cover" />
                <Button variant="destructive" size="icon" className="absolute -top-2 -right-2 h-6 w-6" onClick={removeImage}>
                    <X className="h-4 w-4" />
                </Button>
            </div>
        )}
        <div className="flex gap-2">
          <Textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Type your message..."
            className="flex-1"
            rows={1}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                handleSend();
              }
            }}
          />
          <Button variant="ghost" size="icon" onClick={() => fileInputRef.current?.click()}>
            <ImagePlus />
            <span className="sr-only">Upload Image</span>
          </Button>
          <Input type="file" ref={fileInputRef} className="hidden" accept="image/*" onChange={handleImageChange} />
          <Button onClick={handleSend} disabled={!input.trim() && !imagePreview}>
            <Send className="h-4 w-4" />
          </Button>
        </div>
      </div>
       {user?.isAdvocate && user.name === advocate.name && (
        <Button variant="outline" onClick={handleAddToGroup}>
          <Users className="mr-2 h-4 w-4" />
          Move to Client Group
        </Button>
      )}
    </DialogContent>
  );
};


const AdvocateProfileCard = ({ advocate }: { advocate: Advocate }) => {
  const [isFollowing, setIsFollowing] = useState(false);
  const { user } = useAuth();
  
  // An advocate cannot message themselves.
  const canMessage = !user?.isAdvocate || user.name !== advocate.name;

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
            <Button variant="secondary" disabled={!canMessage}>
              <MessageCircle className="mr-2 h-4 w-4" />
              Message
            </Button>
          </DialogTrigger>
          {canMessage && <MockChatClient advocate={advocate} />}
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
