import { useSetAtom, useAtomValue } from 'jotai'
import { toggleThemeAtom, themeAtom } from '@renderer/store/themeStore'
import { LuSun, LuMoon } from 'react-icons/lu'

const ThemeToggleButton = () => {
  const toggleTheme = useSetAtom(toggleThemeAtom)
  const theme = useAtomValue(themeAtom)

  return (
    <button
      onClick={toggleTheme}
      className="fixed bottom-6 left-6 p-3 rounded-full 
        bg-[var(--bg-secondary)] hover:bg-[var(--bg-hover)]
        transition-colors duration-200 
        shadow-lg backdrop-blur-sm
        border border-[var(--border-color)]"
      title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
      aria-label="Toggle theme"
    >
      {theme === 'dark' ? (
        <LuSun className="w-5 h-5 text-white" />
      ) : (
        <LuMoon className="w-5 h-5 text-black" />
      )}
    </button>
  )
}

export default ThemeToggleButton
