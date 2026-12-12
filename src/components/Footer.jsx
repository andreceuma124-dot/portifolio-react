import { perfil } from '../data/perfil.js'

export default function Footer() {
  return (
    <footer className="border-t-2 border-ink/10 dark:border-paper/10">
      <div className="mx-auto flex max-w-5xl flex-wrap justify-between gap-2 px-5 py-6 text-sm opacity-80">
        <p>© {new Date().getFullYear()} {perfil.nome}. {perfil.curso}.</p>
        <a className="underline decoration-solda decoration-2 underline-offset-4" href={perfil.contato.github} target="_blank" rel="noreferrer">
          GitHub
        </a>
      </div>
    </footer>
  )
}
