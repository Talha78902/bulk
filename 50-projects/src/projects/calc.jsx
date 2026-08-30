import { useState } from 'react'
import Shell from '../components/Shell.jsx'

/* ---------------- Calculator ---------------- */
export function CalculatorPage() {
  const [expr, setExpr] = useState('0')
  const [prev, setPrev] = useState(null)
  const [op, setOp] = useState(null)
  const [overwrite, setOverwrite] = useState(false)

  const digit = (d) => {
    if (overwrite) { setExpr(String(d)); setOverwrite(false); return }
    setExpr((e) => (e === '0' ? String(d) : e + d))
  }

  const dot = () => {
    if (overwrite) { setExpr('0.'); setOverwrite(false); return }
    if (!expr.includes('.')) setExpr((e) => e + '.')
  }

  const apply = (a, b, o) => {
    const x = parseFloat(a), y = parseFloat(b)
    switch (o) {
      case '+': return x + y
      case '-': return x - y
      case '×': return x * y
      case '÷': return y === 0 ? 'Err' : x / y
      case '%': return x % y
      default: return y
    }
  }

  const chooseOp = (o) => {
    if (op && !overwrite) {
      const r = apply(prev, expr, op)
      setExpr(String(r)); setPrev(String(r))
    } else {
      setPrev(expr)
    }
    setOp(o); setOverwrite(true)
  }

  const equals = () => {
    if (op == null) return
    const r = apply(prev, expr, op)
    setExpr(String(r)); setPrev(null); setOp(null); setOverwrite(true)
  }

  const clear = () => { setExpr('0'); setPrev(null); setOp(null); setOverwrite(false) }
  const back = () => setExpr((e) => (e.length > 1 ? e.slice(0, -1) : '0'))

  const keys = [
    'C', '+/-', '%', '÷',
    '7', '8', '9', '×',
    '4', '5', '6', '-',
    '1', '2', '3', '+',
    '0', '.', '⌫', '=',
  ]

  const handle = (k) => {
    if (k === 'C') clear()
    else if (k === '+/-') setExpr((e) => (e.startsWith('-') ? e.slice(1) : e === '0' ? e : '-' + e))
    else if (k === '⌫') back()
    else if (k === '=') equals()
    else if (k === '.' ) dot()
    else if (['+', '-', '×', '÷', '%'].includes(k)) chooseOp(k)
    else digit(k)
  }

  return (
    <Shell emoji="🧮" title="Calculator" desc="A working arithmetic calculator.">
      <div className="card" style={{ maxWidth: 360, margin: '0 auto' }}>
        <div className="mono" style={{ fontSize: '2rem', textAlign: 'right', padding: '16px 12px', background: 'var(--bg)', borderRadius: 10, marginBottom: 12, minHeight: 62, wordBreak: 'break-all' }}>
          {expr}
        </div>
        <div className="grid" style={{ gridTemplateColumns: 'repeat(4, 1fr)', gap: 8 }}>
          {keys.map((k) => (
            <button
              key={k}
              className="btn"
              onClick={() => handle(k)}
              style={{ padding: '14px 0', fontSize: '1.05rem' }}
            >
              {k}
            </button>
          ))}
        </div>
      </div>
    </Shell>
  )
}

/* ---------------- Age Calculator ---------------- */
export function AgeCalculatorPage() {
  const [dob, setDob] = useState('')
  const [age, setAge] = useState(null)

  const compute = () => {
    if (!dob) return
    const b = new Date(dob)
    const n = new Date()
    let y = n.getFullYear() - b.getFullYear()
    let m = n.getMonth() - b.getMonth()
    let d = n.getDate() - b.getDate()
    if (d < 0) { m--; d += new Date(n.getFullYear(), n.getMonth(), 0).getDate() }
    if (m < 0) { y--; m += 12 }
    setAge({ y, m, d, totalDays: Math.floor((n - b) / 86400000) })
  }

  return (
    <Shell emoji="🎂" title="Age Calculator" desc="Enter your date of birth to see your exact age.">
      <div className="card col" style={{ maxWidth: 400, margin: '0 auto' }}>
        <div className="field">
          <label>Date of birth</label>
          <input type="date" value={dob} onChange={(e) => setDob(e.target.value)} />
        </div>
        <button className="btn btn-primary" onClick={compute}>Calculate Age</button>
        {age && (
          <div className="grid grid2">
            <div className="stat"><div className="num" style={{ color: 'var(--accent)' }}>{age.y}</div><div className="lbl">Years</div></div>
            <div className="stat"><div className="num" style={{ color: 'var(--accent)' }}>{age.m}</div><div className="lbl">Months</div></div>
            <div className="stat"><div className="num" style={{ color: 'var(--accent)' }}>{age.d}</div><div className="lbl">Days</div></div>
            <div className="stat"><div className="num" style={{ color: 'var(--green)' }}>{age.totalDays.toLocaleString()}</div><div className="lbl">Total days</div></div>
          </div>
        )}
      </div>
    </Shell>
  )
}

/* ---------------- BMI Calculator ---------------- */
export function BmiCalculatorPage() {
  const [h, setH] = useState(170)
  const [w, setW] = useState(70)
  const bmi = w / Math.pow(h / 100, 2)
  const cat = bmi < 18.5 ? { label: 'Underweight', color: 'var(--amber)' }
    : bmi < 25 ? { label: 'Normal weight', color: 'var(--green)' }
    : bmi < 30 ? { label: 'Overweight', color: 'var(--amber)' }
    : { label: 'Obese', color: 'var(--red)' }

  return (
    <Shell emoji="⚖️" title="BMI Calculator" desc="Body Mass Index from height and weight.">
      <div className="card col" style={{ maxWidth: 420, margin: '0 auto' }}>
        <div className="field">
          <label>Height: {h} cm</label>
          <input type="range" min="120" max="220" value={h} onChange={(e) => setH(+e.target.value)} />
        </div>
        <div className="field">
          <label>Weight: {w} kg</label>
          <input type="range" min="30" max="200" value={w} onChange={(e) => setW(+e.target.value)} />
        </div>
        <div className="stat">
          <div className="num" style={{ color: cat.color }}>{bmi.toFixed(1)}</div>
          <div className="lbl" style={{ color: cat.color, textTransform: 'none' }}>{cat.label}</div>
        </div>
        <div className="row" style={{ justifyContent: 'space-between' }}>
          {[['< 18.5', 'Underweight', 'var(--amber)'], ['18.5–24.9', 'Normal', 'var(--green)'], ['25–29.9', 'Overweight', 'var(--amber)'], ['30+', 'Obese', 'var(--red)']].map(([range, label, color]) => (
            <span key={label} className="muted" style={{ fontSize: '0.72rem' }}><b style={{ color }}>{range}</b> {label}</span>
          ))}
        </div>
      </div>
    </Shell>
  )
}

/* ---------------- Tip Calculator ---------------- */
export function TipCalculatorPage() {
  const [bill, setBill] = useState(50)
  const [pct, setPct] = useState(15)
  const [people, setPeople] = useState(2)
  const tip = bill * (pct / 100)
  const total = bill + tip
  const per = total / Math.max(1, people)

  return (
    <Shell emoji="🧾" title="Tip Calculator" desc="Split the bill, tip and all.">
      <div className="card col" style={{ maxWidth: 420, margin: '0 auto' }}>
        <div className="field">
          <label>Bill amount</label>
          <input type="number" min="0" step="0.01" value={bill} onChange={(e) => setBill(Math.max(0, +e.target.value || 0))} />
        </div>
        <div className="field">
          <label>Tip: {pct}%</label>
          <input type="range" min="0" max="30" value={pct} onChange={(e) => setPct(+e.target.value)} />
        </div>
        <div className="row" style={{ justifyContent: 'center', gap: 6 }}>
          {[10, 15, 20, 25].map((p) => (
            <button key={p} className="btn btn-sm" style={pct === p ? { background: 'var(--primary)' } : {}} onClick={() => setPct(p)}>{p}%</button>
          ))}
        </div>
        <div className="field">
          <label>People: {people}</label>
          <input type="range" min="1" max="10" value={people} onChange={(e) => setPeople(+e.target.value)} />
        </div>
        <div className="grid grid2">
          <div className="stat"><div className="num" style={{ color: 'var(--amber)' }}>${tip.toFixed(2)}</div><div className="lbl">Tip</div></div>
          <div className="stat"><div className="num" style={{ color: 'var(--accent)' }}>${total.toFixed(2)}</div><div className="lbl">Bill + tip</div></div>
          <div className="stat" style={{ gridColumn: '1 / -1' }}>
            <div className="num" style={{ color: 'var(--green)', fontSize: '2.2rem' }}>${per.toFixed(2)}</div>
            <div className="lbl">Per person</div>
          </div>
        </div>
      </div>
    </Shell>
  )
}

/* ---------------- Temperature Converter ---------------- */
const toKelvin = { C: (v) => v + 273.15, F: (v) => (v - 32) * (5 / 9) + 273.15, K: (v) => v }
const fromKelvin = { C: (v) => v - 273.15, F: (v) => (v - 273.15) * (9 / 5) + 32, K: (v) => v }

export function TemperaturePage() {
  const [val, setVal] = useState(25)
  const [unit, setUnit] = useState('C')

  const results = ['C', 'F', 'K'].filter((u) => u !== unit).map((u) => ({
    unit: u,
    value: fromKelvin[u](toKelvin[unit](val)),
  }))

  return (
    <Shell emoji="🌡️" title="Temperature Converter" desc="Convert between Celsius, Fahrenheit and Kelvin.">
      <div className="card col" style={{ maxWidth: 400, margin: '0 auto' }}>
        <div className="row">
          <input type="number" value={val} onChange={(e) => setVal(+e.target.value || 0)} style={{ flex: 1 }} />
          <select value={unit} onChange={(e) => setUnit(e.target.value)} style={{ width: 90 }}>
            {['C', 'F', 'K'].map((u) => <option key={u} value={u}>°{u}</option>)}
          </select>
        </div>
        {results.map((r) => (
          <div key={r.unit} className="panel row row-between">
            <span className="muted">Result in °{r.unit}</span>
            <span className="mono" style={{ fontWeight: 800, fontSize: '1.2rem', color: 'var(--accent)' }}>
              {r.value.toFixed(2)}°{r.unit}
            </span>
          </div>
        ))}
      </div>
    </Shell>
  )
}

/* ---------------- Character Counter ---------------- */
export function CharacterCounterPage() {
  const [text, setText] = useState('Type or paste some text here…')
  const words = text.trim() ? text.trim().split(/\s+/).length : 0
  const sentences = text.split(/[.!?]+/).filter((s) => s.trim()).length
  const chars = text.length
  const noSpaces = text.replace(/\s/g, '').length
  const hours = (words / 200)

  return (
    <Shell emoji="🔤" title="Character Counter" desc="Live statistics for any text.">
      <div className="card col">
        <textarea rows={8} value={text} onChange={(e) => setText(e.target.value)} style={{ fontFamily: 'inherit' }} />
        <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(120px, 1fr))' }}>
          <div className="stat"><div className="num">{chars}</div><div className="lbl">Characters</div></div>
          <div className="stat"><div className="num">{noSpaces}</div><div className="lbl">No spaces</div></div>
          <div className="stat"><div className="num">{words}</div><div className="lbl">Words</div></div>
          <div className="stat"><div className="num">{sentences}</div><div className="lbl">Sentences</div></div>
          <div className="stat"><div className="num">{hours.toFixed(2)}</div><div className="lbl">Read (hrs @200wpm)</div></div>
          <div className="stat"><div className="num">{(words / 130).toFixed(1)}</div><div className="lbl">Read (min @130wpm)</div></div>
        </div>
      </div>
    </Shell>
  )
}