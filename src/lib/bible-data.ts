import type { Book, Verse } from './types';
import { allVerses } from './bible';

export const books: Book[] = [
    // Old Testament
    { book_number: 1, name: 'Genesis', chapters: 50, testament: 'old' },
    { book_number: 2, name: 'Exodus', chapters: 40, testament: 'old' },
    { book_number: 3, name: 'Leviticus', chapters: 27, testament: 'old' },
    { book_number: 4, name: 'Numbers', chapters: 36, testament: 'old' },
    { book_number: 5, name: 'Deuteronomy', chapters: 34, testament: 'old' },
    { book_number: 6, name: 'Joshua', chapters: 24, testament: 'old' },
    { book_number: 7, name: 'Judges', chapters: 21, testament: 'old' },
    { book_number: 8, name: 'Ruth', chapters: 4, testament: 'old' },
    { book_number: 9, name: '1 Samuel', chapters: 31, testament: 'old' },
    { book_number: 10, name: '2 Samuel', chapters: 24, testament: 'old' },
    { book_number: 11, name: '1 Kings', chapters: 22, testament: 'old' },
    { book_number: 12, name: '2 Kings', chapters: 25, testament: 'old' },
    { book_number: 13, name: '1 Chronicles', chapters: 29, testament: 'old' },
    { book_number: 14, name: '2 Chronicles', chapters: 36, testament: 'old' },
    { book_number: 15, name: 'Ezra', chapters: 10, testament: 'old' },
    { book_number: 16, name: 'Nehemiah', chapters: 13, testament: 'old' },
    { book_number: 17, name: 'Esther', chapters: 10, testament: 'old' },
    { book_number: 18, name: 'Job', chapters: 42, testament: 'old' },
    { book_number: 19, name: 'Psalms', chapters: 150, testament: 'old' },
    { book_number: 20, name: 'Proverbs', chapters: 31, testament: 'old' },
    { book_number: 21, name: 'Ecclesiastes', chapters: 12, testament: 'old' },
    { book_number: 22, name: 'Song of Solomon', chapters: 8, testament: 'old' },
    { book_number: 23, name: 'Isaiah', chapters: 66, testament: 'old' },
    { book_number: 24, name: 'Jeremiah', chapters: 52, testament: 'old' },
    { book_number: 25, name: 'Lamentations', chapters: 5, testament: 'old' },
    { book_number: 26, name: 'Ezekiel', chapters: 48, testament: 'old' },
    { book_number: 27, name: 'Daniel', chapters: 12, testament: 'old' },
    { book_number: 28, name: 'Hosea', chapters: 14, testament: 'old' },
    { book_number: 29, name: 'Joel', chapters: 3, testament: 'old' },
    { book_number: 30, name: 'Amos', chapters: 9, testament: 'old' },
    { book_number: 31, name: 'Obadiah', chapters: 1, testament: 'old' },
    { book_number: 32, name: 'Jonah', chapters: 4, testament: 'old' },
    { book_number: 33, name: 'Micah', chapters: 7, testament: 'old' },
    { book_number: 34, name: 'Nahum', chapters: 3, testament: 'old' },
    { book_number: 35, name: 'Habakkuk', chapters: 3, testament: 'old' },
    { book_number: 36, name: 'Zephaniah', chapters: 3, testament: 'old' },
    { book_number: 37, name: 'Haggai', chapters: 2, testament: 'old' },
    { book_number: 38, name: 'Zechariah', chapters: 14, testament: 'old' },
    { book_number: 39, name: 'Malachi', chapters: 4, testament: 'old' },
    
    // New Testament
    { book_number: 40, name: 'Matthew', chapters: 28, testament: 'new' },
    { book_number: 41, name: 'Mark', chapters: 16, testament: 'new' },
    { book_number: 42, name: 'Luke', chapters: 24, testament: 'new' },
    { book_number: 43, name: 'John', chapters: 21, testament: 'new' },
    { book_number: 44, name: 'Acts', chapters: 28, testament: 'new' },
    { book_number: 45, name: 'Romans', chapters: 16, testament: 'new' },
    { book_number: 46, name: '1 Corinthians', chapters: 16, testament: 'new' },
    { book_number: 47, name: '2 Corinthians', chapters: 13, testament: 'new' },
    { book_number: 48, name: 'Galatians', chapters: 6, testament: 'new' },
    { book_number: 49, name: 'Ephesians', chapters: 6, testament: 'new' },
    { book_number: 50, name: 'Philippians', chapters: 4, testament: 'new' },
    { book_number: 51, name: 'Colossians', chapters: 4, testament: 'new' },
    { book_number: 52, name: '1 Thessalonians', chapters: 5, testament: 'new' },
    { book_number: 53, name: '2 Thessalonians', chapters: 3, testament: 'new' },
    { book_number: 54, name: '1 Timothy', chapters: 6, testament: 'new' },
    { book_number: 55, name: '2 Timothy', chapters: 4, testament: 'new' },
    { book_number: 56, name: 'Titus', chapters: 3, testament: 'new' },
    { book_number: 57, name: 'Philemon', chapters: 1, testament: 'new' },
    { book_number: 58, name: 'Hebrews', chapters: 13, testament: 'new' },
    { book_number: 59, name: 'James', chapters: 5, testament: 'new' },
    { book_number: 60, name: '1 Peter', chapters: 5, testament: 'new' },
    { book_number: 61, name: '2 Peter', chapters: 3, testament: 'new' },
    { book_number: 62, name: '1 John', chapters: 5, testament: 'new' },
    { book_number: 63, name: '2 John', chapters: 1, testament: 'new' },
    { book_number: 64, name: '3 John', chapters: 1, testament: 'new' },
    { book_number: 65, name: 'Jude', chapters: 1, testament: 'new' },
    { book_number: 66, name: 'Revelation', chapters: 22, testament: 'new' }
];

const chaptersCache = new Map<string, Verse[]>();

export function getChapter(bookName: string, chapterNumber: number): Verse[] {
  const cacheKey = `${bookName}-${chapterNumber}`;
  if (chaptersCache.has(cacheKey)) {
    return chaptersCache.get(cacheKey)!;
  }

  const book = books.find(b => b.name.toLowerCase() === bookName.toLowerCase());
  if (!book) {
    return [];
  }
  
  const chapterData = allVerses.filter(v => v.book_number === book.book_number && v.chapter === chapterNumber);
  
  chaptersCache.set(cacheKey, chapterData);
  return chapterData;
}

export function getVerse(bookName: string, chapterNumber: number, verseNumber: number): Verse | undefined {
    const chapter = getChapter(bookName, chapterNumber);
    return chapter.find(v => v.verse === verseNumber);
}

export function searchVerses(query: string): Verse[] {
    if (!query) return [];
    const results: Verse[] = [];
    const lowerQuery = query.toLowerCase();

    for (const verse of allVerses) {
        if (
            verse.text.english.toLowerCase().includes(lowerQuery) ||
            verse.text.cebuano_bugna.toLowerCase().includes(lowerQuery) ||
            verse.text.cebuano_pinadayag.toLowerCase().includes(lowerQuery)
        ) {
            results.push(verse);
        }
        if (results.length >= 50) {
            break;
        }
    }
    return results;
}
