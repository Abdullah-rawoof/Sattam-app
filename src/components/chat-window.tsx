
'use client';

import { useState, useRef, useEffect } from 'react';
import { useAuth } from '@/hooks/use-auth';
import { useToast } from '@/hooks/use-toast';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Textarea } from '@/components/ui/textarea';
import { advocates, addUserToClientGroup } from '@/lib/data';
import { ImagePlus, Send, Users, X } from 'lucide-react';
import Image from 'next/image';

type Advocate = (typeof advocates)[0];

const MoveToGroupDialog = ({ open, onOpenChange, onConfirm }: { open: boolean, onOpenChange: (open: boolean) => void, onConfirm: (group: string) => void }) => {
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

export const ChatWindow = ({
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
  const chatEndRef = useRef<HTMLDivElement>(null);

  const activeChatUser = messages.find(m => m.user)?.user;
  
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);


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

    const senderName = user?.isAdvocate ? advocate.name : user?.name || 'You';

    const newMessage = { sender: senderName, text: input, image: imagePreview, advocate, user: activeChatUser };
    setMessages((prev) => [...prev, newMessage]);
    
    setInput('');
    removeImage();
    
    toast({
        title: 'Message Sent!',
        description: `Your message has been sent to ${user?.isAdvocate ? activeChatUser.name : advocate.name}.`,
    });
  };

  const handleConfirmMove = (group: string) => {
     if (activeChatUser) {
        addUserToClientGroup(activeChatUser, group);
        toast({
            title: 'User Moved',
            description: `${activeChatUser.name} has been added to the "${group}" group.`,
        });
     } else {
        toast({
            variant: 'destructive',
            title: 'Move Failed',
            description: 'Could not identify the user for this chat.',
        })
     }
  }


  return (
    <div className="flex flex-col h-full">
      <MoveToGroupDialog
        open={isGroupDialogOpen}
        onOpenChange={setIsGroupDialogOpen}
        onConfirm={handleConfirmMove}
        />
      <div className="flex-shrink-0 p-4 border-b flex items-center justify-between bg-background">
        <div className="flex items-center gap-3">
          <Avatar>
            <AvatarImage src={user?.isAdvocate ? activeChatUser?.avatar : advocate.avatarUrl} alt={user?.isAdvocate ? activeChatUser?.name : advocate.name} />
            <AvatarFallback>
              { (user?.isAdvocate ? activeChatUser?.name : advocate.name)
                ?.split(' ')
                .map((n) => n[0])
                .join('')}
            </AvatarFallback>
          </Avatar>
          <div>
            <p className="font-bold">{user?.isAdvocate ? activeChatUser?.name : advocate.name}</p>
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
              msg.sender === (user?.isAdvocate ? user.name : advocate.name) ? 'items-end' : 'items-start'
            }`}
          >
            <div
              className={`rounded-lg px-4 py-2 max-w-[80%] ${
                msg.sender === (user?.isAdvocate ? user.name : advocate.name)
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-background shadow'
              }`}
            >
              {msg.text && <p className="whitespace-pre-wrap">{msg.text}</p>}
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
              {msg.sender === (user?.isAdvocate ? user.name : advocate.name) ? "You" : msg.sender}
            </p>
          </div>
        ))}
         <div ref={chatEndRef} />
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
