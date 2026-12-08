# Users Dashboard

A small, production-minded users dashboard: search, sort, pagination, a
details modal, and loading / error / empty states. Built as a test task.

**Stack:** React 18 + TypeScript + Vite. No UI library — plain CSS to keep the
bundle small and the behaviour obvious.

## Features

- Loads users from [dummyjson.com/users](https://dummyjson.com/users).
- Live search by name, email, company and country.
- Sort by name, email or age (asc/desc), with `aria-sort` on the headers.
- Client-side pagination (10 per page).
- User details in a modal (Esc to close, click outside to close).
- Loading, error (with retry) and empty (with reset) states.
- Responsive: table turns into stacked cards on small screens.
- Accessible: real `<button>`s, keyboard-navigable rows, labelled search.

## Run it

```bash
npm install
npm run dev
```

Open the printed local URL (usually `http://localhost:5173`).

Production build:

```bash
npm run build
npm run preview
```

## Why it is built this way

- **Fetch once, filter/sort/paginate on the client.** dummyjson returns 100
  users — small enough to keep in memory. Doing the work on the client means
  the search is instant and there is no request-per-keystroke race condition.
  If the dataset grew to thousands, I would move search and pagination to the
  server behind a `limit/skip` API and keep a `debounce`.
- **`AbortController` + cleanup** in the data hook, so a late response cannot
  overwrite a newer one, and state is not set after unmount.
- **Derived state via `useMemo`** for the filtered and sorted lists, so the
  expensive sort runs only when users, query or sort change — not on every
  render.
- **Search state resets pagination**, so you never land on an empty page after
  narrowing the results.
- **Safe CSV/keys:** rows are keyed by `user.id` (never the array index).
- **Accessibility:** interactive elements are buttons; rows are focusable and
  activate on Enter/Space; the modal traps focus context and closes on Esc;
  avatars are decorative (`alt=""`).

## Structure

```
src/
  api.ts               — one fetch helper
  types.ts             — User / response types
  hooks/useUsers.ts    — load users with abort + error handling
  App.tsx              — search, sort, pagination, states
  components/
    UsersTable.tsx     — sortable table
    UserDetails.tsx    — modal
    StateView.tsx      — loading / error / empty
    Pagination.tsx     — prev / next
  styles.css           — layout + responsive
```

## Screenshots

Responsive view (mobile / narrow window, `≤720px` — cards + pagination):

![Mobile view 1](docs/mobile-1.png)
![Mobile view 2](docs/mobile-2.png)
![Mobile view 3](docs/mobile-3.png)

> Optional: add `docs/desktop.png` (window wider than 1000px) showing the table layout.
