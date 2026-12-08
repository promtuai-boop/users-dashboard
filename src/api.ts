import type { UsersResponse } from './types'

const BASE = 'https://dummyjson.com'

/**
 * dummyjson has 100 users. We load them once and do search / sort /
 * pagination on the client: the dataset is small, so this keeps the UI
 * instant and avoids the "request per keystroke" race conditions.
 */
export async function fetchAllUsers(signal?: AbortSignal): Promise<UsersResponse> {
  const res = await fetch(`${BASE}/users?limit=100`, { signal })

  if (!res.ok) {
    throw new Error(`Request failed: ${res.status} ${res.statusText}`)
  }

  return (await res.json()) as UsersResponse
}
