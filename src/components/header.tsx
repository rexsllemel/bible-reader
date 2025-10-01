import Link from 'next/link';
import { Menu, BookOpen } from 'lucide-react';

import { Button } from '@/components/ui/button';
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetTitle,
  SheetHeader,
} from '@/components/ui/sheet';
import { BibleNav } from '@/components/bible-nav';
import { SearchModal } from './search-modal';
import { VisuallyHidden } from '@radix-ui/react-visually-hidden';
import { ScrollArea } from './ui/scroll-area';

export function Header() {
  return (
    <header className="sticky top-0 z-30 flex h-14 items-center gap-4 border-b bg-background px-4 sm:static sm:h-auto sm:border-0 sm:bg-transparent sm:px-6">
      <Sheet>
        <SheetTrigger asChild>
          <Button size="icon" variant="outline" className="sm:hidden">
            <Menu className="h-5 w-5" />
            <span className="sr-only">Toggle Menu</span>
          </Button>
        </SheetTrigger>
        <SheetContent side="left" className="sm:max-w-xs p-0">
          <SheetHeader className="border-b p-4">
            <SheetTitle>
              <Link href="/" className="flex items-center gap-2 font-semibold">
                <BookOpen className="h-6 w-6 text-primary" />
                <span className="">Cebuano Bible</span>
              </Link>
            </SheetTitle>
          </SheetHeader>
          <ScrollArea className="h-[calc(100vh-65px)]">
            <BibleNav isMobile={true} />
          </ScrollArea>
        </SheetContent>
      </Sheet>
      <div className="relative ml-auto flex-1 md:grow-0">
        <SearchModal />
      </div>
    </header>
  );
}
