"use client";

import { useState, useMemo } from 'react';
import type { Verse } from '@/lib/types';
import { useBible } from '@/hooks/use-bible';
import { Checkbox } from '@/components/ui/checkbox';
import { Button } from '@/components/ui/button';
import { Bookmark, Copy, CopyCheck } from 'lucide-react';
import { cn } from '@/lib/utils';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { CopyToolbar } from './copy-toolbar';

type BibleChapterViewProps = {
  initialVerses: Verse[];
};

export function BibleChapterView({ initialVerses }: BibleChapterViewProps) {
  const { 
    selectedVerses, 
    toggleVerseSelection, 
    isBookmarked,
    addBookmark,
    removeBookmark
  } = useBible();

  const { toast } = useToast();

  const toggleBookmark = (verse: Verse) => {
    const bookmark = { book: verse.book, chapter: verse.chapter, verse: verse.verse };
    if (isBookmarked(bookmark)) {
      removeBookmark(bookmark);
    } else {
      addBookmark(bookmark);
    }
  };
  
  const handleCopySingleVerse = (verse: Verse) => {
    const textToCopy = [
        `English: ${verse.text.english}`,
        `Cebuano (Bugna): ${verse.text.cebuano_bugna}`,
        `Cebuano (Pinadayag): ${verse.text.cebuano_pinadayag}`,
    ].join('\n\n');

    navigator.clipboard.writeText(`${verse.book} ${verse.chapter}:${verse.verse}\n${textToCopy}`);
    toast({
      title: "Verse Copied!",
      description: `${verse.book} ${verse.chapter}:${verse.verse} has been copied to your clipboard.`,
    });
  }


  return (
    <>
      <Card>
        <CardHeader className="grid grid-cols-1 md:grid-cols-[1fr_1fr_1fr] gap-x-8 gap-y-2 p-4 border-b">
            <h2 className="font-bold text-lg">English</h2>
            <h2 className="font-bold text-lg">Cebuano (Bugna)</h2>
            <h2 className="font-bold text-lg">Cebuano (Pinadayag)</h2>
        </CardHeader>
        <CardContent className="p-0">
          <div className="divide-y">
            {initialVerses.map((verse) => {
              const verseId = `${verse.book}-${verse.chapter}-${verse.verse}`;
              const isSelected = selectedVerses.includes(verseId);
              
              return (
                <div
                  key={verseId}
                  className={cn(
                    "grid grid-cols-[auto_1fr] gap-4 p-4 transition-colors",
                    isSelected ? "bg-accent/20" : "hover:bg-muted/50"
                  )}
                >
                  <div className="flex flex-col items-center space-y-2 text-sm pt-1">
                    <span className="font-bold text-muted-foreground">{verse.verse}</span>
                    <Checkbox
                      id={`select-${verseId}`}
                      checked={isSelected}
                      onCheckedChange={() => toggleVerseSelection(verseId)}
                      aria-label={`Select verse ${verse.verse}`}
                    />
                    <Button 
                      variant="ghost" 
                      size="icon" 
                      className="h-6 w-6"
                      onClick={() => toggleBookmark(verse)}
                      aria-label={`Bookmark verse ${verse.verse}`}
                      >
                      <Bookmark className={cn("h-4 w-4", isBookmarked(verse) ? "fill-accent stroke-accent" : "text-muted-foreground")} />
                    </Button>
                    <Button
                        variant="ghost"
                        size="icon"
                        className="h-6 w-6"
                        onClick={() => handleCopySingleVerse(verse)}
                    >
                        <Copy className="h-4 w-4 text-muted-foreground" />
                    </Button>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-x-8 gap-y-4 text-base leading-relaxed">
                    <p className="font-serif">{verse.text.english}</p>
                    <p className="font-serif">{verse.text.cebuano_bugna}</p>
                    <p className="font-serif">{verse.text.cebuano_pinadayag}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>
      <CopyToolbar allVerses={initialVerses} />
    </>
  );
}
