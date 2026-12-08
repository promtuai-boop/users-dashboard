import { useEffect } from 'react'
import type { User } from '../types'

interface UserDetailsProps {
  user: User
  onClose: () => void
}

export function UserDetails({ user, onClose }: UserDetailsProps) {
  useEffect(() => {
    function handleKey(event: KeyboardEvent) {
      if (event.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [onClose])

  return (
    <div className="modal-overlay" onClick={onClose} role="presentation">
      <div
        className="modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="user-details-name"
        onClick={(event) => event.stopPropagation()}
      >
        <button className="modal__close" onClick={onClose} aria-label="Close details">
          ✕
        </button>

        <img src={user.image} alt="" className="modal__avatar" />
        <h2 id="user-details-name">
          {user.firstName} {user.lastName}
        </h2>

        <dl className="details">
          <div>
            <dt>Email</dt>
            <dd>{user.email}</dd>
          </div>
          <div>
            <dt>Age</dt>
            <dd>{user.age}</dd>
          </div>
          <div>
            <dt>Phone</dt>
            <dd>{user.phone}</dd>
          </div>
          <div>
            <dt>Company</dt>
            <dd>{user.company?.name ?? '—'}</dd>
          </div>
          <div>
            <dt>Title</dt>
            <dd>{user.company?.title ?? '—'}</dd>
          </div>
          <div>
            <dt>City</dt>
            <dd>{user.address?.city ?? '—'}</dd>
          </div>
          <div>
            <dt>Country</dt>
            <dd>{user.address?.country ?? '—'}</dd>
          </div>
        </dl>
      </div>
    </div>
  )
}
