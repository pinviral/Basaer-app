"use client";

import { useState } from 'react';
import { Button } from "./ui/button";
import { Download, Loader2 } from "lucide-react";
import { type Quote, type Dream } from "@/lib/data";
import { toast } from "@/hooks/use-toast";
import { generateImageForShare } from '@/lib/image-generator';

type DownloadImageButtonProps = {
  item: Quote | Dream;
  type: 'quote' | 'dream';
};

export default function DownloadImageButton({ item, type }: DownloadImageButtonProps) {
  const [isLoading, setIsLoading] = useState(false);

  const handleDownload = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsLoading(true);

    try {
      // Using 'instagram-square' as the default for direct download
      const dataUrl = await generateImageForShare(item, type, 'instagram-square');
      if (dataUrl) {
        const link = document.createElement('a');
        link.download = `basair-${type}-${item.id}.png`;
        link.href = dataUrl;
        link.click();
      }
    } catch (error) {
      console.error(error);
      toast({
        title: "حدث خطأ",
        description: "لم نتمكن من إنشاء الصورة للتحميل.",
        variant: "destructive"
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Button 
      variant="ghost" 
      size="icon" 
      aria-label="تحميل صورة"
      onClick={handleDownload}
      disabled={isLoading}
    >
      {isLoading ? <Loader2 className="h-6 w-6 animate-spin" /> : <Download className="h-6 w-6 text-muted-foreground" />}
    </Button>
  );
}
