import type { SortDir, SortKey, User } from '../types'

interface UsersTableProps {
  users: User[]
  sortKey: SortKey
  sortDir: SortDir
  onSort: (key: SortKey) => void
  onSelect: (user: User) => void
}

function fullName(user: User): string {
  return `${user.firstName} ${user.lastName}`
}

function ariaSort(key: SortKey, sortKey: SortKey, sortDir: SortDir) {
  if (key !== sortKey) return 'none' as const
  return sortDir === 'asc' ? ('ascending' as const) : ('descending' as const)
}

function indicator(key: SortKey, sortKey: SortKey, sortDir: SortDir) {
  if (key !== sortKey) return ''
  return sortDir === 'asc' ? ' ▲' : ' ▼'
}

export function UsersTable({
  users,
  sortKey,
  sortDir,
  onSort,
  onSelect,
}: UsersTableProps) {
  return (
    <div className="table-wrap">
      <table className="users">
        <thead>
          <tr>
            <th scope="col" aria-sort={ariaSort('name', sortKey, sortDir)}>
              <button className="th-btn" onClick={() => onSort('name')}>
                User{indicator('name', sortKey, sortDir)}
              </button>
            </th>
            <th scope="col" aria-sort={ariaSort('email', sortKey, sortDir)}>
              <button className="th-btn" onClick={() => onSort('email')}>
                Email{indicator('email', sortKey, sortDir)}
              </button>
            </th>
            <th scope="col" aria-sort={ariaSort('age', sortKey, sortDir)}>
              <button className="th-btn" onClick={() => onSort('age')}>
                Age{indicator('age', sortKey, sortDir)}
              </button>
            </th>
            <th scope="col">Company</th>
            <th scope="col">Country</th>
          </tr>
        </thead>
        <tbody>
          {users.map((user) => (
            <tr
              key={user.id}
              tabIndex={0}
              onClick={() => onSelect(user)}
              onKeyDown={(event) => {
                if (event.key === 'Enter' || event.key === ' ') {
                  event.preventDefault()
                  onSelect(user)
                }
              }}
            >
              <td data-label="User">
                <div className="user-cell">
                  <img src={user.image} alt="" className="avatar" loading="lazy" />
                  <span>{fullName(user)}</span>
                </div>
              </td>
              <td data-label="Email">{user.email}</td>
              <td data-label="Age">{user.age}</td>
              <td data-label="Company">{user.company?.name ?? '—'}</td>
              <td data-label="Country">{user.address?.country ?? '—'}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
