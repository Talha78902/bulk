import { useEffect, useState } from 'react'
import Shell from '../components/Shell.jsx'

/* ---------------- Personal Portfolio Website ---------------- */
const SKILLS = ['React', 'JavaScript', 'HTML/CSS', 'Node.js', 'Python', 'Git', 'UI Design']

export function PortfolioPage() {
  return (
    <Shell emoji="👤" title="Personal Portfolio Website" desc="A single-page portfolio layout inside the app.">
      <div className="card col">
        <div className="row" style={{ gap: 18 }}>
          <div style={{ width: 90, height: 90, borderRadius: '50%', background: 'linear-gradient(135deg, var(--primary), var(--accent))', display: 'grid', placeItems: 'center', fontSize: '2.4rem' }}>🧑‍💻</div>
          <div>
            <h1 style={{ fontSize: '1.8rem' }}>Alex Developer</h1>
            <p className="muted">Full-stack developer · Building the web, one component at a time.</p>
            <div className="row" style={{ marginTop: 8 }}>
              {['GitHub', 'LinkedIn', 'Twitter', 'Email'].map((l) => <a key={l} href="#" className="btn btn-sm btn-ghost" style={{ textDecoration: 'none' }}>{l}</a>)}
            </div>
          </div>
        </div>
      </div>
      <div className="grid2 grid" style={{ marginTop: 14 }}>
        <div className="card col">
          <h2>About</h2>
          <p className="muted" style={{ lineHeight: 1.6 }}>
            I am a developer passionate about crafting fast, accessible and delightful web experiences.
            Currently focused on React and modern JavaScript tooling.
          </p>
          <div className="row">
            {SKILLS.map((s) => <span key={s} className="chip">{s}</span>)}
          </div>
        </div>
        <div className="card col">
          <h2>Featured work</h2>
          {['E-commerce platform', 'Real-time dashboard', 'AI chatbot'].map((p, i) => (
            <div key={p} className="panel row row-between">
              <span>▶ {p}</span>
              <span className="badge badge-amber">Case study {i + 1}</span>
            </div>
          ))}
        </div>
      </div>
      <div className="card col" style={{ marginTop: 14 }}>
        <h2>Experience</h2>
        <table>
          <thead><tr><th>Role</th><th>Company</th><th>Period</th></tr></thead>
          <tbody>
            <tr><td>Frontend Engineer</td><td>TechCorp</td><td>2023 – now</td></tr>
            <tr><td>Web Developer</td><td>Freelance</td><td>2021 – 2023</td></tr>
            <tr><td>CS Graduate</td><td>University</td><td>2017 – 2021</td></tr>
          </tbody>
        </table>
      </div>
    </Shell>
  )
}

/* ---------------- Responsive Navbar ---------------- */
const NAV_LINKS = ['Home', 'About', 'Services', 'Portfolio', 'Contact']

export function NavbarPage() {
  const [open, setOpen] = useState(false)

  return (
    <Shell emoji="🧭" title="Responsive Navbar" desc="Collapses into a hamburger menu on small screens.">
      <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
        <nav className="row row-between" style={{ padding: '12px 18px', background: 'var(--surface2)' }}>
          <b>🛠️ Logotype</b>
          <div className="row" style={{ display: open ? 'none' : 'flex' }}>
            {NAV_LINKS.map((l) => <button key={l} className="btn btn-sm btn-ghost">{l}</button>)}
          </div>
          <button className="btn btn-sm" style={{ display: 'none' }} onClick={() => setOpen((o) => !o)}>☰</button>
        </nav>
        {open && (
          <div className="col" style={{ padding: 10, background: 'var(--surface)' }}>
            {NAV_LINKS.map((l) => <button key={l} className="btn" style={{ textAlign: 'left' }}>{l}</button>)}
          </div>
        )}
        <div className="panel muted" style={{ margin: 14, fontSize: '0.85rem' }}>
          💡 Resize the window below ~600px — this demo also includes a real responsive toggle below.
          ↓
        </div>
      </div>
      <div className="card col" style={{ marginTop: 14 }}>
        <b>Live responsive demo</b>
        <p className="muted" style={{ fontSize: '0.85rem' }}>On narrow screens the links hide. Toggle the menu button:</p>
        <div style={{ border: '1px dashed var(--border)', borderRadius: 10, padding: 12 }}>
          <nav className="row row-between" style={{ flexWrap: 'wrap' }}>
            <b>🧭 DemoNav</b>
            <button className="btn btn-sm btn-primary" onClick={() => setOpen((o) => !o)}>{open ? '✕ Close' : '☰ Menu'}</button>
          </nav>
          {(open || window.innerWidth > 600) && (
            <div className="row" style={{ marginTop: 10 }}>
              {NAV_LINKS.map((l) => <span key={l} className="chip">{l}</span>)}
            </div>
          )}
        </div>
      </div>
    </Shell>
  )
}

/* ---------------- Login/Signup Form ---------------- */
export function LoginSignupPage() {
  const [mode, setMode] = useState('login')
  const [form, setForm] = useState({ name: '', email: '', pass: '', confirm: '' })
  const [errors, setErrors] = useState({})
  const [success, setSuccess] = useState('')

  const set = (k) => (e) => { setForm({ ...form, [k]: e.target.value }); setErrors((er) => ({ ...er, [k]: null })); setSuccess('') }

  const validate = () => {
    const er = {}
    if (mode === 'signup' && form.name.trim().length < 2) er.name = 'Name needs at least 2 characters'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) er.email = 'Enter a valid email address'
    if (form.pass.length < 6) er.pass = 'Password must be at least 6 characters'
    if (mode === 'signup' && form.pass !== form.confirm) er.confirm = 'Passwords do not match'
    return er
  }

  const submit = (e) => {
    e.preventDefault()
    const er = validate()
    setErrors(er)
    if (Object.keys(er).length === 0) {
      setSuccess(mode === 'login' ? '✅ Logged in successfully!' : '✅ Account created! You are now logged in.')
      setForm({ name: '', email: '', pass: '', confirm: '' })
    }
  }

  const toggle = (m) => { setMode(m); setErrors({}); setSuccess('') }

  return (
    <Shell emoji="🔑" title="Login/Signup Form" desc="Client-side validation for email, password and confirmation.">
      <div className="card col" style={{ maxWidth: 400, margin: '0 auto' }}>
        <div className="row" style={{ justifyContent: 'center' }}>
          <button className="btn btn-sm btn-primary" onClick={() => toggle('login')}>Login</button>
          <button className="btn btn-sm" onClick={() => toggle('signup')}>Sign up</button>
        </div>
        {success && <div className="badge badge-green" style={{ textAlign: 'center' }}>{success}</div>}
        <form className="col" onSubmit={submit}>
          {mode === 'signup' && (
            <div className="field"><label>Full name</label><input value={form.name} onChange={set('name')} placeholder="Jane Doe" />
              {errors.name && <span className="badge badge-red" style={{ alignSelf: 'flex-start' }}>{errors.name}</span>}
            </div>
          )}
          <div className="field"><label>Email</label><input type="email" value={form.email} onChange={set('email')} placeholder="you@example.com" />
            {errors.email && <span className="badge badge-red" style={{ alignSelf: 'flex-start' }}>{errors.email}</span>}
          </div>
          <div className="field"><label>Password</label><input type="password" value={form.pass} onChange={set('pass')} placeholder="••••••••" />
            {errors.pass && <span className="badge badge-red" style={{ alignSelf: 'flex-start' }}>{errors.pass}</span>}
          </div>
          {mode === 'signup' && (
            <div className="field"><label>Confirm password</label><input type="password" value={form.confirm} onChange={set('confirm')} placeholder="••••••••" />
              {errors.confirm && <span className="badge badge-red" style={{ alignSelf: 'flex-start' }}>{errors.confirm}</span>}
            </div>
          )}
          <button className="btn btn-primary" type="submit">{mode === 'login' ? 'Log in' : 'Create account'}</button>
        </form>
      </div>
    </Shell>
  )
}

/* ---------------- Contact Form with Validation ---------------- */
export function ContactFormPage() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
  const [errors, setErrors] = useState({})
  const [sent, setSent] = useState(false)

  const set = (k) => (e) => { setForm({ ...form, [k]: e.target.value }); setErrors((er) => ({ ...er, [k]: null })) }

  const submit = (e) => {
    e.preventDefault()
    const er = {}
    if (form.name.trim().length < 2) er.name = 'Name is required'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) er.email = 'Valid email is required'
    if (form.subject.trim().length < 3) er.subject = 'Subject is required'
    if (form.message.trim().length < 10) er.message = 'Message must be at least 10 characters'
    setErrors(er)
    if (Object.keys(er).length === 0) {
      setSent(true)
      setForm({ name: '', email: '', subject: '', message: '' })
      setTimeout(() => setSent(false), 4000)
    }
  }

  return (
    <Shell emoji="✉️" title="Contact Form with Validation" desc="A validated contact form that simulates sending.">
      <div className="card col" style={{ maxWidth: 440, margin: '0 auto' }}>
        {sent && <div className="badge badge-green" style={{ textAlign: 'center' }}>📨 Message sent — we will get back to you!</div>}
        <form onSubmit={submit} className="col">
          <div className="grid2 grid">
            <div className="field"><label>Name</label><input value={form.name} onChange={set('name')} placeholder="Your name" />
              {errors.name && <span className="badge badge-red" style={{ alignSelf: 'flex-start' }}>{errors.name}</span>}
            </div>
            <div className="field"><label>Email</label><input type="email" value={form.email} onChange={set('email')} placeholder="you@example.com" />
              {errors.email && <span className="badge badge-red" style={{ alignSelf: 'flex-start' }}>{errors.email}</span>}
            </div>
          </div>
          <div className="field"><label>Subject</label><input value={form.subject} onChange={set('subject')} placeholder="What is this about?" />
            {errors.subject && <span className="badge badge-red" style={{ alignSelf: 'flex-start' }}>{errors.subject}</span>}
          </div>
          <div className="field"><label>Message</label><textarea rows={5} value={form.message} onChange={set('message')} placeholder="Write your message…" />
            {errors.message && <span className="badge badge-red" style={{ alignSelf: 'flex-start' }}>{errors.message}</span>}
          </div>
          <button className="btn btn-primary" type="submit">Send Message</button>
        </form>
      </div>
    </Shell>
  )
}

/* ---------------- E-commerce Product Page ---------------- */
const PRODUCT = {
  name: 'Aurora Wireless Headphones',
  emoji: '🎧',
  price: 89.99,
  oldPrice: 149.99,
  rating: 4.7,
  reviews: 1284,
  colors: ['#22d3ee', '#6366f1', '#f472b6', '#0b1120'],
  desc: 'Studio-quality sound with active noise cancellation, a 40-hour battery and plush memory-foam ear cushions. Bluetooth 5.3 with multipoint pairing and a built-in mic for crystal-clear calls.',
}

export function ProductPage() {
  const [color, setColor] = useState(PRODUCT.colors[0])
  const [qty, setQty] = useState(1)
  const [cart, setCart] = useState(0)
  const [tab, setTab] = useState('desc')

  const add = () => { setCart((c) => c + qty); alert(`Added ${qty} × ${PRODUCT.name} to cart!`) }

  return (
    <Shell emoji="📦" title="E-commerce Product Page" desc="A detailed product page with options, reviews and tabs." wide>
      <div className="grid grid2">
        <div className="card" style={{ display: 'grid', placeItems: 'center', minHeight: 340 }}>
          <div style={{ fontSize: '7rem', filter: `drop-shadow(0 18px 40px ${color}55)` }}>{PRODUCT.emoji}</div>
        </div>
        <div className="card col">
          <div className="row">
            {PRODUCT.colors.map((c) => (
              <button key={c} onClick={() => setColor(c)} style={{ width: 26, height: 26, borderRadius: '50%', background: c, border: color === c ? '3px solid #fff' : '3px solid var(--border)', cursor: 'pointer' }} aria-label={c} />
            ))}
            <span className="muted" style={{ fontSize: '0.8rem' }}>Color & style options</span>
          </div>
          <h1 style={{ fontSize: '1.7rem' }}>{PRODUCT.name}</h1>
          <div className="row">
            <span style={{ color: 'var(--amber)' }}>{'★'.repeat(5)}</span>
            <span className="muted" style={{ fontSize: '0.85rem' }}>{PRODUCT.rating} · {PRODUCT.reviews.toLocaleString()} reviews</span>
          </div>
          <div className="row" style={{ alignItems: 'baseline', gap: 12 }}>
            <span className="mono" style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--green)' }}>${PRODUCT.price.toFixed(2)}</span>
            <s className="muted">${PRODUCT.oldPrice.toFixed(2)}</s>
            <span className="badge badge-green">-40%</span>
          </div>
          <p className="muted" style={{ lineHeight: 1.6 }}>{PRODUCT.desc}</p>
          <div className="row row-between" style={{ alignItems: 'flex-end' }}>
            <div className="field" style={{ width: 110, marginBottom: 0 }}>
              <label>Quantity</label>
              <input type="number" min="1" max="10" value={qty} onChange={(e) => setQty(Math.max(1, Math.min(10, +e.target.value || 1)))} />
            </div>
            <button className="btn btn-primary" onClick={add}>🛒 Add to cart</button>
          </div>
          <div className="row muted" style={{ fontSize: '0.82rem', gap: 16 }}>
            <span>🚚 Free shipping</span><span>↩ 30-day returns</span><span>🛡 2-year warranty</span>
          </div>
        </div>
      </div>
      <div className="card col" style={{ marginTop: 14 }}>
        <div className="row">
          {['desc', 'specs', 'reviews'].map((t) => (
            <button key={t} className="btn btn-sm" style={tab === t ? { background: 'var(--primary)' } : {}} onClick={() => setTab(t)}>
              {t === 'desc' ? 'Description' : t === 'specs' ? 'Specifications' : 'Reviews'}
            </button>
          ))}
        </div>
        {tab === 'desc' && <p className="muted" style={{ lineHeight: 1.7 }}>{PRODUCT.desc} Behind its premium finish lies custom-tuned 40mm drivers, adaptive EQ, and a transparency mode for when you need to hear the world.</p>}
        {tab === 'specs' && (
          <table>
            <tbody>
              <tr><td>Driver size</td><td>40mm dynamic</td></tr>
              <tr><td>Battery</td><td>40 hours (ANC on)</td></tr>
              <tr><td>Bluetooth</td><td>5.3, multipoint</td></tr>
              <tr><td>Weight</td><td>254 g</td></tr>
            </tbody>
          </table>
        )}
        {tab === 'reviews' && (
          <div className="col">
            <div className="panel"><b>Maria S.</b> ★★★★★<p className="muted" style={{ fontSize: '0.88rem', marginTop: 4 }}>Best headphones I have owned. The ANC is unreal for the price.</p></div>
            <div className="panel"><b>Dev K.</b> ★★★★<p className="muted" style={{ fontSize: '0.88rem', marginTop: 4 }}>Great sound & super comfortable. Batteries last forever.</p></div>
          </div>
        )}
      </div>
    </Shell>
  )
}

/* ---------------- Image Gallery ---------------- */
const SEEDS = ['mountain', 'beach', 'city', 'forest', 'desert', 'lake', 'field', 'road', 'sunset', 'snow', 'ocean', 'trees']

export function ImageGalleryPage() {
  const [selected, setSelected] = useState(null)
  const [q, setQ] = useState('')

  const shown = SEEDS.filter((s) => s.includes(q.toLowerCase()))

  return (
    <Shell emoji="🖼️" title="Image Gallery" desc="A responsive gallery with a lightbox. Images via picsum.photos.">
      <div className="card col">
        <input placeholder="Filter by keyword…" value={q} onChange={(e) => setQ(e.target.value)} />
        <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(170px, 1fr))' }}>
          {shown.map((s) => (
            <button key={s} className="btn" style={{ padding: 0, overflow: 'hidden', borderRadius: 12 }} onClick={() => setSelected(s)}>
              <img src={`https://picsum.photos/seed/${s}/300/200`} alt={s} style={{ width: '100%', height: 140, objectFit: 'cover', display: 'block' }} />
              <span style={{ padding: 6, textTransform: 'capitalize' }}>{s}</span>
            </button>
          ))}
        </div>
      </div>
      {selected && (
        <div onClick={() => setSelected(null)} style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.85)', display: 'grid', placeItems: 'center', cursor: 'zoom-out', zIndex: 100, padding: 20 }}>
          <img src={`https://picsum.photos/seed/${selected}/900/600`} alt={selected} style={{ maxWidth: '100%', maxHeight: '80vh', borderRadius: 12 }} />
        </div>
      )}
    </Shell>
  )
}

/* ---------------- Image Slider/Carousel ---------------- */
const SLIDES = [
  { seed: 'slider-mountain', label: 'The Mountains' },
  { seed: 'slider-beach', label: 'Tropical Beach' },
  { seed: 'slider-city', label: 'City Lights' },
  { seed: 'slider-forest', label: 'Deep Forest' },
  { seed: 'slider-lake', label: 'Still Lake' },
]

export function ImageSliderPage() {
  const [cur, setCur] = useState(0)
  const [auto, setAuto] = useState(true)

  useEffect(() => {
    if (!auto) return
    const id = setInterval(() => setCur((c) => (c + 1) % SLIDES.length), 3500)
    return () => clearInterval(id)
  }, [auto])

  const go = (d) => setCur((c) => (c + d + SLIDES.length) % SLIDES.length)

  return (
    <Shell emoji="🎠" title="Image Slider/Carousel" desc="A carousel with autoplay, controls and dots.">
      <div className="card col" style={{ maxWidth: 640, margin: '0 auto' }}>
        <div style={{ position: 'relative', borderRadius: 12, overflow: 'hidden' }}>
          <img src={`https://picsum.photos/seed/${SLIDES[cur].seed}/800/420`} alt={SLIDES[cur].label} style={{ width: '100%', height: 280, objectFit: 'cover', display: 'block' }} />
          <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, padding: '26px 14px 10px', background: 'linear-gradient(transparent, rgba(0,0,0,0.7))', fontWeight: 800 }}>{SLIDES[cur].label}</div>
          <button className="btn btn-sm" style={{ position: 'absolute', top: '50%', left: 8, transform: 'translateY(-50%)', background: 'rgba(0,0,0,0.5)', borderColor: 'transparent' }} onClick={() => go(-1)}>‹</button>
          <button className="btn btn-sm" style={{ position: 'absolute', top: '50%', right: 8, transform: 'translateY(-50%)', background: 'rgba(0,0,0,0.5)', borderColor: 'transparent' }} onClick={() => go(1)}>›</button>
        </div>
        <div className="row" style={{ justifyContent: 'center' }}>
          {SLIDES.map((s, i) => (
            <button key={s.seed} onClick={() => setCur(i)} style={{ width: 10, height: 10, borderRadius: '50%', border: 'none', background: cur === i ? 'var(--accent)' : 'var(--border)', cursor: 'pointer' }} aria-label={s.label} />
          ))}
        </div>
        <label className="row" style={{ justifyContent: 'center' }}>
          <input type="checkbox" checked={auto} onChange={(e) => setAuto(e.target.checked)} /> Autoplay
        </label>
      </div>
    </Shell>
  )
}

/* ---------------- Multi-Step Form ---------------- */
const STEPS = ['Personal', 'Address', 'Review']

export function MultiStepFormPage() {
  const [step, setStep] = useState(0)
  const [data, setData] = useState({ first: '', last: '', email: '', street: '', city: '', zip: '' })
  const [errors, setErrors] = useState({})
  const [done, setDone] = useState(false)

  const set = (k) => (e) => { setData({ ...data, [k]: e.target.value }); setErrors((er) => ({ ...er, [k]: null })) }

  const validateStep = () => {
    if (step === 0) {
      const er = {}
      if (!data.first.trim()) er.first = 'First name required'
      if (!data.last.trim()) er.last = 'Last name required'
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) er.email = 'Valid email required'
      return er
    }
    if (step === 1) {
      const er = {}
      if (!data.street.trim()) er.street = 'Street required'
      if (!data.city.trim()) er.city = 'City required'
      if (!/^\d{4,6}$/.test(data.zip)) er.zip = 'ZIP / postal code required'
      return er
    }
    return {}
  }

  const next = () => {
    const er = validateStep()
    setErrors(er)
    if (Object.keys(er).length > 0) return
    if (step === STEPS.length - 1) setDone(true)
    else setStep((s) => s + 1)
  }

  return (
    <Shell emoji="📑" title="Multi-Step Form" desc="Break a long form into friendly steps with progress.">
      <div className="card col" style={{ maxWidth: 480, margin: '0 auto' }}>
        <div className="row" style={{ justifyContent: 'center', gap: 6 }}>
          {STEPS.map((s, i) => (
            <div key={s} style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <button
                className="btn btn-sm"
                style={{ background: i <= step ? 'var(--primary)' : 'var(--surface2)', pointerEvents: done ? 'none' : 'auto' }}
                onClick={() => i < step && setStep(i)}
              >
                {i + 1}
              </button>
              <span className="muted" style={{ fontSize: '0.75rem', display: 'none' }}>{s}</span>
            </div>
          ))}
        </div>
        <div style={{ height: 6, background: 'var(--bg)', borderRadius: 99, overflow: 'hidden' }}>
          <div style={{ height: '100%', width: `${((step + 1) / STEPS.length) * 100}%`, background: 'var(--primary)', borderRadius: 99, transition: 'width 0.3s' }} />
        </div>
        <div className="muted" style={{ textAlign: 'center', fontWeight: 700 }}>{STEPS[step]}</div>
        {done ? (
          <div className="col" style={{ alignItems: 'center' }}>
            <div style={{ fontSize: '3rem' }}>🎉</div>
            <h2>Done!</h2>
            <p className="muted" style={{ textAlign: 'center' }}>We saved your details:<br />{data.first} {data.last} · {data.email}<br />{data.street}, {data.city} {data.zip}</p>
            <button className="btn btn-primary" onClick={() => { setStep(0); setData({ first: '', last: '', email: '', street: '', city: '', zip: '' }); setDone(false) }}>Start over</button>
          </div>
        ) : (
          <form className="col" onSubmit={(e) => { e.preventDefault(); next() }}>
            {step === 0 && (
              <>
                <div className="grid2 grid">
                  <div className="field"><label>First name</label><input value={data.first} onChange={set('first')} />{errors.first && <span className="badge badge-red" style={{ alignSelf: 'flex-start' }}>{errors.first}</span>}</div>
                  <div className="field"><label>Last name</label><input value={data.last} onChange={set('last')} />{errors.last && <span className="badge badge-red" style={{ alignSelf: 'flex-start' }}>{errors.last}</span>}</div>
                </div>
                <div className="field"><label>Email</label><input type="email" value={data.email} onChange={set('email')} />{errors.email && <span className="badge badge-red" style={{ alignSelf: 'flex-start' }}>{errors.email}</span>}</div>
              </>
            )}
            {step === 1 && (
              <>
                <div className="field"><label>Street address</label><input value={data.street} onChange={set('street')} />{errors.street && <span className="badge badge-red" style={{ alignSelf: 'flex-start' }}>{errors.street}</span>}</div>
                <div className="grid2 grid">
                  <div className="field"><label>City</label><input value={data.city} onChange={set('city')} />{errors.city && <span className="badge badge-red" style={{ alignSelf: 'flex-start' }}>{errors.city}</span>}</div>
                  <div className="field"><label>ZIP code</label><input value={data.zip} onChange={set('zip')} />{errors.zip && <span className="badge badge-red" style={{ alignSelf: 'flex-start' }}>{errors.zip}</span>}</div>
                </div>
              </>
            )}
            {step === 2 && (
              <div className="panel col">
                <div className="row row-between"><span className="muted">Name</span><b>{data.first} {data.last}</b></div>
                <div className="row row-between"><span className="muted">Email</span><b>{data.email}</b></div>
                <div className="row row-between"><span className="muted">Address</span><b>{data.street}, {data.city} {data.zip}</b></div>
              </div>
            )}
            <div className="row row-between">
              {step > 0 && <button type="button" className="btn" onClick={() => setStep((s) => s - 1)}>← Back</button>}
              <button type="submit" className="btn btn-primary" style={{ marginLeft: 'auto' }}>{step === STEPS.length - 1 ? 'Submit' : 'Next →'}</button>
            </div>
          </form>
        )}
      </div>
    </Shell>
  )
}