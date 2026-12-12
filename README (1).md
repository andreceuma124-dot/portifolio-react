# Portfólio do André

Site de portfólio de um estudante de Engenharia da Computação, feito com React, Tailwind CSS e React Router. Reúne apresentação pessoal, habilidades, projetos e formas de contato, com tema claro e escuro.

**Site no ar:** _coloque aqui o link do deploy, quando publicar_

## Tecnologias

- [React](https://react.dev/) 18
- [Vite](https://vitejs.dev/)
- [Tailwind CSS](https://tailwindcss.com/) 3
- [React Router](https://reactrouter.com/) 6
- API pública do [GitHub](https://docs.github.com/pt/rest)

## Funcionalidades

- Navegação entre 4 páginas: Início, Sobre, Projetos e Contato, além de uma página 404.
- Layout principal com Header, Footer e `Outlet`, compartilhado por todas as rotas.
- Tema claro e escuro em todo o app, com a escolha salva no `localStorage`. Na primeira visita, usa a preferência do sistema.
- Lista de projetos pessoais e, opcionalmente, dos repositórios do GitHub buscados pela API, com estados de carregamento e de erro.
- Componentes reutilizáveis (`Button`, `Card`) estilizados com Tailwind.
- Layout responsivo e com foco visível para navegação por teclado.

## Como rodar o projeto

Pré-requisito: [Node.js](https://nodejs.org/) 18 ou superior.

```bash
# 1. Clone o repositório
git clone https://github.com/seu-usuario/portfolio-andre.git
cd portfolio-andre

# 2. Instale as dependências
npm install

# 3. Configure seu usuário do GitHub
cp .env.example .env
# edite o arquivo .env e preencha VITE_GITHUB_USER

# 4. Inicie o servidor de desenvolvimento
npm run dev
```

O site abre em `http://localhost:5173`.

Para gerar a versão de produção:

```bash
npm run build
npm run preview
```

## Estrutura de pastas

```
src/
├── components/   Button, Card, Header, Footer, Layout, ThemeToggle
├── pages/        Home, Sobre, Projetos, Contato, NotFound
├── services/     api.js (chamadas à API do GitHub)
├── contexts/     ThemeContext.jsx (tema claro e escuro)
├── hooks/        useFetch.js (busca de dados com loading e erro)
└── data/         perfil.js e projetos.js (textos e projetos)
```

## Como personalizar

- **Dados pessoais, bio e habilidades:** edite `src/data/perfil.js`.
- **Projetos exibidos:** edite `src/data/projetos.js`.
- **Repositórios do GitHub:** defina `VITE_GITHUB_USER` no arquivo `.env`. A seção "Repositórios no GitHub" da página de Projetos só aparece quando essa variável está definida.
- **Cores e fontes:** ajuste `tailwind.config.js`.

## Decisões de arquitetura

- **Rotas aninhadas:** o `Layout` renderiza Header e Footer uma vez só, e o `Outlet` troca apenas o conteúdo da página.
- **Context API para o tema:** o `ThemeContext` guarda o tema atual e a função de alternar, assim qualquer componente acessa o tema sem passar props de um nível para outro.
- **Camada de serviços:** toda chamada de rede fica em `services/api.js`. As páginas recebem dados já tratados e não conhecem URLs nem o formato da resposta da API.
- **Dados separados da interface:** textos e projetos ficam em `src/data`, então atualizar o conteúdo não exige mexer nos componentes.

## Reflexão

**Qual a importância de separar as páginas (`pages`), dos componentes reutilizáveis (`components`) e da lógica de API (`services`) em um projeto React que está crescendo?**

Cada pasta responde a uma pergunta diferente. Em `pages` fica o que cada rota mostra, em `components` ficam as peças visuais que se repetem, e em `services` fica a comunicação com o mundo de fora. Quando essas três coisas ficam misturadas, qualquer mudança vira risco: trocar a URL da API obriga a mexer em várias telas, e mudar o visual de um botão exige procurar cópias espalhadas.

Separando, o `Card` é escrito uma vez e usado em Sobre e Projetos. Se a API do GitHub mudar o formato da resposta, só o `api.js` precisa ser ajustado, porque as páginas recebem dados já tratados. Também fica mais fácil testar e achar bugs: erro de dado olha o `services`, erro de aparência olha o `components`. Por fim, o projeto fica legível para outras pessoas e para mim mesmo daqui a alguns meses, e cresce sem virar um arquivo gigante impossível de manter.

## Próximos passos

- Páginas individuais para cada projeto.
- Filtro de projetos por tecnologia.
- Formulário de contato.
- Deploy na Vercel ou Netlify.

## Autor

**André**, estudante de Engenharia da Computação.

- GitHub: [github.com/seu-usuario](https://github.com/seu-usuario)
- LinkedIn: [linkedin.com/in/seu-usuario](https://www.linkedin.com/in/seu-usuario)
