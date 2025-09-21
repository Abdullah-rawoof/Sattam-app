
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
import { advocates as initialAdvocates, clientGroups as initialClientGroups } from '@/lib/data';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { useAuth } from '@/hooks/use-auth';
import { useState, useEffect, useCallback, useMemo } from 'react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { useRouter, useSearchParams } from 'next/navigation';
import { ChatWindow } from '@/components/chat-window';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';


type Advocate = (typeof initialAdvocates)[0];


export default function ClientHubPage() {
  const { user, isLoggedIn } = useAuth();
  const router = useRouter();
  const searchParams = useSearchParams();

  const [advocates, setAdvocates] = useState(initialAdvocates);
  const [clientGroups, setClientGroups] = useState(initialClientGroups);
  const [activeChat, setActiveChat] = useState<any | null>(null);
  const [messages, setMessages] = useState<any[]>([]);

  useEffect(() => {
    const handleStorageChange = () => {
      const storedAdvocates = localStorage.getItem('snk_advocates');
      if (storedAdvocates) {
        setAdvocates(JSON.parse(storedAdvocates));
      }
      const storedGroups = localStorage.getItem('snk_client_groups');
      if (storedGroups) {
        setClientGroups(JSON.parse(storedGroups));
      }
    };

    handleStorageChange();

    window.addEventListener('storage', handleStorageChange);

    return () => {
      window.removeEventListener('storage', handleStorageChange);
    };
  }, []);

  const handleSelectChat = useCallback((chatUser: any) => {
    // In a real app, the advocate would be fixed (the current user).
    const mockAdvocate = initialAdvocates.find(a => a.name === user?.name) || initialAdvocates[0];

    setActiveChat({ user: chatUser, advocate: mockAdvocate });
    setMessages((currentMessages) => {
        // Only add the initial greeting if the chat is new/empty
        const chatHistory = currentMessages.filter(m => m.user?.name === chatUser.name);
        if (chatHistory.length === 0) {
            const initialMessage = {
                sender: mockAdvocate.name,
                text: `Hello! This is ${mockAdvocate.name}, how can I help you regarding ${chatUser.case}?`,
                image: null,
                advocate: mockAdvocate,
                user: chatUser
            };
            return [...currentMessages, initialMessage];
        }
        return currentMessages;
    });
  }, [user]);

  useEffect(() => {
    const userId = searchParams.get('userId');
    if (userId) {
        const user = Object.values(clientGroups).flat().find(u => u.name === userId);
        if (user) {
            handleSelectChat(user);
        }
    }
  }, [searchParams, handleSelectChat, clientGroups]);

  const getClientsInGroup = (groupName: string) => {
      return clientGroups[groupName] || [];
  };
  
  const allClients = useMemo(() => {
    const all = Object.values(clientGroups).flat();
    const unique = all.filter((v,i,a)=>a.findIndex(t=>(t.name === v.name))===i);
    return unique;
  }, [clientGroups]);


  const chatLists = useMemo(() => ({
      all: allClients,
      highProfile: getClientsInGroup('High-Profile Cases'),
      corporate: getClientsInGroup('Corporate Retainers'),
      proBono: getClientsInGroup('Pro Bono'),
  }), [allClients]);

  if (!isLoggedIn || !user?.isAdvocate) {
    return (
        <>
            <Header title="Client Hub" />
            <main className="p-4 md:p-8 flex items-center justify-center">
                <Card>
                    <CardHeader>
                        <CardTitle>Access Denied</CardTitle>
                        <CardDescription>You need to be an advocate to view this page.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <Button asChild>
                            <Link href="/advocate/login?redirect=/client-hub">Login</Link>
                        </Button>
                    </CardContent>
                </Card>
            </main>
        </>
    )
  }


  const ChatList = ({ list, groupName }: { list: any[], groupName: string }) => (
    <div className="flex-grow overflow-y-auto">
        {list.length === 0 && <p className="p-4 text-center text-sm text-muted-foreground">No users in the "{groupName}" group.</p>}
        {list.map((client, index) => (
            <button
                key={index}
                className={`w-full text-left p-4 border-b hover:bg-secondary/50 transition-colors ${activeChat?.user.name === client.name ? 'bg-secondary' : ''}`}
                onClick={() => handleSelectChat(client)}
            >
                <div className="flex items-center gap-3">
                <Avatar>
                    <AvatarImage
                    src={client.avatar}
                    alt={client.name}
                    />
                    <AvatarFallback>
                    {client.name.charAt(0)}
                    </AvatarFallback>
                </Avatar>
                <div className="flex-1 overflow-hidden">
                    <p className="font-semibold truncate">{client.name}</p>
                    <p className="text-sm text-muted-foreground truncate">
                    Case: {client.case}
                    </p>
                </div>
                </div>
            </button>
        ))}
    </div>
  )


  return (
    <>
      <Header title="Client Hub" />
      <main className="p-4 md:p-8">
        <div className="grid grid-cols-1 md:grid-cols-[350px_1fr] h-[calc(100vh-12rem)] border rounded-lg overflow-hidden">
          {/* Chat List */}
          <div className="flex flex-col border-r bg-background">
             <Tabs defaultValue="all" className="flex flex-col h-full">
                <div className="p-4 border-b">
                    <TabsList className="grid w-full grid-cols-4 h-auto">
                        <TabsTrigger value="all">All ({chatLists.all.length})</TabsTrigger>
                        <TabsTrigger value="highProfile">High-Profile ({chatLists.highProfile.length})</TabsTrigger>
                        <TabsTrigger value="corporate">Corporate ({chatLists.corporate.length})</TabsTrigger>
                        <TabsTrigger value="proBono">Pro Bono ({chatLists.proBono.length})</TabsTrigger>
                    </TabsList>
                </div>

                <TabsContent value="all" className="flex-grow h-0 overflow-y-auto mt-0">
                    <ChatList list={chatLists.all} groupName="All" />
                </TabsContent>
                 <TabsContent value="highProfile" className="flex-grow h-0 overflow-y-auto mt-0">
                    <ChatList list={chatLists.highProfile} groupName="High-Profile Cases" />
                </TabsContent>
                 <TabsContent value="corporate" className="flex-grow h-0 overflow-y-auto mt-0">
                    <ChatList list={chatLists.corporate} groupName="Corporate Retainers" />
                </TabsContent>
                 <TabsContent value="proBono" className="flex-grow h-0 overflow-y-auto mt-0">
                    <ChatList list={chatLists.proBono} groupName="Pro Bono" />
                </TabsContent>
             </Tabs>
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
                <p>Select a chat from a group to start messaging.</p>
              </div>
            )}
          </div>
        </div>
      </main>
    </>
  );
}
