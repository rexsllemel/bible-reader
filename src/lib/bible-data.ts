import type { Book, Verse } from './types';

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
