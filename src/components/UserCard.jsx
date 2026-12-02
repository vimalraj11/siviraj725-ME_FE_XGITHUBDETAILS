// GitHub returns blog links with or without "https://", so add it when missing.
const toUrl = (link) => (/^https?:\/\//i.test(link) ? link : `https://${link}`)

export default function UserCard({ user }) {
  return (
    <div className="user">
      <div className="user-head">
        <img className="avatar" src={user.avatar_url} alt={`${user.login} avatar`} />
        <div className="user-names">
          <h2 className="user-name">{user.name || user.login}</h2>
          <span className="muted">@{user.login}</span>
        </div>
      </div>

      {user.bio && <p className="user-bio">{user.bio}</p>}

      <div className="stats">
        <div className="stat">
          <span className="stat-value">{user.followers}</span>
          <span className="muted">Followers</span>
        </div>
        <div className="stat">
          <span className="stat-value">{user.following}</span>
          <span className="muted">Following</span>
        </div>
        <div className="stat">
          <span className="stat-value">{user.public_repos}</span>
          <span className="muted">Repos</span>
        </div>
      </div>

      <ul className="details">
        <li>
          <span className="muted">Location</span>
          <span>{user.location || 'Not available'}</span>
        </li>
        <li>
          <span className="muted">Company</span>
          <span>{user.company || 'Not available'}</span>
        </li>
        <li>
          <span className="muted">Blog</span>
          {user.blog ? (
            <a href={toUrl(user.blog)} target="_blank" rel="noreferrer">
              {user.blog}
            </a>
          ) : (
            <span>Not available</span>
          )}
        </li>
      </ul>

      <a className="btn btn-outline" href={user.html_url} target="_blank" rel="noreferrer">
        View on GitHub
      </a>
    </div>
  )
}
