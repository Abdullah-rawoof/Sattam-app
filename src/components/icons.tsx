import { Scale } from 'lucide-react';
import type { SVGProps } from 'react';

export function Logo(props: SVGProps<SVGSVGElement>) {
  return (
    <div className="flex items-center gap-2" {...props}>
      <Scale className="h-6 w-6 text-primary" />
      <span className="font-bold text-lg font-headline text-foreground">
        Vidhi Mitra
      </span>
    </div>
  );
}
