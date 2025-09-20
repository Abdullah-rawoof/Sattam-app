import { SidebarTrigger } from '@/components/ui/sidebar';

type HeaderProps = {
  title: string;
};

export function Header({ title }: HeaderProps) {
  return (
    <header className="sticky top-0 z-30 flex h-16 items-center gap-4 border-b bg-card/60 px-4 backdrop-blur-lg md:px-6">
      <SidebarTrigger className="md:hidden" />
      <h1 className="text-2xl font-semibold font-headline">{title}</h1>
    </header>
  );
}
