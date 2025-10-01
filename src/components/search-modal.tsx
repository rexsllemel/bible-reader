"use client";

import { useState, useEffect, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { Search } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { searchVerses } from '@/lib/bible-data';
import type { Verse } from '@/lib/types';
import { ScrollArea } from './ui/scroll-area';
import { cn } from '@/lib/utils';
import { useDebounce } from '@/hooks/use-debounce';

export function SearchModal() {
  const [isOpen, setIsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [results, setResults] = useState<Verse[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  const debouncedSearchQuery = useDebounce(searchQuery, 300);

  useEffect(() => {
    if (debouncedSearchQuery) {
      setIsLoading(true);
      const searchResults = searchVerses(debouncedSearchQuery);
      setResults(searchResults);
      setIsLoading(false);
    } else {
      setResults([]);
    }
  }, [debouncedSearchQuery]);

  const handleSelectResult = (verse: Verse) => {
    router.push(`/read/${verse.book.toLowerCase()}/${verse.chapter}`);
    setIsOpen(false);
  };
  
  // Add keyboard shortcut
  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault()
        setIsOpen((open) => !open)
      }
    }
    document.addEventListener("keydown", down)
    return () => document.removeEventListener("keydown", down)
  }, [])

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button
          variant="outline"
          className="w-full justify-start text-sm text-muted-foreground"
        >
          <Search className="mr-2 h-4 w-4" />
          <span className="hidden lg:inline-flex">Search verses...</span>
          <span className="inline-flex lg:hidden">Search...</span>
          <kbd className="pointer-events-none absolute right-2 top-1/2 -translate-y-1/2 hidden h-5 select-none items-center gap-1 rounded border bg-muted px-1.5 font-mono text-[10px] font-medium opacity-100 sm:flex">
            <span className="text-xs">⌘</span>K
          </kbd>
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-2xl">
        <DialogHeader>
          <DialogTitle>Search Verses</DialogTitle>
        </DialogHeader>
        <div className="relative">
          <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Type a keyword or phrase..."
            className="pl-8"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        <ScrollArea className="h-96">
          <div className="space-y-2 p-1">
            {isLoading && <p className="p-4 text-center text-muted-foreground">Searching...</p>}
            {!isLoading && results.length === 0 && debouncedSearchQuery && (
              <p className="p-4 text-center text-muted-foreground">No results found.</p>
            )}
            {!isLoading && results.map((verse) => (
              <div
                key={`${verse.book}-${verse.chapter}-${verse.verse}`}
                onClick={() => handleSelectResult(verse)}
                className="cursor-pointer rounded-md p-3 hover:bg-muted"
              >
                <p className="font-semibold">
                  {verse.book} {verse.chapter}:{verse.verse}
                </p>
                <p className="text-sm text-muted-foreground line-clamp-2">
                  {verse.text.english}
                </p>
              </div>
            ))}
          </div>
        </ScrollArea>
      </DialogContent>
    </Dialog>
  );
}
