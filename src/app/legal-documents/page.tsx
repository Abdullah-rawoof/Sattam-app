
import { Header } from '@/components/layout/header';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { legalDocuments } from '@/lib/data';
import Link from 'next/link';
import { Gavel, FileText, Download } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

export default function LegalDocumentsPage() {
  return (
    <>
      <Header title="Legal Documents" />
      <main className="p-4 md:p-8">
        <Card>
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
              <Card key={doc.id} className="flex flex-col">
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
      </main>
    </>
  );
}
