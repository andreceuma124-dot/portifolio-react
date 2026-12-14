import { futuro } from "../data.js";

export default function Future() {
  return (
    <section id="futuro" className="future">
      <div className="wrap">
        <h2>O que eu quero para o futuro</h2>
        <ul>
          {futuro.map((item) => <li key={item}>{item}</li>)}
        </ul>
      </div>
    </section>
  );
}
