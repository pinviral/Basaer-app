"use client";

import { useState, useMemo } from "react";
import { useSearchParams } from "next/navigation";
import { quotes } from "@/lib/data";
import ContentCard from "@/components/ContentCard";
import SearchBar from "@/components/SearchBar";
import useDebounce from "@/hooks/use-debounce";
import { Ghost } from "lucide-react";

export default function QuotesPage() {
  const searchParams = useSearchParams();
  const initialQuery = searchParams.get("q") || "";
  const [query, setQuery] = useState(initialQuery);
  const debouncedQuery = useDebounce(query, 300);

  const filteredQuotes = useMemo(() => {
    if (!debouncedQuery) {
      return quotes;
    }
    return quotes.filter(
      (quote) =>
        quote.text.includes(debouncedQuery) ||
        quote.author.includes(debouncedQuery)
    );
  }, [debouncedQuery]);

  return (
    <div className="p-4 space-y-6 bg-background min-h-screen">
      <div className="space-y-2">
        <h1 className="text-2xl font-bold font-headline text-primary">حكم واقتباسات</h1>
        <p className="text-muted-foreground">تصفح مجموعة من الحكم والأقوال المأثورة</p>
      </div>

      <SearchBar
        placeholder="ابحث في الحكم والمؤلفين..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />

      {filteredQuotes.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredQuotes.map((quote) => (
            <ContentCard key={quote.id} item={quote} type="quote" />
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center text-center pt-20">
          <Ghost className="w-16 h-16 text-muted-foreground/50" />
          <h2 className="mt-4 text-xl font-semibold">لا توجد نتائج</h2>
          <p className="mt-2 text-muted-foreground">حاول البحث بكلمات أخرى.</p>
        </div>
      )}
    </div>
  );
}
