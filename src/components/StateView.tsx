interface StateViewProps {
  kind: 'loading' | 'error' | 'empty'
  message?: string
  onRetry?: () => void
  onReset?: () => void
}

export function StateView({ kind, message, onRetry, onReset }: StateViewProps) {
  if (kind === 'loading') {
    return (
      <div className="state">
        <div className="spinner" aria-hidden="true" />
        <p>Loading users…</p>
      </div>
    )
  }

  if (kind === 'error') {
    return (
      <div className="state state--error" role="alert">
        <p>{message ?? 'Something went wrong.'}</p>
        {onRetry && (
          <button className="btn" onClick={onRetry}>
            Try again
          </button>
        )}
      </div>
    )
  }

  return (
    <div className="state">
      <p>No users match your search.</p>
      {onReset && (
        <button className="btn" onClick={onReset}>
          Clear search
        </button>
      )}
    </div>
  )
}
