'use client';

import { Button } from '@/components/ui/button';
import { CardDescription, CardTitle } from '@/components/ui/card';
import { Printer } from 'lucide-react';

type LegalDocument = {
    id: string;
    title: string;
    description: string;
    category: string;
    content: string;
};

export function DocumentDetailClient({ document }: { document: LegalDocument }) {
  const handlePrint = () => {
    if (typeof window !== 'undefined') {
      window.print();
    }
  };

  return (
    <div className="flex justify-between items-start">
      <div>
        <CardTitle className="font-headline">{document.title}</CardTitle>
        <CardDescription>{document.description}</CardDescription>
      </div>
      <Button variant="ghost" size="icon" onClick={handlePrint} className="print:hidden">
        <Printer />
        <span className="sr-only">Print</span>
      </Button>
    </div>
  );
}
