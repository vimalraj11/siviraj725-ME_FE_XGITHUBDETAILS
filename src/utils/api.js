const BASE_URL = 'https://api.github.com'

async function getJSON(url) {
  const res = await fetch(url)
  if (!res.ok) {
    const error = new Error(`Request failed (${res.status})`)
    error.status = res.status
    throw error
  }
  return res.json()
}

export const fetchUser = (username) => getJSON(`${BASE_URL}/users/${encodeURIComponent(username)}`)
