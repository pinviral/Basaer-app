"use client";

import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { Dream, Quote } from '@/lib/data';

type FontSize = 'small' | 'medium' | 'large';
export type FavoriteItem = { id: number; type: 'quote' | 'dream' };

interface AppContextType {
  darkMode: boolean;
  toggleDarkMode: () => void;
  fontSize: FontSize;
  setFontSize: (size: FontSize) => void;
  favorites: FavoriteItem[];
  addFavorite: (item: FavoriteItem) => void;
  removeFavorite: (id: number, type: 'quote' | 'dream') => void;
  isFavorite: (id: number, type: 'quote' | 'dream') => boolean;
  clearFavorites: () => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [isClient, setIsClient] = useState(false);
  
  const [darkMode, setDarkMode] = useState(false);
  const [fontSize, setFontSize] = useState<FontSize>('medium');
  const [favorites, setFavorites] = useState<FavoriteItem[]>([]);

  useEffect(() => {
    setIsClient(true);
    
    // Dark Mode
    const storedDarkMode = localStorage.getItem('darkMode') === 'true';
    setDarkMode(storedDarkMode);
    document.documentElement.classList.toggle('dark', storedDarkMode);

    // Font Size
    const storedFontSize = localStorage.getItem('fontSize') as FontSize | null;
    if (storedFontSize && ['small', 'medium', 'large'].includes(storedFontSize)) {
      setFontSize(storedFontSize);
       document.documentElement.classList.remove('font-size-small', 'font-size-medium', 'font-size-large');
      document.documentElement.classList.add(`font-size-${storedFontSize}`);
    } else {
      document.documentElement.classList.add(`font-size-medium`);
    }

    // Favorites
    const storedFavorites = localStorage.getItem('favorites');
    if (storedFavorites) {
      setFavorites(JSON.parse(storedFavorites));
    }
  }, []);

  const toggleDarkMode = useCallback(() => {
    setDarkMode(prev => {
      const newDarkMode = !prev;
      localStorage.setItem('darkMode', String(newDarkMode));
      document.documentElement.classList.toggle('dark', newDarkMode);
      return newDarkMode;
    });
  }, []);

  const handleSetFontSize = useCallback((size: FontSize) => {
    setFontSize(size);
    localStorage.setItem('fontSize', size);
    document.documentElement.classList.remove('font-size-small', 'font-size-medium', 'font-size-large');
    document.documentElement.classList.add(`font-size-${size}`);
  }, []);

  const addFavorite = useCallback((item: FavoriteItem) => {
    setFavorites(prev => {
      const newFavorites = [...prev, item];
      localStorage.setItem('favorites', JSON.stringify(newFavorites));
      return newFavorites;
    });
  }, []);

  const removeFavorite = useCallback((id: number, type: 'quote' | 'dream') => {
    setFavorites(prev => {
      const newFavorites = prev.filter(fav => !(fav.id === id && fav.type === type));
      localStorage.setItem('favorites', JSON.stringify(newFavorites));
      return newFavorites;
    });
  }, []);

  const isFavorite = useCallback((id: number, type: 'quote' | 'dream') => {
    return favorites.some(fav => fav.id === id && fav.type === type);
  }, [favorites]);

  const clearFavorites = useCallback(() => {
    setFavorites([]);
    localStorage.removeItem('favorites');
  }, []);

  const value = {
    darkMode,
    toggleDarkMode,
    fontSize,
    setFontSize: handleSetFontSize,
    favorites,
    addFavorite,
    removeFavorite,
    isFavorite,
    clearFavorites,
  };

  return <AppContext.Provider value={value}>{isClient ? children : null}</AppContext.Provider>;
}

export function useAppContext() {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useAppContext must be used within an AppProvider');
  }
  return context;
}
