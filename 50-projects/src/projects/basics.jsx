import { useEffect, useRef, useState } from 'react'
import Shell from '../components/Shell.jsx'

/* ---------------- Digital Clock ---------------- */
export function DigitalClockPage() {
  const [now, setNow] = useState(new Date())
  const [h24, setH24] = useState(true)

  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000)
    return () => clearInterval(id)
  }, [])

  const fmt = (n) => String(n).padStart(2, '0')
  let h = now.getHours()
  const suffix = ''
  if (!h24) {
    h = h % 12 || 12
  }
  const time = `${fmt(h)}:${fmt(now.getMinutes())}:${fmt(now.getSeconds())}`
  const date = now.toLocaleDateString(undefined, { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })

  return (
    <Shell emoji="🕐" title="Digital Clock" desc="A live digital clock with 12/24 hour toggle.">
      <div className="card" style={{ textAlign: 'center', padding: '40px 20px' }}>
        <div className="mono" style={{ fontSize: 'clamp(2.2rem, 10vw, 4.2rem)', fontWeight: 800, letterSpacing: '0.06em', color: 'var(--accent)' }}>
          {time}
        </div>
        <div className="muted" style={{ marginTop: 8 }}>{date}</div>
        <label className="row" style={{ justifyContent: 'center', marginTop: 18 }}>
          <input type="checkbox" checked={h24} onChange={(e) => setH24(e.target.checked)} /> 24-hour format
        </label>
      </div>
    </Shell>
  )
}

/* ---------------- Stopwatch ---------------- */
export function StopwatchPage() {
  const [ms, setMs] = useState(0)
  const [running, setRunning] = useState(false)
  const [laps, setLaps] = useState([])
  const idRef = useRef(null)

  useEffect(() => {
    if (running) {
      const start = Date.now() - ms
      idRef.current = setInterval(() => setMs(Date.now() - start), 33)
    }
    return () => clearInterval(idRef.current)
  }, [running, ms])

  const fmtMs = (m) => {
    m = Math.floor(m)
    const mm = Math.floor(m / 60000)
    const ss = Math.floor((m % 60000) / 1000)
    const cs = Math.floor((m % 1000) / 10)
    return `${String(mm).padStart(2, '0')}:${String(ss).padStart(2, '0')}.${String(cs).padStart(2, '0')}`
  }

  const reset = () => { setRunning(false); setMs(0); setLaps([]) }

  return (
    <Shell emoji="⏱️" title="Stopwatch" desc="Start, pause, reset — and track laps.">
      <div className="card" style={{ textAlign: 'center', padding: '30px 20px' }}>
        <div className="mono" style={{ fontSize: 'clamp(2rem, 9vw, 3.6rem)', fontWeight: 800, color: running ? 'var(--green)' : 'var(--text)' }}>
          {fmtMs(ms)}
        </div>
        <div className="row" style={{ justifyContent: 'center', marginTop: 16 }}>
          <button className="btn btn-primary" onClick={() => setRunning((r) => !r)}>{running ? '⏸ Pause' : '▶ Start'}</button>
          <button className="btn" onClick={() => setLaps((l) => [{ t: ms, i: l.length + 1 }, ...l])} disabled={!running}>Lap</button>
          <button className="btn btn-danger" onClick={reset}>Reset</button>
        </div>
        {laps.length > 0 && (
          <div style={{ marginTop: 16, maxHeight: 200, overflow: 'auto' }}>
            <table>
              <thead><tr><th>Lap</th><th>Time</th><th>Diff</th></tr></thead>
              <tbody>
                {laps.map((l, i, arr) => {
                  const diff = arr[i + 1] ? (l.t - arr[i + 1].t) : l.t
                  return <tr key={l.i}><td>{l.i}</td><td className="mono">{fmtMs(l.t)}</td><td className="mono">+{fmtMs(diff)}</td></tr>
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </Shell>
  )
}

/* ---------------- Pomodoro Timer ---------------- */
export function PomodoroPage() {
  const WORK = 25 * 60
  const BREAK = 5 * 60
  const [secs, setSecs] = useState(WORK)
  const [running, setRunning] = useState(false)
  const [mode, setMode] = useState('work')
  const [sessions, setSessions] = useState(0)
  const idRef = useRef(null)

  useEffect(() => {
    if (!running) return
    idRef.current = setInterval(() => {
      setSecs((s) => {
        if (s <= 1) {
          const nextMode = mode === 'work' ? 'break' : 'work'
          setMode(nextMode)
          setSessions((x) => x + (mode === 'work' ? 1 : 0))
          return nextMode === 'work' ? WORK : BREAK
        }
        return s - 1
      })
    }, 1000)
    return () => clearInterval(idRef.current)
  }, [running, mode])

  const fmt = (s) => `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`

  const setModeAndReset = (m) => {
    setMode(m); setSecs(m === 'work' ? WORK : BREAK); setRunning(false)
  }

  return (
    <Shell emoji="🍅" title="Pomodoro Timer" desc="25 minutes of focus, 5 minutes of rest.">
      <div className="card" style={{ textAlign: 'center', padding: '30px 20px' }}>
        <div className="row" style={{ justifyContent: 'center', marginBottom: 18 }}>
          <button className="btn btn-sm" style={mode === 'work' ? { background: 'var(--primary)' } : {}} onClick={() => setModeAndReset('work')}>Work 25:00</button>
          <button className="btn btn-sm" style={mode === 'break' ? { background: 'var(--green)', color: '#052e1c' } : {}} onClick={() => setModeAndReset('break')}>Break 05:00</button>
        </div>
        <div
          className="mono"
          style={{
            fontSize: 'clamp(2.4rem, 12vw, 4.5rem)', fontWeight: 800, color: mode === 'work' ? 'var(--accent)' : 'var(--green)',
            margin: '10px 0',
          }}
        >
          {fmt(secs)}
        </div>
        <div className="muted" style={{ marginBottom: 16 }}>{mode === 'work' ? 'Focus time 🎯' : 'Take a breather ☕'}</div>
        <div className="row" style={{ justifyContent: 'center' }}>
          <button className="btn btn-primary" onClick={() => setRunning((r) => !r)}>{running ? '⏸ Pause' : '▶ Start'}</button>
          <button className="btn" onClick={() => { setRunning(false); setSecs(mode === 'work' ? WORK : BREAK) }}>Reset</button>
        </div>
        <div className="stat" style={{ marginTop: 18 }}>
          <div className="num">{sessions}</div><div className="lbl">Completed pomodoros</div>
        </div>
      </div>
    </Shell>
  )
}

/* ---------------- Countdown Timer ---------------- */
export function CountdownPage() {
  const [input, setInput] = useState({ h: 0, m: 5, s: 0 })
  const [remain, setRemain] = useState(0)
  const [running, setRunning] = useState(false)
  const [done, setDone] = useState(false)
  const idRef = useRef(null)

  useEffect(() => {
    if (!running) return
    idRef.current = setInterval(() => {
      setRemain((r) => {
        if (r <= 1) {
          clearInterval(idRef.current)
          setRunning(false)
          setDone(true)
          return 0
        }
        return r - 1
      })
    }, 1000)
    return () => clearInterval(idRef.current)
  }, [running])

  const fmt = (s) => {
    const h = Math.floor(s / 3600); const m = Math.floor((s % 3600) / 60); const sec = s % 60
    return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:${String(sec).padStart(2, '0')}`
  }

  const start = () => {
    const total = input.h * 3600 + input.m * 60 + input.s
    if (total <= 0) return
    setRemain(total); setDone(false); setRunning(true)
  }

  const reset = () => { setRunning(false); setDone(false); setRemain(0) }

  return (
    <Shell emoji="⏳" title="Countdown Timer" desc="Set hours, minutes and seconds and count down.">
      <div className="card col" style={{ alignItems: 'center' }}>
        <div className="row" style={{ justifyContent: 'center' }}>
          {['h', 'm', 's'].map((k) => (
            <div key={k} className="field" style={{ width: 90 }}>
              <label>{k.toUpperCase()}</label>
              <input type="number" min="0" value={input[k]} onChange={(e) => setInput({ ...input, [k]: +e.target.value || 0 })} disabled={running} />
            </div>
          ))}
        </div>
        <div className="mono" style={{ fontSize: 'clamp(2rem, 10vw, 4rem)', fontWeight: 800, color: done ? 'var(--red)' : 'var(--accent)' }}>
          {fmt(remain)}
        </div>
        {done && <div className="badge badge-red">⏰ Time's up!</div>}
        <div className="row" style={{ justifyContent: 'center' }}>
          {!running && remain === 0 && <button className="btn btn-primary" onClick={start}>Start</button>}
          {running && <button className="btn btn-primary" onClick={() => setRunning(false)}>⏸ Pause</button>}
          {running && <button className="btn" onClick={() => setRunning(true)}>▶ Resume</button>}
          {remain > 0 && <button className="btn btn-danger" onClick={reset}>Reset</button>}
        </div>
      </div>
    </Shell>
  )
}

/* ---------------- Counter App ---------------- */
export function CounterPage() {
  const [count, setCount] = useState(0)
  const [step, setStep] = useState(1)

  return (
    <Shell emoji="🔢" title="Counter App" desc="A counter with a configurable step.">
      <div className="card" style={{ textAlign: 'center', padding: '30px 20px' }}>
        <div style={{ fontSize: 'clamp(3rem, 12vw, 5rem)', fontWeight: 900, color: count < 0 ? 'var(--red)' : count > 0 ? 'var(--green)' : 'var(--text)' }}>
          {count}
        </div>
        <div className="row" style={{ justifyContent: 'center', margin: '16px 0' }}>
          <button className="btn" style={{ fontSize: '1.4rem', padding: '10px 18px' }} onClick={() => setCount((c) => c - step)}>−</button>
          <button className="btn btn-primary" style={{ fontSize: '1.4rem', padding: '10px 18px' }} onClick={() => setCount((c) => c + step)}>+</button>
        </div>
        <div className="row" style={{ justifyContent: 'center' }}>
          <div className="field" style={{ width: 130 }}>
            <label>Step size</label>
            <input type="number" min="1" value={step} onChange={(e) => setStep(Math.max(1, +e.target.value || 1))} />
          </div>
          <button className="btn btn-danger" style={{ alignSelf: 'flex-end' }} onClick={() => setCount(0)}>Reset</button>
        </div>
      </div>
    </Shell>
  )
}