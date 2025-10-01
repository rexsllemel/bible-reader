export interface Verse {
  book: string;
  book_number: number;
  chapter: number;
  verse: number;
  text: {
    english: string;
    cebuano_bugna: string;
    cebuano_pinadayag: string;
  };
}

export interface Book {
  book_number: number;
  name: string;
  chapters: number;
  testament: 'old' | 'new';
}

export type Bookmark = {
  book: string;
  chapter: number;
  verse: number;
};
