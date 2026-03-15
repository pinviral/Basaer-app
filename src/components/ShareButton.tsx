"use client";

import { Share2 } from "lucide-react";
import { Button } from "./ui/button";
import { toast } from "@/hooks/use-toast";

type ShareButtonProps = {
  title: string;
  text: string;
};

export default function ShareButton({ title, text }: ShareButtonProps) {
  const handleShare = async (e: React.MouseEvent) => {
    e.stopPropagation();
    e.preventDefault();
    const shareData = { title: `بصائر: ${title}`, text };
    try {
      if (navigator.share) {
        await navigator.share(shareData);
      } else {
        await navigator.clipboard.writeText(text);
        toast({ title: "تم نسخ النص بنجاح!" });
      }
    } catch (err) {
      console.error("Share failed:", err);
      toast({ title: "فشلت المشاركة", description: "حدث خطأ أثناء محاولة المشاركة.", variant: "destructive" });
    }
  };

  return (
    <Button variant="ghost" size="icon" onClick={handleShare} aria-label="مشاركة">
      <Share2 className="h-6 w-6 text-muted-foreground" />
    </Button>
  );
}
