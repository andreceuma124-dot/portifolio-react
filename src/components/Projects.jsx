import { projetos } from "../data.js";

export default function Projects() {
  return (
    <section id="projetos">
      <div className="wrap">
        <h2>Projetos</h2>
        <p className="sub">Trabalhos publicados e funcionando online.</p>
        <div className="projects">
          {projetos.map((p) => (
            <article className="card" key={p.titulo}>
              <h3>{p.titulo}</h3>
              <p>{p.descricao}</p>
              <div className="tags">
                {p.tags.map((t) => <span key={t}>{t}</span>)}
              </div>
              <a className="go" href={p.link} target="_blank" rel="noopener noreferrer">
                Abrir projeto
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
