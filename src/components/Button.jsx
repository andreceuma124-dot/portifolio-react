import { Link } from 'react-router-dom'

const base =
  'inline-flex items-center justify-center rounded-md px-5 py-2.5 text-sm font-semibold transition-colors'
const variantes = {
  primario: 'bg-solda text-ink hover:bg-ink hover:text-solda dark:hover:bg-paper dark:hover:text-ink',
  contorno:
    'border-2 border-ink text-ink hover:bg-ink hover:text-paper dark:border-paper dark:text-paper dark:hover:bg-paper dark:hover:text-ink',
}

export default function Button({ to, href, variante = 'primario', children, ...resto }) {
  const classe = `${base} ${variantes[variante]}`
  if (to) return <Link to={to} className={classe} {...resto}>{children}</Link>
  if (href)
    return (
      <a href={href} className={classe} target="_blank" rel="noreferrer" {...resto}>
        {children}
      </a>
    )
  return <button className={classe} {...resto}>{children}</button>
}
