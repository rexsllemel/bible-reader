'use server';

import { getChapter } from '@/lib/bible-data';
import { BibleChapterView } from '@/components/bible-chapter-view';
import { notFound } from 'next/navigation';

type BibleChapterLoaderProps = {
  bookName: string;
  chapterNumber: number;
};

export async function BibleChapterLoader({ bookName, chapterNumber }: BibleChapterLoaderProps) {
  const chapterData = getChapter(bookName, chapterNumber);

  if (!chapterData || chapterData.length === 0) {
    notFound();
  }

  return <BibleChapterView initialVerses={chapterData} />;
}
