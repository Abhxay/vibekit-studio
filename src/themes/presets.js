// VibeKit Studio — Theme Presets
// Each theme defines the CSS variable values + metadata

export const THEMES = {
  minimal: {
    id: 'minimal',
    name: 'Minimal / Editorial',
    emoji: '◻️',
    description: 'Clean white space, serif headings, quiet authority',
    preview: {
      bg: '#fafafa',
      surface: '#ffffff',
      text: '#1a1a1a',
      accent: '#111111',
    },
    googleFonts: 'Playfair+Display:wght@400;700&family=Source+Sans+3:wght@300;400;600',
  },

  neobrutал: {
    id: 'neobrutал',
    name: 'Neo-Brutal',
    emoji: '⚡',
    description: 'Yellow chaos, hard borders, zero compromise',
    preview: {
      bg: '#f5f500',
      surface: '#ffffff',
      text: '#000000',
      accent: '#ff2d55',
    },
    googleFonts: 'Space+Grotesk:wght@400;600;700',
  },

  darkneon: {
    id: 'darkneon',
    name: 'Dark / Neon',
    emoji: '🌌',
    description: 'Deep space vibes, glowing purples, futuristic type',
    preview: {
      bg: '#0a0a0f',
      surface: '#13131f',
      text: '#e2e2ff',
      accent: '#a855f7',
    },
    googleFonts: 'Orbitron:wght@400;700&family=Rajdhani:wght@400;600',
  },

  pastel: {
    id: 'pastel',
    name: 'Pastel / Soft',
    emoji: '🌸',
    description: 'Lilac dreams, rounded edges, gentle warmth',
    preview: {
      bg: '#fdf4ff',
      surface: '#ffffff',
      text: '#4a4a6a',
      accent: '#c084fc',
    },
    googleFonts: 'Nunito:wght@300;400;600;700',
  },

  luxury: {
    id: 'luxury',
    name: 'Luxury / Serif',
    emoji: '✦',
    description: 'Gold on obsidian, old-money refinement, Garamond gravitas',
    preview: {
      bg: '#0f0e0b',
      surface: '#1a1812',
      text: '#e8d5a3',
      accent: '#c9a84c',
    },
    googleFonts: 'Cormorant+Garamond:wght@300;400;600&family=EB+Garamond:wght@400;500',
  },

  retro: {
    id: 'retro',
    name: 'Retro / Pixel',
    emoji: '👾',
    description: '8-bit nostalgia, pixel fonts, arcade energy',
    preview: {
      bg: '#1a1a2e',
      surface: '#16213e',
      text: '#eef2ff',
      accent: '#e94560',
    },
    googleFonts: 'Press+Start+2P&family=VT323:wght@400',
  },
}

export const THEME_LIST = Object.values(THEMES)

export const DEFAULT_THEME = 'minimal'

export function getTheme(id) {
  return THEMES[id] || THEMES[DEFAULT_THEME]
}

// Build a Google Fonts URL for a given theme
export function getThemeFontUrl(themeId) {
  const theme = getTheme(themeId)
  if (!theme.googleFonts) return null
  return `https://fonts.googleapis.com/css2?family=${theme.googleFonts}&display=swap`
}
