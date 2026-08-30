import { useEffect, useRef, useState } from 'react'
import { marked } from 'marked'
import Shell from '../components/Shell.jsx'

const useLocal = (key, init) => {
  const [v, setV] = useState(() => {
    try {
      const raw = localStorage.getItem(key)
      return raw ? JSON.parse(raw) : init
    } catch {
      return init
    }
  })
  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(v))
    } catch {}
  }, [key, v])
  return [v, setV]
}

/* ---------------- Drag-and-Drop Kanban Board ---------------- */
const INIT_BOARD = {
  'To Do': [
    { id: 1, text: 'Design landing page' },
    { id: 2, text: 'Write API docs' },
    { id: 3, text: 'Set up CI pipeline' },
  ],
  'In Progress': [{ id: 4, text: 'Build auth module' }],
  Done: [{ id: 5, text: 'Project kickoff' }],
}

export function KanbanPage() {
  const [board, setBoard] = useLocal('kanban.app', INIT_BOARD)
  const [drag, setDrag] = useState(null)
  const [input, setInput] = useState('')
  const [addCol, setAddCol] = useState(null)
  const colNames = Object.keys(board)

  const drop = (target) => {
    if (!drag) return
    setBoard((b) => {
      const src = b[drag.from].filter((c) => c.id !== drag.id)
      const card = b[drag.from].find((c) => c.id === drag.id)
      return { ...b, [drag.from]: src, [target]: [...b[target], card] }
    })
    setDrag(null)
  }

  const addCard = (col) => {
    if (!input.trim()) return
    setBoard((b) => ({ ...b, [col]: [...b[col], { id: Date.now(), text: input.trim() }] }))
    setInput(''); setAddCol(null)
  }

  const removeCard = (col, id) => setBoard((b) => ({ ...b, [col]: b[col].filter((c) => c.id !== id) }))

  return (
    <Shell emoji="📋" title="Drag-and-Drop Kanban Board" desc="Drag cards between columns. State persists locally." wide>
      <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))' }}>
        {colNames.map((col) => (
          <div
            key={col}
            className="card"
            style={{ minHeight: 320, display: 'flex', flexDirection: 'column', background: 'var(--surface2)', outline: drag && drag.from !== col ? '2px dashed var(--primary)' : 'none' }}
            onDragOver={(e) => e.preventDefault()}
            onDrop={() => drop(col)}
          >
            <div className="row row-between" style={{ marginBottom: 10 }}>
              <b>{col}</b>
              <span className="badge badge-amber">{board[col].length}</span>
            </div>
            <div className="col" style={{ flex: 1 }}>
              {board[col].map((c) => (
                <div
                  key={c.id}
                  className="panel row row-between"
                  draggable
                  onDragStart={() => setDrag({ id: c.id, from: col })}
                  style={{ cursor: 'grab' }}
                >
                  <span>{c.text}</span>
                  <button className="btn btn-sm btn-ghost muted" onClick={() => removeCard(col, c.id)}>✕</button>
                </div>
              ))}
            </div>
            {addCol === col ? (
              <div className="row" style={{ marginTop: 10 }}>
                <input value={input} onChange={(e) => setInput(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && addCard(col)} placeholder="Card…" />
                <button className="btn btn-sm btn-primary" onClick={() => addCard(col)}>Add</button>
              </div>
            ) : (
              <button className="btn btn-sm btn-ghost" style={{ marginTop: 10, borderStyle: 'dashed' }} onClick={() => setAddCol(col)}>＋ Add card</button>
            )}
          </div>
        ))}
      </div>
    </Shell>
  )
}

/* ---------------- Chat Application UI ---------------- */
export function ChatUiPage() {
  const [text, setText] = useState('')
  const [msgs, setMsgs] = useState([
    { me: false, t: 'Hey! 👋 Welcome to the chat UI' },
    { me: false, t: 'Send a message — this is a demo of a chat layout with typing indicator.' },
  ])
  const [typing, setTyping] = useState(false)
  const ref = useRef(null)

  useEffect(() => {
    ref.current?.scrollTo({ top: ref.current.scrollHeight, behavior: 'smooth' })
  }, [msgs, typing])

  const send = () => {
    if (!text.trim()) return
    setMsgs((m) => [...m, { me: true, t: text.trim() }])
    setText('')
    setTyping(true)
    setTimeout(() => {
      setTyping(false)
      setMsgs((m) => [
        ...m,
        { me: false, t: `Nice message! (${text.trim().split(' ').length} words received, 0 delivered). This is the demo assistant.` },
      ])
    }, 1400)
  }

  return (
    <Shell emoji="💬" title="Chat Application UI" desc="A messenger-style interface with input bar and typing indicator.">
      <div className="card" style={{ maxWidth: 480, margin: '0 auto', padding: 0, overflow: 'hidden', height: 460, display: 'flex', flexDirection: 'column' }}>
        <div className="panel row" style={{ borderRadius: 0, border: 'none', borderBottom: '1px solid var(--border)' }}>
          <div style={{ width: 40, height: 40, borderRadius: '50%', background: 'var(--primary)', display: 'grid', placeItems: 'center', color: '#fff' }}>A</div>
          <div><b>Alice</b><div style={{ fontSize: '0.75rem', color: 'var(--green)' }}>● Online</div></div>
        </div>
        <div ref={ref} style={{ flex: 1, overflowY: 'auto', padding: 14, display: 'flex', flexDirection: 'column', gap: 8 }}>
          {msgs.map((m, i) => (
            <div key={i} style={{ alignSelf: m.me ? 'flex-end' : 'flex-start', maxWidth: '78%', background: m.me ? 'var(--primary)' : 'var(--surface2)', padding: '9px 13px', borderRadius: 12, borderBottomRightRadius: m.me ? 2 : 12, borderBottomLeftRadius: m.me ? 12 : 2 }}>
              {m.t}
            </div>
          ))}
          {typing && <div style={{ alignSelf: 'flex-start', background: 'var(--surface2)', padding: '9px 13px', borderRadius: 12 }}><i className="muted">Typing…</i></div>}
        </div>
        <div className="row" style={{ padding: 10, borderTop: '1px solid var(--border)' }}>
          <input value={text} onChange={(e) => setText(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && send()} placeholder="Type a message…" />
          <button className="btn btn-primary" onClick={send}>➤</button>
        </div>
      </div>
    </Shell>
  )
}

/* ---------------- AI Chatbot Interface ---------------- */
const botReply = (msg) => {
  const m = msg.toLowerCase()
  if (/(hello|hi|hey|salam)/.test(m)) return 'Hello there! 👋 How can I help you today?'
  if (/name/.test(m)) return 'I am a rule-based demo chatbot — no magic, just a few if/else statements. 🤖'
  if (/(price|cost|buy)/.test(m)) return 'Everything here is virtual! For a real quote, please check the e-commerce demo. 💰'
  if (/react|javascript|code|website/.test(m)) return 'I can talk about web dev! Try clicking around this app — all 50 demos are built with React. ⚛️'
  if (/help|what can you/.test(m)) return 'You can ask me about the app, prices, or just say hi. Try: "What can you do?" 😄'
  if (/bye|goodbye/.test(m)) return 'Goodbye! Thanks for chatting. 👋'
  if (/thank/.test(m)) return "You're welcome! 🎉"
  return 'Interesting! I am a demo bot so I only know a few patterns. Try asking about "price", "help", "name", or say "hi".'
}

export function ChatbotPage() {
  const [text, setText] = useState('')
  const [msgs, setMsgs] = useState([{ me: false, t: 'Hi! I am DemoBot 🤖 — ask me anything.' }])
  const [waiting, setWaiting] = useState(false)
  const ref = useRef(null)

  useEffect(() => {
    ref.current?.scrollTo({ top: ref.current.scrollHeight, behavior: 'smooth' })
  }, [msgs, waiting])

  const send = () => {
    if (!text.trim() || waiting) return
    setMsgs((m) => [...m, { me: true, t: text.trim() }])
    const user = text.trim()
    setText('')
    setWaiting(true)
    setTimeout(() => {
      setWaiting(false)
      setMsgs((m) => [...m, { me: false, t: botReply(user) }])
    }, 900)
  }

  return (
    <Shell emoji="🤖" title="AI Chatbot Interface" desc="A chatbot conversation UI with a rule-based brain.">
      <div className="card" style={{ maxWidth: 520, margin: '0 auto', padding: 0, overflow: 'hidden', height: 480, display: 'flex', flexDirection: 'column' }}>
        <div className="panel" style={{ borderRadius: 0, border: 'none', borderBottom: '1px solid var(--border)', display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{ fontSize: '1.6rem' }}>🤖</div>
          <div>
            <b>DemoBot</b>
            <div style={{ fontSize: '0.75rem', color: waiting ? 'var(--amber)' : 'var(--green)' }}>{waiting ? '● Typing…' : '● Online'}</div>
          </div>
        </div>
        <div ref={ref} style={{ flex: 1, overflowY: 'auto', padding: 14, display: 'flex', flexDirection: 'column', gap: 8 }}>
          {msgs.map((m, i) => (
            <div key={i} style={{ alignSelf: m.me ? 'flex-end' : 'flex-start', maxWidth: '80%', background: m.me ? 'var(--accent)' : 'var(--surface2)', color: m.me ? '#062a30' : 'var(--text)', padding: '9px 13px', borderRadius: 12, borderBottomRightRadius: m.me ? 2 : 12, borderBottomLeftRadius: m.me ? 12 : 2, whiteSpace: 'pre-wrap' }}>
              {m.t}
            </div>
          ))}
        </div>
        <div className="row" style={{ padding: 10, borderTop: '1px solid var(--border)' }}>
          <input value={text} onChange={(e) => setText(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && send()} placeholder="Chat with DemoBot…" />
          <button className="btn btn-accent" onClick={send}>Send</button>
        </div>
      </div>
    </Shell>
  )
}

/* ---------------- Real-Time Dashboard ---------------- */
export function DashboardPage() {
  const [metrics, setMetrics] = useState({
    active: 8421, requests: 15220, errors: 34, latency: 132, cpu: 43, mem: 61,
  })
  const [spark, setSpark] = useState(() => Array.from({ length: 20 }, () => 40 + Math.random() * 40))

  useEffect(() => {
    const id = setInterval(() => {
      setMetrics((m) => ({
        active: m.active + Math.floor(Math.random() * 40 - 15),
        requests: m.requests + Math.floor(Math.random() * 120 + 20),
        errors: Math.max(0, m.errors + Math.floor(Math.random() * 6 - 2)),
        latency: Math.floor(90 + Math.random() * 90),
        cpu: Math.floor(Math.random() * 80 + 10),
        mem: Math.floor(Math.random() * 70 + 20),
      }))
      setSpark((s) => [...s.slice(1), Math.floor(Math.random() * 80 + 10)])
    }, 1500)
    return () => clearInterval(id)
  }, [])

  const max = Math.max(...spark)

  return (
    <Shell emoji="📊" title="Real-Time Dashboard" desc="Metrics update live every 1.5s — watch them tick.">
      <div className="col">
        <div className="row row-between">
          <span className="badge badge-green">● LIVE</span>
          <span className="muted" style={{ fontSize: '0.8rem' }}>Auto-refreshing every 1.5s</span>
        </div>
        <div className="grid grid2">
          <div className="stat"><div className="num" style={{ color: 'var(--accent)' }}>{metrics.active.toLocaleString()}</div><div className="lbl">Active users</div></div>
          <div className="stat"><div className="num" style={{ color: 'var(--green)' }}>{metrics.requests.toLocaleString()}</div><div className="lbl">Requests / min</div></div>
          <div className="stat"><div className="num" style={{ color: metrics.errors > 40 ? 'var(--red)' : 'var(--amber)' }}>{metrics.errors}</div><div className="lbl">Errors (5xx)</div></div>
          <div className="stat"><div className="num">{metrics.latency}ms</div><div className="lbl">Avg latency</div></div>
          <div className="stat"><div className="num">{metrics.cpu}%</div><div className="lbl">CPU</div><div style={{ marginTop: 6, height: 6, background: 'var(--bg)', borderRadius: 99 }}><div style={{ width: `${metrics.cpu}%`, height: '100%', background: metrics.cpu > 75 ? 'var(--red)' : 'var(--primary)', borderRadius: 99 }} /></div></div>
          <div className="stat"><div className="num">{metrics.mem}%</div><div className="lbl">Memory</div><div style={{ marginTop: 6, height: 6, background: 'var(--bg)', borderRadius: 99 }}><div style={{ width: `${metrics.mem}%`, height: '100%', background: metrics.mem > 75 ? 'var(--red)' : 'var(--accent)', borderRadius: 99 }} /></div></div>
        </div>
        <div className="card col">
          <h3>Live traffic</h3>
          <svg viewBox="0 0 400 120" style={{ width: '100%', height: 130 }}>
            {spark.map((h, i) => (
              <rect key={i} x={i * 20} y={120 - (h / max) * 110} width={13} height={(h / max) * 110} rx={2} fill="var(--primary)" opacity={0.85} />
            ))}
          </svg>
        </div>
      </div>
    </Shell>
  )
}

/* ---------------- Online Code Editor ---------------- */
const D_HTML = `<div class="box">
  <h1>Hello, World!</h1>
  <p>Type some code and hit Run.</p>
</div>`
const D_CSS = `.box {
  font-family: sans-serif;
  text-align: center;
  padding: 40px;
  border: 2px dashed #6366f1;
  border-radius: 12px;
}`
const D_JS = `document.querySelector('h1').onclick = () =>
  alert('You clicked me.');`

export function CodeEditorPage() {
  const [html, setHtml] = useState(D_HTML)
  const [css, setCss] = useState(D_CSS)
  const [js, setJs] = useState(D_JS)
  const [src, setSrc] = useState('')

  const run = () => setSrc(`<!doctype html><html><head><style>${css}</style></head><body>${html}<script>${js}<\/script></body></html>`)
  useEffect(() => run(), [])

  const pad = '10px 12px'

  return (
    <Shell emoji="💻" title="Online Code Editor" desc="Write HTML, CSS & JS and preview instantly in an iframe." wide>
      <div className="row" style={{ marginBottom: 12 }}>
        <button className="btn btn-primary" onClick={run}>▶ Run</button>
        <button className="btn" onClick={() => { setHtml(''); setCss(''); setJs(''); }}>Clear</button>
        <span className="muted" style={{ fontSize: '0.82rem' }}>Click Run to execute the three panes below.</span>
      </div>
      <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', marginBottom: 12 }}>
        <div className="panel"><div className="muted" style={{ fontSize: '0.75rem', marginBottom: 6 }}>HTML</div>
          <textarea spellCheck="false" rows={10} value={html} onChange={(e) => setHtml(e.target.value)} style={{ padding: pad }} className="mono" /></div>
        <div className="panel"><div className="muted" style={{ fontSize: '0.75rem', marginBottom: 6 }}>CSS</div>
          <textarea spellCheck="false" rows={10} value={css} onChange={(e) => setCss(e.target.value)} style={{ padding: pad }} className="mono" /></div>
        <div className="panel"><div className="muted" style={{ fontSize: '0.75rem', marginBottom: 6 }}>JS</div>
          <textarea spellCheck="false" rows={10} value={js} onChange={(e) => setJs(e.target.value)} style={{ padding: pad }} className="mono" /></div>
      </div>
      <div className="panel" style={{ padding: 0, overflow: 'hidden' }}>
        <div className="muted" style={{ fontSize: '0.75rem', padding: '6px 12px', borderBottom: '1px solid var(--border)' }}>Preview</div>
        <iframe title="preview" srcDoc={src} style={{ width: '100%', height: 300, border: 'none', background: '#fff' }} sandbox="allow-scripts" />
      </div>
    </Shell>
  )
}

/* ---------------- Markdown Editor ---------------- */
const D_MD = `# Markdown Editor ✍️

Write **markdown** on the left, see rendered HTML on the right.

## Features
- Live preview via **marked**
- Headings, lists, and code

\`\`\`js
console.log('Hello from the editor!')
\`\`\`

> A blockquote for good measure.

[React docs](https://react.dev)
`

marked.setOptions({ breaks: true })

export function MarkdownEditorPage() {
  const [md, setMd] = useState(D_MD)
  const html = marked.parse(md)

  return (
    <Shell emoji="📄" title="Markdown Editor" desc="Live markdown preview powered by the marked library." wide>
      <div className="grid grid2">
        <div className="panel col" style={{ gap: 6 }}> 
          <div className="muted" style={{ fontSize: '0.75rem' }}>Editor</div>
          <textarea spellCheck="false" rows={16} value={md} onChange={(e) => setMd(e.target.value)} className="mono" style={{ minHeight: 420 }} />
        </div>
        <div className="panel col" style={{ gap: 6 }}>
          <div className="muted" style={{ fontSize: '0.75rem' }}>Preview</div>
          <div className="md-preview" dangerouslySetInnerHTML={{ __html: html }} style={{ minHeight: 420, fontSize: '0.95rem', lineHeight: 1.6 }} />
        </div>
      </div>
    </Shell>
  )
}

/* ---------------- Job Search Website ---------------- */
const JOBS = [
  { id: 1, title: 'React Developer', company: 'TechCorp', loc: 'Remote', type: 'Full-time', salary: '$90k – $120k', tags: ['React', 'TypeScript'] },
  { id: 2, title: 'UI/UX Designer', company: 'PixelLab', loc: 'New York', type: 'Full-time', salary: '$80k – $105k', tags: ['Figma', 'Design systems'] },
  { id: 3, title: 'Backend Engineer', company: 'CloudNine', loc: 'Remote', type: 'Contract', salary: '$110k – $140k', tags: ['Node.js', 'AWS'] },
  { id: 4, title: 'Data Analyst', company: 'DataWorks', loc: 'London', type: 'Full-time', salary: '£55k – £75k', tags: ['SQL', 'Python'] },
  { id: 5, title: 'DevOps Engineer', company: 'InfraHub', loc: 'Remote', type: 'Full-time', salary: '$100k – $135k', tags: ['Docker', 'K8s'] },
  { id: 6, title: 'Product Manager', company: 'LaunchPad', loc: 'Berlin', type: 'Part-time', salary: '€70k – €95k', tags: ['Agile', 'Roadmaps'] },
  { id: 7, title: 'Mobile Developer', company: 'AppWorks', loc: 'Remote', type: 'Full-time', salary: '$95k – $125k', tags: ['React Native'] },
  { id: 8, title: 'QA Engineer', company: 'TestRight', loc: 'Toronto', type: 'Contract', salary: 'CAD$85k', tags: ['Playwright', 'Cypress'] },
]

export function JobSearchPage() {
  const [q, setQ] = useState('')
  const [type, setType] = useState('All')
  const types = ['All', ...new Set(JOBS.map((j) => j.type))]
  const shown = JOBS.filter((j) =>
    (type === 'All' || j.type === type) &&
    (j.title + j.company + j.loc + j.tags.join(' ')).toLowerCase().includes(q.toLowerCase()),
  )

  return (
    <Shell emoji="💼" title="Job Search Website" desc="Search and filter a job listing board." wide>
      <div className="card col">
        <div className="row">
          <input placeholder="Search roles, companies, locations…" value={q} onChange={(e) => setQ(e.target.value)} style={{ flex: 1 }} />
          <select value={type} onChange={(e) => setType(e.target.value)} style={{ width: 140 }}>{types.map((t) => <option key={t}>{t}</option>)}</select>
        </div>
        <p className="muted" style={{ fontSize: '0.82rem' }}>{shown.length} jobs found</p>
        <div className="col">
          {shown.map((j) => (
            <div key={j.id} className="panel row row-between">
              <div className="col" style={{ gap: 4 }}>
                <b>{j.title}</b>
                <span className="muted" style={{ fontSize: '0.85rem' }}>{j.company} · {j.loc} · {j.type} · <span className="mono">{j.salary}</span></span>
                <div className="row">{j.tags.map((t) => <span key={t} className="chip" style={{ padding: '2px 10px', fontSize: '0.72rem' }}>{t}</span>)}</div>
              </div>
              <div className="col" style={{ alignItems: 'flex-end' }}>
                <span className="badge badge-amber">{j.type}</span>
                <button className="btn btn-sm btn-primary">Apply</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Shell>
  )
}

/* ---------------- Social Media Dashboard ---------------- */
const POSTS = [
  { id: 1, name: 'React Weekly', handle: '@reactweekly', text: 'New Hooks deep-dive just dropped! 🎣', likes: 1280, cmt: 96, shares: 48, time: '2h' },
  { id: 2, name: 'JavaScript Tips', handle: '@jstips', text: 'Proto nothing beats a clean `Array.reduce` one-liner today.', likes: 855, cmt: 41, shares: 22, time: '5h' },
  { id: 3, name: 'Frontend Focus', handle: '@frontendfoc', text: 'Vitеd? What went wrong with CSS frameworks this month.', likes: 620, cmt: 88, shares: 30, time: '9h' },
]

export function SocialDashboardPage() {
  const series = Array.from({ length: 12 }, () => Math.floor(Math.random() * 400 + 100))

  return (
    <Shell emoji="🕸️" title="Social Media Dashboard" desc="Analytics across your social channels." wide>
      <div className="grid grid2">
        {[
          { net: 'Followers 🐦', v: 12480, d: '+12.4%', c: 'var(--accent)' },
          { net: 'Subscribers 📺', v: 89300, d: '+5.1%', c: 'var(--red)' },
          { net: 'Page Likes 👍', v: 4210, d: '+2.3%', c: 'var(--primary)' },
          { net: 'Impressions 👀', v: 512000, d: '+18.9%', c: 'var(--green)' },
        ].map((s) => (
          <div key={s.net} className="stat"><div className="num" style={{ color: s.c }}>{s.v.toLocaleString()}</div><div className="lbl">{s.net}</div><span className="badge badge-green" style={{ marginTop: 8 }}>{s.d}</span></div>
        ))}
      </div>
      <div className="card col" style={{ marginTop: 14 }}>
        <h3>Fan growth (12 weeks)</h3>
        <svg viewBox="0 0 400 140" style={{ width: '100%', height: 150 }}>
          <polyline points={series.map((v, i) => `${(i / 11) * 380 + 10},${140 - (v / 500) * 120}`).join(' ')} fill="none" stroke="var(--accent)" strokeWidth="2.5" />
          {series.map((v, i) => (
            <circle key={i} cx={(i / 11) * 380 + 10} cy={140 - (v / 500) * 120} r="3" fill="var(--accent)" />
          ))}
        </svg>
      </div>
      <div className="card col" style={{ marginTop: 14 }}>
        <h3>Recent posts</h3>
        {POSTS.map((p) => (
          <div key={p.id} className="panel col" style={{ gap: 6 }}>
            <div className="row"><b>{p.name}</b><span className="muted" style={{ fontSize: '0.78rem' }}>{p.handle} · {p.time}</span></div>
            <p style={{ fontSize: '0.92rem' }}>{p.text}</p>
            <div className="row muted" style={{ fontSize: '0.8rem', gap: 16 }}>
              <span>❤️ {p.likes.toLocaleString()}</span><span>💬 {p.cmt}</span><span>↗ {p.shares}</span>
            </div>
          </div>
        ))}
      </div>
    </Shell>
  )
}

/* ---------------- Expense/Finance Dashboard with Charts ---------------- */
const MONTHLY = [
  { m: 'Jan', inc: 4800, exp: 3100 }, { m: 'Feb', inc: 5200, exp: 2900 }, { m: 'Mar', inc: 4600, exp: 3400 },
  { m: 'Apr', inc: 5100, exp: 2800 }, { m: 'May', inc: 5400, exp: 3600 }, { m: 'Jun', inc: 5000, exp: 3200 },
  { m: 'Jul', inc: 5600, exp: 3300 }, { m: 'Aug', inc: 5300, exp: 3000 }, { m: 'Sep', inc: 5900, exp: 3500 },
  { m: 'Oct', inc: 6100, exp: 3800 }, { m: 'Nov', inc: 5800, exp: 3200 }, { m: 'Dec', inc: 6400, exp: 4200 },
]

const DONUT = [
  { l: 'Housing', v: 1200, c: '#6366f1' },
  { l: 'Food', v: 480, c: '#22d3ee' },
  { l: 'Transport', v: 260, c: '#fbbf24' },
  { l: 'Fun', v: 340, c: '#f87171' },
  { l: 'Savings', v: 900, c: '#34d399' },
]

const TXNS = [
  { id: 1, n: 'Salary — Acme Inc', amt: 5400, dir: '+', c: 'var(--green)' },
  { id: 2, n: 'Rent', amt: 1200, dir: '-', c: 'var(--red)' },
  { id: 3, n: 'Groceries', amt: 150.4, dir: '-', c: 'var(--red)' },
  { id: 4, n: 'Freelance project', amt: 850, dir: '+', c: 'var(--green)' },
  { id: 5, n: 'Movie night', amt: 32.5, dir: '-', c: 'var(--red)' },
]

function Donut({ data }) {
  const total = data.reduce((s, d) => s + d.v, 0)
  let acc = 0
  let cx = 0, cy = 0
  const arcs = data.map((d, i) => {
    const from = acc
    acc += (d.v / total) * 360
    if (d.v / total === 1) { cx = 100; cy = 60 }
    const a1 = ((from - 90) * Math.PI) / 180
    const a2 = ((acc - 90) * Math.PI) / 180
    const x1 = 100 + 80 * Math.cos(a1), y1 = 60 + 80 * Math.sin(a1)
    const x2 = 100 + 80 * Math.cos(a2), y2 = 60 + 80 * Math.sin(a2)
    const large = acc - from > 180 ? 1 : 0
    return (
      <path key={i} d={`M 100 60 L ${x1} ${y1} A 80 80 0 ${large} 1 ${x2} ${y2} Z`} fill={d.c} stroke="#0b1120" strokeWidth="2" />
    )
  })
  return (
    <svg viewBox="0 0 200 120" style={{ width: 220, height: 130 }}>
      {arcs}
      {cx && cy && <text x={cx} y={cy} textAnchor="middle" fill="#fff" fontSize="14" fontWeight="bold">100%</text>}
    </svg>
  )
}

export function FinanceDashboardPage() {
  const max = Math.max(...MONTHLY.map((d) => Math.max(d.inc, d.exp)))
  const balance = MONTHLY.reduce((s, d) => s + d.inc - d.exp, 0)

  return (
    <Shell emoji="📈" title="Expense/Finance Dashboard with Charts" desc="Custom SVG bar and doughnut charts for your money." wide>
      <div className="grid grid2">
        <div className="stat"><div className="num" style={{ color: 'var(--green)' }}>${(balance).toLocaleString()}</div><div className="lbl">Net savings (this year)</div></div>
        <div className="stat"><div className="num" style={{ color: 'var(--accent)' }}>${MONTHLY.reduce((s, d) => s + d.inc, 0).toLocaleString()}</div><div className="lbl">Total income</div></div>
        <div className="stat"><div className="num" style={{ color: 'var(--red)' }}>${MONTHLY.reduce((s, d) => s + d.exp, 0).toLocaleString()}</div><div className="lbl">Total expenses</div></div>
        <div className="stat"><div className="num" style={{ color: 'var(--amber)' }}>{DONUT.length}</div><div className="lbl">Budget categories</div></div>
      </div>
      <div className="grid grid2" style={{ marginTop: 14 }}>
        <div className="card col">
          <h3>Income vs Expenses (monthly)</h3>
          <svg viewBox="0 0 440 170" style={{ width: '100%', height: 'auto' }}>
            {MONTHLY.map((d, i) => (
              <g key={d.m}>
                <rect x={i * 36 + 4} y={160 - (d.inc / max) * 140} width={15} height={(d.inc / max) * 140} fill="var(--green)" rx="2" />
                <rect x={i * 36 + 21} y={160 - (d.exp / max) * 140} width={15} height={(d.exp / max) * 140} fill="var(--red)" rx="2" />
                <text x={i * 36 + 12} y={174} textAnchor="middle" fill="var(--muted)" fontSize="8">{d.m}</text>
              </g>
            ))}
          </svg>
          <div className="row" style={{ justifyContent: 'center', fontSize: '0.8rem' }}>
            <span className="badge badge-green">Income</span><span className="badge badge-red">Expenses</span>
          </div>
        </div>
        <div className="card col">
          <h3>This month by category</h3>
          <div style={{ display: 'flex', gap: 12, alignItems: 'center', flexWrap: 'wrap' }}>
            <Donut data={DONUT} />
            <div className="col" style={{ gap: 6, flex: 1 }}>
              {DONUT.map((d) => (
                <div key={d.l} className="row row-between" style={{ fontSize: '0.85rem' }}>
                  <span><span style={{ display: 'inline-block', width: 10, height: 10, background: d.c, borderRadius: 3, marginRight: 6 }} />{d.l}</span>
                  <span className="mono">${d.v.toLocaleString()}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      <div className="card col" style={{ marginTop: 14 }}>
        <h3>Recent transactions</h3>
        <table>
          <thead><tr><th>#</th><th>Description</th><th style={{ textAlign: 'right' }}>Amount</th></tr></thead>
          <tbody>
            {TXNS.map((t) => (
              <tr key={t.id}><td className="muted">{t.id}</td><td>{t.n}</td><td className="mono" style={{ textAlign: 'right', color: t.c }}>{t.dir}${t.amt.toFixed(2)}</td></tr>
            ))}
          </tbody>
        </table>
      </div>
    </Shell>
  )
}

/* ---------------- Music Player ---------------- */
const TRACKS = [
  { id: 1, title: 'Neon Lights', artist: 'Synthwave Kid', url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3' },
  { id: 2, title: 'Midnight Drive', artist: 'City Groove', url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3' },
  { id: 3, title: 'Golden Hour', artist: 'Piano Notes', url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-8.mp3' },
  { id: 4, title: 'Lost in Code', artist: 'Binary Bandit', url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-9.mp3' },
]

export function MusicPlayerPage() {
  const [idx, setIdx] = useState(0)
  const [playing, setPlaying] = useState(false)
  const [pos, setPos] = useState(0)
  const [dur, setDur] = useState(0)
  const [vol, setVol] = useState(0.8)
  const audioRef = useRef(null)

  useEffect(() => {
    const a = audioRef.current
    a.volume = vol
  }, [vol, idx])

  useEffect(() => {
    const a = audioRef.current
    if (playing) a.play().catch(() => {})
    else a.pause()
  }, [playing, idx])

  useEffect(() => {
    const a = audioRef.current
    const onTime = () => setPos(a.currentTime)
    const onLoad = () => setDur(a.duration || 0)
    const onEnd = () => { next() }
    a.addEventListener('timeupdate', onTime)
    a.addEventListener('loadedmetadata', onLoad)
    a.addEventListener('ended', onEnd)
    return () => { a.removeEventListener('timeupdate', onTime); a.removeEventListener('loadedmetadata', onLoad); a.removeEventListener('ended', onEnd) }
  }, [idx])

  const next = () => setIdx((i) => (i + 1) % TRACKS.length)
  const prev = () => setIdx((i) => (i - 1 + TRACKS.length) % TRACKS.length)

  const t = TRACKS[idx]

  return (
    <Shell emoji="🎵" title="Music Player" desc="Stream three demo tracks with a progress bar and volume.">
      <div className="card col" style={{ maxWidth: 480, margin: '0 auto' }}>
        <audio ref={audioRef} src={t.url} preload="metadata" />
        <div style={{ textAlign: 'center' }}>
          <div style={{ width: 120, height: 120, margin: '0 auto', borderRadius: '50%', background: 'linear-gradient(135deg, var(--primary), var(--accent))', display: 'grid', placeItems: 'center', fontSize: '3rem', boxShadow: playing ? '0 0 40px rgba(99,102,241,0.5)' : 'none' }}>🎶</div>
          <h2 style={{ marginTop: 14 }}>{t.title}</h2>
          <p className="muted">{t.artist}</p>
        </div>
        <input type="range" min="0" max={dur || 0} value={pos} onChange={(e) => { const a = audioRef.current; a.currentTime = +e.target.value; setPos(+e.target.value) }} style={{ width: '100%' }} />
        <div className="row row-between muted mono" style={{ fontSize: '0.8rem' }}>
          <span>{new Date(pos * 1000).toISOString().slice(14, 19)}</span>
          <span>{new Date(dur * 1000).toISOString().slice(14, 19)}</span>
        </div>
        <div className="row" style={{ justifyContent: 'center', gap: 14 }}>
          <button className="btn" onClick={prev}>⏮</button>
          <button className="btn btn-primary" style={{ width: 64, height: 64, borderRadius: '50%', fontSize: '1.3rem' }} onClick={() => setPlaying((p) => !p)}>{playing ? '⏸' : '▶'}</button>
          <button className="btn" onClick={next}>⏭</button>
        </div>
        <div className="field">
          <label>Volume: {Math.round(vol * 100)}%</label>
          <input type="range" min="0" max="1" step="0.05" value={vol} onChange={(e) => setVol(+e.target.value)} />
        </div>
        <div className="col">
          {TRACKS.map((s, i) => (
            <button key={s.id} className="panel row row-between" style={{ textAlign: 'left', background: i === idx ? 'var(--surface2)' : 'transparent', cursor: 'pointer', borderColor: i === idx ? 'var(--accent)' : 'var(--border)' }} onClick={() => { setIdx(i); setPlaying(true) }}>
              <div><b>{s.title}</b><div className="muted" style={{ fontSize: '0.8rem' }}>{s.artist}</div></div>
              {i === idx && (playing ? '▶' : '⏸')}
            </button>
          ))}
        </div>
      </div>
    </Shell>
  )
}

/* ---------------- Full E-Commerce Website ---------------- */
const STORE = [
  { id: 1, name: 'Aurora Headphones', cat: 'Audio', price: 89, emoji: '🎧', rating: 4.7 },
  { id: 2, name: 'Pulse Fitness Band', cat: 'Wearables', price: 59, emoji: '⌚', rating: 4.5 },
  { id: 3, name: 'Echo Smart Speaker', cat: 'Audio', price: 49, emoji: '🔊', rating: 4.4 },
  { id: 4, name: 'Volt Power Bank', cat: 'Accessories', price: 29, emoji: '🔋', rating: 4.8 },
  { id: 5, name: 'Nebula Keyboard', cat: 'Accessories', price: 99, emoji: '⌨️', rating: 4.6 },
  { id: 6, name: 'Pixel Cam Pro', cat: 'Wearables', price: 149, emoji: '📷', rating: 4.9 },
  { id: 7, name: 'Breeze Air Purifier', cat: 'Home', price: 129, emoji: '🌬️', rating: 4.3 },
  { id: 8, name: 'Lumen Desk Lamp', cat: 'Home', price: 39, emoji: '💡', rating: 4.5 },
]

const STORE_CATS = ['All', ...new Set(STORE.map((p) => p.cat))]

export function EcommercePage() {
  const [cart, setCart] = useLocal('ecom.cart', [])
  const [open, setOpen] = useState(false)
  const [cat, setCat] = useState('All')
  const [q, setQ] = useState('')

  const shown = STORE.filter((p) => (cat === 'All' || p.cat === cat) && p.name.toLowerCase().includes(q.toLowerCase()))
  const count = cart.reduce((s, c) => s + c.qty, 0)
  const total = cart.reduce((s, c) => s + c.qty * c.price, 0)

  const add = (p) => setCart((c) => {
    const i = c.findIndex((x) => x.id === p.id)
    if (i >= 0) { const n = [...c]; n[i] = { ...n[i], qty: n[i].qty + 1 }; return n }
    return [...c, { ...p, qty: 1 }]
  })

  return (
    <Shell emoji="🏪" title="Full E-Commerce Website" desc="Storefront, hero, search, categories and a cart drawer." wide>
      <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
        <div className="row row-between" style={{ padding: '12px 18px', background: 'var(--surface2)' }}>
          <b style={{ fontSize: '1.1rem' }}>🛍️ <span style={{ color: 'var(--accent)' }}>NovaShop</span></b>
          <div className="row">
            <button className="btn btn-sm btn-primary" onClick={() => setOpen(true)}>🛒 Cart ({count})</button>
          </div>
        </div>
        {!open && (
          <div className="col" style={{ padding: 26, background: 'linear-gradient(120deg, rgba(99,102,241,0.25), rgba(34,211,238,0.15))', textAlign: 'center' }}>
            <h1 style={{ fontSize: '2rem' }}>Summer Deals, Zero Effort</h1>
            <p className="muted">Up to 40% off selected electronics. Code: HELLO50</p>
            <div style={{ display: 'flex', gap: 8, justifyContent: 'center' }}>
              <input placeholder="Search products…" value={q} onChange={(e) => setQ(e.target.value)} style={{ maxWidth: 300 }} />
              <select value={cat} onChange={(e) => setCat(e.target.value)} style={{ width: 140 }}>{STORE_CATS.map((c) => <option key={c}>{c}</option>)}</select>
            </div>
          </div>
        )}
        <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', padding: 16 }}>
          {shown.map((p) => (
            <div key={p.id} className="panel col" style={{ alignItems: 'center', textAlign: 'center' }}>
              <div style={{ fontSize: '3rem' }}>{p.emoji}</div>
              <b>{p.name}</b>
              <span style={{ color: 'var(--amber)', fontSize: '0.85rem' }}>{'★'.repeat(Math.round(p.rating))} {p.rating}</span>
              <span className="muted" style={{ fontSize: '0.78rem' }}>{p.cat}</span>
              <span className="mono" style={{ color: 'var(--green)', fontWeight: 800 }}>${p.price.toFixed(2)}</span>
              <button className="btn btn-sm btn-primary" onClick={() => add(p)}>Add to cart</button>
            </div>
          ))}
        </div>
      </div>
      {open && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.6)', display: 'flex', justifyContent: 'flex-end', zIndex: 100 }}>
          <div className="card col" style={{ width: 340, height: '100%', borderRadius: 0, overflowY: 'auto' }}>
            <div className="row row-between">
              <h3>🛒 Your cart</h3>
              <button className="btn btn-sm" onClick={() => setOpen(false)}>✕</button>
            </div>
            {cart.length === 0 && <p className="muted">Cart is empty — go add something!</p>}
            {cart.map((c) => (
              <div key={c.id} className="panel row row-between">
                <div><b>{c.name}</b><div className="mono muted" style={{ fontSize: '0.8rem' }}>{c.qty} × ${c.price}</div></div>
                <span className="mono">${(c.qty * c.price).toFixed(2)}</span>
              </div>
            ))}
            <div className="stat"><div className="num" style={{ color: 'var(--green)' }}>${total.toFixed(2)}</div><div className="lbl">Subtotal</div></div>
            <button className="btn btn-accent" onClick={() => { alert('Checkout is a demo — thanks for shopping! 🎉'); setOpen(false) }}>Checkout</button>
          </div>
        </div>
      )}
    </Shell>
  )
}