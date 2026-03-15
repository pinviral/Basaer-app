"use client";

import { useAppContext } from "@/contexts/AppContext";
import { Switch } from "@/components/ui/switch";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Share2, Star, FileText } from "lucide-react";
import { toast } from "@/hooks/use-toast";

export default function SettingsPage() {
  const { darkMode, toggleDarkMode, fontSize, setFontSize } = useAppContext();

  const handleShare = () => {
    const shareData = {
      title: "تطبيق بصائر",
      text: "اكتشف عالم الحكمة وتفسير الأحلام مع تطبيق بصائر.",
      url: window.location.origin,
    };
    if (navigator.share) {
      navigator.share(shareData);
    } else {
      navigator.clipboard.writeText(shareData.url);
      toast({
        title: "تم نسخ الرابط",
        description: "يمكنك الآن مشاركة التطبيق مع أصدقائك.",
      });
    }
  };

  return (
    <div className="p-4 space-y-6 bg-background min-h-screen">
      <div className="space-y-2">
        <h1 className="text-2xl font-bold font-headline text-primary">الإعدادات</h1>
        <p className="text-muted-foreground">تحكم في مظهر التطبيق وتجربتك</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>المظهر</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="flex items-center justify-between">
            <Label htmlFor="dark-mode" className="text-lg">الوضع الليلي</Label>
            <Switch
              id="dark-mode"
              checked={darkMode}
              onCheckedChange={toggleDarkMode}
              aria-label="Toggle dark mode"
            />
          </div>
          <div className="space-y-4">
            <Label className="text-lg">حجم الخط</Label>
            <div className="flex justify-between gap-2">
              {(['small', 'medium', 'large'] as const).map((size, index) => (
                <Button
                  key={size}
                  variant={fontSize === size ? "default" : "secondary"}
                  onClick={() => setFontSize(size)}
                  className="flex-1"
                >
                  {['صغير', 'وسط', 'كبير'][index]}
                </Button>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>عن التطبيق</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
           <Button variant="outline" className="w-full justify-start gap-4" onClick={handleShare}>
            <Share2 className="h-5 w-5 text-primary" />
            <span>مشاركة التطبيق</span>
          </Button>
          <Button variant="outline" className="w-full justify-start gap-4" onClick={() => alert("سيتم توجيهك لتقييم التطبيق.")}>
            <Star className="h-5 w-5 text-accent" />
            <span>تقييم التطبيق</span>
          </Button>
          <Button variant="outline" className="w-full justify-start gap-4" onClick={() => alert("سياسة الخصوصية.")}>
            <FileText className="h-5 w-5 text-muted-foreground" />
            <span>سياسة الخصوصية</span>
          </Button>
        </CardContent>
      </Card>
      
      <div className="text-center text-muted-foreground text-sm pt-4">
        <p>بصائر - الإصدار 1.0.0</p>
      </div>
    </div>
  );
}
