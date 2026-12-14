import { certificados } from "../data.js";

export default function Certificates() {
  return (
    <section id="certificados">
      <div className="wrap">
        <h2>Certificados</h2>
        <p className="sub">
          Cursos concluídos na Coursera, com identidade confirmada. Cada um tem link de verificação.
        </p>
        <ul className="certs">
          {certificados.map((c) => (
            <li className="cert" key={c.link}>
              <h3>{c.curso}</h3>
              <p>{c.instituicao}</p>
              <p>{c.data}</p>
              <a href={c.link} target="_blank" rel="noopener noreferrer">
                Verificar certificado
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
