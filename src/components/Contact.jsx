import { contato } from "../data.js";

export default function Contact() {
  return (
    <section id="contato" className="contact">
      <div className="wrap">
        <h2>Contato</h2>
        <p className="sub">Tem uma vaga, um projeto ou só quer conversar? Escreva para mim.</p>
        <a className="big" href={`mailto:${contato.email}`}>{contato.email}</a>
        <ul>
          <li>
            GitHub:{" "}
            <a href={contato.github} target="_blank" rel="noopener noreferrer">
              github.com/andreceuma124-dot
            </a>
          </li>
        </ul>
      </div>
    </section>
  );
}
