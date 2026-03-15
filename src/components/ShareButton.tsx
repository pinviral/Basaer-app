"use client";

import { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "./ui/button";
import { Share2, Loader2 } from "lucide-react";
import { type Quote, type Dream } from "@/lib/data";
import { toast } from "@/hooks/use-toast";
import { generateImageForShare, platformDimensions, type Platform } from '@/lib/image-generator';

const platformLabels: Record<Platform, string> = {
    'tiktok': 'تيك توك',
    'instagram-story': 'إنستغرام (ستوري)',
    'instagram-square': 'إنستغرام (مربع)',
    'facebook': 'فيسبوك',
    'pinterest': 'بنترست',
};

type ShareButtonProps = {
  item: Quote | Dream;
  type: 'quote' | 'dream';
};

export default function ShareButton({ item, type }: ShareButtonProps) {
    const [isOpen, setIsOpen] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [generatedImage, setGeneratedImage] = useState<string | null>(null);

    const handleGenerate = async (platform: Platform) => {
      setIsLoading(true);
      setGeneratedImage(null);
      try {
        const dataUrl = await generateImageForShare(item, type, platform);
        setGeneratedImage(dataUrl);
      } catch (error) {
        console.error(error);
        toast({ title: "فشل إنشاء الصورة", variant: "destructive" });
      } finally {
        setIsLoading(false);
      }
    };
  
    const handleShareImage = async () => {
      if (!generatedImage) return;
      try {
          const blob = await (await fetch(generatedImage)).blob();
          const file = new File([blob], `basair-${type}-${item.id}.png`, { type: 'image/png' });
  
          if (navigator.share && navigator.canShare && navigator.canShare({ files: [file] })) {
               await navigator.share({
                  title: 'بصائر',
                  text: type === 'quote' ? (item as Quote).text : (item as Dream).title,
                  files: [file],
              });
          } else {
               // Fallback to download
                const link = document.createElement('a');
                link.download = `basair-${type}-${item.id}.png`;
                link.href = generatedImage;
                document.body.appendChild(link);
                link.click();
                document.body.removeChild(link);
                toast({
                  title: "المشاركة غير مدعومة",
                  description: "تم تحميل الصورة بدلاً من ذلك. يمكنك الآن مشاركتها يدوياً.",
                });
          }
      } catch (err) {
         if (err instanceof Error && (err.name === 'AbortError' || err.name === 'NotAllowedError')) {
            // User cancelled share, do nothing.
         } else {
            console.error("Share failed:", err);
            toast({ title: "فشلت المشاركة", description: "حدث خطأ أثناء محاولة المشاركة.", variant: "destructive" });
         }
      }
    }
  
    const handleOpenChange = (open: boolean) => {
      setIsOpen(open);
      if (!open) {
          setGeneratedImage(null);
          setIsLoading(false);
      }
    }

  return (
    <Dialog open={isOpen} onOpenChange={handleOpenChange}>
    <DialogTrigger asChild>
      <Button 
        variant="ghost" 
        size="icon" 
        aria-label="مشاركة صورة"
        onClick={(e) => {
          e.preventDefault();
          e.stopPropagation();
          setIsOpen(true);
        }}
      >
          <Share2 className="h-6 w-6 text-muted-foreground" />
      </Button>
    </DialogTrigger>
    <DialogContent className="max-w-md w-[90vw] bg-background">
      <DialogHeader>
        <DialogTitle>مشاركة صورة</DialogTitle>
      </DialogHeader>
      {!generatedImage && !isLoading && (
          <div className='py-4'>
              <p className='text-center text-muted-foreground mb-4'>اختر المنصة لمشاركة الصورة بالحجم المناسب:</p>
              <div className="grid grid-cols-2 gap-3">
              {(Object.keys(platformDimensions) as Platform[]).map(p => (
                  <Button key={p} variant="outline" onClick={() => handleGenerate(p)}>
                      {platformLabels[p]}
                  </Button>
              ))}
              </div>
          </div>
      )}
      {isLoading && (
          <div className="flex flex-col items-center justify-center h-48">
              <Loader2 className="h-12 w-12 animate-spin text-primary" />
              <p className="mt-4 text-muted-foreground">جاري إنشاء الصورة...</p>
          </div>
      )}
      {generatedImage && (
          <div className="space-y-4">
              <div className="rounded-lg overflow-hidden border bg-muted flex justify-center items-center">
                  <img src={generatedImage} alt="Preview" className="max-w-full max-h-64 object-contain" />
              </div>
              <div className="flex justify-center gap-2">
                   <Button onClick={handleShareImage} className="w-full"><Share2 className="ml-2 h-4 w-4" /> مشاركة</Button>
              </div>
          </div>
      )}
    </DialogContent>
  </Dialog>
  );
}
