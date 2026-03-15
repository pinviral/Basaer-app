"use client";

import { notFound } from 'next/navigation';
import { quotes, type Quote } from '@/lib/data';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import FavoriteButton from '@/components/FavoriteButton';
import ShareButton from '@/components/ShareButton';
import ContentCard from '@/components/ContentCard';
import { useState, useEffect } from 'react';
import ShareImageDialog from '@/components/ShareImageDialog';

type QuoteDetailPageProps = {
  params: {
    id: string;
  };
};

export default function QuoteDetailPage({ params }: QuoteDetailPageProps) {
  const quote = quotes.find(q => q.id === parseInt(params.id));
  const [relatedQuotes, setRelatedQuotes] = useState<Quote[]>([]);

  useEffect(() => {
    if (quote) {
      const filtered = quotes
        .filter(q => q.category === quote.category && q.id !== quote.id)
        .sort(() => 0.5 - Math.random())
        .slice(0, 3);
      setRelatedQuotes(filtered);
    }
  }, [quote]);

  if (!quote) {
    notFound();
  }
  
  const shareText = `"${quote.text}"\n${quote.englishText ? quote.englishText + '\n' : ''}- ${quote.author}`;

  return (
    <div className="p-4 space-y-8 bg-background min-h-screen">
      <header className="relative flex items-center justify-center">
        <Button variant="ghost" size="icon" className="absolute left-0 top-1/2 -translate-y-1/2" asChild>
          <Link href="/quotes">
            <ArrowLeft className="h-6 w-6" />
          </Link>
        </Button>
        <h1 className="text-xl font-bold font-headline text-primary truncate px-12">{quote.author}</h1>
      </header>

      <div className="p-6 bg-card rounded-3xl shadow-lg dark:shadow-none border space-y-6">
        <div className="text-5xl text-accent opacity-30 leading-none font-serif text-center">“</div>
        <p className="text-3xl leading-relaxed text-center font-headline">
          {quote.text}
        </p>
        {quote.englishText && (
            <p className="font-sans text-lg text-muted-foreground text-center tracking-wide">{quote.englishText}</p>
        )}
        <div className="flex justify-center items-center gap-4 border-t pt-4">
            <span className="text-sm text-muted-foreground">{quote.category}</span>
            <div className='flex items-center gap-0'>
                <FavoriteButton item={quote} type="quote" />
                <ShareButton title={quote.author} text={shareText} />
                <ShareImageDialog item={quote} type="quote" />
            </div>
        </div>
      </div>
      
      {relatedQuotes.length > 0 && (
        <div className="space-y-4">
          <h2 className="text-xl font-semibold font-headline">قد يهمك أيضاً</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {relatedQuotes.map(related => (
              <ContentCard key={related.id} item={related} type="quote" />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
