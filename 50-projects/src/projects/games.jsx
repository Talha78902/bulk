import { useEffect, useRef, useState } from 'react'
import Shell from '../components/Shell.jsx'

/* ---------------- Simple Quiz App ---------------- */
const QUIZ = [
  { q: 'What is the largest planet in our solar system?', options: ['Earth', 'Jupiter', 'Saturn', 'Mars'], a: 1 },
  { q: 'How many continents are there on Earth?', options: ['5', '6', '7', '8'], a: 2 },
  { q: 'What language is React primarily written in?', options: ['Python', 'Java', 'C++', 'JavaScript'], a: 3 },
  { q: 'Who painted the Mona Lisa?', options: ['Picasso', 'Leonardo da Vinci', 'Van Gogh', 'Monet'], a: 1 },
  { q: 'What is the chemical symbol for water?', options: ['HO2', 'O2H', 'H2O', 'H2SO4'], a: 2 },
  { q: 'Which is the fastest land animal?', options: ['Lion', 'Horse', 'Cheetah', 'Ostrich'], a: 2 },
  { q: 'In which year did World War II end?', options: ['1943', '1944', '1945', '1946'], a: 2 },
  { q: 'What is the capital of Japan?', options: ['Seoul', 'Tokyo', 'Osaka', 'Beijing'], a: 1 },
  { q: 'How many bits are in a byte?', options: ['4', '8', '16', '32'], a: 1 },
  { q: 'Which planet is known as the Red Planet?', options: ['Venus', 'Jupiter', 'Neptune', 'Mars'], a: 3 },
]

export function QuizPage() {
  const [step, setStep] = useState(0)
  const [picked, setPicked] = useState(null)
  const [score, setScore] = useState(0)
  const [done, setDone] = useState(false)
  const q = QUIZ[step]

  const answer = (i) => {
    setPicked(i)
    if (i === q.a) setScore((s) => s + 1)
  }

  const next = () => {
    if (step + 1 >= QUIZ.length) setDone(true)
    else {
      setStep((s) => s + 1)
      setPicked(null)
    }
  }

  const restart = () => {
    setStep(0); setPicked(null); setScore(0); setDone(false)
  }

  if (done)
    return (
      <Shell emoji="🎯" title="Simple Quiz App" desc="Test your general knowledge.">
        <div className="card col" style={{ alignItems: 'center', textAlign: 'center' }}>
          <div style={{ fontSize: '3rem' }}>{score >= 7 ? '🏆' : score >= 4 ? '🙂' : '😅'}</div>
          <h2>
            You scored <span style={{ color: 'var(--accent)' }}>{score}</span> / {QUIZ.length}
          </h2>
          <p className="muted">{score >= 7 ? 'Excellent work!' : score >= 4 ? 'Not bad, keep practicing!' : 'Try again — you can do better!'}</p>
          <button className="btn btn-primary" onClick={restart}>Try Again</button>
        </div>
      </Shell>
    )

  return (
    <Shell emoji="🎯" title="Simple Quiz App" desc="Pick the correct answer.">
      <div className="card col">
        <div className="row row-between">
          <span className="badge badge-amber">Question {step + 1} / {QUIZ.length}</span>
          <span className="badge badge-green">Score: {score}</span>
        </div>
        <h3 style={{ fontWeight: 700 }}>{q.q}</h3>
        <div className="col">
          {q.options.map((opt, i) => {
            let style = {}
            if (picked !== null) {
              style = i === q.a
                ? { background: 'rgba(52,211,153,0.14)', borderColor: 'var(--green)' }
                : i === picked
                  ? { background: 'rgba(248,113,113,0.14)', borderColor: 'var(--red)' }
                  : { opacity: 0.55 }
            }
            return (
              <button
                key={i}
                className="btn"
                style={{ textAlign: 'left', justifyContent: 'flex-start', display: 'flex', ...style }}
                onClick={() => picked === null && answer(i)}
                disabled={picked !== null}
              >
                <span style={{ width: 26 }}>{String.fromCharCode(65 + i)}.</span> {opt}
                {picked !== null && i === q.a && ' ✅'}
                {picked !== null && i === picked && i !== q.a && ' ❌'}
              </button>
            )
          })}
        </div>
        {picked !== null && (
          <button className="btn btn-primary" onClick={next} style={{ alignSelf: 'flex-end' }}>
            {step + 1 >= QUIZ.length ? 'See Result' : 'Next Question'}
          </button>
        )}
      </div>
    </Shell>
  )
}

/* ---------------- Memory Card Game ---------------- */
const EMOJIS = ['🍎', '🍌', '🍇', '🍓', '🍉', '🍒', '🥝', '🍍']

function shuffledDeck() {
  const cells = [...EMOJIS, ...EMOJIS].map((emoji, i) => ({ id: i, emoji, flipped: false, matched: false }))
  for (let i = cells.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[cells[i], cells[j]] = [cells[j], cells[i]]
  }
  return cells
}

export function MemoryGamePage() {
  const [deck, setDeck] = useState(shuffledDeck)
  const [open, setOpen] = useState([])
  const [moves, setMoves] = useState(0)
  const [lock, setLock] = useState(false)
  const [won, setWon] = useState(false)

  useEffect(() => {
    if (deck.every((c) => c.matched)) setWon(true)
  }, [deck])

  useEffect(() => {
    if (open.length !== 2) return
    setLock(true)
    const [a, b] = open
    const match = deck[a].emoji === deck[b].emoji
    setTimeout(() => {
      setDeck((d) => d.map((c, i) => (i === a || i === b ? { ...c, matched: match, flipped: false } : c)))
      setOpen([])
      setLock(false)
    }, 600)
  }, [open, deck])

  const flip = (i) => {
    if (lock || open.length >= 2 || deck[i].flipped || deck[i].matched) return
    setDeck((d) => d.map((c, j) => (j === i ? { ...c, flipped: true } : c)))
    setOpen((o) => [...o, i])
    setMoves((m) => m + 1)
  }

  const restart = () => {
    setDeck(shuffledDeck()); setOpen([]); setMoves(0); setLock(false); setWon(false)
  }

  return (
    <Shell emoji="🃏" title="Memory Card Game" desc="Flip cards and find all matching pairs.">
      <div className="row" style={{ marginBottom: 14 }}>
        <span className="badge badge-amber">Moves: {moves}</span>
        {won && <span className="badge badge-green">🎉 You won!</span>}
        <button className="btn btn-sm btn-primary" onClick={restart}>Restart</button>
      </div>
      <div className="grid" style={{ gridTemplateColumns: 'repeat(4, 1fr)' }}>
        {deck.map((c, i) => (
          <button
            key={c.id}
            onClick={() => flip(i)}
            className="btn"
            style={{
              height: 78,
              fontSize: '2rem',
              background: c.flipped || c.matched ? 'var(--surface2)' : 'linear-gradient(135deg, var(--primary), #8b5cf6)',
              borderColor: c.matched ? 'var(--green)' : 'var(--border)',
              cursor: c.matched ? 'default' : 'pointer',
            }}
          >
            {c.flipped || c.matched ? c.emoji : '❓'}
          </button>
        ))}
      </div>
    </Shell>
  )
}

/* ---------------- Rock Paper Scissors ---------------- */
const RPS = [
  { name: 'Rock', emoji: '🪨' },
  { name: 'Paper', emoji: '📄' },
  { name: 'Scissors', emoji: '✂️' },
]

function rpsWinner(player, cpu) {
  if (player === cpu) return 'draw'
  if ((player + 1) % 3 === cpu) return 'win'
  return 'lose'
}

export function RpsPage() {
  const [player, setPlayer] = useState(null)
  const [cpu, setCpu] = useState(null)
  const [result, setResult] = useState(null)
  const [score, setScore] = useState({ w: 0, l: 0, d: 0 })
  const [plays, setPlays] = useState(0)

  const play = (p) => {
    const c = Math.floor(Math.random() * 3)
    setPlayer(p); setCpu(c)
    const r = rpsWinner(p, c)
    setResult(r)
    setScore((s) => ({ w: s.w + (r === 'win'), l: s.l + (r === 'lose'), d: s.d + (r === 'draw') }))
    setPlays((x) => x + 1)
  }

  const resultText = result === 'win' ? 'You win! 🎉' : result === 'lose' ? 'You lose 😅' : "It's a draw 🤝"

  return (
    <Shell emoji="✊" title="Rock Paper Scissors" desc="Best of luck against the computer.">
      <div className="card col" style={{ alignItems: 'center' }}>
        <div className="row" style={{ justifyContent: 'center', gap: 24, minHeight: 70 }}>
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '2.6rem' }}>{player !== null ? RPS[player].emoji : '❔'}</div>
            <div className="muted" style={{ fontSize: '0.8rem' }}>You</div>
          </div>
          <div style={{ fontSize: '1.4rem', alignSelf: 'center', color: 'var(--muted)' }}>vs</div>
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '2.6rem' }}>{cpu !== null ? RPS[cpu].emoji : '❔'}</div>
            <div className="muted" style={{ fontSize: '0.8rem' }}>CPU</div>
          </div>
        </div>
        <div style={{ fontSize: '1.1rem', fontWeight: 800, color: 'var(--accent)', minHeight: 24 }}>{resultText}</div>
        <div className="row" style={{ justifyContent: 'center' }}>
          {RPS.map((r, i) => (
            <button key={r.name} className="btn" style={{ fontSize: '1.6rem', padding: '14px 20px' }} onClick={() => play(i)}>
              {r.emoji}
            </button>
          ))}
        </div>
        <div className="grid grid2" style={{ width: '100%' }}>
          <div className="stat"><div className="num" style={{ color: 'var(--green)' }}>{score.w}</div><div className="lbl">Wins</div></div>
          <div className="stat"><div className="num">{score.d}</div><div className="lbl">Draws</div></div>
          <div className="stat"><div className="num" style={{ color: 'var(--red)' }}>{score.l}</div><div className="lbl">Losses</div></div>
          <div className="stat"><div className="num" style={{ color: 'var(--accent)' }}>{plays}</div><div className="lbl">Total plays</div></div>
        </div>
      </div>
    </Shell>
  )
}

/* ---------------- Tic-Tac-Toe ---------------- */
function wins(board) {
  const lines = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8],
    [0, 3, 6], [1, 4, 7], [2, 5, 8],
    [0, 4, 8], [2, 4, 6],
  ]
  for (const [a, b, c] of lines) {
    if (board[a] && board[a] === board[b] && board[b] === board[c]) return board[a]
  }
  return board.every(Boolean) ? 'draw' : null
}

export function TicTacToePage() {
  const [board, setBoard] = useState(Array(9).fill(null))
  const [who, setWho] = useState('You')
  const [score, setScore] = useState({ you: 0, cpu: 0 })
  const winner = wins(board)

  const computerMove = (brd) => {
    const empty = brd.map((v, i) => (v ? null : i)).filter((v) => v !== null)
    // try to win or block
    for (const target of ['O', 'X']) {
      for (const i of empty) {
        const copy = [...brd]
        copy[i] = target
        if (wins(copy) === target) return i
      }
    }
    return empty[Math.floor(Math.random() * empty.length)]
  }

  const click = (i) => {
    if (board[i] || winner) return
    const b = [...board]
    b[i] = 'X'
    setBoard(b)
    setWho('CPU')
    if (!wins(b)) {
      setTimeout(() => {
        const j = computerMove(b)
        if (j !== undefined) {
          const b2 = [...b]
          b2[j] = 'O'
          setBoard(b2)
          setWho('You')
        }
      }, 400)
    }
  }

  useEffect(() => {
    if (!winner) return
    if (winner === 'X') setScore((s) => ({ ...s, you: s.you + 1 }))
    if (winner === 'O') setScore((s) => ({ ...s, cpu: s.cpu + 1 }))
  }, [winner])

  const restart = () => { setBoard(Array(9).fill(null)); setWho('You') }

  const status = winner ? (winner === 'X' ? '🎉 You win!' : winner === 'O' ? '😅 CPU wins' : "It's a draw") : `${who} to move`

  return (
    <Shell emoji="⭕" title="Tic-Tac-Toe" desc="You are X, the computer is O.">
      <div className="col" style={{ alignItems: 'center' }}>
        <div className="row" style={{ justifyContent: 'center' }}>
          <span className="badge badge-green">You: {score.you}</span>
          <span className="badge badge-red">CPU: {score.cpu}</span>
          <button className="btn btn-sm btn-primary" onClick={restart}>New Game</button>
        </div>
        <div style={{ fontWeight: 800, color: 'var(--accent)', minHeight: 24 }}>{status}</div>
        <div className="grid" style={{ gridTemplateColumns: 'repeat(3, 100px)', gap: 8 }}>
          {board.map((cell, i) => (
            <button
              key={i}
              className="btn"
              onClick={() => click(i)}
              style={{
                height: 100,
                width: 100,
                fontSize: '2.4rem',
                background: 'var(--surface2)',
                color: cell === 'X' ? 'var(--accent)' : 'var(--red)',
                fontWeight: 800,
              }}
              disabled={cell !== null}
            >
              {cell}
            </button>
          ))}
        </div>
      </div>
    </Shell>
  )
}

/* ---------------- Snake Game ---------------- */
const COLS = 20, ROWS = 20
const randFood = () => ({ x: Math.floor(Math.random() * COLS), y: Math.floor(Math.random() * ROWS) })
const START_DIR = { x: 1, y: 0 }

export function SnakePage() {
  const canvasRef = useRef(null)
  const [snake, setSnake] = useState([{ x: 7, y: 10 }, { x: 6, y: 10 }, { x: 5, y: 10 }])
  const [dir, setDir] = useState(START_DIR)
  const [food, setFood] = useState(randFood)
  const [score, setScore] = useState(0)
  const [best, setBest] = useState(0)
  const [dead, setDead] = useState(false)
  const dirRef = useRef(START_DIR)
  const deadRef = useRef(false)

  useEffect(() => {
    const onKey = (e) => {
      const map = {
        ArrowUp: { x: 0, y: -1 }, ArrowDown: { x: 0, y: 1 },
        ArrowLeft: { x: -1, y: 0 }, ArrowRight: { x: 1, y: 0 },
        w: { x: 0, y: -1 }, s: { x: 0, y: 1 }, a: { x: -1, y: 0 }, d: { x: 1, y: 0 },
      }
      const nd = map[e.key]
      if (nd && !(nd.x === -dirRef.current.x && nd.y === -dirRef.current.y)) {
        e.preventDefault()
        dirRef.current = nd
        setDir(nd)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  useEffect(() => {
    if (dead) return
    const id = setInterval(() => {
      setSnake((prev) => {
        const head = { x: prev[0].x + dirRef.current.x, y: prev[0].y + dirRef.current.y }
        const hitWall = head.x < 0 || head.y < 0 || head.x >= COLS || head.y >= ROWS
        const hitSelf = prev.some((s) => s.x === head.x && s.y === head.y)
        if (hitWall || hitSelf) {
          deadRef.current = true
          setDead(true)
          return prev
        }
        const ate = head.x === food.x && head.y === food.y
        const next = [head, ...prev]
        if (ate) {
          setScore((sc) => {
            const ns = sc + 1
            setBest((b) => Math.max(b, ns))
            return ns
          })
          setFood(randFood())
        } else {
          next.pop()
        }
        return next
      })
    }, 110)
    return () => clearInterval(id)
  }, [dead, food])

  useEffect(() => {
    const ctx = canvasRef.current.getContext('2d')
    const size = canvasRef.current.width / COLS
    ctx.fillStyle = '#0b1120'
    ctx.fillRect(0, 0, canvasRef.current.width, canvasRef.current.height)
    ctx.fillStyle = '#26334f'
    for (let y = 0; y < ROWS; y++) for (let x = 0; x < COLS; x++) if ((x + y) % 2 === 0) ctx.fillRect(x * size, y * size, size, size)
    snake.forEach((seg, i) => {
      ctx.fillStyle = i === 0 ? '#22d3ee' : '#6366f1'
      ctx.fillRect(seg.x * size + 1, seg.y * size + 1, size - 2, size - 2)
    })
    ctx.fillStyle = '#f87171'
    ctx.beginPath()
    ctx.arc(food.x * size + size / 2, food.y * size + size / 2, size / 2 - 2, 0, Math.PI * 2)
    ctx.fill()
  }, [snake, food])

  const restart = () => {
    dirRef.current = START_DIR
    deadRef.current = false
    setDir(START_DIR)
    setSnake([{ x: 7, y: 10 }, { x: 6, y: 10 }, { x: 5, y: 10 }])
    setFood(randFood())
    setScore(0)
    setDead(false)
  }

  return (
    <Shell emoji="🐍" title="Snake Game" desc="Use arrow keys or WASD to move. Eat the food, avoid walls and yourself.">
      <div className="col" style={{ alignItems: 'center' }}>
        <div className="row" style={{ justifyContent: 'center' }}>
          <span className="badge badge-green">Score: {score}</span>
          <span className="badge badge-amber">Best: {best}</span>
          <button className="btn btn-sm btn-primary" onClick={restart}>Restart</button>
        </div>
        <div className="panel" style={{ padding: 8 }}>
          <canvas ref={canvasRef} width={400} height={400} style={{ display: 'block', borderRadius: 10, maxWidth: '100%' }} />
        </div>
        {dead && <div className="badge badge-red" style={{ fontSize: '1rem', padding: '8px 16px' }}>💀 Game Over — press Restart</div>}
        <div className="row" style={{ justifyContent: 'center' }}>
          {[{ d: { x: 0, y: -1 }, l: '↑' }, { d: { x: -1, y: 0 }, l: '←' }, { d: { x: 0, y: 1 }, l: '↓' }, { d: { x: 1, y: 0 }, l: '→' }].map((b) => (
            <button key={b.l} className="btn btn-sm" onClick={() => { if (!(b.d.x === -dirRef.current.x && b.d.y === -dirRef.current.y)) { dirRef.current = b.d; setDir(b.d) } }} style={{ fontSize: '1.2rem' }}>{b.l}</button>
          ))}
        </div>
      </div>
    </Shell>
  )
}