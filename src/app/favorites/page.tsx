"use client";

import { useMemo } from "react";
import { useAppContext } from "@/contexts/AppContext";
import { quotes, dreams } from "@/lib/data";
import ContentCard from "@/components/ContentCard";
import { Button } from "@/components/ui/button";
import { Heart, Trash2 } from "lucide-react";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"

export default function FavoritesPage() {
  const { favorites, clearFavorites } = useAppContext();

  const favoriteItems = useMemo(() => {
    return favorites.map(fav => {
      const source = fav.type === 'quote' ? quotes : dreams;
      const item = source.find(i => i.id === fav.id);
      return item ? { ...item, type: fav.type } : null;
    }).filter(Boolean);
  }, [favorites]);

  return (
    <div className="p-4 space-y-6 bg-background min-h-screen">
      <div className="flex justify-between items-center">
        <div className="space-y-2">
            <h1 className="text-2xl font-bold font-headline text-primary">المفضلة</h1>
            <p className="text-muted-foreground">الحكم والأحلام التي قمت بحفظها</p>
        </div>
        {favoriteItems.length > 0 && (
          <AlertDialog>
            <AlertDialogTrigger asChild>
              <Button variant="destructive" size="icon">
                <Trash2 className="h-4 w-4" />
                <span className="sr-only">مسح الكل</span>
              </Button>
            </AlertDialogTrigger>
            <AlertDialogContent>
              <AlertDialogHeader>
                <AlertDialogTitle>هل أنت متأكد؟</AlertDialogTitle>
                <AlertDialogDescription>
                  سيتم حذف جميع العناصر من المفضلة بشكل نهائي. لا يمكن التراجع عن هذا الإجراء.
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel>إلغاء</AlertDialogCancel>
                <AlertDialogAction onClick={clearFavorites}>متابعة</AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        )}
      </div>

      {favoriteItems.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {favoriteItems.map((item) => (
            <ContentCard key={`${item.type}-${item.id}`} item={item} type={item.type as 'quote' | 'dream'} />
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center text-center pt-20">
          <Heart className="w-16 h-16 text-muted-foreground/50" />
          <h2 className="mt-4 text-xl font-semibold">المفضلة فارغة</h2>
          <p className="mt-2 text-muted-foreground">أضف الحكم والأحلام التي تعجبك لتجدها هنا.</p>
        </div>
      )}
    </div>
  );
}
