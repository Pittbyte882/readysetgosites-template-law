'use client'

import * as React from 'react'
import { Check, Palette } from 'lucide-react'
import { cn } from '@/lib/utils'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuLabel,
  DropdownMenuSeparator,
} from '@/components/ui/dropdown-menu'
import { Button } from '@/components/ui/button'

const themes = [
  { 
    id: 'minimal', 
    name: 'Clean Minimal', 
    description: 'Pure white with gold accent',
    colors: ['#ffffff', '#1a1a1a', '#c9a227']
  },
  { 
    id: 'prestige', 
    name: 'Classic Prestige', 
    description: 'Navy, gold & white',
    colors: ['#1e3a5f', '#c9a227', '#ffffff']
  },
  { 
    id: 'modern', 
    name: 'Modern Professional', 
    description: 'Charcoal & white',
    colors: ['#2d2d2d', '#ffffff', '#404040']
  },
  { 
    id: 'dark', 
    name: 'Sophisticated Dark', 
    description: 'Near black with champagne',
    colors: ['#1c1917', '#d4c4a8', '#f5f5f0']
  },
  { 
    id: 'forest', 
    name: 'Deep Forest', 
    description: 'Dark green, gold & cream',
    colors: ['#2d4a3e', '#c9a227', '#f5f0e8']
  },
  { 
    id: 'ivory', 
    name: 'Warm Ivory', 
    description: 'Cream with bronze',
    colors: ['#f8f4ed', '#8b6914', '#5c4a1f']
  },
  { 
    id: 'steel', 
    name: 'Steel Blue', 
    description: 'Professional blue tones',
    colors: ['#3d5a80', '#ffffff', '#98c1d9']
  },
  { 
    id: 'burgundy', 
    name: 'Burgundy Classic', 
    description: 'Deep red with gold',
    colors: ['#722f37', '#c9a227', '#faf7f2']
  },
]

export function ThemeSwitcher() {
  const [currentTheme, setCurrentTheme] = React.useState('minimal')

  const handleThemeChange = (themeId: string) => {
    setCurrentTheme(themeId)
    document.documentElement.setAttribute('data-theme', themeId)
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button 
          variant="outline" 
          size="sm"
          className="gap-2 border-foreground/20 bg-background/80 backdrop-blur-sm hover:bg-accent/10"
        >
          <Palette className="size-4" />
          <span className="hidden sm:inline">Theme</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-64">
        <DropdownMenuLabel className="font-serif">Color Themes</DropdownMenuLabel>
        <DropdownMenuSeparator />
        {themes.map((theme) => (
          <DropdownMenuItem
            key={theme.id}
            onClick={() => handleThemeChange(theme.id)}
            className="flex items-center gap-3 cursor-pointer py-3"
          >
            <div className="flex gap-0.5">
              {theme.colors.map((color, i) => (
                <div
                  key={i}
                  className="size-4 first:rounded-l-sm last:rounded-r-sm border border-foreground/10"
                  style={{ backgroundColor: color }}
                />
              ))}
            </div>
            <div className="flex-1">
              <div className="font-medium text-sm">{theme.name}</div>
              <div className="text-xs text-muted-foreground">{theme.description}</div>
            </div>
            {currentTheme === theme.id && (
              <Check className="size-4 text-accent" />
            )}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
