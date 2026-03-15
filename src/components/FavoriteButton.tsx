"use client";

import { Heart } from "lucide-react";
import { Button } from "./ui/button";
import { useAppContext } from "@/contexts/AppContext";
import { cn } from "@/lib/utils";
import { type Quote, type Dream } from "@/lib/data";

type FavoriteButtonProps = {
  item: Quote | Dream;
  type: 'quote' | 'dream';
};

export default function FavoriteButton({ item, type }: FavoriteButtonProps) {
  const { isFavorite, addFavorite, removeFavorite } = useAppContext();
  const favorite = isFavorite(item.id, type);

  const handleToggleFavorite = (e: React.MouseEvent) => {
    e.stopPropagation();
    e.preventDefault();
    if (favorite) {
      removeFavorite(item.id, type);
    } else {
      addFavorite({ id: item.id, type });
    }
  };

  return (
    <Button variant="ghost" size="icon" onClick={handleToggleFavorite} aria-label={favorite ? "إزالة من المفضلة" : "إضافة للمفضلة"}>
      <Heart className={cn("h-6 w-6 text-muted-foreground transition-colors", favorite && "fill-accent text-accent")} />
    </Button>
  );
}
