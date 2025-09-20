
import { Header } from '@/components/layout/header';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { legalDocuments, officialLawLinks } from '@/lib/static-data';
import Link from 'next/link';
import { Gavel, FileText, Download, ExternalLink } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

export default function LegalDocumentsPage() {
  return (
    <>
      <Header title="Legal Resources" />
      <main className="p-4 md:p-8 fade-in-up">
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="font-headline flex items-center gap-2">
              <Gavel className="text-primary" />
              Pre-built Document Templates
            </CardTitle>
            <CardDescription>
              Browse and view common legal document templates. These are for
              educational purposes only.
            </CardDescription>
          </CardHeader>
          <CardContent className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {legalDocuments.map((doc) => (
              <Card key={doc.id} className="flex flex-col transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
                <CardHeader>
                  <CardTitle className="font-headline text-lg flex items-center gap-2">
                    <FileText className="h-5 w-5 text-accent" />
                    {doc.title}
                  </CardTitle>
                  <div className="pt-2">
                    <Badge variant="secondary">{doc.category}</Badge>
                  </div>
                </CardHeader>
                <CardContent className="flex-grow">
                  <CardDescription>{doc.description}</CardDescription>
                </CardContent>
                <CardContent>
                  <Link href={`/legal-documents/${doc.id}`} passHref>
                    <Button>View Template</Button>
                  </Link>
                </CardContent>
              </Card>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
             <CardTitle className="font-headline flex items-center gap-2">
              <Gavel className="text-primary" />
              Official Law Links
            </CardTitle>
            <CardDescription>
              Direct links to important Indian legal and legislative resources.
            </CardDescription>
          </CardHeader>
          <CardContent className="grid gap-4 md:grid-cols-2">
              {officialLawLinks.map((link) => (
                <a
                  key={link.title}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group"
                >
                <Card className="h-full transition-all duration-200 group-hover:shadow-md group-hover:border-primary">
                    <CardHeader className="flex flex-row items-center justify-between">
                      <div>
                        <CardTitle className="font-headline text-lg">{link.title}</CardTitle>
                        <CardDescription>{link.description}</CardDescription>
                      </div>
                      <ExternalLink className="h-5 w-5 text-muted-foreground group-hover:text-primary" />
                    </CardHeader>
                  </Card>
                </a>
              ))}
          </CardContent>
        </Card>
      </main>
    </>
  );
}
