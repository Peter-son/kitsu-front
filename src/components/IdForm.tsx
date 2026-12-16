import { useId, useState, type FormEvent } from 'react'
import { validarId } from '../domain/validation'

type IdFormProps = {
  label: string
  hint?: string
  defaultValue?: string
  onSubmit: (id: string) => void
}

export function IdForm({ label, hint, defaultValue = '', onSubmit }: IdFormProps) {
  const hintId = useId()
  const [error, setError] = useState<string | null>(null)

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const id = String(data.get('id') ?? '').trim()
    const validation = validarId(id)
    setError(validation)
    if (validation) {
      return
    }
    onSubmit(id)
  }

  return (
    <form className="form" onSubmit={handleSubmit} noValidate>
      <label className="field">
        <span>{label}</span>
        <input
          name="id"
          inputMode="numeric"
          autoComplete="off"
          spellCheck={false}
          maxLength={10}
          defaultValue={defaultValue}
          aria-invalid={error !== null}
          aria-describedby={hint ? hintId : undefined}
          required
        />
      </label>
      <button type="submit">Consultar</button>
      {hint ? (
        <p id={hintId} className="hint">
          {hint}
        </p>
      ) : null}
      {error ? (
        <p className="panel panel-error" role="alert">
          {error}
        </p>
      ) : null}
    </form>
  )
}
