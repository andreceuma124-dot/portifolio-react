# Portfólio | André, Engenharia da Computação

Portfólio pessoal feito com React, Vite, Tailwind CSS e React Router. É a entrega parcial do projeto final: estrutura de pastas, componentes base, rotas, chamada de API e tema claro/escuro.

## Como rodar

```bash
npm install
cp .env.example .env   # coloque seu usuário do GitHub em VITE_GITHUB_USER
npm run dev
```

Para gerar a versão de deploy: `npm run build`.

## Estrutura de pastas

```
src/
├── components/   Button, Card, Header, Footer, Layout, ThemeToggle
├── pages/        Home, Sobre, Projetos, Contato, NotFound
├── services/     api.js (chamada à API do GitHub)
├── contexts/     ThemeContext.jsx (tema claro/escuro)
├── hooks/        useFetch.js
└── data/         perfil.js e projetos.js (textos e projetos em português)
```

## Escopo do projeto

- Apresentar quem eu sou e minhas habilidades.
- Listar projetos automaticamente a partir dos meus repositórios do GitHub.
- Oferecer formas de contato.
- Funcionar em celular e desktop, com tema claro e escuro.

Fica para as próximas etapas: páginas individuais de projeto, filtro por linguagem, formulário de contato e deploy.

## O que foi implementado

- **Parte 2:** React Router com `Layout` (Header, Footer e `Outlet`), 4 páginas ligadas ao menu, `services/api.js` com o `fetch` pronto e os componentes `Button` e `Card` estilizados com Tailwind.
- **Parte 3:** `ThemeContext` com a Context API. A escolha do tema fica salva no `localStorage` e vale para o app inteiro. Se não houver escolha salva, usa a preferência do sistema.

## Reflexão (Parte 4)

**Qual a importância de separar as páginas (`pages`), dos componentes reutilizáveis (`components`) e da lógica de API (`services`) em um projeto React que está crescendo?**

Cada pasta responde a uma pergunta diferente. Em `pages` fica o que cada rota mostra, em `components` ficam as peças visuais que se repetem, e em `services` fica a comunicação com o mundo de fora. Quando essas três coisas ficam misturadas, qualquer mudança vira risco: trocar a URL da API obriga a mexer em várias telas, e mudar o visual de um botão exige procurar cópias espalhadas.

Separando, o `Card` é escrito uma vez e usado em Sobre e Projetos. Se a API do GitHub mudar o formato da resposta, só o `api.js` precisa ser ajustado, porque as páginas recebem dados já tratados. Também fica mais fácil testar e achar bugs: erro de dado olha o `services`, erro de aparência olha o `components`. Por fim, o projeto fica legível para outras pessoas e para mim mesmo daqui a alguns meses, e cresce sem virar um arquivo gigante impossível de manter.
