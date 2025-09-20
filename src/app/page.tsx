import { Header } from '@/components/layout/header';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  BookOpen,
  FileText,
  HelpCircle,
  Scale,
  Trophy,
  Gavel,
  MessageSquare,
} from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

export default function Home() {
  const features = [
    {
      title: 'Legal AI Assistant',
      description: 'Explain topics, get step-by-step guides.',
      icon: <Scale className="h-8 w-8 text-primary" />,
      href: '/legal-ai-assistant',
    },
    {
      title: 'Interactive Q&A',
      description: 'Get answers to your legal questions.',
      icon: <HelpCircle className="h-8 w-8 text-primary" />,
      href: '/interactive-qa',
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
      title: 'Legal Documents',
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

  return (
    <div className="flex flex-col min-h-screen">
      <Header title="Dashboard" />
      <main className="flex-1 p-4 md:p-8">
        <section className="bg-card rounded-lg shadow-sm p-8 flex flex-col md:flex-row items-center gap-8">
          <div className="flex-1">
            <h1 className="text-4xl font-bold font-headline text-primary mb-4">
              Welcome to Vidhi Mitra
            </h1>
            <p className="text-lg text-muted-foreground mb-6">
              Your friendly guide to understanding Indian law. We simplify
              complex legal information to make it accessible for everyone.
            </p>
            <div className="flex gap-4">
              <Button asChild size="lg">
                <Link href="/form-assistant">Get Started</Link>
              </Button>
              <Button asChild size="lg" variant="outline">
                <Link href="/advocate/login">Advocate Login</Link>
              </Button>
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

        <section className="mt-8">
          <h2 className="text-3xl font-bold font-headline mb-6">Features</h2>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {features.map((feature) => (
              <Link href={feature.href} key={feature.title} className="group">
                <Card className="h-full transition-all duration-200 group-hover:shadow-md group-hover:-translate-y-1">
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
