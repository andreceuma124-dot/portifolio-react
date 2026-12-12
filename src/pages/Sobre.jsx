import Card from '../components/Card.jsx'
import { perfil } from '../data/perfil.js'

export default function Sobre() {
  return (
    <section>
      <h1 className="font-display text-4xl font-extrabold">Sobre mim</h1>
      <div className="mt-6 max-w-2xl space-y-4 text-lg leading-relaxed">
        {perfil.sobre.map((p) => <p key={p}>{p}</p>)}
      </div>

      <h2 className="mt-12 font-display text-2xl font-extrabold">Habilidades</h2>
      <div className="mt-5 grid gap-4 md:grid-cols-3">
        {Object.entries(perfil.habilidades).map(([grupo, itens]) => (
          <Card key={grupo} titulo={grupo}>
            <ul className="list-inside list-disc space-y-1">
              {itens.map((i) => <li key={i}>{i}</li>)}
            </ul>
          </Card>
        ))}
      </div>
    </section>
  )
}
