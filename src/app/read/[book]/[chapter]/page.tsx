import { books } from '@/lib/bible-data';
import { notFound } from 'next/navigation';
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination"
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"
import Link from 'next/link';
import { BibleChapterLoader } from './bible-chapter-loader';
import { Suspense } from 'react';

export async function generateStaticParams() {
  const params = books.flatMap(book => {
    const bookPath = book.name.toLowerCase().replace(/ /g, '%20');
    return Array.from({ length: book.chapters }, (_, i) => ({
      book: bookPath,
      chapter: (i + 1).toString(),
    }));
  });
  return params;
}

type Props = {
  params: { book: string; chapter: string };
};

export async function generateMetadata({ params }: Props) {
    const bookParam = params.book;
    const chapterParam = params.chapter;
    const bookName = decodeURIComponent(bookParam).charAt(0).toUpperCase() + decodeURIComponent(bookParam).slice(1);
    const chapter = chapterParam;
    return {
        title: `${bookName} ${chapter} | Cebuano Bible Reader`,
    }
}

export default function ReadPage({ params }: Props) {
  const { book: bookParam, chapter: chapterParam } = params;
  
  const bookName = decodeURIComponent(bookParam);
  const chapterNumber = parseInt(chapterParam, 10);

  if (isNaN(chapterNumber)) {
    notFound();
  }

  const book = books.find(b => b.name.toLowerCase() === bookName.toLowerCase());
  if (!book) {
    notFound();
  }

  const bookPath = book.name.toLowerCase().replace(/ /g, '%20');
  const prevChapter = chapterNumber > 1 ? `/read/${bookPath}/${chapterNumber - 1}` : null;
  const nextChapter = chapterNumber < book.chapters ? `/read/${bookPath}/${chapterNumber + 1}` : null;
  const bookDisplayName = book.name.charAt(0).toUpperCase() + book.name.slice(1);

  return (
    <div className="flex flex-col gap-4">
        <Breadcrumb>
            <BreadcrumbList>
                <BreadcrumbItem>
                <BreadcrumbLink asChild>
                    <Link href="/">Home</Link>
                </BreadcrumbLink>
                </BreadcrumbItem>
                <BreadcrumbSeparator />
                <BreadcrumbItem>
                <BreadcrumbPage>{bookDisplayName}</BreadcrumbPage>
                </BreadcrumbItem>
                <BreadcrumbSeparator />
                <BreadcrumbItem>
                <BreadcrumbPage>Chapter {chapterNumber}</BreadcrumbPage>
                </BreadcrumbItem>
            </BreadcrumbList>
        </Breadcrumb>
      
      <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
        {bookDisplayName} Chapter {chapterNumber}
      </h1>

      <Suspense fallback={<div>Loading verses...</div>}>
        <BibleChapterLoader bookName={book.name} chapterNumber={chapterNumber} />
      </Suspense>

      <Pagination>
        <PaginationContent>
          {prevChapter && (
            <PaginationItem>
              <PaginationPrevious href={prevChapter} />
            </PaginationItem>
          )}
           <PaginationItem>
                <PaginationLink href="#" isActive>
                    {chapterNumber}
                </PaginationLink>
            </PaginationItem>
          {nextChapter && (
            <PaginationItem>
              <PaginationNext href={nextChapter} />
            </PaginationItem>
          )}
        </PaginationContent>
      </Pagination>
    </div>
  );
}
