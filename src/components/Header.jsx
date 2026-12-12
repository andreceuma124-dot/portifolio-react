import { NavLink } from 'react-router-dom'
import ThemeToggle from './ThemeToggle.jsx'

const links = [
  { to: '/', rotulo: 'Início' },
  { to: '/sobre', rotulo: 'Sobre' },
  { to: '/projetos', rotulo: 'Projetos' },
  { to: '/contato', rotulo: 'Contato' },
]

export default function Header() {
  return (
    <header className="border-b-2 border-ink/10 dark:border-paper/10">
      <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-3 px-5 py-4">
        <NavLink to="/" className="font-display text-xl font-extrabold">
          André<span className="text-solda">.</span>
        </NavLink>
        <nav aria-label="Principal" className="flex flex-wrap items-center gap-1">
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              end={l.to === '/'}
              className={({ isActive }) =>
                `rounded-md px-3 py-1.5 text-sm font-medium ${
                  isActive
                    ? 'bg-ink text-paper dark:bg-paper dark:text-ink'
                    : 'hover:bg-ink/10 dark:hover:bg-paper/10'
                }`
              }
            >
              {l.rotulo}
            </NavLink>
          ))}
          <ThemeToggle />
        </nav>
      </div>
    </header>
  )
}
