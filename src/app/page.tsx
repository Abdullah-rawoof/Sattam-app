'use client';

import { Header } from '@/components/layout/header';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
  CardContent,
} from '@/components/ui/card';
import {
  BookOpen,
  FileText,
  HelpCircle,
  Scale,
  Trophy,
  Gavel,
  MessageSquare,
  History,
  UserCheck,
} from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { useAuth } from '@/hooks/use-auth';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { advocates as initialAdvocates, userFollows as initialUserFollows } from '@/lib/data';
import { AdvocateDashboard } from '@/app/advocate-dashboard';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';


export default function Home() {
  const { isLoggedIn, user } = useAuth();
  const router = useRouter();
  const [advocates, setAdvocates] = useState(initialAdvocates);
  const [userFollows, setUserFollows] = useState(initialUserFollows);

  useEffect(() => {
    const handleStorageChange = () => {
      const storedFollows = localStorage.getItem('snk_userFollows');
      if (storedFollows) setUserFollows(JSON.parse(storedFollows));
      const storedAdvocates = localStorage.getItem('snk_advocates');
      if(storedAdvocates) setAdvocates(JSON.parse(storedAdvocates));
    };

    handleStorageChange();
    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, []);

  if(isLoggedIn && user?.isAdvocate) {
    return <AdvocateDashboard />;
  }


  const features = [
    {
      title: 'AI Assistant',
      description: 'Explain topics, get step-by-step guides, and ask questions.',
      icon: <Scale className="h-8 w-8 text-primary" />,
      href: '/ai-assistant',
    },
    {
      title: 'Form Assistant',
      description: 'Step-by-step guidance for filling legal forms.',
      icon: <FileText className="h-8 w-8 text-primary" />,
      href: '/form-assistant',
    },
    {
      title: 'Community Q&A',
      description: 'Ask questions and get answers from advocates.',
      icon: <MessageSquare className="h-8 w-8 text-primary" />,
      href: '/community-qa',
    },
    {
      title: 'Legal Resources',
      description: 'View and download common legal documents.',
      icon: <Gavel className="h-8 w-8 text-primary" />,
      href: '/legal-documents',
    },
    {
      title: 'Advocate Leaderboard',
      description: 'See our top contributing advocate volunteers.',
      icon: <Trophy className="h-8 w-8 text-primary" />,
      href: '/leaderboard',
    },
  ];

  const recentActivities = [
    {
      action: 'Asked a question in Community Q&A:',
      details: '"My landlord is refusing to return my security deposit..."',
      href: '/community-qa',
      timestamp: '2 days ago',
    },
    {
      action: 'Used the Form Assistant for:',
      details: '"Residential Rent Agreement"',
      href: '/form-assistant',
      timestamp: '3 days ago',
    },
    {
      action: 'Viewed a Legal Document:',
      details: '"General Affidavit"',
      href: '/legal-documents/affidavit-general',
      timestamp: '5 days ago',
    },
  ];

  const followedAdvocates = advocates.filter(adv => userFollows.includes(adv.name));
  const recentChats = followedAdvocates.slice(0, 2).map((adv, i) => ({
      advocate: adv,
      lastMessage: i === 0 ? 'Thank you for your advice!' : 'Can we schedule a call?',
  }))

  const handleChatClick = (advocate: any) => {
    router.push(`/client-messages?advocateId=${advocate.rank}`);
  };

  return (
    <div className="flex flex-col min-h-screen">
      <Header title="Dashboard" />
      <main className="flex-1 p-4 md:p-8 fade-in-up">
        <section className="bg-card rounded-lg shadow-sm p-8 flex flex-col md:flex-row items-center gap-8">
          <div className="flex-1">
            <h1 className="text-4xl font-bold font-headline text-primary mb-4">
              Welcome {isLoggedIn && user ? `back, ${user.name}` : 'to Sattam'}
            </h1>
            <p className="text-lg text-muted-foreground mb-6">
              Your friendly guide to understanding Indian law. We simplify
              complex legal information to make it accessible for everyone.
            </p>
            <div className="flex gap-4">
              <Button asChild size="lg">
                <Link href="/getting-started">Get Started</Link>
              </Button>
               {!isLoggedIn && (
                <Button asChild size="lg" variant="outline">
                  <Link href="/user/login">User Login</Link>
                </Button>
              )}
            </div>
          </div>
          <div className="flex-shrink-0">
            <Image
              src="https://picsum.photos/seed/vidhi-mitra-hero/400/300"
              alt="A symbolic image representing law and order"
              width={400}
              height={300}
              className="rounded-lg"
              data-ai-hint="gavel law"
            />
          </div>
        </section>

        {isLoggedIn && !user?.isAdvocate && (
          <div className="mt-8 grid gap-8 lg:grid-cols-2">
            <section>
              <h2 className="text-3xl font-bold font-headline mb-6 flex items-center gap-2"><UserCheck /> Followed Advocates</h2>
              <div className="space-y-4">
                {followedAdvocates.length > 0 ? followedAdvocates.map((advocate) => (
                  <Link href={`/profile?advocateId=${advocate.name}`} key={advocate.rank} className="group">
                    <Card className="transition-all duration-200 group-hover:shadow-md group-hover:-translate-y-1">
                      <CardHeader className="flex flex-row items-center gap-4 p-4">
                        <Avatar className="h-12 w-12">
                          <AvatarImage src={advocate.avatarUrl} alt={advocate.name} data-ai-hint="person portrait" />
                          <AvatarFallback>
                            {advocate.name.split(' ').map((n) => n[0]).join('')}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="font-bold">{advocate.name}</p>
                          <p className="text-sm text-muted-foreground">{advocate.expertise}</p>
                        </div>
                      </CardHeader>
                    </Card>
                  </Link>
                )) : <p className="text-muted-foreground">You are not following any advocates yet.</p>}
              </div>
            </section>
            <section>
              <h2 className="text-3xl font-bold font-headline mb-6 flex items-center gap-2"><MessageSquare /> Recent Chats</h2>
               <div className="space-y-4">
                {recentChats.length > 0 ? recentChats.map((chat) => (
                   <button onClick={() => handleChatClick(chat.advocate)} key={chat.advocate.rank} className="w-full text-left group">
                    <Card className="transition-all duration-200 group-hover:shadow-md group-hover:-translate-y-1">
                      <CardHeader className="flex flex-row items-center gap-4 p-4">
                         <Avatar className="h-12 w-12">
                          <AvatarImage src={chat.advocate.avatarUrl} alt={chat.advocate.name} data-ai-hint="person portrait" />
                          <AvatarFallback>
                            {chat.advocate.name.split(' ').map((n) => n[0]).join('')}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="font-bold">{chat.advocate.name}</p>
                          <p className="text-sm text-muted-foreground truncate">&quot;{chat.lastMessage}&quot;</p>
                        </div>
                      </CardHeader>
                    </Card>
                  </button>
                )) : <p className="text-muted-foreground">No recent chats.</p>}
              </div>
            </section>
          </div>
        )}

        {isLoggedIn && (
          <section className="mt-8">
            <h2 className="text-3xl font-bold font-headline mb-6 flex items-center gap-2"><History /> Recent Activity</h2>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {recentActivities.map((activity, index) => (
                <Link href={activity.href} key={index} className="group">
                <Card className="h-full transition-all duration-200 group-hover:shadow-md group-hover:-translate-y-1">
                    <CardHeader>
                      <CardDescription>{activity.action}</CardDescription>
                      <CardTitle className="font-headline text-base">{activity.details}</CardTitle>
                    </CardHeader>
                     <CardContent>
                      <p className="text-xs text-muted-foreground">{activity.timestamp}</p>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          </section>
        )}


        <section className="mt-8">
          <h2 className="text-3xl font-bold font-headline mb-6">Features</h2>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {features.map((feature, index) => (
              <Link href={feature.href} key={feature.title} className="group">
                <Card className="h-full transition-all duration-300 group-hover:shadow-lg group-hover:-translate-y-1"
                    style={{ animationDelay: `${index * 100}ms` }}>
                  <CardHeader className="flex flex-row items-start gap-4">
                    <div className="bg-primary/10 p-3 rounded-md">
                      {feature.icon}
                    </div>
                    <div>
                      <CardTitle className="font-headline">
                        {feature.title}
                      </CardTitle>
                      <CardDescription>{feature.description}</CardDescription>
                    </div>
                  </CardHeader>
                </Card>
              </Link>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
