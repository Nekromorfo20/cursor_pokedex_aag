import { createContext, useCallback, useContext, useState } from "react";
import { STORAGE_KEYS } from "../utils/constants.js";
import { readJson, writeJson } from "../utils/storage.js";

const FavoritesContext = createContext(null);

export function FavoritesProvider({ children }) {
  const [favorites, setFavorites] = useState(() =>
    readJson(STORAGE_KEYS.favorites, [])
  );

  const isFavorite = useCallback(
    (id) => favorites.includes(Number(id)),
    [favorites]
  );

  const toggleFavorite = useCallback(
    (id) => {
      const numId = Number(id);
      setFavorites((prev) => {
        const next = prev.includes(numId)
          ? prev.filter((f) => f !== numId)
          : [...prev, numId].sort((a, b) => a - b);
        writeJson(STORAGE_KEYS.favorites, next);
        return next;
      });
    },
    []
  );

  return (
    <FavoritesContext.Provider
      value={{ favorites, isFavorite, toggleFavorite }}
    >
      {children}
    </FavoritesContext.Provider>
  );
}

export function useFavorites() {
  const ctx = useContext(FavoritesContext);
  if (!ctx) {
    throw new Error("useFavorites debe usarse dentro de FavoritesProvider");
  }
  return ctx;
}
