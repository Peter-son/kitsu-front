import type { ReactNode } from 'react'
import type { LoadState } from '../hooks/useApi'

type QueryPanelProps<T> = {
  state: LoadState<T>
  children: (data: T) => ReactNode
}

export function QueryPanel<T>({ state, children }: QueryPanelProps<T>) {
  if (state.status === 'idle' || state.status === 'loading') {
    return (
      <p className="panel" role="status">
        Consultando a API…
      </p>
    )
  }
  if (state.status === 'error') {
    return (
      <p className="panel panel-error" role="alert">
        {state.message}
      </p>
    )
  }
  return children(state.data)
}
