import { useLayoutEffect, useRef, useState } from 'react'

/* ---------- Home hero radar ---------- */

const PTS: [number, number][] = [[40, 90], [95, 150], [150, 210], [200, 120], [250, 180], [300, 95], [340, 220], [20, 200], [120, 60], [175, 170], [225, 230], [275, 140], [320, 170], [355, 110], [60, 230], [140, 120], [190, 75], [260, 215], [310, 60], [80, 175]]
const HOT = new Set([2, 5, 9, 12, 16, 19])

export function Radar() {
  return (
    <div className="radar" role="img" aria-label="Illustration: a security scan flagging systems at risk">
      <div className="sweep" />
      <svg viewBox="0 0 500 500">
        <g fill="none" stroke="#2a2a2a">
          {[70, 130, 185, 235].map(r => <circle key={r} cx="250" cy="250" r={r} />)}
          <path d="M250 15v470M15 250h470" stroke="#1f1f1f" />
        </g>
        {PTS.map(([a, r], i) => {
          const x = (250 + r * Math.cos((a * Math.PI) / 180)).toFixed(1)
          const y = (250 + r * Math.sin((a * Math.PI) / 180)).toFixed(1)
          return HOT.has(i) ? (
            <g key={i}>
              <circle cx={x} cy={y} r="14" fill="#e30b2e" fillOpacity=".14" className="blip" />
              <circle cx={x} cy={y} r="5" fill="#e30b2e" />
            </g>
          ) : (
            <circle key={i} cx={x} cy={y} r="3.5" fill="#5a5750" />
          )
        })}
        <circle cx="250" cy="250" r="34" fill="#141414" stroke="#e30b2e" strokeWidth="1.5" />
        <rect x="236" y="246" width="28" height="22" rx="4" fill="none" stroke="#f4f2ec" strokeWidth="2" />
        <path d="M241 246v-7a9 9 0 0 1 18 0v7" fill="none" stroke="#f4f2ec" strokeWidth="2" />
      </svg>
      <div className="float f1">
        <b>Encryption scan</b>
        <span className="big">6<i> high risk</i></span>
        <div className="sample" style={{ marginTop: 6 }}>of 142 certificates · sample</div>
      </div>
      <div className="float f2">
        <b>IT general controls</b>18 of 22 operating
        <div className="meter"><i style={{ '--w': '82%' } as React.CSSProperties} /></div>
      </div>
    </div>
  )
}

/* ---------- Timeline: dots centred over each label, line from first to last dot ---------- */

export type TLItem = { state: 'past' | 'now' | ''; label: string; text: string }

export function Timeline({ items, variant, cut }: { items: TLItem[]; variant?: string; cut?: string }) {
  const ref = useRef<HTMLOListElement>(null)
  useLayoutEffect(() => {
    const o = ref.current
    if (!o) return
    const align = () => {
      const bs = o.querySelectorAll('b')
      if (bs.length < 2 || !o.offsetParent) return
      const or = o.getBoundingClientRect()
      const c = (b: Element) => { const r = b.getBoundingClientRect(); return r.left + r.width / 2 - or.left }
      const f = c(bs[0]), l = c(bs[bs.length - 1])
      const nb = o.querySelector('li.now b')
      const n = nb ? c(nb) : f
      o.style.setProperty('--l', `${f}px`)
      o.style.setProperty('--r', `${or.width - l}px`)
      o.style.setProperty('--hcut', `${l > f ? (((n - f) / (l - f)) * 100).toFixed(2) : 0}%`)
    }
    align()
    const onResize = () => requestAnimationFrame(align)
    addEventListener('resize', onResize)
    document.fonts?.ready.then(align)
    return () => removeEventListener('resize', onResize)
  }, [])
  return (
    <ol ref={ref} className={`tl ${variant ?? ''}`} style={{ '--n': items.length, ...(cut ? { '--cut': cut } : {}) } as React.CSSProperties}>
      {items.map(t => (
        <li key={t.label} className={t.state || undefined}><b>{t.label}</b><p>{t.text}</p></li>
      ))}
    </ol>
  )
}

/* ---------- UAE go-live countdown ---------- */

export function Countdown() {
  const [d] = useState(() => {
    const now = new Date()
    return Math.round((new Date(2027, 0, 1).getTime() - new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime()) / 864e5)
  })
  return <div className="cd">{d > 0 ? d : 'Live'}<i>days to 1 Jan 2027</i></div>
}

/* ---------- Standards logo wall (two marquee rows, content doubled for a seamless loop) ---------- */

type Logo = [src: string, alt: string, caption: string]
const ROW1: Logo[] = [
  ['/logos/iso.svg', 'ISO', 'ISO/IEC 27001'],
  ['/logos/aicpa.png', 'AICPA', 'SOC 2 Type I and II'],
  ['/logos/nist.svg', 'NIST', 'Post-quantum standards'],
  ['/logos/owasp.svg', 'OWASP', 'ASVS and MASVS'],
  ['/logos/cis.svg', 'Center for Internet Security', 'CIS Benchmarks'],
]
const ROW2: Logo[] = [
  ['/logos/cvss.svg', 'CVSS', 'Vulnerability scoring'],
  ['/logos/pcaob.svg', 'PCAOB', 'Audit standards'],
  ['/logos/peppol.png', 'Peppol', 'E-invoicing network'],
  ['/logos/certin.png', 'CERT-In', 'Incident reporting'],
  ['/logos/iso.svg', 'ISO', 'ISO/IEC 27001'],
]

function LogoRow({ logos, rev }: { logos: Logo[]; rev?: boolean }) {
  return (
    <div className={`lrow${rev ? ' rev' : ''}`}>
      <div className="track">
        {[...logos, ...logos].map(([src, alt, cap], i) => (
          <figure className="lg" key={i} aria-hidden={i >= logos.length || undefined}>
            <div>
              <img src={src} alt={alt} loading="lazy" onError={e => { e.currentTarget.style.visibility = 'hidden' }} />
            </div>
            <figcaption>{cap}</figcaption>
          </figure>
        ))}
      </div>
    </div>
  )
}

export function LogoWall() {
  return (
    <div className="logo-rows" aria-label="Standards and frameworks we work to">
      <LogoRow logos={ROW1} />
      <LogoRow logos={ROW2} rev />
    </div>
  )
}

/* ---------- Services bento lock rings ---------- */

export function Shield() {
  return (
    <svg className="shield" viewBox="0 0 200 200" aria-hidden="true">
      <g fill="none" strokeWidth="1.4">
        <circle cx="100" cy="100" r="96" stroke="#3a1018" />
        <circle cx="100" cy="100" r="70" stroke="#4a141f" />
        <circle cx="100" cy="100" r="44" stroke="#e30b2e" strokeOpacity=".5" />
        <rect x="82" y="94" width="36" height="28" rx="5" stroke="#e30b2e" strokeWidth="2" />
        <path d="M89 94v-9a11 11 0 0 1 22 0v9" stroke="#e30b2e" strokeWidth="2" />
      </g>
      <circle cx="100" cy="108" r="3" fill="#e30b2e" />
    </svg>
  )
}

/* ---------- UAE five-corner e-invoicing diagram ---------- */

export function FiveCorner() {
  return (
    <svg className="diagram" viewBox="0 0 560 300" role="img" aria-label="Five-corner e-invoicing model">
      <defs>
        <marker id="ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0l10 5-10 5z" fill="#e30b2e" /></marker>
      </defs>
      <g fontFamily="Inter,sans-serif" fontSize="13" textAnchor="middle">
        <rect x="128" y="14" width="160" height="60" rx="10" fill="#1d0a0e" stroke="#e30b2e" />
        <text x="208" y="40" fill="#f4f2ec" fontWeight="600">Tax authority (FTA)</text>
        <text x="208" y="58" fill="#9a968c" fontSize="11">corner 5</text>
        <g fill="#1a1a1a" stroke="#333">
          <rect x="6" y="190" width="116" height="60" rx="10" />
          <rect x="150" y="190" width="116" height="60" rx="10" />
          <rect x="294" y="190" width="116" height="60" rx="10" />
          <rect x="438" y="190" width="116" height="60" rx="10" />
        </g>
        <text x="64" y="216" fill="#f4f2ec" fontWeight="600">Your ERP</text><text x="64" y="234" fill="#9a968c" fontSize="11">seller · 1</text>
        <text x="208" y="216" fill="#f4f2ec" fontWeight="600">Your ASP</text><text x="208" y="234" fill="#9a968c" fontSize="11">validates · 2</text>
        <text x="352" y="216" fill="#f4f2ec" fontWeight="600">Buyer's ASP</text><text x="352" y="234" fill="#9a968c" fontSize="11">receives · 3</text>
        <text x="496" y="216" fill="#f4f2ec" fontWeight="600">Buyer</text><text x="496" y="234" fill="#9a968c" fontSize="11">4</text>
        <g stroke="#e30b2e" strokeWidth="1.6" fill="none" markerEnd="url(#ah)">
          <path d="M126 220H146" /><path d="M270 220H290" /><path d="M414 220H434" /><path d="M208 186V78" />
        </g>
        <text x="218" y="136" fill="#9a968c" fontSize="11" textAnchor="start">tax data</text>
        <text x="280" y="282" fill="#9a968c" fontSize="11">exchange over the Peppol network</text>
      </g>
    </svg>
  )
}

/* ---------- About: engineering + audit Venn ---------- */

export function Venn() {
  return (
    <svg className="venn" viewBox="0 0 520 380" role="img" aria-label="CyFin sits where engineering and audit overlap">
      <circle cx="190" cy="190" r="150" fill="rgba(244,242,236,.03)" stroke="#3a3a3a" />
      <circle cx="330" cy="190" r="150" fill="rgba(227,11,46,.06)" stroke="#e30b2e" strokeOpacity=".6" />
      <text x="115" y="150" textAnchor="middle">Engineering</text>
      <text x="115" y="172" className="s" textAnchor="middle">Cyces</text>
      <text x="115" y="220" className="s" textAnchor="middle">testing · build</text>
      <text x="115" y="238" className="s" textAnchor="middle">cloud · integrations</text>
      <text x="405" y="150" textAnchor="middle">Audit and finance</text>
      <text x="405" y="172" className="s" textAnchor="middle">RJN</text>
      <text x="405" y="220" className="s" textAnchor="middle">ITGC · ICFR</text>
      <text x="405" y="238" className="s" textAnchor="middle">ERP process · MIS</text>
      <text x="260" y="198" textAnchor="middle" style={{ font: "800 24px 'Hanken Grotesk',sans-serif" }}>CyFin<tspan fill="#e30b2e">.</tspan></text>
    </svg>
  )
}
