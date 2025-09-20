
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
  Search,
} from 'lucide-react';
import { advocates as initialAdvocates } from '@/lib/data';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { useAuth } from '@/hooks/use-auth';
import { useState, useEffect, useCallback } from 'react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Input } from '@/components/ui/input';
import { useRouter, useSearchParams } from 'next/navigation';
import { ChatWindow } from '@/components/chat-window';


type Advocate = (typeof initialAdvocates)[0];


export default function ClientMessagesPage() {
  const [activeChat, setActiveChat] = useState<Advocate | null>(null);
  const [messages, setMessages] = useState<any[]>([]);
  const { user } = useAuth();
  const searchParams = useSearchParams();
  const [advocates, setAdvocates] = useState(initialAdvocates);
  const router = useRouter();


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
        // Only add the initial greeting if the chat is new/empty
        const chatHistory = currentMessages.filter(m => m.advocate?.rank === advocate.rank);
        if (chatHistory.length === 0) {
            const initialMessage = {
                sender: advocate.name,
                text: `Hello! You've connected with ${advocate.name}. How can I assist you today? Please note, this is a mock chat for demonstration.`,
                image: null,
                advocate,
            };
            return [...currentMessages, initialMessage];
        }
        return currentMessages;
    });
  }, []);

  useEffect(() => {
    const advocateId = searchParams.get('advocateId');
    if (advocateId) {
        const advocate = advocates.find(a => a.rank.toString() === advocateId);
        if (advocate) {
            handleSelectChat(advocate);
        }
    }
  }, [searchParams, handleSelectChat, advocates]);

  if (!user) {
    return (
        <>
            <Header title="Client Messages" />
            <main className="p-4 md:p-8 flex items-center justify-center">
                <Card>
                    <CardHeader>
                        <CardTitle>Access Denied</CardTitle>
                        <CardDescription>You must be logged in to view messages.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <Button asChild>
                            <Link href={user?.isAdvocate ? "/advocate/login?redirect=/client-messages" : "/user/login?redirect=/client-messages"}>Login</Link>
                        </Button>
                    </CardContent>
                </Card>
            </main>
        </>
    )
  }

  const recentMessages = [
    {
      name: 'Ravi Kumar',
      message: 'Can we discuss my property case?',
      advocate: advocates[1],
    },
    {
      name: 'Sunita Devi',
      message: 'Thank you for the advice on GST!',
      advocate: advocates[3],
    },
    {
      name: 'Amit Patel',
      message: 'Need help with a rent agreement.',
      advocate: advocates[0],
    },
  ];

  const chatList = user.isAdvocate ? recentMessages : advocates.map(adv => ({name: adv.name, message: `Chat with ${adv.expertise}`, advocate: adv}));

  return (
    <>
      <Header title="Client Messages" />
      <main className="p-4 md:p-8">
        <div className="grid grid-cols-1 md:grid-cols-[350px_1fr] h-[calc(100vh-12rem)] border rounded-lg overflow-hidden">
          {/* Chat List */}
          <div className="flex flex-col border-r bg-background">
            <div className="p-4 border-b">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <Input placeholder="Search chats..." className="pl-10" />
              </div>
            </div>
            <div className="flex-grow overflow-y-auto">
              {chatList.map((msg, index) => (
                <button
                  key={index}
                  className={`w-full text-left p-4 border-b hover:bg-secondary/50 ${activeChat?.name === msg.advocate.name ? 'bg-secondary' : ''}`}
                  onClick={() => handleSelectChat(msg.advocate)}
                >
                  <div className="flex items-center gap-3">
                    <Avatar>
                      <AvatarImage
                        src={msg.advocate.avatarUrl}
                        alt={msg.advocate.name}
                      />
                      <AvatarFallback>
                        {msg.name.charAt(0)}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-1 overflow-hidden">
                      <p className="font-semibold truncate">{msg.name}</p>
                      <p className="text-sm text-muted-foreground truncate">
                        {msg.message}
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
