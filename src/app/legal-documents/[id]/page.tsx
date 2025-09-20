
import { Header } from '@/components/layout/header';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { legalDocuments } from '@/lib/data';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, Printer } from 'lucide-react';

export default function DocumentDetailPage({ params }: { params: { id: string } }) {
  const document = legalDocuments.find((doc) => doc.id === params.id);

  if (!document) {
    notFound();
  }

  return (
    <>
      <Header title={document.title} />
      <main className="p-4 md:p-8">
        <div className="max-w-4xl mx-auto">
          <div className="mb-4">
            <Button asChild variant="outline">
              <Link href="/legal-documents">
                <ArrowLeft className="mr-2" />
                Back to Documents
              </Link>
            </Button>
          </div>
          <Card>
            <CardHeader>
              <div className="flex justify-between items-start">
                <div>
                    <CardTitle className="font-headline">{document.title}</CardTitle>
                    <CardDescription>{document.description}</CardDescription>
                </div>
                 <Button variant="ghost" size="icon" onClick={() => typeof window !== 'undefined' && window.print()}>
                    <Printer />
                    <span className="sr-only">Print</span>
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="prose prose-sm max-w-none text-foreground border rounded-md p-4 bg-secondary/20">
                <pre className="whitespace-pre-wrap font-sans text-sm">
                  {document.content.trim()}
                </pre>
              </div>
               <p className="text-xs text-muted-foreground mt-4">
                <strong>Disclaimer:</strong> This document is a template and is for informational and educational purposes only. It is not a substitute for legal advice from a qualified professional. You should consult with an advocate to ensure it meets your specific needs.
              </p>
            </CardContent>
          </Card>
        </div>
      </main>
    </>
  );
}
