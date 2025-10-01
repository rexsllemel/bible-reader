'use client';

import Link from 'next/link';
import { useBible } from '@/hooks/use-bible';
import { getVerse } from '@/lib/bible-data';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Trash2, BookMarked } from 'lucide-react';
import type { Verse, Bookmark } from '@/lib/types';

function BookmarkedVerse({ bookmark }: { bookmark: Bookmark }) {
  const { removeBookmark } = useBible();
  const verse = getVerse(bookmark.book, bookmark.chapter, bookmark.verse);

  if (!verse) {
    return null;
  }

  return (
    <div className="p-4 border-b">
      <div className="flex justify-between items-start">
        <Link href={`/read/${verse.book.toLowerCase()}/${verse.chapter}#verse-${verse.verse}`}>
          <h3 className="font-bold text-lg hover:underline">
            {verse.book} {verse.chapter}:{verse.verse}
          </h3>
        </Link>
        <Button variant="ghost" size="icon" onClick={() => removeBookmark(bookmark)}>
          <Trash2 className="h-4 w-4 text-muted-foreground" />
        </Button>
      </div>
      <div className="mt-2 space-y-2 text-sm text-muted-foreground">
        <p><span className="font-semibold text-foreground">EN:</span> {verse.text.english}</p>
        <p><span className="font-semibold text-foreground">CB:</span> {verse.text.cebuano_bugna}</p>
        <p><span className="font-semibold text-foreground">CP:</span> {verse.text.cebuano_pinadayag}</p>
      </div>
    </div>
  );
}

export default function BookmarksPage() {
  const { bookmarks } = useBible();

  return (
    <div className="space-y-4">
      <h1 className="text-3xl font-bold tracking-tight">Bookmarks</h1>
      <Card>
        <CardHeader>
          <CardTitle>Saved Verses</CardTitle>
          <CardDescription>
            You have {bookmarks.length} bookmarked verse{bookmarks.length !== 1 ? 's' : ''}.
          </CardDescription>
        </CardHeader>
        <CardContent className="p-0">
          {bookmarks.length > 0 ? (
            <div className="divide-y">
              {bookmarks.map((bookmark, index) => (
                <BookmarkedVerse key={`${bookmark.book}-${bookmark.chapter}-${bookmark.verse}-${index}`} bookmark={bookmark} />
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center p-12 text-center">
              <BookMarked className="w-16 h-16 text-muted-foreground mb-4" />
              <h3 className="text-xl font-semibold">No Bookmarks Yet</h3>
              <p className="text-muted-foreground mt-2">
                Click the bookmark icon next to a verse to save it here.
              </p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
