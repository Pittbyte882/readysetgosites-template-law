"use client"

import { createContext, useContext, useState, ReactNode } from "react"
import { siteConfig } from "@/config/site"

export type Theme = "prestige" | "minimal" | "modern" | "dark" | "forest" | "ivory" | "slate" | "burgundy"

interface ThemeContextType {
  theme: Theme
  setTheme: (t: Theme) => void
  isDark: boolean
}

const ThemeContext = createContext<ThemeContextType>({
  theme: siteConfig.defaultTheme as Theme,
  setTheme: () => {},
  isDark: false,
})

const darkThemes: Theme[] = ["dark"]

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<Theme>(siteConfig.defaultTheme as Theme)


  const themeClass: Record<Theme, string> = {
    prestige: "",
    minimal: "theme-minimal",
    modern: "theme-modern",
    dark: "theme-dark",
    forest: "theme-forest",
    ivory: "theme-ivory",
    slate: "theme-slate",
    burgundy: "theme-burgundy",
  }

  return (
    <ThemeContext.Provider value={{ theme, setTheme, isDark: darkThemes.includes(theme) }}>
      <div className={themeClass[theme]} style={{ minHeight: "100vh", background: "var(--background)" }}>
        {children}
      </div>
    </ThemeContext.Provider>
  )
}

export function useTheme() {
  return useContext(ThemeContext)
}