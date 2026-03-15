import Link from "next/link";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { type Quote, type Dream } from "@/lib/data";
import FavoriteButton from "./FavoriteButton";
import ShareButton from "./ShareButton";

type ContentCardProps = {
  item: Quote | Dream;
  type: 'quote' | 'dream';
};

export default function ContentCard({ item, type }: ContentCardProps) {
  const isQuote = type === 'quote';
  const quote = isQuote ? (item as Quote) : null;
  const dream = !isQuote ? (item as Dream) : null;

  const title = isQuote ? quote?.author : dream?.title;
  const text = isQuote ? quote?.text : dream?.interpretation;
  const description = isQuote ? quote?.category : `المصدر: ${dream?.source}`;
  const shareText = isQuote ? `"${quote?.text}" - ${quote?.author}` : `تفسير حلم "${dream?.title}": ${dream?.interpretation.substring(0, 100)}...`;
  
  const linkHref = `/${type}s/${item.id}`;

  return (
    <div className="relative h-full">
      <Link href={linkHref} className="absolute inset-0 z-0" aria-label={`View details for ${title}`}>
        <span className="sr-only">View details</span>
      </Link>
      <Card className="flex flex-col h-full bg-card hover:bg-muted/50 transition-colors duration-200 shadow-md dark:shadow-none">
        <CardHeader>
          {title && <CardTitle className="font-headline text-lg">{isQuote ? `عن ${title}` : title}</CardTitle>}
          {description && <CardDescription>{description}</CardDescription>}
        </CardHeader>
        <CardContent className="flex-grow">
          <p className="line-clamp-3">{text}</p>
        </CardContent>
        <CardFooter className="flex justify-end gap-2 z-10">
          <FavoriteButton item={item} type={type} />
          <ShareButton title={title || ''} text={shareText} />
        </CardFooter>
      </Card>
    </div>
  );
}
