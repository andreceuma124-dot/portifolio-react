import { useEffect, useState } from 'react'

// Roda uma função assíncrona e devolve { dados, carregando, erro }.
export default function useFetch(funcao) {
  const [estado, setEstado] = useState({ dados: null, carregando: true, erro: null })

  useEffect(() => {
    let ativo = true
    funcao()
      .then((dados) => ativo && setEstado({ dados, carregando: false, erro: null }))
      .catch((e) => ativo && setEstado({ dados: null, carregando: false, erro: e.message }))
    return () => {
      ativo = false
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return estado
}
