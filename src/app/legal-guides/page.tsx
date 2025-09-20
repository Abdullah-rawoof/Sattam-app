import { Header } from '@/components/layout/header';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { legalGuides } from '@/lib/data';

export default function LegalGuidesPage() {
  return (
    <>
      <Header title="Legal Guides" />
      <main className="p-4 md:p-8">
        <div className="mb-8">
          <h2 className="text-3xl font-bold font-headline">
            Practical Legal Guides
          </h2>
          <p className="text-lg text-muted-foreground mt-2">
            Step-by-step guides to help you navigate common legal situations.
          </p>
        </div>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {legalGuides.map((guide) => (
             <Card key={guide.title} className="flex flex-col">
             <CardHeader>
               <div className="flex items-start gap-4">
                 <div className="bg-primary/10 p-3 rounded-md">
                   <guide.icon className="h-8 w-8 text-primary" />
                 </div>
                 <div className="flex-1">
                   <CardTitle className="font-headline">{guide.title}</CardTitle>
                   <p className="text-sm font-semibold text-accent mt-1">{guide.category}</p>
                 </div>
               </div>
             </CardHeader>
             <CardContent className="flex-grow">
               <CardDescription>{guide.description}</CardDescription>
             </CardContent>
           </Card>
          ))}
        </div>
      </main>
    </>
  );
}
