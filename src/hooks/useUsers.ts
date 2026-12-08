import { useCallback, useEffect, useState } from 'react'
import { fetchAllUsers } from '../api'
import type { User } from '../types'

interface UseUsersResult {
  users: User[]
  loading: boolean
  error: string | null
  reload: () => void
}

export function useUsers(): UseUsersResult {
  const [users, setUsers] = useState<User[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const load = useCallback((signal?: AbortSignal) => {
    setLoading(true)
    setError(null)

    fetchAllUsers(signal)
      .then((res) => {
        setUsers(res.users)
      })
      .catch((err: unknown) => {
        if (err instanceof DOMException && err.name === 'AbortError') return
        setError(err instanceof Error ? err.message : 'Failed to load users')
      })
      .finally(() => {
        setLoading(false)
      })
  }, [])

  useEffect(() => {
    const controller = new AbortController()
    load(controller.signal)
    return () => controller.abort()
  }, [load])

  const reload = useCallback(() => load(), [load])

  return { users, loading, error, reload }
}
