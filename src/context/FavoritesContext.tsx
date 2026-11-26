import React, { createContext, useContext, useEffect, useState } from 'react';

interface FavoritesContextType {
  favorites: string[];
  recentTools: string[];
  toggleFavorite: (toolId: string) => void;
  isFavorite: (toolId: string) => boolean;
  addRecentTool: (toolId: string) => void;
  clearRecents: () => void;
}

const FavoritesContext = createContext<FavoritesContextType | undefined>(undefined);

export const FavoritesProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [favorites, setFavorites] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('ath_favorites');
      return saved ? JSON.parse(saved) : ['emi-calculator', 'gst-calculator', 'cgpa-calculator', 'gst-invoice-generator', 'word-counter', 'image-resizer'];
    } catch {
      return [];
    }
  });

  const [recentTools, setRecentTools] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('ath_recents');
      return saved ? JSON.parse(saved) : ['emi-calculator', 'percentage-calculator', 'age-calculator', 'word-counter'];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem('ath_favorites', JSON.stringify(favorites));
  }, [favorites]);

  useEffect(() => {
    localStorage.setItem('ath_recents', JSON.stringify(recentTools));
  }, [recentTools]);

  const toggleFavorite = (toolId: string) => {
    setFavorites(prev => 
      prev.includes(toolId) ? prev.filter(id => id !== toolId) : [...prev, toolId]
    );
  };

  const isFavorite = (toolId: string) => favorites.includes(toolId);

  const addRecentTool = (toolId: string) => {
    setRecentTools(prev => {
      const filtered = prev.filter(id => id !== toolId);
      return [toolId, ...filtered].slice(0, 10);
    });
  };

  const clearRecents = () => {
    setRecentTools([]);
  };

  return (
    <FavoritesContext.Provider value={{ favorites, recentTools, toggleFavorite, isFavorite, addRecentTool, clearRecents }}>
      {children}
    </FavoritesContext.Provider>
  );
};

export const useFavorites = () => {
  const context = useContext(FavoritesContext);
  if (!context) throw new Error('useFavorites must be used within a FavoritesProvider');
  return context;
};
