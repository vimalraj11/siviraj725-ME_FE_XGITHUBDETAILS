import { useState } from 'react'
import UserCard from './components/UserCard.jsx'
import { fetchUser } from './utils/api.js'

export default function App() {
  const [username, setUsername] = useState('')
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  // A form submit covers both the Search button and the Enter key.
  const handleSubmit = (e) => {
    e.preventDefault()
    const name = username.trim()
    setUser(null)
    setError('')

    if (!name) {
      setError('Please enter a GitHub username.')
      return
    }

    setLoading(true)
    fetchUser(name)
      .then((data) => setUser(data))
      .catch((err) =>
        setError(
          err.status === 404
            ? 'User not found. Please try another username.'
            : 'Could not fetch user details. Please try again.',
        ),
      )
      .finally(() => setLoading(false))
  }

  return (
    <main className="app">
      <section className="card finder">
        <h1 className="title">GitHub User Finder</h1>
        <p className="muted">Search a GitHub username to see profile details.</p>

        <form className="search" onSubmit={handleSubmit}>
          <input
            type="text"
            name="username"
            placeholder="Enter GitHub username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />
          <button type="submit" className="btn btn-primary" disabled={loading}>
            {loading ? 'Searching...' : 'Search'}
          </button>
        </form>

        {error && (
          <div className="alert" role="alert">
            {error}
          </div>
        )}

        {user && <UserCard user={user} />}

        {!loading && !error && !user && (
          <p className="empty">No user yet. Try searching for &apos;octocat&apos;.</p>
        )}
      </section>
    </main>
  )
}
