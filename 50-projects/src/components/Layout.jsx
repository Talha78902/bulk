import { Outlet, useLocation, useNavigate, Link } from 'react-router-dom'
import { PROJECTS } from '../projects/registry.js'

export default function Layout() {
  const location = useLocation()
  const navigate = useNavigate()
  const idx = PROJECTS.findIndex((p) => p.path === location.pathname)
  const prev = idx > 0 ? PROJECTS[idx - 1] : null
  const next = idx >= 0 && idx < PROJECTS.length - 1 ? PROJECTS[idx + 1] : null
  const title = idx >= 0 ? PROJECTS[idx].name : null

  return (
    <div>
      <header className="topbar">
        <div className="topbar-inner">
          <Link to="/" className="brand">
            <span className="logo-mark">A</span> 50<span>Projects</span>
          </Link>
          {title && <span className="muted" style={{ fontSize: '0.85rem' }}>{title}</span>}
          <select
            value={location.pathname}
            onChange={(e) => navigate(e.target.value)}
            aria-label="Navigate to a project"
          >
            <option value="/">🏠 Home</option>
            {PROJECTS.map((p) => (
              <option key={p.path} value={p.path}>
                {p.emoji} {p.name}
              </option>
            ))}
          </select>
        </div>
      </header>
      <Outlet />
      {idx >= 0 && (
        <div
          style={{
            maxWidth: 1100,
            margin: '0 auto',
            padding: '0 16px 40px',
            display: 'flex',
            gap: 10,
            justifyContent: 'space-between',
          }}
        >
          {prev ? (
            <Link to={prev.path} className="btn btn-sm" style={{ textDecoration: 'none' }}>
              ← {prev.name}
            </Link>
          ) : (
            <span />
          )}
          {next ? (
            <Link to={next.path} className="btn btn-sm btn-primary" style={{ textDecoration: 'none' }}>
              {next.name} →
            </Link>
          ) : (
            <span />
          )}
        </div>
      )}
    </div>
  )
}