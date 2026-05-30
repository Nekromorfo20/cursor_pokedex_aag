import { createContext, useContext, useEffect, useState } from "react";
import { STORAGE_KEYS } from "../utils/constants.js";
import { readJson, writeJson } from "../utils/storage.js";

const ThemeContext = createContext(null);

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState(() =>
    readJson(STORAGE_KEYS.theme, "dark")
  );

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    writeJson(STORAGE_KEYS.theme, theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));
  };

  const isDark = theme === "dark";

  return (
    <ThemeContext.Provider value={{ theme, isDark, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error("useTheme debe usarse dentro de ThemeProvider");
  return ctx;
}
