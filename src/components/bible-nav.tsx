'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { BookOpen, Bookmark, FileText, Bot, Github } from 'lucide-react';
import { books } from '@/lib/bible-data';
import { cn } from '@/lib/utils';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { Button } from './ui/button';
import { ScrollArea } from './ui/scroll-area';

type BibleNavProps = {
  isMobile?: boolean;
};

export function BibleNav({ isMobile = false }: BibleNavProps) {
  const pathname = usePathname();
  const oldTestamentBooks = books.filter((book) => book.testament === 'old');
  const newTestamentBooks = books.filter((book) => book.testament === 'new');

  const navContent = (
    <>
      <nav className="grid items-start p-4 text-sm font-medium">
        <Link
          href="/bookmarks"
          className={cn(
            'flex items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-all hover:text-primary',
            pathname === '/bookmarks' && 'bg-muted text-primary'
          )}
        >
          <Bookmark className="h-4 w-4" />
          Bookmarks
        </Link>
        <Link
          href="/formatter"
          className={cn(
            'flex items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-all hover:text-primary',
            pathname === '/formatter' && 'bg-muted text-primary'
          )}
        >
          <Bot className="h-4 w-4" />
          AI Formatter
        </Link>
      </nav>

      <div className="my-2 px-4">
        <h3 className="mb-2 px-3 text-xs font-semibold uppercase text-muted-foreground tracking-wider">
          Old Testament
        </h3>
        <Accordion type="single" collapsible>
          {oldTestamentBooks.map((book) => (
            <AccordionItem value={book.name} key={book.name}>
              <AccordionTrigger className="px-3 py-2 text-muted-foreground hover:text-primary hover:no-underline rounded-lg [&[data-state=open]]:bg-accent/50">
                {book.name}
              </AccordionTrigger>
              <AccordionContent>
                <div className="grid grid-cols-5 gap-2 p-2">
                  {[...Array(book.chapters).keys()].map((i) => {
                    const bookPath = book.name.toLowerCase().replace(/ /g, '%20');
                    return (
                      <Link
                        key={i}
                        href={`/read/${bookPath}/${i + 1}`}
                        className={cn(
                          'flex h-8 w-8 items-center justify-center rounded-md text-sm transition-colors hover:bg-accent hover:text-accent-foreground',
                          pathname === `/read/${bookPath}/${i + 1}`
                            ? 'bg-primary text-primary-foreground'
                            : 'bg-muted/50'
                        )}
                      >
                        {i + 1}
                      </Link>
                    );
                  })}
                </div>
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
      <div className="my-2 px-4">
        <h3 className="mb-2 px-3 text-xs font-semibold uppercase text-muted-foreground tracking-wider">
          New Testament
        </h3>
        <Accordion type="single" collapsible>
          {newTestamentBooks.map((book) => (
            <AccordionItem value={book.name} key={book.name}>
              <AccordionTrigger className="px-3 py-2 text-muted-foreground hover:text-primary hover:no-underline rounded-lg [&[data-state=open]]:bg-accent/50">
                {book.name}
              </AccordionTrigger>
              <AccordionContent>
                <div className="grid grid-cols-5 gap-2 p-2">
                  {[...Array(book.chapters).keys()].map((i) => {
                     const bookPath = book.name.toLowerCase().replace(/ /g, '%20');
                    return (
                      <Link
                        key={i}
                        href={`/read/${bookPath}/${i + 1}`}
                        className={cn(
                          'flex h-8 w-8 items-center justify-center rounded-md text-sm transition-colors hover:bg-accent hover:text-accent-foreground',
                          pathname === `/read/${bookPath}/${i + 1}`
                            ? 'bg-primary text-primary-foreground'
                            : 'bg-muted/50'
                        )}
                      >
                        {i + 1}
                      </Link>
                    );
                  })}
                </div>
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </>
  );

  if (isMobile) {
    return navContent;
  }

  return (
    <div className="hidden border-r bg-muted/40 md:block">
      <div className="flex h-full max-h-screen flex-col gap-2">
        <div className="flex h-14 items-center border-b px-4 lg:h-[60px] lg:px-6">
          <Link href="/" className="flex items-center gap-2 font-semibold">
            <BookOpen className="h-6 w-6 text-primary" />
            <span className="">Cebuano Bible</span>
          </Link>
        </div>
        <ScrollArea className="flex-1">
          {navContent}
        </ScrollArea>
      </div>
    </div>
  );
}
