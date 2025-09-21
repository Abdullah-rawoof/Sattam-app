

'use client';

import { Header } from '@/components/layout/header';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  MessageSquare,
} from 'lucide-react';
import { advocates as initialAdvocates } from '@/lib/data';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { useAuth } from '@/hooks/use-auth';
import { useState, useEffect, useCallback, useMemo } from 'react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { useRouter, useSearchParams } from 'next/navigation';
import { ChatWindow } from '@/components/chat-window';


type Advocate = (typeof initialAdvocates)[0];


export default function MessagesPage() {
  const { user, isLoggedIn } = useAuth();
  const router = useRouter();
  const searchParams = useSearchParams();
  
  const [advocates, setAdvocates] = useState(initialAdvocates);
  const [activeChat, setActiveChat] = useState<Advocate | null>(null);
  const [messages, setMessages] = useState<any[]>([]);
  

  useEffect(() => {
    const handleStorageChange = () => {
      const storedAdvocates = localStorage.getItem('snk_advocates');
      if (storedAdvocates) {
        setAdvocates(JSON.parse(storedAdvocates));
      }
    };

    handleStorageChange();

    window.addEventListener('storage', handleStorageChange);

    return () => {
      window.removeEventListener('storage', handleStorageChange);
    };
  }, []);

  const handleSelectChat = useCallback((advocate: Advocate) => {
    setActiveChat(advocate);
    setMessages((currentMessages) => {
        const chatHistory = currentMessages.filter(m => m.advocate?.rank === advocate.rank);
        if (chatHistory.length === 0) {
            const initialMessage = {
                sender: advocate.name,
                text: `Hello! You've connected with ${advocate.name}. How can I assist you today? Please note, this is a mock chat for demonstration.`,
                image: null,
                advocate,
                user: { name: user?.name || 'You' }
            };
            return [...currentMessages, initialMessage];
        }
        return currentMessages;
    });
  }, [user]);

  useEffect(() => {
    const advocateId = searchParams.get('advocateId');
    if (advocateId) {
        const advocate = advocates.find(a => a.rank.toString() === advocateId);
        if (advocate) {
            handleSelectChat(advocate);
        }
    }
  }, [searchParams, handleSelectChat, advocates]);

  const [userFollows, setUserFollows] = useState<string[]>([]);
  
  useEffect(() => {
     const handleStorageChange = () => {
      if (typeof window !== 'undefined') {
          const storedFollows = localStorage.getItem('snk_userFollows');
          setUserFollows(storedFollows ? JSON.parse(storedFollows) : []);
      }
    };
    handleStorageChange();
    window.addEventListener('storage', handleStorageChange);
    return () => {
        window.removeEventListener('storage', handleStorageChange);
    }
  }, []);

  const followedAdvocates = useMemo(() => advocates.filter(adv => userFollows.includes(adv.name)), [advocates, userFollows]);


  if (!isLoggedIn) {
    return (
        <>
            <Header title="Messages" />
            <main className="p-4 md:p-8 flex items-center justify-center">
                <Card>
                    <CardHeader>
                        <CardTitle>Access Denied</CardTitle>
                        <CardDescription>You need to be logged in to view messages.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <Button asChild>
                            <Link href={"/user/login?redirect=/client-messages"}>Login</Link>
                        </Button>
                    </CardContent>
                </Card>
            </main>
        </>
    )
  }

  if (isLoggedIn && user?.isAdvocate) {
     router.replace('/advocate/common-chats');
     return null;
  }

  return (
    <>
      <Header title="Messages" />
      <main className="p-4 md:p-8">
        <div className="grid grid-cols-1 md:grid-cols-[350px_1fr] h-[calc(100vh-12rem)] border rounded-lg overflow-hidden">
          {/* Chat List */}
          <div className="flex flex-col border-r bg-background">
             <div className="p-4 border-b">
                <h2 className="text-lg font-semibold">Conversations</h2>
                <p className="text-sm text-muted-foreground">with advocates you follow.</p>
            </div>
            <div className="flex-grow overflow-y-auto">
                {followedAdvocates.length === 0 && <p className="p-4 text-center text-sm text-muted-foreground">You are not following any advocates.</p>}
                {followedAdvocates.map((adv, index) => (
                    <button
                        key={index}
                        className={`w-full text-left p-4 border-b hover:bg-secondary/50 transition-colors ${activeChat?.name === adv.name ? 'bg-secondary' : ''}`}
                        onClick={() => handleSelectChat(adv)}
                    >
                        <div className="flex items-center gap-3">
                        <Avatar>
                            <AvatarImage
                            src={adv.avatarUrl}
                            alt={adv.name}
                            />
                            <AvatarFallback>
                            {adv.name.charAt(0)}
                            </AvatarFallback>
                        </Avatar>
                        <div className="flex-1 overflow-hidden">
                            <p className="font-semibold truncate">{adv.name}</p>
                            <p className="text-sm text-muted-foreground truncate">
                                Chat with {adv.expertise}
                            </p>
                        </div>
                        </div>
                    </button>
                ))}
            </div>
          </div>

          {/* Chat Window */}
          <div className="bg-card">
            {activeChat ? (
              <ChatWindow 
                advocate={activeChat} 
                messages={messages.filter(m => m.advocate?.rank === activeChat.rank)} 
                setMessages={setMessages} 
               />
            ) : (
              <div className="h-full flex flex-col items-center justify-center text-center text-muted-foreground">
                <MessageSquare className="h-16 w-16 mb-4" />
                <h2 className="text-xl font-medium">No chat selected</h2>
                <p>Select a chat from the list to start messaging.</p>
              </div>
            )}
          </div>
        </div>
      </main>
    </>
  );
}
