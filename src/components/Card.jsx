export default function Card({ titulo, rodape, children }) {
  return (
    <article className="flex flex-col rounded-md border-2 border-ink/15 bg-white/60 p-5 dark:border-paper/20 dark:bg-white/5">
      <h3 className="font-display text-lg font-extrabold">{titulo}</h3>
      <div className="mt-2 flex-1 text-sm leading-relaxed opacity-90">{children}</div>
      {rodape && <div className="mt-4 text-sm font-medium">{rodape}</div>}
    </article>
  )
}
