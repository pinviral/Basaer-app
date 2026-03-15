import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";
import { type Quote, type Dream } from "@/lib/data";
import FavoriteButton from "./FavoriteButton";
import ShareButton from "./ShareButton";
import ShareImageDialog from "./ShareImageDialog";

type ContentCardProps = {
  item: Quote | Dream;
  type: 'quote' | 'dream';
};

export default function ContentCard({ item, type }: ContentCardProps) {
  const isQuote = type === 'quote';
  const quote = isQuote ? (item as Quote) : null;
  const dream = !isQuote ? (item as Dream) : null;

  const title = isQuote ? quote?.author : dream?.title;
  const shareText = isQuote 
    ? `"${quote?.text}"\n${quote?.englishText ? quote.englishText + '\n' : ''}- ${quote?.author}`
    : `تفسير حلم "${dream?.title}": ${dream?.interpretation.substring(0, 100)}...`;
  
  const linkHref = `/${type}s/${item.id}`;

  return (
    <div className="relative h-full">
       <Link href={linkHref} className="absolute inset-0 z-0" aria-label={`View details for ${title}`}>
        <span className="sr-only">View details</span>
      </Link>
      <Card className="flex flex-col h-full bg-card hover:-translate-y-0.5 transition-transform duration-200 ease-in-out shadow-lg rounded-lg border hover:shadow-xl dark:shadow-none">
        <CardContent className="p-6 flex-grow flex flex-col">
            {isQuote && quote ? (
                <>
                    <div className="text-5xl text-accent opacity-30 leading-none mb-2 font-serif">“</div>
                    <div className="flex-grow">
                        <p className="text-xl md:text-[22px] font-medium leading-relaxed mb-3">{quote.text}</p>
                        {quote.englishText && (
                            <p className="font-sans text-sm md:text-base text-muted-foreground mb-4 tracking-wide">{quote.englishText}</p>
                        )}
                    </div>
                    <div className="flex justify-between items-center mt-2">
                        <p className="text-sm text-accent font-sans">— {quote.author}</p>
                        <div className="flex items-center gap-0 z-10">
                            <FavoriteButton item={item} type={type} />
                            <ShareButton title={title || ''} text={shareText} />
                            <ShareImageDialog item={item} type={type} />
                        </div>
                    </div>
                </>
            ) : dream ? (
                <>
                    <div className="flex-grow">
                        <h3 className="text-xl md:text-2xl font-bold font-headline mb-3">{dream.title}</h3>
                        <p className="text-base md:text-lg text-foreground/90 line-clamp-4">{dream.interpretation}</p>
                    </div>
                    <div className="flex justify-between items-center mt-4">
                        <p className="text-sm text-accent">{dream.source}</p>
                         <div className="flex items-center gap-0 z-10">
                            <FavoriteButton item={item} type={type} />
                            <ShareButton title={title || ''} text={shareText} />
                            <ShareImageDialog item={item} type={type} />
                        </div>
                    </div>
                </>
            ) : null}
        </CardContent>
      </Card>
    </div>
  );
}
