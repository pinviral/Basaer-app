import { type Quote, type Dream } from "@/lib/data";
import { toast } from "@/hooks/use-toast";

export type Platform = 'tiktok' | 'instagram-story' | 'instagram-square' | 'facebook' | 'pinterest';

export const platformDimensions: Record<Platform, {width: number, height: number}> = {
  'tiktok': { width: 1080, height: 1920 },
  'instagram-story': { width: 1080, height: 1920 },
  'instagram-square': { width: 1080, height: 1080 },
  'facebook': { width: 1200, height: 630 },
  'pinterest': { width: 1000, height: 1500 }
};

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

export const generateImageForShare = async (item: Quote | Dream, type: 'quote' | 'dream', platform: Platform): Promise<string | null> => {
    // Allow UI to update before heavy canvas work
    await new Promise(resolve => setTimeout(resolve, 50)); 

    const dimensions = platformDimensions[platform];
    const canvas = document.createElement('canvas');
    canvas.width = dimensions.width;
    canvas.height = dimensions.height;
    const ctx = canvas.getContext('2d');

    if (!ctx) {
        toast({ title: "فشل إنشاء الصورة", description: "لم نتمكن من الوصول لـ Canvas.", variant: "destructive"});
        return null;
    }

    try {
        await document.fonts.load('700 48px Amiri');
        await document.fonts.load('400 24px Amiri');
    } catch (e) {
        console.error("Font loading failed", e);
        toast({ title: "فشل تحميل الخطوط", description: "لا يمكن إنشاء الصورة بدون الخطوط اللازمة.", variant: "destructive"});
        return null;
    }

    // Background
    ctx.fillStyle = '#FAF7F2';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    
    // Card
    const cardPadding = 40;
    
    // Shadow
    ctx.shadowColor = 'rgba(0, 0, 0, 0.05)';
    ctx.shadowBlur = 30;
    ctx.shadowOffsetX = 0;
    ctx.shadowOffsetY = 10;
    
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(cardPadding, cardPadding, canvas.width - (cardPadding * 2), canvas.height - (cardPadding * 2));
    
    // Reset shadow for text
    ctx.shadowColor = 'transparent';

    // Border
    ctx.strokeStyle = '#F0F0F0';
    ctx.lineWidth = 2;
    ctx.strokeRect(cardPadding, cardPadding, canvas.width - (cardPadding * 2), canvas.height - (cardPadding * 2));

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

    // Add Watermark
    const watermarkHeight = 60;
    const watermarkY = canvas.height - watermarkHeight - 20; 

    ctx.fillStyle = 'rgba(0, 0, 0, 0.6)';
    ctx.fillRect(0, watermarkY, canvas.width, watermarkHeight);
    
    ctx.fillStyle = '#FFFFFF';
    ctx.font = `bold ${Math.floor(canvas.width / 30)}px 'Amiri', serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    
    ctx.fillText('بصائر', canvas.width / 2, watermarkY + watermarkHeight / 2 - 10);
    
    ctx.font = `${Math.floor(canvas.width / 40)}px -apple-system, sans-serif`;
    ctx.fillStyle = '#F5EFE0';
    ctx.fillText('basaer.app', canvas.width / 2, watermarkY + watermarkHeight / 2 + 15);

    return canvas.toDataURL('image/png');
};
