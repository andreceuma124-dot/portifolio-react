import Card from '../components/Card.jsx'
import useFetch from '../hooks/useFetch.js'
import { getRepos, GITHUB_USER } from '../services/api.js'
import { projetos } from '../data/projetos.js'

const linkClasse = 'underline decoration-solda decoration-2 underline-offset-4'

// Só aparece se VITE_GITHUB_USER estiver configurado (veja o .env.example).
function RepositoriosGithub() {
  const { dados, carregando, erro } = useFetch(getRepos)

  return (
    <div className="mt-14">
      <h2 className="font-display text-2xl font-extrabold">Repositórios no GitHub</h2>
      <p className="mt-2 opacity-80">Lista atualizada automaticamente pela API do GitHub (usuário {GITHUB_USER}).</p>

      {carregando && <p className="mt-6" role="status">Carregando repositórios...</p>}
      {erro && (
        <p className="mt-6 rounded-md border-2 border-red-500 p-4" role="alert">
          Não foi possível carregar os repositórios. {erro}
        </p>
      )}
      {dados?.length === 0 && <p className="mt-6">Nenhum repositório público encontrado ainda.</p>}

      <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {dados?.map((r) => (
          <Card
            key={r.id}
            titulo={r.nome}
            rodape={<a className={linkClasse} href={r.url} target="_blank" rel="noreferrer">Ver no GitHub</a>}
          >
            <p>{r.descricao || 'Sem descrição.'}</p>
            <p className="mt-3 text-xs opacity-70">{r.linguagem || 'Linguagem não definida'}</p>
          </Card>
        ))}
      </div>
    </div>
  )
}

export default function Projetos() {
  return (
    <section>
      <h1 className="font-display text-4xl font-extrabold">Projetos</h1>
      <p className="mt-3 max-w-xl opacity-80">Alguns dos projetos que construí durante a graduação e por conta própria.</p>

      <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {projetos.map((p) => (
          <Card
            key={p.id}
            titulo={p.nome}
            rodape={<a className={linkClasse} href={p.url} target="_blank" rel="noreferrer">Ver código</a>}
          >
            <p>{p.descricao}</p>
            <p className="mt-3 text-xs opacity-70">{p.tecnologias.join(', ')}</p>
          </Card>
        ))}
      </div>

      {import.meta.env.VITE_GITHUB_USER && <RepositoriosGithub />}
    </section>
  )
}
