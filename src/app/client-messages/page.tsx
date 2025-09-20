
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
  Send,
  ImagePlus,
  X,
  Users,
  Search,
} from 'lucide-react';
import { advocates as initialAdvocates } from '@/lib/data';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { useAuth } from '@/hooks/use-auth';
import { useState, useRef, useEffect, useCallback } from 'react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import Image from 'next/image';
import { useToast } from '@/hooks/use-toast';
import { useRouter, useSearchParams } from 'next/navigation';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from '@/components/ui/dialog';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';

type Advocate = (typeof initialAdvocates)[0];

const MoveToGroupDialog = ({ open, onOpenChange, advocate, onConfirm }: { open: boolean, onOpenChange: (open: boolean) => void, advocate: Advocate, onConfirm: (group: string) => void }) => {
    const [selectedGroup, setSelectedGroup] = useState('High-Profile Cases');

    const handleConfirm = () => {
        onConfirm(selectedGroup);
        onOpenChange(false);
    }

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>Move User to Client Group</DialogTitle>
                    <DialogDescription>
                        Select a client group for this user. This helps you organize your communications.
                    </DialogDescription>
                </DialogHeader>
                <div className="py-4">
                    <RadioGroup defaultValue={selectedGroup} onValueChange={setSelectedGroup}>
                        <div className="flex items-center space-x-2">
                            <RadioGroupItem value="High-Profile Cases" id="r1" />
                            <Label htmlFor="r1">High-Profile Cases</Label>
                        </div>
                        <div className="flex items-center space-x-2">
                            <RadioGroupItem value="Corporate Retainers" id="r2" />
                            <Label htmlFor="r2">Corporate Retainers</Label>
                        </div>
                        <div className="flex items-center space-x-2">
                            <RadioGroupItem value="Pro Bono" id="r3" />
                            <Label htmlFor="r3">Pro Bono</Label>
                        </div>
                    </RadioGroup>
                </div>
                <DialogFooter>
                    <Button variant="ghost" onClick={() => onOpenChange(false)}>Cancel</Button>
                    <Button onClick={handleConfirm}>Move to Group</Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    )
}

const ChatWindow = ({
  advocate,
  messages,
  setMessages,
}: {
  advocate: Advocate;
  messages: any[];
  setMessages: React.Dispatch<React.SetStateAction<any[]>>;
}) => {
  const [input, setInput] = useState('');
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { user } = useAuth();
  const { toast } = useToast();
  const [isGroupDialogOpen, setIsGroupDialogOpen] = useState(false);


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
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleSend = () => {
    if (!input.trim() && !imagePreview) return;

    const senderName = user?.isAdvocate ? advocate.name : 'You';

    const newMessages = [
      ...messages,
      { sender: senderName, text: input, image: imagePreview, advocate },
    ];
    setMessages(newMessages);
    setInput('');
    removeImage();
  };

  const handleConfirmMove = (group: string) => {
     toast({
      title: 'User Moved',
      description: `The user has been added to the "${group}" group for easier management.`,
    });
  }


  return (
    <div className="flex flex-col h-full">
      <MoveToGroupDialog
        open={isGroupDialogOpen}
        onOpenChange={setIsGroupDialogOpen}
        advocate={advocate}
        onConfirm={handleConfirmMove}
        />
      <div className="flex-shrink-0 p-4 border-b flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Avatar>
            <AvatarImage src={advocate.avatarUrl} alt={advocate.name} />
            <AvatarFallback>
              {advocate.name
                .split(' ')
                .map((n) => n[0])
                .join('')}
            </AvatarFallback>
          </Avatar>
          <div>
            <p className="font-bold">{advocate.name}</p>
            <p className="text-xs text-muted-foreground">Online</p>
          </div>
        </div>
        {user?.isAdvocate && (
          <Button variant="outline" size="sm" onClick={() => setIsGroupDialogOpen(true)}>
            <Users className="mr-2 h-4 w-4" />
            Move to Client Group
          </Button>
        )}
      </div>
      <div className="flex-grow h-0 overflow-y-auto p-4 space-y-4 bg-secondary/20">
        {messages.map((msg, index) => (
          <div
            key={index}
            className={`flex flex-col ${
              msg.sender === advocate.name ? 'items-start' : 'items-end'
            }`}
          >
            <div
              className={`rounded-lg px-4 py-2 max-w-[80%] ${
                msg.sender === 'You'
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-background shadow'
              }`}
            >
              {msg.text && <p>{msg.text}</p>}
              {msg.image && (
                <div className="mt-2">
                  <Image
                    src={msg.image}
                    alt="Sent image"
                    width={200}
                    height={150}
                    className="rounded-md"
                  />
                </div>
              )}
            </div>
            <p className="text-xs text-muted-foreground mt-1 px-1">
              {msg.sender === advocate.name ? advocate.name : msg.sender}
            </p>
          </div>
        ))}
      </div>
      <div className="flex-shrink-0 p-4 border-t bg-background">
        {imagePreview && (
          <div className="relative w-32 h-24 mb-2">
            <Image
              src={imagePreview}
              alt="Preview"
              fill
              className="rounded-md object-cover"
            />
            <Button
              variant="destructive"
              size="icon"
              className="absolute -top-2 -right-2 h-6 w-6"
              onClick={removeImage}
            >
              <X className="h-4 w-4" />
            </Button>
          </div>
        )}
        <div className="flex gap-2">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => fileInputRef.current?.click()}
          >
            <ImagePlus />
            <span className="sr-only">Upload Image</span>
          </Button>
          <Input
            type="file"
            ref={fileInputRef}
            className="hidden"
            accept="image/*"
            onChange={handleImageChange}
          />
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
          <Button
            onClick={handleSend}
            disabled={!input.trim() && !imagePreview}
          >
            <Send className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </div>
  );
};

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
            return [
                {
                    sender: advocate.name,
                    text: `Hello! You've connected with ${advocate.name}. How can I assist you today? Please note, this is a mock chat for demonstration.`,
                    image: null,
                    advocate,
                },
            ];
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
          <div className="flex flex-col border-r">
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

    