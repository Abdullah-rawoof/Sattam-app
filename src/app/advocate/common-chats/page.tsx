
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
// Mock users for demonstration
const mockUsers = [
    { name: 'Ravi Kumar', avatar: 'https://picsum.photos/seed/follower1/100/100' },
    { name: 'Sunita Devi', avatar: 'https://picsum.photos/seed/follower2/100/100' },
    { name: 'Amit Patel', avatar: 'https://picsum.photos/seed/follower3/100/100' },
    { name: 'Priya Sharma', avatar: 'https://picsum.photos/seed/follower4/100/100' },
    { name: 'Sanjay Verma', avatar: 'https://picsum.photos/seed/follower5/100/100' },
    { name: 'Meera Iyer', avatar: 'https://picsum.photos/seed/follower6/100/100' },
];

export default function CommonChatsPage() {
  const { user, isLoggedIn } = useAuth();
  const router = useRouter();
  const searchParams = useSearchParams();
  
  const [activeChat, setActiveChat] = useState<any | null>(null);
  const [messages, setMessages] = useState<any[]>([]);

  const handleSelectChat = useCallback((chatUser: any) => {
    // In a real app, the advocate would be fixed (the current user).
    // Here we find a mock advocate to be the chat partner.
    const mockAdvocate = initialAdvocates.find(a => a.name === user?.name) || initialAdvocates[0];

    setActiveChat({ user: chatUser, advocate: mockAdvocate });
    
    setMessages((currentMessages) => {
        // A simple check to see if a chat with this user already has messages
        const chatHistory = currentMessages.filter(m => m.user?.name === chatUser.name);
        if (chatHistory.length === 0) {
            const initialMessage = {
                sender: mockAdvocate.name, // The advocate starts the convo
                text: `Hello! This is ${mockAdvocate.name}. I see you have a question. How can I assist you today?`,
                image: null,
                advocate: mockAdvocate,
                user: chatUser,
            };
            return [...currentMessages, initialMessage];
        }
        return currentMessages;
    });
  }, [user]);

  useEffect(() => {
    // This could be used to pre-select a chat, e.g. from a notification
    const userId = searchParams.get('userId');
    if (userId) {
        const user = mockUsers.find(u => u.name === userId);
        if (user) {
            handleSelectChat(user);
        }
    }
  }, [searchParams, handleSelectChat]);


  if (!isLoggedIn || !user?.isAdvocate) {
    return (
        <>
            <Header title="Common Chats" />
            <main className="p-4 md:p-8 flex items-center justify-center">
                <Card>
                    <CardHeader>
                        <CardTitle>Access Denied</CardTitle>
                        <CardDescription>You need to be an advocate to view this page.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <Button asChild>
                            <Link href="/advocate/login?redirect=/advocate/common-chats">Login</Link>
                        </Button>
                    </CardContent>
                </Card>
            </main>
        </>
    )
  }

  return (
    <>
      <Header title="Common Chats" />
      <main className="p-4 md:p-8">
        <div className="grid grid-cols-1 md:grid-cols-[350px_1fr] h-[calc(100vh-12rem)] border rounded-lg overflow-hidden">
          {/* Chat List */}
          <div className="flex flex-col border-r bg-background">
             <div className="p-4 border-b">
                <h2 className="text-lg font-semibold">Conversations</h2>
                <p className="text-sm text-muted-foreground">with non-client users.</p>
            </div>
            <div className="flex-grow overflow-y-auto">
                {mockUsers.length === 0 && <p className="p-4 text-center text-sm text-muted-foreground">No common chats yet.</p>}
                {mockUsers.map((chatUser, index) => (
                    <button
                        key={index}
                        className={`w-full text-left p-4 border-b hover:bg-secondary/50 ${activeChat?.user.name === chatUser.name ? 'bg-secondary' : ''}`}
                        onClick={() => handleSelectChat(chatUser)}
                    >
                        <div className="flex items-center gap-3">
                        <Avatar>
                            <AvatarImage
                            src={chatUser.avatar}
                            alt={chatUser.name}
                            />
                            <AvatarFallback>
                            {chatUser.name.charAt(0)}
                            </AvatarFallback>
                        </Avatar>
                        <div className="flex-1 overflow-hidden">
                            <p className="font-semibold truncate">{chatUser.name}</p>
                            <p className="text-sm text-muted-foreground truncate">
                                Inquiry about a legal matter.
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
                advocate={activeChat.advocate} 
                messages={messages.filter(m => m.user?.name === activeChat.user.name)} 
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
