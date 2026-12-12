// Toda a comunicação com APIs externas fica aqui.
// As páginas só chamam estas funções e não sabem nada sobre URLs ou formato da resposta.
const BASE_URL = 'https://api.github.com'
export const GITHUB_USER = import.meta.env.VITE_GITHUB_USER || 'octocat'

export async function getRepos(usuario = GITHUB_USER) {
  const res = await fetch(`${BASE_URL}/users/${usuario}/repos?sort=updated&per_page=12`)
  if (!res.ok) throw new Error(`O GitHub respondeu com erro ${res.status}.`)
  const dados = await res.json()

  return dados
    .filter((r) => !r.fork)
    .map((r) => ({
      id: r.id,
      nome: r.name,
      descricao: r.description,
      linguagem: r.language,
      estrelas: r.stargazers_count,
      url: r.html_url,
    }))
}
