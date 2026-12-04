import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'

/* ---------- Talk to us modal + toast (shared state) ---------- */

type SiteCtx = { openModal: (from?: HTMLElement | null) => void; toast: (msg: string) => void }
const Ctx = createContext<SiteCtx>({ openModal: () => {}, toast: () => {} })
// eslint-disable-next-line react-refresh/only-export-components
export const useSite = () => useContext(Ctx)

export function TalkButton({ className = '', style }: { className?: string; style?: React.CSSProperties }) {
  const { openModal } = useSite()
  return (
    <button type="button" className={`btn btn-pri ${className}`} style={style} onClick={e => openModal(e.currentTarget)}>
      Talk to us
    </button>
  )
}

/* Red full stop used at the end of every headline */
export const Dot = () => <i className="p">.</i>

/* ---------- Contact form: Tally form KplyxV ("CyFin - Talk to us", Cyces workspace) ---------- */

const TALLY_ID = 'KplyxV'
type TallyWin = Window & { Tally?: { loadEmbeds: () => void } }
let tallyScript: Promise<void> | null = null
function loadTally() {
  tallyScript ??= new Promise(res => {
    const s = document.createElement('script')
    s.src = 'https://tally.so/widgets/embed.js'
    s.async = true
    s.onload = s.onerror = () => res()
    document.body.appendChild(s)
  })
  return tallyScript
}

export function ContactForm({ title, titleId, sub, children }: { title: string; titleId?: string; sub?: string; children?: ReactNode }) {
  const { pathname } = useLocation()
  const frame = useRef<HTMLIFrameElement>(null)
  const src = `https://tally.so/embed/${TALLY_ID}?alignLeft=1&hideTitle=1&transparentBackground=1&dynamicHeight=1&source=${encodeURIComponent(pathname)}`

  useEffect(() => {
    loadTally().then(() => {
      const w = window as TallyWin
      if (w.Tally) w.Tally.loadEmbeds()
      else if (frame.current && !frame.current.src) frame.current.src = src /* script blocked: plain embed, fixed height */
    })
    /* after submit, Tally shows its own thank-you message inside the form */
  }, [src])

  return (
    <div className="fcard">
      {children}
      <h3 id={titleId}>{title}</h3>
      {sub && <p className="sub">{sub}</p>}
      <iframe ref={frame} className="tally" data-tally-src={src} title={title} width="100%" height="460" />
    </div>
  )
}

/* ---------- Header ---------- */

const CYBER = ['/cybersecurity', '/security-testing', '/compliance']

function Header({ onBurger }: { onBurger: () => void }) {
  const { pathname } = useLocation()
  const cls = ({ isActive }: { isActive: boolean }) => (isActive ? 'on' : undefined)
  return (
    <header className="site-nav">
      <div className="wrap">
        <Link to="/" className="logo" aria-label="CyFin home">CyFin<i>.</i></Link>
        <nav className="menu" aria-label="Main">
          <Link to="/cybersecurity" className={CYBER.includes(pathname) ? 'on' : undefined}>Cybersecurity</Link>
          <NavLink to="/it-audit" className={cls}>IT Audit</NavLink>
          <NavLink to="/erp" className={cls}>ERP Implementation</NavLink>
          <NavLink to="/finance-mis" className={cls}>Finance MIS</NavLink>
          <NavLink to="/uae-e-invoicing" className={cls}>UAE e-Invoicing</NavLink>
          <NavLink to="/about" className={cls}>About</NavLink>
        </nav>
        <TalkButton className="hide-m" />
        <button type="button" className="burger" aria-label="Open menu" onClick={onBurger}>
          <svg width="20" height="14" viewBox="0 0 20 14"><path d="M0 1h20M0 7h20M0 13h20" stroke="currentColor" strokeWidth="1.6" /></svg>
        </button>
      </div>
    </header>
  )
}

function Drawer({ open, onClose }: { open: boolean; onClose: () => void }) {
  return (
    <div className={`drawer${open ? ' open' : ''}`} role="dialog" aria-label="Menu">
      <div className="row">
        <Link to="/" className="logo" onClick={onClose}>CyFin<i>.</i></Link>
        <button type="button" className="burger" style={{ display: 'grid', placeItems: 'center' }} aria-label="Close menu" onClick={onClose}>&times;</button>
      </div>
      <nav onClick={e => { if ((e.target as HTMLElement).closest('a')) onClose() }}>
        <details>
          <summary>Cybersecurity</summary>
          <Link to="/security-testing">Security Testing</Link>
          <Link to="/compliance">Compliance and Privacy</Link>
          <Link to="/cybersecurity">All cybersecurity</Link>
        </details>
        <Link to="/it-audit">IT Audit</Link>
        <Link to="/erp">ERP Implementation</Link>
        <Link to="/finance-mis">Finance MIS</Link>
        <Link to="/uae-e-invoicing">UAE e-Invoicing</Link>
        <Link to="/about">About</Link>
        <Link to="/contact">Contact</Link>
      </nav>
      <TalkButton style={{ marginTop: 32 }} />
    </div>
  )
}

/* ---------- Footer ---------- */

function Footer() {
  const { toast } = useSite()
  const soon = (what: string) => toast(`${what} comes with the legal pages.`)
  return (
    <footer className="site-foot">
      <div className="wrap">
        <div className="fcols">
          <div>
            <Link to="/" className="logo">CyFin<i>.</i></Link>
            <p style={{ maxWidth: '34ch', margin: '16px 0 8px' }}>Cybersecurity, IT audit, ERP and finance systems, looked after by one team.</p>
          </div>
          <div><h4>Cybersecurity</h4><Link to="/security-testing">Security Testing</Link><Link to="/compliance">Compliance &amp; Privacy</Link><Link to="/cybersecurity">All cybersecurity</Link></div>
          <div><h4>Services</h4><Link to="/it-audit">IT Audit &amp; Controls</Link><Link to="/erp">ERP Implementation</Link><Link to="/finance-mis">Finance MIS</Link><Link to="/uae-e-invoicing">UAE e-Invoicing</Link></div>
          <div><h4>Company</h4><Link to="/about">About</Link><Link to="/contact">Contact</Link></div>
        </div>
        <div className="fbot">
          <span>&copy; 2026 CyFin</span>
          <nav>
            <button type="button" onClick={() => soon('Privacy policy')}>Privacy</button>
            <button type="button" onClick={() => soon('Terms')}>Terms</button>
            <button type="button" onClick={() => soon('Cookie policy')}>Cookies</button>
          </nav>
        </div>
      </div>
    </footer>
  )
}

/* ---------- Page titles, scroll reset, scroll reveal ---------- */

const TITLES: Record<string, string> = {
  '/': 'CyFin · Cybersecurity, IT audit and ERP',
  '/cybersecurity': 'Cybersecurity · CyFin',
  '/security-testing': 'Security Testing · CyFin',
  '/compliance': 'Compliance and Privacy · CyFin',
  '/it-audit': 'IT Audit and Controls · CyFin',
  '/erp': 'ERP Implementation Partner · CyFin',
  '/finance-mis': 'Finance MIS · CyFin',
  '/uae-e-invoicing': 'UAE e-Invoicing · CyFin',
  '/about': 'About · CyFin',
  '/contact': 'Contact · CyFin',
}

const REVEAL = '.head,.card,.steps>div,.fr,.tl li,.stat,.panel,.dl li'

function useRouteEffects() {
  const { pathname } = useLocation()
  useEffect(() => {
    document.title = TITLES[pathname] ?? TITLES['/']
    window.scrollTo(0, 0)
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!('IntersectionObserver' in window) || reduce) return
    document.documentElement.classList.add('rv')
    const io = new IntersectionObserver(
      es => es.forEach(en => { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target) } }),
      { rootMargin: '0px 0px -6% 0px' },
    )
    document.querySelectorAll<HTMLElement>(`main ${REVEAL.split(',').join(',main ')}`).forEach((el, i) => {
      if (el.classList.contains('in')) return
      el.classList.add('rvx')
      el.style.transitionDelay = `${(i % 5) * 60}ms`
      io.observe(el)
    })
    return () => io.disconnect()
  }, [pathname])
}

/* ---------- Layout ---------- */

export function Layout({ children }: { children: ReactNode }) {
  const [drawer, setDrawer] = useState(false)
  const [modal, setModal] = useState(false)
  const [toastMsg, setToastMsg] = useState('')
  const [toastOn, setToastOn] = useState(false)
  const lastFocus = useRef<HTMLElement | null>(null)
  const modalRef = useRef<HTMLDivElement>(null)
  const tt = useRef<number | undefined>(undefined)

  useRouteEffects()

  const openModal = useCallback((from?: HTMLElement | null) => {
    lastFocus.current = from ?? null
    setDrawer(false)
    setModal(true)
    setTimeout(() => modalRef.current?.querySelector<HTMLElement>('.x')?.focus(), 30)
  }, [])
  const closeModal = useCallback(() => { setModal(false); lastFocus.current?.focus() }, [])
  const toast = useCallback((msg: string) => {
    setToastMsg(msg); setToastOn(true)
    clearTimeout(tt.current)
    tt.current = window.setTimeout(() => setToastOn(false), 2600)
  }, [])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') { setDrawer(false); setModal(false) } }
    addEventListener('keydown', onKey)
    return () => removeEventListener('keydown', onKey)
  }, [])

  /* keep keyboard focus inside the open modal */
  const trap = (e: React.KeyboardEvent) => {
    if (e.key !== 'Tab' || !modalRef.current) return
    const f = [...modalRef.current.querySelectorAll<HTMLElement>('button,iframe')].filter(x => x.offsetParent)
    if (!f.length) return
    const a = f[0], z = f[f.length - 1]
    if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus() }
    else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus() }
  }

  return (
    <Ctx.Provider value={{ openModal, toast }}>
      <Header onBurger={() => setDrawer(true)} />
      <Drawer open={drawer} onClose={() => setDrawer(false)} />
      {children}
      <Footer />
      <div
        ref={modalRef}
        className={`modal${modal ? ' open' : ''}`}
        role="dialog"
        aria-modal="true"
        aria-labelledby="mT"
        onKeyDown={trap}
        onClick={e => { if (e.target === e.currentTarget) closeModal() }}
      >
        {modal && (
          <ContactForm
            title="Talk to us"
            titleId="mT"
          >
            <button type="button" className="x" aria-label="Close" onClick={closeModal}>&times;</button>
          </ContactForm>
        )}
      </div>
      <div className={`toast${toastOn ? ' show' : ''}`} role="status">{toastMsg}</div>
    </Ctx.Provider>
  )
}

/* ---------- Reusable section pieces ---------- */

export function Kicker({ children }: { children: ReactNode }) {
  return <div className="k">{children}</div>
}

export function Head({ k, title, aside }: { k: string; title: ReactNode; aside?: ReactNode }) {
  return (
    <div className="head">
      <div><Kicker>{k}</Kicker><h2>{title}<Dot /></h2></div>
      {aside && <p className="aside">{aside}</p>}
    </div>
  )
}

export function Steps({ items, n }: { items: [string, string][]; n?: number }) {
  return (
    <div className="steps" style={n ? ({ '--n': n } as React.CSSProperties) : undefined}>
      {items.map(([h, p]) => <div key={h}><h3>{h}</h3><p>{p}</p></div>)}
    </div>
  )
}

export function Finds({ rows }: { rows: [string, string, string][] }) {
  return (
    <div className="finds">
      {rows.map(([tag, b, fx]) => (
        <div className="fr" key={b}><span className="tag">{tag}</span><b>{b}</b><span className="fx">{fx}</span></div>
      ))}
    </div>
  )
}

export function Faq({ items }: { items: [string, ReactNode][] }) {
  return (
    <div className="faq">
      {items.map(([q, a], i) => (
        <details key={q} open={i === 0}><summary>{q}</summary><p>{a}</p></details>
      ))}
    </div>
  )
}

/* Closing band: headline left, Talk to us right. Tone contrasts the section above it. */
export function CloseBand({ title, grey, tone }: { title: string; grey: string; tone: 'dark' | 'cream' }) {
  return (
    <section className={`band close ${tone === 'dark' ? 'glow dark' : 'cream'}`}>
      <div className="wrap close-row inner">
        <h2>{title} <span className="g">{grey}</span><Dot /></h2>
        <TalkButton />
      </div>
    </section>
  )
}
