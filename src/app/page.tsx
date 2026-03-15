"use client";

import Link from "next/link";
import { quotes, dreams, type Quote, type Dream } from "@/lib/data";
import ContentCard from "@/components/ContentCard";
import { Button } from "@/components/ui/button";
import GlobalSearch from "@/components/GlobalSearch";
import { useState, useEffect } from "react";

export default function Home() {
  const [quoteOfTheDay, setQuoteOfTheDay] = useState<Quote | null>(null);
  const [shuffledContent, setShuffledContent] = useState<(Quote | Dream)[]>([]);

  useEffect(() => {
    // These will only run on the client, after initial hydration
    setQuoteOfTheDay(quotes[Math.floor(Math.random() * quotes.length)]);
    
    const content = [...quotes, ...dreams]
      .sort(() => 0.5 - Math.random())
      .slice(0, 4);
    setShuffledContent(content);
  }, []);


  const popularDreams = ["ثعبان", "أسد", "سفر", "مال", "خبز", "ماء"];
  
  return (
    <div className="p-4 space-y-8 bg-background min-h-screen">
      <div className="space-y-2">
        <h1 className="text-3xl font-bold font-headline text-primary">بصائر</h1>
        <p className="text-muted-foreground">حكم ملهمة وتفسير لأحلامك</p>
      </div>
      
      <GlobalSearch />

      {/* Quote of the day */}
      {quoteOfTheDay && (
        <div className="space-y-4">
          <h2 className="text-xl font-semibold font-headline">اقتباس اليوم</h2>
          <ContentCard item={quoteOfTheDay} type="quote" />
        </div>
      )}


      {/* Popular Dreams */}
      <div className="space-y-4">
        <h2 className="text-xl font-semibold font-headline">أشهر الأحلام</h2>
        <div className="flex flex-wrap gap-3">
          {popularDreams.map((dream) => (
            <Button key={dream} variant="secondary" asChild className="rounded-full h-auto py-2 px-4 text-sm">
              <Link href={`/dreams?q=${dream}`}>{dream}</Link>
            </Button>
          ))}
        </div>
      </div>

      {/* Suggestions */}
      {shuffledContent.length > 0 && (
          <div className="space-y-4">
            <h2 className="text-xl font-semibold font-headline">اقتراحات لك</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {shuffledContent.map((item) => {
                const type = 'author' in item ? 'quote' : 'dream';
                return <ContentCard key={`${type}-${item.id}`} item={item} type={type} />;
              })}
            </div>
          </div>
      )}
    </div>
  );
}
