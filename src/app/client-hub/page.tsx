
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
  const [activeChat, setActiveChat] = useState<Advocate | null>(null);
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

  const getAdvocatesInGroup = (groupName: string) => {
      const userNames = clientGroups[groupName] || [];
      // In our mock app, advocate names are used as user names. This is a simplification.
      // A real app would use user IDs. We'll find advocates whose names match the user names in groups.
      return advocates.filter(adv => userNames.some(userName => {
        // This logic is imperfect but works for the demo data.
        // It assumes a user being chatted with might have a similar name to an advocate.
        const mockFollowers = ['Ravi Kumar', 'Sunita Devi', 'Amit Patel', 'Priya Sharma'];
        return mockFollowers.includes(userName) && adv.name.includes(userName.split(' ')[0]);
      }) || userNames.includes(adv.name));
  };
  
  const allFollowers = advocates; // for an advocate, 'all' means all possible users (other advocates for demo)

  const chatLists = useMemo(() => ({
      all: allFollowers.map(adv => ({ name: adv.name, message: `Chat with ${adv.expertise}`, advocate: adv })),
      highProfile: getAdvocatesInGroup('High-Profile Cases').map(adv => ({ name: adv.name, message: `Chat with ${adv.expertise}`, advocate: adv })),
      corporate: getAdvocatesInGroup('Corporate Retainers').map(adv => ({ name: adv.name, message: `Chat with ${adv.expertise}`, advocate: adv })),
      proBono: getAdvocatesInGroup('Pro Bono').map(adv => ({ name: adv.name, message: `Chat with ${adv.expertise}`, advocate: adv })),
  }), [advocates, clientGroups]);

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
        {list.map((msg, index) => (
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
                    <TabsList className="grid w-full grid-cols-4">
                        <TabsTrigger value="all">All</TabsTrigger>
                        <TabsTrigger value="highProfile">High-Profile</TabsTrigger>
                        <TabsTrigger value="corporate">Corporate</TabsTrigger>
                        <TabsTrigger value="proBono">Pro Bono</TabsTrigger>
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
                advocate={activeChat} 
                messages={messages.filter(m => m.advocate?.rank === activeChat.rank)} 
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
