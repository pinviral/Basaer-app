"use client";

import { useMemo } from "react";
import { useSearchParams } from "next/navigation";
import Link from 'next/link';
import { quotes, dreams, type Quote, type Dream } from "@/lib/data";
import ContentCard from "@/components/ContentCard";
import { Ghost, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function SearchPage() {
  const searchParams = useSearchParams();
  const query = searchParams.get("q") || "";

  const searchResults = useMemo(() => {
    if (!query) {
      return [];
    }

    const filteredQuotes = quotes
      .filter(
        (quote) =>
          quote.text.includes(query) ||
          quote.author.includes(query) ||
          (quote.englishText && quote.englishText.toLowerCase().includes(query.toLowerCase()))
      )
      .map(item => ({...item, type: 'quote' as const}));

    const filteredDreams = dreams
      .filter(
        (dream) =>
          dream.title.includes(query) ||
          dream.keywords.some((kw) => kw.includes(query)) ||
          dream.interpretation.includes(query)
      )
      .map(item => ({...item, type: 'dream' as const}));
      
    const allResults = [...filteredQuotes, ...filteredDreams];
    
    return allResults.sort(() => 0.5 - Math.random());
  }, [query]);

  return (
    <div className="p-4 space-y-6 bg-background min-h-screen">
       <header className="relative flex items-center justify-center mb-6">
        <Button variant="ghost" size="icon" className="absolute left-0 top-1/2 -translate-y-1/2" asChild>
          <Link href="/">
            <ArrowLeft className="h-6 w-6" />
            <span className="sr-only">العودة</span>
          </Link>
        </Button>
        <div className="text-center">
          <h1 className="text-2xl font-bold font-headline text-primary">نتائج البحث</h1>
          {query && <p className="text-muted-foreground text-sm">لـ "{query}"</p>}
        </div>
      </header>


      {searchResults.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {searchResults.map((item) => {
            const concreteItem = item as Quote | Dream;
            return <ContentCard key={`${item.type}-${item.id}`} item={concreteItem} type={item.type} />
          })}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center text-center pt-20">
          <Ghost className="w-16 h-16 text-muted-foreground/50" />
          <h2 className="mt-4 text-xl font-semibold">لا توجد نتائج</h2>
          <p className="mt-2 text-muted-foreground">لم نجد شيئاً يطابق بحثك. حاول بكلمات أخرى.</p>
        </div>
      )}
    </div>
  );
}
