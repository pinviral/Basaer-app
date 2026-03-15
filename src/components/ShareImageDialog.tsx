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
import { Image as ImageIcon, Download, Share2, Loader2 } from "lucide-react";
import { type Quote, type Dream } from "@/lib/data";
import { toast } from "@/hooks/use-toast";

type ShareImageDialogProps = {
  item: Quote | Dream;
  type: 'quote' | 'dream';
};

type Platform = 'tiktok' | 'instagram-story' | 'instagram-square' | 'facebook' | 'pinterest';

const platformDimensions = {
  'tiktok': { width: 1080, height: 1920 },
  'instagram-story': { width: 1080, height: 1920 },
  'instagram-square': { width: 1080, height: 1080 },
  'facebook': { width: 1200, height: 630 },
  'pinterest': { width: 1000, height: 1500 }
};

const platformLabels: Record<Platform, string> = {
    'tiktok': 'تيك توك',
    'instagram-story': 'إنستغرام (ستوري)',
    'instagram-square': 'إنستغرام (مربع)',
    'facebook': 'فيسبوك',
    'pinterest': 'بنترست',
}

export default function ShareImageDialog({ item, type }: ShareImageDialogProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);

  const wrapText = (context: CanvasRenderingContext2D, text: string, x: number, y: number, maxWidth: number, lineHeight: number) => {
    const lines = text.split('\n');
    let currentY = y;
    for (const line of lines) {
        let words = line.split(' ');
        let currentLine = '';
        
        for (let i = 0; i < words.length; i++) {
            let testLine = currentLine + words[i] + ' ';
            let metrics = context.measureText(testLine);
            let testWidth = metrics.width;
            if (testWidth > maxWidth && i > 0) {
                context.fillText(currentLine, x, currentY);
                currentLine = words[i] + ' ';
                currentY += lineHeight;
            } else {
                currentLine = testLine;
            }
        }
        context.fillText(currentLine, x, currentY);
        currentY += lineHeight;
    }
  };

  const generateImage = async (platform: Platform) => {
    setIsLoading(true);
    setGeneratedImage(null);

    await new Promise(resolve => setTimeout(resolve, 50)); // Allow UI to update

    const dimensions = platformDimensions[platform];
    const canvas = document.createElement('canvas');
    canvas.width = dimensions.width;
    canvas.height = dimensions.height;
    const ctx = canvas.getContext('2d');

    if (!ctx) {
        toast({ title: "فشل إنشاء الصورة", description: "لم نتمكن من الوصول لـ Canvas.", variant: "destructive"});
        setIsLoading(false);
        return;
    }

    // Load fonts
    await document.fonts.load('700 48px Amiri');
    await document.fonts.load('400 24px Amiri');

    // Background
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    
    // Shadow (subtle)
    ctx.shadowColor = 'rgba(0, 0, 0, 0.05)';
    ctx.shadowBlur = 30;
    ctx.shadowOffsetX = 0;
    ctx.shadowOffsetY = 10;
    
    // Card
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(40, 40, canvas.width - 80, canvas.height - 80);
    
    // Reset shadow for text
    ctx.shadowColor = 'transparent';

    // Border
    ctx.strokeStyle = '#F0F0F0';
    ctx.lineWidth = 2;
    ctx.strokeRect(40, 40, canvas.width - 80, canvas.height - 80);

    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    
    const contentWidth = canvas.width - 180;
    
    // Quote icon
    ctx.fillStyle = "hsl(26 90% 37% / 0.3)";
    ctx.font = `96px Amiri, serif`;
    ctx.fillText('“', canvas.width / 2, canvas.height * 0.18);

    // Main Text
    ctx.fillStyle = '#111827';
    const mainText = type === 'quote' ? (item as Quote).text : (item as Dream).title;
    const mainFontSize = Math.min(canvas.width / 15, 60);
    ctx.font = `700 ${mainFontSize}px Amiri, serif`;
    let mainTextY = canvas.height * 0.3;
    wrapText(ctx, mainText, canvas.width / 2, mainTextY, contentWidth, mainFontSize * 1.3);

    // English Text or Interpretation
    const secondaryText = type === 'quote' 
      ? (item as Quote).englishText 
      : (item as Dream).interpretation.substring(0, 180) + '...';
      
    if(secondaryText) {
      const secondaryFontSize = Math.min(canvas.width / 28, 32);
      ctx.fillStyle = '#6B7280';
      ctx.font = `${secondaryFontSize}px -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif`;
      let secondaryTextY = canvas.height * 0.55;
      if (type === 'dream') {
        secondaryTextY = canvas.height * 0.45;
      }
      wrapText(ctx, secondaryText, canvas.width / 2, secondaryTextY, contentWidth, secondaryFontSize * 1.4);
    }
    
    // Author / Source
    const authorText = type === 'quote' ? `— ${(item as Quote).author}` : (item as Dream).source;
    const authorFontSize = Math.min(canvas.width / 30, 28);
    ctx.fillStyle = '#B45309';
    ctx.font = `${authorFontSize}px Amiri, serif`;
    ctx.fillText(authorText, canvas.width / 2, canvas.height - 100);

    setGeneratedImage(canvas.toDataURL('image/png'));
    setIsLoading(false);
  };
  
  const handleDownload = () => {
    if (!generatedImage) return;
    const link = document.createElement('a');
    link.download = `basair-${type}-${item.id}.png`;
    link.href = generatedImage;
    link.click();
  }

  const handleShare = async () => {
    if (!generatedImage) return;
    try {
        const blob = await (await fetch(generatedImage)).blob();
        const file = new File([blob], `basair-${type}-${item.id}.png`, { type: 'image/png' });

        if (navigator.canShare && navigator.canShare({ files: [file] })) {
             await navigator.share({
                title: 'بصائر',
                text: type === 'quote' ? (item as Quote).text : (item as Dream).title,
                files: [file],
            });
        } else {
             toast({ title: "المشاركة غير مدعومة", description: "متصفحك لا يدعم مشاركة الملفات. حاول تحميل الصورة.", variant: "destructive" });
        }
    } catch (err) {
       if (err instanceof Error && (err.name === 'AbortError' || err.name === 'NotAllowedError')) {
          // This is not an application error. The user cancelled or denied permission.
          console.log(`Share action was not completed: ${err.name}`);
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
          aria-label="إنشاء ومشاركة صورة"
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
          }}
        >
            <ImageIcon className="h-6 w-6 text-muted-foreground" />
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-md w-[90vw] bg-background">
        <DialogHeader>
          <DialogTitle>إنشاء صورة للمشاركة</DialogTitle>
        </DialogHeader>
        {!generatedImage && !isLoading && (
            <div className='py-4'>
                <p className='text-center text-muted-foreground mb-4'>اختر المنصة لعرض الصورة بالحجم المناسب:</p>
                <div className="grid grid-cols-2 gap-3">
                {(Object.keys(platformDimensions) as Platform[]).map(p => (
                    <Button key={p} variant="outline" onClick={() => generateImage(p)}>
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
                     <Button onClick={handleDownload}><Download className="ml-2 h-4 w-4" /> تحميل</Button>
                     {navigator.share && <Button onClick={handleShare}><Share2 className="ml-2 h-4 w-4" /> مشاركة</Button>}
                </div>
            </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
