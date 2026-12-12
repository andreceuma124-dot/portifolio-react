import Button from '../components/Button.jsx'

export default function NotFound() {
  return (
    <section>
      <h1 className="font-display text-4xl font-extrabold">Página não encontrada</h1>
      <p className="mt-4">O endereço não existe neste portfólio.</p>
      <div className="mt-6"><Button to="/">Voltar ao início</Button></div>
    </section>
  )
}
