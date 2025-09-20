
'use client';

import { Header } from '@/components/layout/header';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { advocates as initialAdvocates } from '@/lib/data';
import { Crown, Star } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { useEffect, useState } from 'react';
import Link from 'next/link';

export default function LeaderboardPage() {
  const [advocates, setAdvocates] = useState(initialAdvocates);

  useEffect(() => {
    const handleStorageChange = () => {
      const storedAdvocates = localStorage.getItem('snk_advocates');
      if (storedAdvocates) {
        setAdvocates(JSON.parse(storedAdvocates));
      }
    };

    handleStorageChange();

    window.addEventListener('storage', handleStorageChange);

    return () => {
      window.removeEventListener('storage', handleStorageChange);
    };
  }, []);


  const getMedal = (rank: number) => {
    switch (rank) {
      case 1:
        return <Crown className="h-5 w-5 text-yellow-500" />;
      case 2:
        return <Crown className="h-5 w-5 text-gray-400" />;
      case 3:
        return <Crown className="h-5 w-5 text-yellow-700" />;
      default:
        return <span className="text-sm font-medium w-5 text-center">{rank}</span>;
    }
  };
  
  return (
    <>
      <Header title="Advocate Leaderboard" />
      <main className="p-4 md:p-8 fade-in-up">
        <Card>
          <CardHeader>
            <CardTitle className="font-headline">Top Advocates</CardTitle>
            <CardDescription>
              Our most helpful volunteer advocates, ranked by their contributions.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="rounded-md border">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="w-16 text-center">Rank</TableHead>
                    <TableHead>Advocate</TableHead>
                    <TableHead>Expertise</TableHead>
                    <TableHead className="text-right">Points</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {advocates.map((advocate) => (
                    <TableRow key={advocate.rank} className="transition-colors hover:bg-muted/50">
                      <TableCell className="text-center">
                        <div className="flex justify-center items-center h-full">
                          {getMedal(advocate.rank)}
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-4">
                          <Avatar>
                            <AvatarImage src={advocate.avatarUrl} alt={advocate.name} data-ai-hint="person portrait" />
                            <AvatarFallback>
                              {advocate.name
                                .split(' ')
                                .map((n) => n[0])
                                .join('')}
                            </AvatarFallback>
                          </Avatar>
                          <Link href={`/profile?advocateId=${advocate.name}`} className="font-medium hover:underline">{advocate.name}</Link>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex flex-wrap gap-1">
                          {advocate.expertise.split(', ').map(tag => (
                            <Badge key={tag} variant="secondary">{tag}</Badge>
                          ))}
                        </div>
                      </TableCell>
                      <TableCell className="text-right">
                        <div className="flex items-center justify-end gap-1">
                          <span className="font-semibold">{advocate.points}</span>
                          <Star className="h-4 w-4 text-accent" />
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>
      </main>
    </>
  );
}
