import { useTheme } from '../contexts/ThemeContext.jsx'

export default function ThemeToggle() {
  const { tema, alternarTema } = useTheme()
  const escuro = tema === 'dark'
  return (
    <button
      onClick={alternarTema}
      aria-pressed={escuro}
      className="rounded-md border-2 border-ink/20 px-3 py-1.5 text-sm font-medium hover:border-solda dark:border-paper/30"
    >
      {escuro ? 'Tema claro' : 'Tema escuro'}
    </button>
  )
}
