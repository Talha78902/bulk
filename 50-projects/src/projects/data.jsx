import { useEffect, useState } from 'react'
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

/* ---------------- To-Do List ---------------- */
export function TodoPage() {
  const [todos, setTodos] = useLocal('todo.app', [])
  const [input, setInput] = useState('')
  const [filter, setFilter] = useState('all')

  const add = () => {
    if (!input.trim()) return
    setTodos((t) => [...t, { id: Date.now(), text: input.trim(), done: false }])
    setInput('')
  }

  const toggle = (id) => setTodos((t) => t.map((x) => (x.id === id ? { ...x, done: !x.done } : x)))
  const del = (id) => setTodos((t) => t.filter((x) => x.id !== id))

  const shown = todos.filter((t) => (filter === 'all' ? true : filter === 'done' ? t.done : !t.done))
  const left = todos.filter((t) => !t.done).length

  return (
    <Shell emoji="✅" title="To-Do List" desc="Tasks saved in your browser locally.">
      <div className="card col" style={{ maxWidth: 480, margin: '0 auto' }}>
        <div className="row">
          <input placeholder="What needs doing?" value={input} onChange={(e) => setInput(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && add()} />
          <button className="btn btn-primary" onClick={add}>Add</button>
        </div>
        <div className="row">
          {['all', 'active', 'done'].map((f) => (
            <button key={f} className="btn btn-sm" style={filter === f ? { background: 'var(--primary)' } : {}} onClick={() => setFilter(f)}>{f}</button>
          ))}
          <span className="muted" style={{ marginLeft: 'auto', fontSize: '0.82rem' }}>{left} left</span>
        </div>
        <div className="col">
          {shown.map((t) => (
            <div key={t.id} className="panel row" style={{ gap: 12 }}>
              <input type="checkbox" checked={t.done} onChange={() => toggle(t.id)} />
              <span style={{ flex: 1, textDecoration: t.done ? 'line-through' : 'none', opacity: t.done ? 0.5 : 1, wordBreak: 'break-word' }}>{t.text}</span>
              <button className="btn btn-sm btn-danger" onClick={() => del(t.id)}>✕</button>
            </div>
          ))}
          {shown.length === 0 && <p className="muted" style={{ textAlign: 'center' }}>Nothing here yet 🎉</p>}
        </div>
        {todos.length > 0 && <button className="btn btn-sm" onClick={() => setTodos((t) => t.filter((x) => !x.done))}>Clear completed</button>}
      </div>
    </Shell>
  )
}

/* ---------------- Notes App ---------------- */
export function NotesPage() {
  const [notes, setNotes] = useLocal('notes.app', [])
  const [title, setTitle] = useState('')
  const [body, setBody] = useState('')
  const [editing, setEditing] = useState(null)

  const save = () => {
    if (!title.trim() && !body.trim()) return
    if (editing) {
      setNotes((n) => n.map((x) => (x.id === editing ? { ...x, title, body, updated: Date.now() } : x)))
    } else {
      setNotes((n) => [{ id: Date.now(), title, body, updated: Date.now() }, ...n])
    }
    setTitle(''); setBody(''); setEditing(null)
  }

  const edit = (n) => { setEditing(n.id); setTitle(n.title); setBody(n.body) }
  const del = (id) => setNotes((n) => n.filter((x) => x.id !== id))

  return (
    <Shell emoji="📝" title="Notes App" desc="Jot ideas down — persisted in localStorage.">
      <div className="card col" style={{ maxWidth: 560, margin: '0 auto' }}>
        <div className="field"><label>Title</label><input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Note title" /></div>
        <div className="field"><label>Body</label><textarea rows={4} value={body} onChange={(e) => setBody(e.target.value)} placeholder="Write something…" /></div>
        <div className="row row-between">
          {editing && <button className="btn btn-sm btn-ghost" onClick={() => { setEditing(null); setTitle(''); setBody('') }}>Cancel edit</button>}
          <button className="btn btn-primary" onClick={save}>{editing ? '💾 Update' : '➕ Add note'}</button>
        </div>
        <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(230px, 1fr))' }}>
          {notes.map((n) => (
            <div key={n.id} className="panel col" style={{ gap: 6, justifyContent: 'space-between' }}>
              <div>
                <b>{n.title || 'Untitled'}</b>
                <p className="muted" style={{ fontSize: '0.85rem', whiteSpace: 'pre-wrap', marginTop: 4, maxHeight: 130, overflow: 'hidden' }}>{n.body || '—'}</p>
              </div>
              <div className="row">
                <button className="btn btn-sm" onClick={() => edit(n)}>✏️ Edit</button>
                <button className="btn btn-sm btn-danger" onClick={() => del(n.id)}>🗑️</button>
              </div>
            </div>
          ))}
        </div>
        {notes.length === 0 && <p className="muted" style={{ textAlign: 'center' }}>No notes yet.</p>}
      </div>
    </Shell>
  )
}

/* ---------------- Expense Tracker ---------------- */
const CATS = ['Food', 'Transport', 'Housing', 'Entertainment', 'Health', 'Other']

export function ExpenseTrackerPage() {
  const [items, setItems] = useLocal('expense.app', [])
  const [title, setTitle] = useState('')
  const [amount, setAmount] = useState('')
  const [cat, setCat] = useState(CATS[0])

  const add = () => {
    if (!title.trim() || !amount) return
    setItems((i) => [{ id: Date.now(), title: title.trim(), amount: +amount, cat }, ...i])
    setTitle(''); setAmount('')
  }

  const total = items.reduce((s, i) => s + i.amount, 0)
  const byCat = CATS.map((c) => ({ c, s: items.filter((i) => i.cat === c).reduce((a, b) => a + b.amount, 0) })).filter((x) => x.s > 0)
  const maxCat = Math.max(...byCat.map((x) => x.s), 1)

  return (
    <Shell emoji="💸" title="Expense Tracker" desc="Track spending and see where the money goes.">
      <div className="card col" style={{ maxWidth: 520, margin: '0 auto' }}>
        <div className="grid2 grid">
          <div className="stat"><div className="num" style={{ color: 'var(--red)' }}>${total.toFixed(2)}</div><div className="lbl">Total spent</div></div>
          <div className="stat"><div className="num" style={{ color: 'var(--accent)' }}>{items.length}</div><div className="lbl">Expenses</div></div>
        </div>
        <div className="row">
          <input placeholder="Item…" value={title} onChange={(e) => setTitle(e.target.value)} style={{ flex: 1 }} />
          <input placeholder="$0.00" type="number" value={amount} onChange={(e) => setAmount(e.target.value)} style={{ width: 100 }} />
          <select value={cat} onChange={(e) => setCat(e.target.value)} style={{ width: 140 }}>{CATS.map((c) => <option key={c}>{c}</option>)}</select>
          <button className="btn btn-primary" onClick={add}>Add</button>
        </div>
        <table>
          <thead><tr><th>#</th><th>Item</th><th>Category</th><th>Amount</th><th></th></tr></thead>
          <tbody>
            {items.map((i, n) => (
              <tr key={i.id}>
                <td className="muted">{n + 1}</td>
                <td>{i.title}</td>
                <td><span className="badge badge-amber">{i.cat}</span></td>
                <td className="mono" style={{ color: 'var(--red)' }}>${i.amount.toFixed(2)}</td>
                <td><button className="btn btn-sm btn-danger" onClick={() => setItems((x) => x.filter((y) => y.id !== i.id))}>✕</button></td>
              </tr>
            ))}
          </tbody>
        </table>
        {byCat.length > 0 && (
          <div className="col">
            <h3>By category</h3>
            {byCat.map(({ c, s }) => (
              <div key={c}>
                <div className="row row-between" style={{ fontSize: '0.85rem' }}>
                  <span>{c}</span><span className="mono">${s.toFixed(2)}</span>
                </div>
                <div style={{ height: 8, background: 'var(--bg)', borderRadius: 99, overflow: 'hidden' }}>
                  <div style={{ height: '100%', width: `${(s / maxCat) * 100}%`, background: 'var(--primary)', borderRadius: 99 }} />
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </Shell>
  )
}

/* ---------------- Product Filter & Search ---------------- */
const PRODUCTS = [
  { id: 1, name: 'Wireless Headphones', cat: 'Electronics', price: 59.99, emoji: '🎧' },
  { id: 2, name: 'Smart Watch', cat: 'Electronics', price: 129.0, emoji: '⌚' },
  { id: 3, name: 'Mechanical Keyboard', cat: 'Electronics', price: 89.99, emoji: '⌨️' },
  { id: 4, name: 'Running Shoes', cat: 'Fashion', price: 74.5, emoji: '👟' },
  { id: 5, name: 'Leather Jacket', cat: 'Fashion', price: 199.0, emoji: '🧥' },
  { id: 6, name: 'Cotton T-Shirt', cat: 'Fashion', price: 19.99, emoji: '👕' },
  { id: 7, name: 'Espresso Machine', cat: 'Home', price: 350.0, emoji: '☕' },
  { id: 8, name: 'Desk Lamp', cat: 'Home', price: 29.99, emoji: '💡' },
  { id: 9, name: 'Yoga Mat', cat: 'Sports', price: 24.99, emoji: '🧘' },
  { id: 10, name: 'Dumbbell Set', cat: 'Sports', price: 119.0, emoji: '🏋️' },
]

export function ProductFilterPage() {
  const [q, setQ] = useState('')
  const [cat, setCat] = useState('All')
  const [sort, setSort] = useState('name')
  const cats = ['All', ...new Set(PRODUCTS.map((p) => p.cat))]

  const shown = PRODUCTS.filter((p) =>
    (cat === 'All' || p.cat === cat) &&
    p.name.toLowerCase().includes(q.toLowerCase()),
  ).sort((a, b) => (sort === 'price-asc' ? a.price - b.price : sort === 'price-desc' ? b.price - a.price : a.name.localeCompare(b.name)))

  return (
    <Shell emoji="🛒" title="Product Filter & Search Page" desc="Filter, search and sort a product catalog.">
      <div className="card col">
        <div className="row">
          <input placeholder="Search products…" value={q} onChange={(e) => setQ(e.target.value)} style={{ flex: 1 }} />
          <select value={cat} onChange={(e) => setCat(e.target.value)} style={{ width: 130 }}>{cats.map((c) => <option key={c}>{c}</option>)}</select>
          <select value={sort} onChange={(e) => setSort(e.target.value)} style={{ width: 150 }}>
            <option value="name">Name</option>
            <option value="price-asc">Price: low → high</option>
            <option value="price-desc">Price: high → low</option>
          </select>
        </div>
        <p className="muted" style={{ fontSize: '0.82rem' }}>{shown.length} of {PRODUCTS.length} products</p>
        <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))' }}>
          {shown.map((p) => (
            <div key={p.id} className="panel col" style={{ alignItems: 'center', textAlign: 'center' }}>
              <div style={{ fontSize: '2.6rem' }}>{p.emoji}</div>
              <b>{p.name}</b>
              <span className="badge badge-amber">{p.cat}</span>
              <span className="mono" style={{ color: 'var(--green)', fontWeight: 800 }}>${p.price.toFixed(2)}</span>
            </div>
          ))}
        </div>
      </div>
    </Shell>
  )
}

/* ---------------- Shopping Cart ---------------- */
const STOCK = [
  { id: 1, name: 'Wireless Headphones', price: 59.99, emoji: '🎧' },
  { id: 2, name: 'Smart Watch', price: 129.0, emoji: '⌚' },
  { id: 3, name: 'Mechanical Keyboard', price: 89.99, emoji: '⌨️' },
  { id: 4, name: 'Running Shoes', price: 74.5, emoji: '👟' },
  { id: 5, name: 'Espresso Machine', price: 350.0, emoji: '☕' },
  { id: 6, name: 'Desk Lamp', price: 29.99, emoji: '💡' },
]

export function ShoppingCartPage() {
  const [cart, setCart] = useLocal('cart.app', [])

  const count = cart.reduce((s, c) => s + c.qty, 0)
  const total = cart.reduce((s, c) => s + c.qty * c.price, 0)

  const add = (p) => setCart((c) => {
    const idx = c.findIndex((x) => x.id === p.id)
    if (idx >= 0) {
      const copy = [...c]
      copy[idx] = { ...copy[idx], qty: copy[idx].qty + 1 }
      return copy
    }
    return [...c, { ...p, qty: 1 }]
  })

  const change = (id, d) => setCart((c) => c.map((x) => (x.id === id ? { ...x, qty: Math.max(0, x.qty + d) } : x)).filter((x) => x.qty > 0))

  return (
    <Shell emoji="🛍️" title="Shopping Cart" desc="A cart with quantity controls, persisted locally.">
      <div className="row row-between" style={{ marginBottom: 12 }}>
        <span className="badge badge-amber">🛒 {count} items</span>
        <span className="badge badge-green">Total: ${total.toFixed(2)}</span>
      </div>
      <div className="grid2 grid">
        <div className="card col">
          <h3>Store</h3>
          {STOCK.map((p) => (
            <div key={p.id} className="panel row row-between">
              <div className="row">
                <span style={{ fontSize: '1.6rem' }}>{p.emoji}</span>
                <div><b>{p.name}</b><div className="mono muted" style={{ fontSize: '0.85rem' }}>${p.price.toFixed(2)}</div></div>
              </div>
              <button className="btn btn-sm btn-primary" onClick={() => add(p)}>Add</button>
            </div>
          ))}
        </div>
        <div className="card col">
          <h3>Cart</h3>
          {cart.length === 0 && <p className="muted">Your cart is empty.</p>}
          {cart.map((c) => (
            <div key={c.id} className="panel row row-between">
              <div className="row">
                <span style={{ fontSize: '1.4rem' }}>{c.emoji}</span>
                <div><b>{c.name}</b><div className="mono muted" style={{ fontSize: '0.85rem' }}>${(c.qty * c.price).toFixed(2)}</div></div>
              </div>
              <div className="row">
                <button className="btn btn-sm" onClick={() => change(c.id, -1)}>−</button>
                <span className="mono">{c.qty}</span>
                <button className="btn btn-sm" onClick={() => change(c.id, 1)}>+</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Shell>
  )
}