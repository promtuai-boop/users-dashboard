import { useEffect, useMemo, useState } from 'react'
import { useUsers } from './hooks/useUsers'
import { UsersTable } from './components/UsersTable'
import { UserDetails } from './components/UserDetails'
import { StateView } from './components/StateView'
import { Pagination } from './components/Pagination'
import type { SortDir, SortKey, User } from './types'
import './styles.css'

const PAGE_SIZE = 10

function fullName(user: User): string {
  return `${user.firstName} ${user.lastName}`
}

export default function App() {
  const { users, loading, error, reload } = useUsers()

  const [query, setQuery] = useState('')
  const [sortKey, setSortKey] = useState<SortKey>('name')
  const [sortDir, setSortDir] = useState<SortDir>('asc')
  const [page, setPage] = useState(1)
  const [selected, setSelected] = useState<User | null>(null)

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return users

    return users.filter(
      (user) =>
        fullName(user).toLowerCase().includes(q) ||
        user.email.toLowerCase().includes(q) ||
        user.company.name.toLowerCase().includes(q) ||
        user.address.country.toLowerCase().includes(q),
    )
  }, [users, query])

  const sorted = useMemo(() => {
    const result = [...filtered]
    result.sort((a, b) => {
      let cmp = 0
      if (sortKey === 'name') cmp = fullName(a).localeCompare(fullName(b))
      else if (sortKey === 'email') cmp = a.email.localeCompare(b.email)
      else cmp = a.age - b.age
      return sortDir === 'asc' ? cmp : -cmp
    })
    return result
  }, [filtered, sortKey, sortDir])

  const totalPages = Math.max(1, Math.ceil(sorted.length / PAGE_SIZE))
  const currentPage = Math.min(page, totalPages)
  const pageUsers = sorted.slice(
    (currentPage - 1) * PAGE_SIZE,
    currentPage * PAGE_SIZE,
  )

  useEffect(() => {
    setPage(1)
  }, [query, sortKey, sortDir])

  function toggleSort(key: SortKey) {
    if (key === sortKey) {
      setSortDir((dir) => (dir === 'asc' ? 'desc' : 'asc'))
    } else {
      setSortKey(key)
      setSortDir('asc')
    }
  }

  return (
    <main className="app">
      <header className="app__header">
        <div>
          <h1>Users Dashboard</h1>
          <p className="app__subtitle">React + TypeScript · dummyjson API</p>
        </div>
        <input
          className="search"
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search by name, email, company or country…"
          aria-label="Search users"
        />
      </header>

      {loading && <StateView kind="loading" />}

      {!loading && error && (
        <StateView kind="error" message={error} onRetry={reload} />
      )}

      {!loading && !error && sorted.length === 0 && (
        <StateView kind="empty" onReset={() => setQuery('')} />
      )}

      {!loading && !error && sorted.length > 0 && (
        <>
          <UsersTable
            users={pageUsers}
            sortKey={sortKey}
            sortDir={sortDir}
            onSort={toggleSort}
            onSelect={setSelected}
          />
          <Pagination
            page={currentPage}
            totalPages={totalPages}
            onChange={setPage}
          />
        </>
      )}

      {selected && (
        <UserDetails user={selected} onClose={() => setSelected(null)} />
      )}
    </main>
  )
}
