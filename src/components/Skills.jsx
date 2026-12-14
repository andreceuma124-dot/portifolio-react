import { skills } from "../data.js";

export default function Skills() {
  return (
    <section id="habilidades">
      <div className="wrap">
        <h2>Habilidades</h2>
        <p className="sub">As ferramentas que estudei e usei nos meus projetos.</p>
        <div className="skills">
          {skills.map((s) => (
            <div className="skill" key={s.nome}>
              <b>{s.nome}</b>
              <span>{s.detalhe}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
