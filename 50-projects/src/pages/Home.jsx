import { Link } from 'react-router-dom'
import { PROJECTS, GROUPS } from '../projects/registry.js'

const count = (g) => PROJECTS.filter((p) => p.group === g).length

const COVERS = [
  ['#1f3a5f', '#010e19'],
  ['#3b2442', '#010e19'],
  ['#4a241f', '#010e19'],
  ['#0f3b2e', '#010e19'],
  ['#352c10', '#010e19'],
  ['#0f2f3b', '#010e19'],
]

export default function Home() {
  return (
    <div className="app-wide">
      <div className="hero">
        <div
          className="logo-mark"
          style={{
            width: 44,
            height: 44,
            margin: '0 auto',
            borderRadius: 14,
            background: 'var(--primary)',
            color: 'var(--ink)',
            display: 'grid',
            placeItems: 'center',
            fontSize: '1.3rem',
            fontWeight: 800,
          }}
        >
          A
        </div>
        <h1 style={{ marginTop: 14 }}>
          Fifty projects, <span>one shelf</span>.
        </h1>
        <p>
          A complete beginner-to-intermediate catalog — mini apps, games, dashboards and
          e-commerce — rebuilt on Audible's midnight-blue system.
        </p>
        <div className="row" style={{ justifyContent: 'center', marginTop: 20 }}>
          <Link to="/portfolio" className="btn btn-primary" style={{ textDecoration: 'none' }}>
            🎧 Explore the catalog
          </Link>
          <Link to="/memory" className="btn btn-accent" style={{ textDecoration: 'none' }}>
            Play a game first
          </Link>
        </div>
        <div className="statsline">
          <span className="chip">🗂️ <b>{PROJECTS.length}</b> projects</span>
          <span className="chip">🧩 <b>{GROUPS.length}</b> categories</span>
          <span className="chip">⚛️ React + React Router</span>
          <span className="chip">🎨 Midnight #010e19 · Orange #ff8909</span>
        </div>
      </div>

      {GROUPS.map((g, gi) => {
        const band = gi % 2 === 1
        const groupProjects = PROJECTS.filter((p) => p.group === g)
        return (
          <section key={g} className={band ? 'band-sky' : 'midnight-band'}>
            <div className="group-label">
              {g}{' '}
              <span className="proj-count" style={{ fontWeight: 600, textTransform: 'none', letterSpacing: 0, opacity: band ? undefined : 0.6 }}>
                ({count(g)})
              </span>
            </div>
            <div className="proj-grid">
              {groupProjects.map((p) => {
                const c = COVERS[PROJECTS.indexOf(p) % COVERS.length]
                return (
                  <Link
                    key={p.path}
                    to={p.path}
                    className="proj-card"
                    style={{ background: `linear-gradient(150deg, ${c[0]}, ${c[1]})` }}
                  >
                    <span className="pnum">#{String(PROJECTS.indexOf(p) + 1).padStart(2, '0')}</span>
                    <span className="pico">{p.emoji}</span>
                    <span className="pname">{p.name}</span>
                  </Link>
                )
              })}
            </div>
          </section>
        )
      })}
    </div>
  )
}