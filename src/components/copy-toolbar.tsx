"use client";

import { useBible } from "@/hooks/use-bible";
import { Button } from "./ui/button";
import { Copy, X, Languages } from "lucide-react";
import { getVerse } from "@/lib/bible-data";
import { useToast } from "@/hooks/use-toast";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuCheckboxItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useState } from "react";
import type { Verse } from "@/lib/types";

type TranslationKey = "english" | "cebuano_bugna" | "cebuano_pinadayag";

export function CopyToolbar({ allVerses }: { allVerses: Verse[] }) {
  const { selectedVerses, clearSelection } = useBible();
  const { toast } = useToast();
  const [translations, setTranslations] = useState<{
    english: boolean;
    cebuano_bugna: boolean;
    cebuano_pinadayag: boolean;
  }>({
    english: true,
    cebuano_bugna: true,
    cebuano_pinadayag: true,
  });

  if (selectedVerses.length === 0) {
    return null;
  }
  
  const handleCopyToClipboard = () => {
    const selectedTranslations = Object.entries(translations)
      .filter(([, value]) => value)
      .map(([key]) => key as TranslationKey);

    if (selectedTranslations.length === 0) {
      toast({
        variant: "destructive",
        title: "No translations selected",
        description: "Please select at least one translation to copy.",
      });
      return;
    }

    const verseObjects = selectedVerses
      .map(id => {
        const [book, chapter, verse] = id.split('-');
        return allVerses.find(v => v.book === book && v.chapter === parseInt(chapter) && v.verse === parseInt(verse));
      })
      .filter((v): v is Verse => !!v)
      .sort((a,b) => a.verse - b.verse);

    const textToCopy = verseObjects.map(verse => {
      const verseRef = `${verse.book} ${verse.chapter}:${verse.verse}`;
      const verseTexts = selectedTranslations.map(lang => {
        const langName = lang.charAt(0).toUpperCase() + lang.slice(1).replace(/_/g, ' ');
        return `${langName}:\n${verse.text[lang]}`;
      }).join('\n\n');
      return `${verseRef}\n${verseTexts}`;
    }).join('\n\n---\n\n');
    
    navigator.clipboard.writeText(textToCopy);
    toast({
        title: "Verses Copied!",
        description: `${selectedVerses.length} verses copied to clipboard.`,
    })
  };

  return (
    <div className="fixed bottom-4 right-4 z-50">
      <div className="flex items-center gap-2 rounded-lg bg-card border p-2 shadow-lg">
        <span className="text-sm font-medium px-2">
          {selectedVerses.length} verse{selectedVerses.length > 1 ? "s" : ""} selected
        </span>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline" size="icon">
              <Languages className="h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent>
            <DropdownMenuLabel>Translations to Copy</DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuCheckboxItem
              checked={translations.english}
              onCheckedChange={(checked) => setTranslations(t => ({...t, english: !!checked}))}
            >
              English
            </DropdownMenuCheckboxItem>
            <DropdownMenuCheckboxItem
              checked={translations.cebuano_bugna}
              onCheckedChange={(checked) => setTranslations(t => ({...t, cebuano_bugna: !!checked}))}
            >
              Cebuano (Bugna)
            </DropdownMenuCheckboxItem>
            <DropdownMenuCheckboxItem
              checked={translations.cebuano_pinadayag}
              onCheckedChange={(checked) => setTranslations(t => ({...t, cebuano_pinadayag: !!checked}))}
            >
              Cebuano (Pinadayag)
            </DropdownMenuCheckboxItem>
          </DropdownMenuContent>
        </DropdownMenu>
        <Button onClick={handleCopyToClipboard}>
          <Copy className="mr-2 h-4 w-4" />
          Copy
        </Button>
        <Button variant="ghost" size="icon" onClick={clearSelection}>
          <X className="h-4 w-4" />
        </Button>
      </div>
    </div>
  );
}
