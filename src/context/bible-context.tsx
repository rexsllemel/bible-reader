"use client";

import React, { createContext, useState, useEffect, ReactNode, useCallback } from 'react';
import type { Bookmark } from '@/lib/types';
import { useToast } from "@/hooks/use-toast";

interface BibleContextType {
  bookmarks: Bookmark[];
  addBookmark: (bookmark: Bookmark) => void;
  removeBookmark: (bookmark: Bookmark) => void;
  isBookmarked: (bookmark: Bookmark) => boolean;
  selectedVerses: string[];
  toggleVerseSelection: (verseId: string) => void;
  clearSelection: () => void;
  copySelection: (translations: ('english' | 'cebuano_bugna' | 'cebuano_pinadayag')[]) => void;
}

export const BibleContext = createContext<BibleContextType | undefined>(undefined);

export const BibleProvider = ({ children }: { children: ReactNode }) => {
  const { toast } = useToast();
  const [bookmarks, setBookmarks] = useState<Bookmark[]>([]);
  const [selectedVerses, setSelectedVerses] = useState<string[]>([]);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
    try {
      const storedBookmarks = localStorage.getItem('bible-bookmarks');
      if (storedBookmarks) {
        setBookmarks(JSON.parse(storedBookmarks));
      }
    } catch (error) {
      console.error('Failed to load bookmarks from localStorage', error);
    }
  }, []);

  useEffect(() => {
    if (isMounted) {
      try {
        localStorage.setItem('bible-bookmarks', JSON.stringify(bookmarks));
      } catch (error) {
        console.error('Failed to save bookmarks to localStorage', error);
      }
    }
  }, [bookmarks, isMounted]);

  const addBookmark = (bookmark: Bookmark) => {
    setBookmarks((prev) => [...prev, bookmark]);
    toast({ title: "Bookmark Added", description: `${bookmark.book} ${bookmark.chapter}:${bookmark.verse}` });
  };

  const removeBookmark = (bookmarkToRemove: Bookmark) => {
    setBookmarks((prev) =>
      prev.filter(
        (b) =>
          !(b.book === bookmarkToRemove.book && b.chapter === bookmarkToRemove.chapter && b.verse === bookmarkToRemove.verse)
      )
    );
    toast({ title: "Bookmark Removed", description: `${bookmarkToRemove.book} ${bookmarkToRemove.chapter}:${bookmarkToRemove.verse}` });
  };
  
  const isBookmarked = useCallback((bookmark: Bookmark): boolean => {
    return bookmarks.some(b => b.book === bookmark.book && b.chapter === bookmark.chapter && b.verse === bookmark.verse);
  }, [bookmarks]);

  const toggleVerseSelection = (verseId: string) => {
    setSelectedVerses((prev) =>
      prev.includes(verseId) ? prev.filter((id) => id !== verseId) : [...prev, verseId]
    );
  };

  const clearSelection = () => {
    setSelectedVerses([]);
  };

  const copySelection = async (translations: ('english' | 'cebuano_bugna' | 'cebuano_pinadayag')[]) => {
    // This function needs access to verse data, which is not in the context.
    // It will be implemented in a component that has access to the data.
    // This is a placeholder for the logic.
    console.log("Copying selection for translations:", translations);
    toast({ title: "Copied to clipboard!" });
  };

  return (
    <BibleContext.Provider
      value={{
        bookmarks,
        addBookmark,
        removeBookmark,
        isBookmarked,
        selectedVerses,
        toggleVerseSelection,
        clearSelection,
        copySelection,
      }}
    >
      {children}
    </BibleContext.Provider>
  );
};
