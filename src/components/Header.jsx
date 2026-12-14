const links = [
  ["#habilidades", "Habilidades"],
  ["#projetos", "Projetos"],
  ["#certificados", "Certificados"],
  ["#futuro", "Futuro"],
  ["#contato", "Contato"],
];

export default function Header() {
  return (
    <header className="hero">
      <div className="wrap">
        <nav aria-label="Principal">
          {links.map(([href, texto]) => (
            <a key={href} href={href}>{texto}</a>
          ))}
        </nav>
        <h1>André<br />Felipe</h1>
        <div className="dim" aria-hidden="true">
          <span>Engenharia</span><i></i><span>Código</span>
        </div>
        <p className="lead">
          Estudante de Engenharia que programa. Gosto de pegar um problema real e
          transformar em uma interface que funciona, com Python, JavaScript e React.
        </p>
        <a className="btn primary" href="#projetos">Ver projetos</a>
        <a className="btn ghost" href="#contato">Falar comigo</a>
      </div>
    </header>
  );
}
