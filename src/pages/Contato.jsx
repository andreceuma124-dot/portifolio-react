import Button from '../components/Button.jsx'
import { perfil } from '../data/perfil.js'

export default function Contato() {
  const { email, github, linkedin } = perfil.contato
  return (
    <section>
      <h1 className="font-display text-4xl font-extrabold">Contato</h1>
      <p className="mt-4 max-w-xl text-lg">
        Estou aberto a estágios, projetos e conversas sobre tecnologia. O e-mail é o caminho mais rápido.
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Button href={`mailto:${email}`}>Enviar e-mail</Button>
        <Button href={github} variante="contorno">GitHub</Button>
        <Button href={linkedin} variante="contorno">LinkedIn</Button>
      </div>
    </section>
  )
}
