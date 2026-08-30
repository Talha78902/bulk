import { useEffect, useMemo, useRef, useState } from 'react'
import Shell from '../components/Shell.jsx'

/* ---------------- Random Quote Generator ---------------- */
const QUOTES = [
  { t: 'The only way to do great work is to love what you do.', a: 'Steve Jobs' },
  { t: 'Life is what happens when you are busy making other plans.', a: 'John Lennon' },
  { t: 'The future belongs to those who believe in the beauty of their dreams.', a: 'Eleanor Roosevelt' },
  { t: 'Do not watch the clock. Do what it does. Keep going.', a: 'Sam Levenson' },
  { t: 'It does not matter how slowly you go as long as you do not stop.', a: 'Confucius' },
  { t: 'Success is not final, failure is not fatal: it is the courage to continue that counts.', a: 'Winston Churchill' },
  { t: 'Believe you can and you are halfway there.', a: 'Theodore Roosevelt' },
  { t: 'Your time is limited, so do not waste it living someone else life.', a: 'Steve Jobs' },
  { t: 'The best way to predict the future is to invent it.', a: 'Alan Kay' },
  { t: 'In the middle of difficulty lies opportunity.', a: 'Albert Einstein' },
  { t: 'Happiness is not something ready made. It comes from your own actions.', a: 'Dalai Lama' },
  { t: 'Whether you think you can or you think you can not, you are right.', a: 'Henry Ford' },
  { t: 'The journey of a thousand miles begins with one step.', a: 'Lao Tzu' },
  { t: 'Dream big and dare to fail.', a: 'Norman Vaughan' },
  { t: 'Action is the foundational key to all success.', a: 'Pablo Picasso' },
  { t: 'Do what you can, with what you have, where you are.', a: 'Theodore Roosevelt' },
  { t: 'It always seems impossible until it is done.', a: 'Nelson Mandela' },
  { t: 'Fall seven times and stand up eight.', a: 'Japanese Proverb' },
  { t: 'Motivation gets you going, habit keeps you growing.', a: 'John Wooden' },
  { t: 'The secret of getting ahead is getting started.', a: 'Mark Twain' },
]

export function QuotePage() {
  const [idx, setIdx] = useState(Math.floor(Math.random() * QUOTES.length))
  const q = QUOTES[idx]

  return (
    <Shell emoji="💬" title="Random Quote Generator" desc="A little inspiration, one quote at a time.">
      <div className="card" style={{ textAlign: 'center', padding: '36px 24px', position: 'relative' }}>
        <div style={{ fontSize: '3rem', marginBottom: 8 }}>📖</div>
        <blockquote style={{ fontSize: '1.3rem', fontWeight: 600, lineHeight: 1.5, maxWidth: 520, margin: '0 auto', fontStyle: 'italic' }}>
          “{q.t}”
        </blockquote>
        <p className="muted" style={{ marginTop: 14 }}>— {q.a}</p>
        <button className="btn btn-primary" style={{ marginTop: 24 }} onClick={() => setIdx((i) => (i + 1) % QUOTES.length)}>
          🔄 New Quote
        </button>
      </div>
    </Shell>
  )
}

/* ---------------- Counter reuse guard ---------------- */

/* ---------------- Password Generator ---------------- */
export function PasswordGeneratorPage() {
  const [len, setLen] = useState(16)
  const [opts, setOpts] = useState({ upper: true, lower: true, nums: true, sym: true })
  const [pw, setPw] = useState('')
  const [copied, setCopied] = useState(false)

  const gen = () => {
    const src =
      (opts.upper ? 'ABCDEFGHJKLMNPQRSTUVWXYZ' : '') +
      (opts.lower ? 'abcdefghijkmnpqrstuvwxyz' : '') +
      (opts.nums ? '23456789' : '') +
      (opts.sym ? '!@#$%^&*()_+-=[]{}|;:,.<>?' : '')
    if (!src) return
    let out = ''
    const crypto = window.crypto || window.msCrypto
    const arr = new Uint32Array(len)
    crypto.getRandomValues(arr)
    for (let i = 0; i < len; i++) out += src[arr[i] % src.length]
    setPw(out)
    setCopied(false)
  }

  useEffect(() => { gen() }, []) // eslint-disable-line

  const strength = pw.length >= 20 ? { l: 'Very strong', c: 'var(--green)' } : pw.length >= 14 ? { l: 'Strong', c: 'var(--green)' } : pw.length >= 8 ? { l: 'Medium', c: 'var(--amber)' } : { l: 'Weak', c: 'var(--red)' }

  const toggle = (k) => setOpts((o) => ({ ...o, [k]: !o[k] }))

  return (
    <Shell emoji="🔐" title="Password Generator" desc="Generate strong random passwords.">
      <div className="card col" style={{ maxWidth: 440, margin: '0 auto' }}>
        <div className="panel row row-between" style={{ wordBreak: 'break-all' }}>
          <span className="mono" style={{ fontSize: '1.15rem', fontWeight: 700 }}>{pw}</span>
          <button
            className="btn btn-sm btn-primary"
            onClick={() => { navigator.clipboard.writeText(pw); setCopied(true); setTimeout(() => setCopied(false), 1500) }}
          >
            {copied ? '✅ Copied' : '📋 Copy'}
          </button>
        </div>
        <div className="field">
          <label>Length: {len}</label>
          <input type="range" min="6" max="40" value={len} onChange={(e) => setLen(+e.target.value)} />
        </div>
        {Object.entries(opts).map(([k, v]) => (
          <label key={k} className="row">
            <input type="checkbox" checked={v} onChange={() => toggle(k)} /> {k === 'upper' ? 'Uppercase (A-Z)' : k === 'lower' ? 'Lowercase (a-z)' : k === 'nums' ? 'Numbers (2-9)' : 'Symbols (!@#)'}
          </label>
        ))}
        <div className="row row-between">
          <span className="badge" style={{ background: `${strength.c}22`, color: strength.c }}>{strength.l}</span>
          <button className="btn btn-primary" onClick={gen}>🔄 Generate</button>
        </div>
      </div>
    </Shell>
  )
}

/* ---------------- Color Picker ---------------- */
export function ColorPickerPage() {
  const [hex, setHex] = useState('#6366f1')

  const rgb = () => {
    const n = parseInt(hex.slice(1), 16)
    return { r: (n >> 16) & 255, g: (n >> 8) & 255, b: n & 255 }
  }
  const hsl = () => {
    const { r, g, b } = rgb()
    let [h, s, l] = [0, 0, 0]
    const cMax = Math.max(r, g, b), cMin = Math.min(r, g, b)
    const delta = cMax - cMin
    l = (cMax + cMin) / 2
    if (delta !== 0) {
      s = delta / (1 - Math.abs(2 * l / 255 - 1))
      if (cMax === r) h = ((g - b) / delta) % 6
      else if (cMax === g) h = (b - r) / delta + 2
      else h = (r - g) / delta + 4
      h = Math.round(h * 60)
      if (h < 0) h += 360
      s = Math.round(s * 100)
    }
    return { h, s, l: Math.round((l / 255) * 100) }
  }

  return (
    <Shell emoji="🎨" title="Color Picker" desc="Pick a color and get every format at once.">
      <div className="card col" style={{ maxWidth: 400, margin: '0 auto' }}>
        <div style={{ height: 130, borderRadius: 12, background: hex }} />
        <input type="color" value={hex} onChange={(e) => setHex(e.target.value)} />
        <div className="grid grid2">
          <div className="field"><label>HEX</label><input readOnly value={hex} /></div>
          <div className="field"><label>RGB</label><input readOnly value={`rgb(${rgb().r}, ${rgb().g}, ${rgb().b})`} /></div>
          <div className="field"><label>HSL</label><input readOnly value={`hsl(${hsl().h}, ${hsl().s}%, ${hsl().l}%)`} /></div>
        </div>
      </div>
    </Shell>
  )
}

/* ---------------- Background Color Changer ---------------- */
const BG_COLORS = ['#6366f1', '#22d3ee', '#34d399', '#fbbf24', '#f87171', '#a78bfa', '#f472b6', '#0ea5e9']

export function BgChangerPage() {
  const [bg, setBg] = useState(BG_COLORS[0])
  const [auto, setAuto] = useState(false)

  useEffect(() => {
    if (!auto) return
    const id = setInterval(() => setBg((c) => BG_COLORS[(BG_COLORS.indexOf(c) + 1) % BG_COLORS.length]), 400)
    return () => clearInterval(id)
  }, [auto])

  const dark = ['#22d3ee', '#34d399', '#fbbf24'].includes(bg)

  return (
    <Shell emoji="🌈" title="Background Color Changer" desc="Click a color to repaint this page.">
      <div className="card" style={{ background: bg, borderColor: 'transparent', transition: 'background 0.3s', textAlign: 'center', padding: '40px 20px' }}>
        <div style={{ color: dark ? '#0b1120' : '#fff', fontSize: '1.2rem', fontWeight: 800, marginBottom: 18 }}>Current: {bg}</div>
        <div className="row" style={{ justifyContent: 'center', marginBottom: 18 }}>
          {BG_COLORS.map((c) => (
            <button
              key={c}
              onClick={() => setBg(c)}
              style={{ width: 44, height: 44, borderRadius: '50%', background: c, border: bg === c ? '3px solid #fff' : '3px solid transparent', cursor: 'pointer' }}
              aria-label={c}
            />
          ))}
        </div>
        <button className="btn" style={{ background: dark ? '#0b1120' : '#fff', color: dark ? '#fff' : '#0b1120' }} onClick={() => setAuto((a) => !a)}>
          {auto ? '⏹ Stop auto-cycling' : '▶ Auto-cycle colors'}
        </button>
      </div>
    </Shell>
  )
}

/* ---------------- Weather App ---------------- */
const WMO = {
  0: ['Clear sky', '☀️'], 1: ['Mainly clear', '🌤️'], 2: ['Partly cloudy', '⛅'], 3: ['Overcast', '☁️'],
  45: ['Fog', '🌫️'], 48: ['Rime fog', '🌫️'],
  51: ['Light drizzle', '🌦️'], 53: ['Drizzle', '🌧️'], 55: ['Heavy drizzle', '🌧️'],
  61: ['Light rain', '🌦️'], 63: ['Rain', '🌧️'], 65: ['Heavy rain', '⛈️'],
  71: ['Light snow', '🌨️'], 73: ['Snow', '🌨️'], 75: ['Heavy snow', '❄️'],
  80: ['Light showers', '🌦️'], 81: ['Showers', '🌧️'], 82: ['Violent showers', '⛈️'],
  95: ['Thunderstorm', '⛈️'], 96: ['Thunderstorm + hail', '⛈️'], 99: ['Thunderstorm + big hail', '⛈️'],
}

export function WeatherPage() {
  const [city, setCity] = useState('London')
  const [input, setInput] = useState('London')
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const fetchWeather = async (name) => {
    setLoading(true); setError(null)
    try {
      const geoRes = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(name)}&count=1`)
      const geo = await geoRes.json()
      const loc = geo.results?.[0]
      if (!loc) throw new Error('City not found')
      const res = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${loc.latitude}&longitude=${loc.longitude}&current_weather=true`)
      const w = await res.json()
      setData({ ...w.current_weather, name: loc.name, country: loc.country })
    } catch (e) {
      setError(e.message)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { fetchWeather('London') }, [])

  const wmo = WMO[data?.weathercode] || ['Unknown', '🌀']

  return (
    <Shell emoji="☀️" title="Weather App" desc="Live weather from Open-Meteo (no API key needed).">
      <div className="card col" style={{ maxWidth: 420, margin: '0 auto' }}>
        <div className="row">
          <input
            placeholder="Enter a city…"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && input.trim() && fetchWeather(input.trim())}
          />
          <button className="btn btn-primary" onClick={() => input.trim() && fetchWeather(input.trim())} disabled={loading}>
            {loading ? '…' : 'Search'}
          </button>
        </div>
        {error && <div className="badge badge-red">{error}</div>}
        {data && (
          <>
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: '4rem' }}>{wmo[1]}</div>
              <h2>{data.name}, {data.country}</h2>
              <div className="mono" style={{ fontSize: '2.6rem', fontWeight: 800, color: 'var(--accent)' }}>{Math.round(data.temperature)}°C</div>
              <div className="muted">{wmo[0]}</div>
            </div>
            <div className="grid2 grid">
              <div className="stat"><div className="num">{data.windspeed}</div><div className="lbl">Wind km/h</div></div>
              <div className="stat"><div className="num">{data.winddirection}°</div><div className="lbl">Wind dir</div></div>
              <div className="stat"><div className="num" style={{ color: 'var(--amber)' }}>{data.surface_pressure ?? '—'}</div><div className="lbl">Pressure hPa</div></div>
              <div className="stat"><div className="num">{data.is_day ? '☀️' : '🌙'}</div><div className="lbl">Time of day</div></div>
            </div>
          </>
        )}
      </div>
    </Shell>
  )
}

/* ---------------- Currency Converter ---------------- */
export function CurrencyPage() {
  const [rates, setRates] = useState(null)
  const [amount, setAmount] = useState(100)
  const [from, setFrom] = useState('USD')
  const [to, setTo] = useState('EUR')

  useEffect(() => {
    fetch('https://open.er-api.com/v6/latest/USD')
      .then((r) => r.json())
      .then((d) => d && d.rates && setRates(d.rates))
      .catch(() => {})
  }, [])

  const codes = useMemo(() => rates ? Object.keys(rates).sort() : ['USD', 'EUR', 'GBP', 'INR', 'PKR', 'JPY'], [rates])
  const converted = rates ? (amount / rates[from]) * rates[to] : null

  return (
    <Shell emoji="💱" title="Currency Converter" desc="Rates from open.er-api.com (USD base).">
      <div className="card col" style={{ maxWidth: 420, margin: '0 auto' }}>
        {!rates && <div className="muted">Loading rates…</div>}
        {rates && (
          <>
            <div className="field"><label>Amount</label><input type="number" value={amount} onChange={(e) => setAmount(+e.target.value || 0)} /></div>
            <div className="row">
              <div className="field" style={{ flex: 1 }}><label>From</label><select value={from} onChange={(e) => setFrom(e.target.value)}>{codes.map((c) => <option key={c}>{c}</option>)}</select></div>
              <button className="btn" style={{ marginTop: 22 }} onClick={() => { setFrom(to); setTo(from) }}>⇄</button>
              <div className="field" style={{ flex: 1 }}><label>To</label><select value={to} onChange={(e) => setTo(e.target.value)}>{codes.map((c) => <option key={c}>{c}</option>)}</select></div>
            </div>
            <div className="panel" style={{ textAlign: 'center' }}>
              <div className="mono" style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--green)' }}>
                {converted.toFixed(2)} {to}
              </div>
              <div className="muted">1 {from} = {(1 / rates[from]) * rates[to]} {to}</div>
            </div>
          </>
        )}
      </div>
    </Shell>
  )
}

/* ---------------- Movie Search ---------------- */
export function MovieSearchPage() {
  const [q, setQ] = useState('')
  const [movies, setMovies] = useState([])
  const [loading, setLoading] = useState(false)
  const [searched, setSearched] = useState(false)

  const search = async () => {
    if (!q.trim()) return
    setLoading(true); setSearched(true)
    try {
      const res = await fetch(`https://api.tvmaze.com/search/shows?q=${encodeURIComponent(q)}`)
      const d = await res.json()
      setMovies(d.map((r) => r.show))
    } catch {
      setMovies([])
    } finally {
      setLoading(false)
    }
  }

  const strip = (html) => (html || '').replace(/<[^>]*>/g, '').slice(0, 180) + '…'

  return (
    <Shell emoji="🎬" title="Movie Search App" desc="Search TV shows & movies via the TVMaze API.">
      <div className="card col">
        <div className="row">
          <input placeholder="Search a show… e.g. Breaking Bad" value={q} onChange={(e) => setQ(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && search()} />
          <button className="btn btn-primary" onClick={search} disabled={loading}>{loading ? '…' : 'Search'}</button>
        </div>
        {!searched && <p className="muted">Try “friends”, “office”, or “stranger things”.</p>}
        <div className="col">
          {movies.map((m) => (
            <div key={m.id} className="panel row" style={{ alignItems: 'flex-start' }}>
              {m.image && <img src={m.image.medium} alt={m.name} style={{ width: 70, borderRadius: 8, flexShrink: 0 }} />}
              <div style={{ flex: 1 }}>
                <div className="row row-between">
                  <b>{m.name}</b>
                  {m.rating?.average && <span className="badge badge-green">★ {m.rating.average}</span>}
                </div>
                <p className="muted" style={{ fontSize: '0.85rem', marginTop: 4 }}>{strip(m.summary)}</p>
                {m.genres?.length > 0 && <div className="muted" style={{ fontSize: '0.75rem', marginTop: 4 }}>{m.genres.join(' · ')}</div>}
              </div>
            </div>
          ))}
          {searched && !loading && movies.length === 0 && <p className="muted">No results for “{q}”.</p>}
        </div>
      </div>
    </Shell>
  )
}

/* ---------------- Recipe Finder ---------------- */
export function RecipeFinderPage() {
  const [q, setQ] = useState('')
  const [meals, setMeals] = useState([])
  const [loading, setLoading] = useState(false)
  const [picked, setPicked] = useState(null)

  const search = async () => {
    if (!q.trim()) return
    setLoading(true)
    try {
      const res = await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=${encodeURIComponent(q)}`)
      const d = await res.json()
      setMeals(d.meals || [])
    } catch {
      setMeals([])
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { search() }, []) // eslint-disable-line

  const ingredients = (m) => {
    const list = []
    for (let i = 1; i <= 20; i++) {
      if (m['strIngredient' + i]) list.push(`${m['strMeasure' + i]} ${m['strIngredient' + i]}`)
    }
    return list
  }

  if (picked)
    return (
      <Shell emoji="🍲" title="Recipe Finder" desc="Recipes from TheMealDB.">
        <button className="btn btn-sm" onClick={() => setPicked(null)}>← Back to results</button>
        <div className="card col" style={{ marginTop: 12 }}>
          <div className="row">
            <img src={picked.strMealThumb} alt={picked.strMeal} style={{ width: 120, borderRadius: 10 }} />
            <div>
              <h2>{picked.strMeal}</h2>
              <div className="muted">{picked.strCategory} · {picked.strArea}</div>
              <a className="btn btn-sm btn-accent" style={{ textDecoration: 'none', display: 'inline-block', marginTop: 8 }} href={picked.strYoutube} target="_blank" rel="noreferrer">▶ Watch tutorial</a>
            </div>
          </div>
          <h3>Ingredients</h3>
          <table><tbody>{ingredients(picked).map((i, n) => <tr key={n}><td>{n + 1}</td><td>{i}</td></tr>)}</tbody></table>
          <h3>Instructions</h3>
          <p className="muted" style={{ whiteSpace: 'pre-line' }}>{picked.strInstructions}</p>
        </div>
      </Shell>
    )

  return (
    <Shell emoji="🍲" title="Recipe Finder" desc="Search a dish, view the full recipe.">
      <div className="card col">
        <div className="row">
          <input placeholder="Search a meal… e.g. Chicken" value={q} onChange={(e) => setQ(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && search()} />
          <button className="btn btn-primary" onClick={search} disabled={loading}>{loading ? '…' : 'Search'}</button>
        </div>
        {!q && !meals.length && <p className="muted">Try “chicken”, “pasta”, or “rice”.</p>}
        <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(150px, 1fr))' }}>
          {meals.map((m) => (
            <button key={m.idMeal} className="btn" style={{ padding: 0, overflow: 'hidden', flexDirection: 'column', gap: 0 }} onClick={() => setPicked(m)}>
              <img src={m.strMealThumb} alt={m.strMeal} style={{ width: '100%', height: 120, objectFit: 'cover' }} />
              <span style={{ padding: 8, fontSize: '0.82rem' }}>{m.strMeal}</span>
            </button>
          ))}
        </div>
      </div>
    </Shell>
  )
}

/* ---------------- GitHub Profile Finder ---------------- */
export function GithubFinderPage() {
  const [q, setQ] = useState('')
  const [user, setUser] = useState(null)
  const [repos, setRepos] = useState([])
  const [error, setError] = useState(null)
  const [loading, setLoading] = useState(false)

  const find = async () => {
    if (!q.trim()) return
    setLoading(true); setError(null)
    try {
      const res = await fetch(`https://api.github.com/users/${encodeURIComponent(q.trim())}`)
      if (!res.ok) throw new Error('User not found')
      const u = await res.json()
      setUser(u)
      const r = await fetch(`https://api.github.com/users/${encodeURIComponent(q.trim())}/repos?sort=updated&per_page=6`)
      setRepos(await r.json())
    } catch (e) {
      setError(e.message); setUser(null); setRepos([])
    } finally {
      setLoading(false)
    }
  }

  return (
    <Shell emoji="🐙" title="GitHub Profile Finder" desc="Look up any public GitHub profile.">
      <div className="card col" style={{ maxWidth: 520, margin: '0 auto' }}>
        <div className="row">
          <input placeholder="GitHub username… e.g. torvalds" value={q} onChange={(e) => setQ(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && find()} />
          <button className="btn btn-primary" onClick={find} disabled={loading}>{loading ? '…' : 'Find'}</button>
        </div>
        {error && <div className="badge badge-red">{error}</div>}
        {user && (
          <>
            <div className="row" style={{ alignItems: 'flex-start' }}>
              <img src={user.avatar_url} alt={user.login} style={{ width: 90, borderRadius: '50%' }} />
              <div style={{ flex: 1 }}>
                <h2>{user.name || user.login}</h2>
                <div className="muted">@{user.login} {user.bio && <>· {user.bio}</>}</div>
                <div className="row" style={{ marginTop: 8 }}>
                  <span className="chip"><b>{user.public_repos}</b> repos</span>
                  <span className="chip"><b>{user.followers}</b> followers</span>
                  <span className="chip"><b>{user.following}</b> following</span>
                </div>
              </div>
            </div>
            <h3 style={{ marginBottom: 8 }}>Recent repos</h3>
            {repos.map((r) => (
              <a key={r.id} href={r.html_url} target="_blank" rel="noreferrer" className="panel row row-between" style={{ textDecoration: 'none', color: 'var(--text)', marginBottom: 8 }}>
                <b>{r.name}</b>
                <span className="muted" style={{ fontSize: '0.8rem' }}>{r.stargazers_count} ★ · {r.language || '—'}</span>
              </a>
            ))}
          </>
        )}
      </div>
    </Shell>
  )
}

/* ---------------- Typing Speed Test ---------------- */
const WORDS = 'the quick brown fox jumps over lazy dog hello world programming developer design code javascript react vite css html python machine learning artificial intelligence software engineer web cloud data structure algorithms database system network security git'.split(' ')

export function TypingTestPage() {
  const [text, setText] = useState('')
  const [words, setWords] = useState(() => pickWords())
  const [start, setStart] = useState(null)
  const [elapsed, setElapsed] = useState(0)
  const [done, setDone] = useState(false)
  const [correct, setCorrect] = useState(0)
  const [total, setTotal] = useState(0)
  const timerId = useRef(null)

  function pickWords() {
    const arr = []
    for (let i = 0; i < 40; i++) arr.push(WORDS[Math.floor(Math.random() * WORDS.length)])
    return arr.join(' ')
  }

  useEffect(() => {
    if (start && !done) {
      timerId.current = setInterval(() => setElapsed((Date.now() - start) / 1000), 200)
    }
    return () => clearInterval(timerId.current)
  }, [start, done])

  const check = (val) => {
    if (!start) setStart(Date.now())
    setText(val)
    let c = 0, t = 0
    for (let i = 0; i < val.length && i < words.length; i++) {
      t++
      if (val[i] === words[i]) c++
    }
    setCorrect(c); setTotal(t)
    if (val.length >= words.length) { setDone(true); setStart(null) }
  }

  const restart = () => {
    setText(''); setWords(pickWords()); setDone(false); setStart(null); setElapsed(0); setCorrect(0); setTotal(0)
  }

  const minutes = elapsed / 60
  const wpm = minutes > 0 ? Math.round(correct / 5 / minutes) : 0
  const acc = total > 0 ? Math.round((correct / total) * 100) : 0

  return (
    <Shell emoji="⌨️" title="Typing Speed Test" desc="Type the text and measure your WPM.">
      <div className="card col">
        <div className="grid2 grid">
          <div className="stat"><div className="num" style={{ color: 'var(--accent)' }}>{done ? wpm : elapsed > 0 ? wpm : '—'}</div><div className="lbl">WPM</div></div>
          <div className="stat"><div className="num" style={{ color: 'var(--green)' }}>{acc}%</div><div className="lbl">Accuracy</div></div>
          <div className="stat"><div className="num">{elapsed.toFixed(1)}s</div><div className="lbl">Time</div></div>
          <div className="stat"><div className="num">{total}</div><div className="lbl">Keystrokes</div></div>
        </div>
        <div className="panel mono" style={{ fontSize: '1.1rem', lineHeight: 1.7 }}>{words}</div>
        <textarea
          rows={3}
          placeholder="Start typing here…"
          value={text}
          onChange={(e) => check(e.target.value)}
          disabled={done}
          style={{ fontFamily: 'inherit' }}
        />
        {done && (
          <div className="row row-between">
            <span className="badge badge-green">🎉 Finished! {wpm} WPM with {acc}% accuracy</span>
            <button className="btn btn-primary" onClick={restart}>Try Again</button>
          </div>
        )}
      </div>
    </Shell>
  )
}