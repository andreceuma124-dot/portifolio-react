import Button from '../components/Button.jsx'
import { perfil } from '../data/perfil.js'

export default function Home() {
  return (
    <section className="py-8 md:py-16">
      <p className="mb-4 text-lg opacity-80">Estudante de {perfil.curso}</p>
      <h1 className="font-display text-5xl font-extrabold leading-[1.05] md:text-7xl">
        Olá, eu sou o {perfil.nome}.
      </h1>
      <p className="mt-6 max-w-xl text-xl leading-relaxed">{perfil.frase}</p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Button to="/projetos">Ver projetos</Button>
        <Button to="/contato" variante="contorno">Entrar em contato</Button>
      </div>
    </section>
  )
}
