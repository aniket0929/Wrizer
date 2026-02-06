import { atom } from "jotai"

export type Theme = 'dark' | 'light'

// Get initial theme from localStorage or default to 'dark'
const getInitialTheme = (): Theme => {
    if (typeof window !== 'undefined') {
        const saved = localStorage.getItem('wrizer-theme')
        if (saved === 'light' || saved === 'dark') {
            return saved
        }
    }
    return 'dark'
}

// Base theme atom
const themeBaseAtom = atom<Theme>(getInitialTheme())

// Theme atom with localStorage persistence
export const themeAtom = atom(
    (get) => get(themeBaseAtom),
    (_get, set, newTheme: Theme) => {
        set(themeBaseAtom, newTheme)
        localStorage.setItem('wrizer-theme', newTheme)

        // Apply theme class to document
        if (newTheme === 'light') {
            document.documentElement.classList.add('theme-light')
        } else {
            document.documentElement.classList.remove('theme-light')
        }
    }
)

// Toggle theme action atom
export const toggleThemeAtom = atom(null, (get, set) => {
    const currentTheme = get(themeBaseAtom)
    const newTheme: Theme = currentTheme === 'dark' ? 'light' : 'dark'
    set(themeAtom, newTheme)
})

// Initialize theme on app load
export const initializeTheme = () => {
    const theme = getInitialTheme()
    if (theme === 'light') {
        document.documentElement.classList.add('theme-light')
    }
}
