import { Header } from '@/components/layout/header';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Scale, FileText, MessageSquare, Gavel, Trophy, Search, Users, UserPlus, LogIn, UserCircle, FileScan } from 'lucide-react';
import Link from 'next/link';

const features = [
  {
    title: 'AI Assistant',
    description: 'Get simplified explanations for complex legal topics, request a step-by-step guide for common situations, or ask a specific question about Indian law. You can even upload an image for context.',
    icon: <Scale className="h-8 w-8 text-primary" />,
    href: '/ai-assistant',
  },
   {
    title: 'Demystify Document',
    description: 'Upload an image of a legal document and ask our AI to explain it in simple terms, helping you understand complex jargon and clauses.',
    icon: <FileScan className="h-8 w-8 text-primary" />,
    href: '/demystify-document',
  },
  {
    title: 'Form Assistant',
    description: 'Stuck on a legal form? Our AI provides step-by-step guidance for filling out various Indian legal forms. Upload an image of the form for more accurate help.',
    icon: <FileText className="h-8 w-8 text-primary" />,
    href: '/form-assistant',
  },
  {
    title: 'Community Q&A',
    description: 'Ask legal questions and receive answers from both the community and verified advocates. As a user, you can award points to advocates for helpful answers.',
    icon: <MessageSquare className="h-8 w-8 text-primary" />,
    href: '/community-qa',
  },
  {
    title: 'Legal Resources',
    description: 'Access a library of pre-built templates for common legal documents and find direct links to official government law portals.',
    icon: <Gavel className="h-8 w-8 text-primary" />,
    href: '/legal-documents',
  },
  {
    title: 'Find an Advocate',
    description: 'Search for verified legal professionals by name or area of expertise. You can follow advocates to stay updated and initiate conversations.',
    icon: <Search className="h-8 w-8 text-primary" />,
    href: '/find-advocate',
  },
  {
    title: 'Advocate Leaderboard',
    description: 'See our top-contributing volunteer advocates, ranked by points earned from providing helpful answers in the Community Q&A.',
    icon: <Trophy className="h-8 w-8 text-primary" />,
    href: '/leaderboard',
  },
];

const userRoles = [
  {
    title: 'General User',
    description: 'As a general user, you can access all our features to get legal information, ask questions, and connect with advocates. Sign up for a free account to participate in the community.',
    icon: <UserPlus className="h-8 w-8 text-accent" />,
    href: '/user/signup',
  },
  {
    title: 'Advocate',
    description: 'As a verified advocate, you can build your profile, answer community questions to earn points, and manage communications with followers and clients through a dedicated dashboard.',
    icon: <LogIn className="h-8 w-8 text-accent" />,
    href: '/advocate/signup',
  }
];

export default function GettingStartedPage() {
  return (
    <>
      <Header title="Getting Started" />
      <main className="p-4 md:p-8 flex-1 fade-in-up">
        <div className="max-w-5xl mx-auto">
          <Card className="mb-8 shadow-lg border-primary/20">
            <CardHeader className="text-center">
              <CardTitle className="text-4xl font-bold font-headline text-primary">Welcome to Sattam!</CardTitle>
              <CardDescription className="text-lg">Your Comprehensive Guide to Navigating Indian Law</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-center max-w-3xl mx-auto text-muted-foreground">
                This platform is designed to make legal information in India simple, accessible, and interactive. Whether you're looking for an explanation of a complex topic, need help with a legal document, or want to connect with a verified advocate, we're here to help. Explore the features below to see how you can get the most out of our platform.
              </p>
            </CardContent>
          </Card>

          <section className="mb-12">
            <h2 className="text-3xl font-bold font-headline mb-6 text-center">Core Features</h2>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {features.map((feature, index) => (
                <Link href={feature.href} key={feature.title} className="group">
                  <Card className="h-full transition-all duration-300 group-hover:shadow-xl group-hover:-translate-y-1.5 group-hover:border-primary" style={{ animationDelay: `${index * 100}ms` }}>
                    <CardHeader>
                      <div className="flex items-center gap-4 mb-2">
                        <div className="bg-primary/10 p-3 rounded-full">
                          {feature.icon}
                        </div>
                        <CardTitle className="font-headline text-xl">
                          {feature.title}
                        </CardTitle>
                      </div>
                      <CardDescription>{feature.description}</CardDescription>
                    </CardHeader>
                  </Card>
                </Link>
              ))}
            </div>
          </section>

           <section>
            <h2 className="text-3xl font-bold font-headline mb-6 text-center">User Roles</h2>
            <div className="grid gap-8 md:grid-cols-2">
              {userRoles.map((role, index) => (
                 <Link href={role.href} key={role.title} className="group">
                  <Card className="h-full text-center transition-all duration-300 group-hover:shadow-xl group-hover:-translate-y-1.5 group-hover:border-accent" style={{ animationDelay: `${(features.length + index) * 100}ms` }}>
                    <CardHeader>
                        <div className="flex justify-center mb-4">
                            <div className="bg-accent/10 p-4 rounded-full">
                                {role.icon}
                            </div>
                        </div>
                      <CardTitle className="font-headline text-2xl">
                        {role.title}
                      </CardTitle>
                      <CardDescription className="mt-2 max-w-md mx-auto">{role.description}</CardDescription>
                    </CardHeader>
                  </Card>
                </Link>
              ))}
            </div>
          </section>
        </div>
      </main>
    </>
  );
}
