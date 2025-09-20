import { Header } from '@/components/layout/header';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { lawExplanations } from '@/lib/data';

export default function LawExplainerPage() {
  return (
    <>
      <Header title="Law Explainer" />
      <main className="p-4 md:p-8">
        <div className="mb-8">
          <h2 className="text-3xl font-bold font-headline">
            Understanding Indian Law
          </h2>
          <p className="text-lg text-muted-foreground mt-2">
            We break down complex legal rules and regulations into simple terms.
          </p>
        </div>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {lawExplanations.map((item) => (
            <Card key={item.title} className="flex flex-col">
              <CardHeader>
                <div className="flex items-start gap-4">
                  <div className="bg-primary/10 p-3 rounded-md">
                    <item.icon className="h-8 w-8 text-primary" />
                  </div>
                  <div className="flex-1">
                    <CardTitle className="font-headline">{item.title}</CardTitle>
                    <p className="text-sm font-semibold text-accent mt-1">{item.category}</p>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="flex-grow">
                <CardDescription>{item.description}</CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </main>
    </>
  );
}
