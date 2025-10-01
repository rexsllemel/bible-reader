import type { Book, Verse } from './types';

export const books: Book[] = [
  { book_number: 1, name: 'Genesis', chapters: 50, testament: 'old' },
  { book_number: 2, name: 'Exodus', chapters: 40, testament: 'old' },
  { book_number: 19, name: 'Psalms', chapters: 150, testament: 'old' },
  { book_number: 40, name: 'Matthew', chapters: 28, testament: 'new' },
  { book_number: 43, name: 'John', chapters: 21, testament: 'new' },
  { book_number: 45, name: 'Romans', chapters: 16, testament: 'new' },
];

const placeholderText = {
  english: [
    'In the beginning God created the heavens and the earth.',
    'The earth was without form, and void; and darkness was on the face of the deep.',
    'And the Spirit of God was hovering over the face of thewaters.',
    'Then God said, "Let there be light"; and there was light.',
    'And God saw the light, that it was good; and God divided the light from the darkness.',
  ],
  cebuano_bugna: [
    'Sa sinugdan gibuhat sa Dios ang mga langit ug ang yuta.',
    'Ug ang yuta walay porma ug walay sulod; ug ang kangitngit diha sa ibabaw sa nawong sa kahiladman.',
    'Ug ang Espiritu sa Dios naglihok ibabaw sa nawong sa mga tubig.',
    'Unya miingon ang Dios, "Magmalamdag"; ug dihay kahayag.',
    'Ug nakita sa Dios ang kahayag, nga kini maayo; ug gibulag sa Dios ang kahayag gikan sa kangitngit.',
  ],
  cebuano_pinadayag: [
    'Sa sinugdan, gilalang sa Dios ang kalangitan ug ang kalibotan.',
    'Ang kalibotan walay dagway ug haw-ang; ug ang kangiob nagtabon sa kahiladman.',
    'Ug ang Espiritu sa Dios nagpalandong ibabaw sa katubigan.',
    'Ug miingon ang Dios, "Motungha ang kahayag"; ug mitungha ang kahayag.',
    'Ug nakita sa Dios nga maayo ang kahayag, ug iyang gilain ang kahayag gikan sa kangiob.',
  ],
};

function generateChapter(bookName: string, bookNumber: number, chapterNumber: number): Verse[] {
  const verses: Verse[] = [];
  const numVerses = (bookNumber + chapterNumber) % 15 + 10; // Random-ish number of verses

  for (let i = 1; i <= numVerses; i++) {
    verses.push({
      book: bookName,
      book_number: bookNumber,
      chapter: chapterNumber,
      verse: i,
      text: {
        english: placeholderText.english[i % placeholderText.english.length],
        cebuano_bugna: placeholderText.cebuano_bugna[i % placeholderText.cebuano_bugna.length],
        cebuano_pinadayag: placeholderText.cebuano_pinadayag[i % placeholderText.cebuano_pinadayag.length],
      },
    });
  }
  return verses;
}

const chaptersCache = new Map<string, Verse[]>();

export function getChapter(bookName: string, chapterNumber: number): Verse[] {
  const cacheKey = `${bookName}-${chapterNumber}`;
  if (chaptersCache.has(cacheKey)) {
    return chaptersCache.get(cacheKey)!;
  }

  const book = books.find(b => b.name.toLowerCase() === bookName.toLowerCase());
  if (!book || chapterNumber < 1 || chapterNumber > book.chapters) {
    return [];
  }

  const chapterData = generateChapter(book.name, book.book_number, chapterNumber);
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

    for (const book of books) {
        for (let i = 1; i <= book.chapters; i++) {
            const chapter = getChapter(book.name, i);
            for (const verse of chapter) {
                if (
                    verse.text.english.toLowerCase().includes(lowerQuery) ||
                    verse.text.cebuano_bugna.toLowerCase().includes(lowerQuery) ||
                    verse.text.cebuano_pinadayag.toLowerCase().includes(lowerQuery)
                ) {
                    results.push(verse);
                }
            }
        }
    }
    return results.slice(0, 50); // Limit results
}
