import { useEffect, useState } from 'react'
import { messageFromUnknown } from '../services/errors'

export type LoadState<T> =
  | { status: 'idle' }
  | { status: 'loading' }
  | { status: 'success'; data: T }
  | { status: 'error'; message: string }

export function useApi<T>(enabled: boolean, loader: (signal: AbortSignal) => Promise<T>): LoadState<T> {
  const [state, setState] = useState<LoadState<T>>({ status: 'idle' })

  useEffect(() => {
    if (!enabled) {
      return
    }
    const controller = new AbortController()
    setState({ status: 'loading' })
    loader(controller.signal).then(
      (data) => {
        if (!controller.signal.aborted) {
          setState({ status: 'success', data })
        }
      },
      (error: unknown) => {
        if (controller.signal.aborted) {
          return
        }
        setState({ status: 'error', message: messageFromUnknown(error) })
      },
    )
    return () => controller.abort()
  }, [enabled, loader])

  return state
}
