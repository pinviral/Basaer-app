"use client";

import { notFound } from 'next/navigation';
import { dreams, type Dream } from '@/lib/data';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import FavoriteButton from '@/components/FavoriteButton';
import ShareButton from '@/components/ShareButton';
import ContentCard from '@/components/ContentCard';
import { Badge } from '@/components/ui/badge';
import { useState, useEffect } from 'react';
import ShareImageDialog from '@/components/ShareImageDialog';

type DreamDetailPageProps = {
  params: {
    id: string;
  };
};

export default function DreamDetailPage({ params }: DreamDetailPageProps) {
  const dream = dreams.find(d => d.id === parseInt(params.id));
  const [relatedDreams, setRelatedDreams] = useState<Dream[]>([]);

  useEffect(() => {
    if (dream) {
        const filtered = dreams
            .filter(d => d.id !== dream.id)
            .sort(() => 0.5 - Math.random())
            .slice(0, 3);
        setRelatedDreams(filtered);
    }
  }, [dream]);


  if (!dream) {
    notFound();
  }
  
  const shareText = `تفسير حلم "${dream.title}": ${dream.interpretation.substring(0, 150)}...`;

  return (
    <div className="p-4 space-y-8 bg-background min-h-screen">
      <header className="relative flex items-center justify-center">
        <Button variant="ghost" size="icon" className="absolute left-0 top-1/2 -translate-y-1/2" asChild>
          <Link href="/dreams">
            <ArrowLeft className="h-6 w-6" />
          </Link>
        </Button>
        <h1 className="text-2xl font-bold font-headline text-primary truncate px-12">{dream.title}</h1>
      </header>

      <div className="p-6 bg-card rounded-3xl shadow-lg dark:shadow-none border space-y-6">
        <div className="space-y-4">
            <p className="text-xl leading-loose font-body">{dream.interpretation}</p>
            <p className="text-sm text-accent">المصدر: {dream.source}</p>
        </div>

        <div className="flex flex-wrap items-center gap-2 border-t pt-4">
            <span className="text-sm font-medium">كلمات مفتاحية:</span>
            {dream.keywords.map(kw => (
              <Badge key={kw} variant="secondary">{kw}</Badge>
            ))}
        </div>
        
        <div className="flex justify-center items-center gap-2 border-t pt-4">
            <FavoriteButton item={dream} type="dream" />
            <ShareButton title={`تفسير حلم ${dream.title}`} text={shareText} />
            <ShareImageDialog item={dream} type="dream" />
        </div>
      </div>
      
      {relatedDreams.length > 0 && (
        <div className="space-y-4">
          <h2 className="text-xl font-semibold font-headline">قد يهمك أيضاً</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {relatedDreams.map(related => (
              <ContentCard key={related.id} item={related} type="dream" />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
